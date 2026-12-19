'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  CookingPot,
  Crown,
  Mail,
  MessageSquare,
  Search,
  Settings,
  Shield,
  Trash2,
  UtensilsCrossed,
  Wallet,
} from 'lucide-react';
import { ApiSkeleton } from '@/components/dashboard/api-skeleton';
import { DashboardShell } from '@/components/dashboard/shell';
import { useT, useLocale } from '@/components/i18n/locale-provider';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  ASSIGNABLE_ROLES,
  MEMBER_ROLES,
  countByRole,
  initials,
  isAssignableRole,
  memberRoleKey,
  type MemberRole,
  type MemberStatus,
  type TeamMember,
} from '@/lib/members';
import { fetchMembers, inviteMemberApi, removeMemberApi, updateMemberRoleApi } from '@/lib/orarepot-api';

type RoleFilter = 'all' | MemberRole;

const ROLE_DIFF: Record<MemberRole, string> = {
  owner: 'members.diffOwner',
  manager: 'members.diffManager',
  cashier: 'members.diffCashier',
  kitchen: 'members.diffKitchen',
  server: 'members.diffServer',
  admin: 'members.diffAdmin',
  agent: 'members.diffAgent',
};

const ROLE_ICON = {
  owner: Crown,
  manager: Shield,
  cashier: Wallet,
  kitchen: CookingPot,
  server: UtensilsCrossed,
  admin: Settings,
  agent: MessageSquare,
} as const;

function RoleBadge({ role, label }: { role: MemberRole; label: string }) {
  const Icon = ROLE_ICON[role] ?? MessageSquare;
  const variant = role === 'owner' ? 'warning' : role === 'manager' || role === 'admin' ? 'info' : 'secondary';
  return (
    <Badge variant={variant} appearance="light" size="sm" className="gap-1">
      <Icon className="size-3" />
      {label}
    </Badge>
  );
}

function StatusBadge({
  status,
  labels,
}: {
  status: MemberStatus;
  labels: Record<'invited' | 'active' | 'suspended', string>;
}) {
  if (status === 'invited') {
    return (
      <Badge variant="warning" appearance="light" size="sm">
        {labels.invited}
      </Badge>
    );
  }
  if (status === 'suspended') {
    return (
      <Badge variant="destructive" appearance="light" size="sm">
        {labels.suspended}
      </Badge>
    );
  }
  return (
    <Badge variant="success" appearance="light" size="sm">
      {labels.active}
    </Badge>
  );
}

export function MembersPage() {
  const t = useT();
  const { locale } = useLocale();
  const [rows, setRows] = useState<TeamMember[]>([]);
  const [ready, setReady] = useState(false);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<RoleFilter>('all');
  const [inviteOpen, setInviteOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [inviteMsg, setInviteMsg] = useState('');
  const [inviteErr, setInviteErr] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState<Exclude<MemberRole, 'owner'>>('cashier');
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [savingRoleId, setSavingRoleId] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    fetchMembers()
      .then(setRows)
      .catch(() => setRows([]))
      .finally(() => setReady(true));
  }, []);

  const counts = countByRole(rows);
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((row) => {
      if (filter !== 'all' && row.role !== filter) return false;
      if (!q) return true;
      return (
        row.fullName.toLowerCase().includes(q) ||
        row.email.toLowerCase().includes(q) ||
        row.role.includes(q) ||
        row.status.includes(q)
      );
    });
  }, [rows, query, filter]);

  async function onInvite() {
    if (!email.trim()) return;
    setInviteErr('');
    setInviteMsg('');
    setSending(true);
    try {
      await inviteMemberApi({
        fullName,
        email,
        role,
        locale,
      });
      setRows(await fetchMembers());
      setEmail('');
      setFullName('');
      setRole('cashier');
      setInviteOpen(false);
      setInviteMsg(t('members.inviteSent'));
    } catch (err) {
      setInviteErr(err instanceof Error ? err.message : t('members.inviteError'));
    } finally {
      setSending(false);
    }
  }

  async function onRemove(member: TeamMember) {
    if (member.role === 'owner') return;
    if (!window.confirm(t('members.removeConfirm', { name: member.fullName || member.email }))) {
      return;
    }
    setRemovingId(member.id);
    setInviteErr('');
    try {
      await removeMemberApi(member.id);
      setRows(await fetchMembers());
      setInviteMsg(t('members.removeOk'));
    } catch (err) {
      setInviteErr(err instanceof Error ? err.message : t('members.removeError'));
    } finally {
      setRemovingId(null);
    }
  }

  async function onRole(member: TeamMember, next: string) {
    if (!isAssignableRole(next) || next === member.role || member.role === 'owner') return;
    setSavingRoleId(member.id);
    setInviteErr('');
    try {
      await updateMemberRoleApi(member.id, next);
      setRows(await fetchMembers());
      setInviteMsg(t('members.roleSaved'));
    } catch (err) {
      setInviteErr(err instanceof Error ? err.message : t('members.roleError'));
    } finally {
      setSavingRoleId(null);
    }
  }

  const filters: { id: RoleFilter; label: string; count: number }[] = [
    { id: 'all', label: t('members.filterAll'), count: counts.all },
    ...MEMBER_ROLES.map((id) => ({
      id,
      label: t(memberRoleKey(id)),
      count: counts[id],
    })),
  ];

  const statusLabels = {
    invited: t('members.statusInvited'),
    active: t('members.statusActive'),
    suspended: t('members.statusSuspended'),
  };

  return (
    <DashboardShell
      title={t('menu.members')}
      subtitle={t('page.members')}
      actions={
        <Button onClick={() => setInviteOpen(true)}>
          <Mail /> {t('members.invite')}
        </Button>
      }
    >
      <div className="space-y-5">
        {inviteMsg ? (
          <p className="text-sm text-primary m-0">{inviteMsg}</p>
        ) : null}
        {inviteErr && !inviteOpen ? (
          <p className="text-sm text-destructive m-0">{inviteErr}</p>
        ) : null}
        <Card>
          <CardHeader className="py-4">
            <CardTitle>{t('members.diffTitle')}</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <p className="m-0 text-sm text-muted-foreground">{t('members.roleFixed')}</p>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {MEMBER_ROLES.map((id) => (
                <RoleExplain
                  key={id}
                  icon={ROLE_ICON[id]}
                  title={t(memberRoleKey(id))}
                  body={t(ROLE_DIFF[id])}
                />
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="py-4 gap-3">
            <div className="relative w-full max-w-sm">
              <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('members.search')}
                className="ps-9"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {filters.map((item) => (
                <Button
                  key={item.id}
                  size="sm"
                  variant={filter === item.id ? 'primary' : 'outline'}
                  onClick={() => setFilter(item.id)}
                >
                  {item.label}
                  <span className="ms-1 text-xs opacity-70">{item.count}</span>
                </Button>
              ))}
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
                    <th className="px-5 py-3 font-medium">{t('members.colMember')}</th>
                    <th className="px-5 py-3 font-medium">{t('members.colEmail')}</th>
                    <th className="px-5 py-3 font-medium">{t('members.colRole')}</th>
                    <th className="px-5 py-3 font-medium">{t('members.colStatus')}</th>
                    <th className="px-5 py-3 font-medium">{t('members.colTeam')}</th>
                    <th className="px-5 py-3 font-medium">{t('members.colActions')}</th>
                  </tr>
                </thead>
                <tbody>
                  {!ready ? (
                    <tr>
                      <td colSpan={6} className="px-5 py-4">
                        <ApiSkeleton rows={5} className="h-12" />
                      </td>
                    </tr>
                  ) : visible.map((row) => (
                    <tr key={row.id} className="border-b border-border last:border-0">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <Avatar className="size-9">
                            <AvatarFallback className="text-xs">
                              {initials(row.fullName)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="m-0 font-medium">{row.fullName}</p>
                            <p className="m-0 text-xs text-muted-foreground">{row.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-muted-foreground">{row.email}</td>
                      <td className="px-5 py-3">
                        {row.role === 'owner' ? (
                          <RoleBadge role={row.role} label={t(memberRoleKey(row.role))} />
                        ) : (
                          <Select
                            value={row.role}
                            onValueChange={(value) => onRole(row, value)}
                            disabled={savingRoleId === row.id}
                          >
                            <SelectTrigger className="w-44">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {ASSIGNABLE_ROLES.map((id) => (
                                <SelectItem key={id} value={id}>
                                  {t(memberRoleKey(id))}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        )}
                      </td>
                      <td className="px-5 py-3">
                        <StatusBadge status={row.status} labels={statusLabels} />
                      </td>
                      <td className="px-5 py-3">
                        <Badge variant="outline" appearance="light" size="sm">
                          {row.teamName ?? t('members.allTeams')}
                        </Badge>
                      </td>
                      <td className="px-5 py-3">
                        {row.role !== 'owner' ? (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => onRemove(row)}
                            disabled={removingId === row.id}
                          >
                            <Trash2 className="size-3.5" />
                            {t('members.remove')}
                          </Button>
                        ) : (
                          <span className="text-xs text-muted-foreground">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>

      <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('members.invite')}</DialogTitle>
            <DialogDescription>{t('members.inviteLead')}</DialogDescription>
          </DialogHeader>
          <DialogBody className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="mem-name">{t('members.fullName')}</Label>
              <Input
                id="mem-name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={t('members.fullNamePh')}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="mem-email">{t('members.colEmail')}</Label>
              <Input
                id="mem-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@toko.com"
              />
            </div>
            <div className="space-y-2">
              <Label>{t('members.colRole')}</Label>
              <Select
                value={role}
                onValueChange={(value) => {
                  if (isAssignableRole(value)) setRole(value);
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ASSIGNABLE_ROLES.map((id) => (
                    <SelectItem key={id} value={id}>
                      {t(memberRoleKey(id))}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="m-0 text-xs text-muted-foreground">{t('members.roleFixed')}</p>
            </div>
            {inviteErr ? (
              <p className="text-sm text-destructive m-0">{inviteErr}</p>
            ) : null}
          </DialogBody>
          <DialogFooter>
            <Button variant="outline" onClick={() => setInviteOpen(false)}>
              {t('common.cancel')}
            </Button>
            <Button onClick={onInvite} disabled={!email.trim() || sending}>
              {sending ? t('common.loading') : t('members.inviteSend')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardShell>
  );
}

function RoleExplain({
  icon: Icon,
  title,
  body,
}: {
  icon: typeof Crown;
  title: string;
  body: string;
}) {
  return (
    <div className="rounded-lg border border-border p-4">
      <p className="m-0 flex items-center gap-2 text-sm font-semibold">
        <Icon className="size-4 text-primary" />
        {title}
      </p>
      <p className="m-0 mt-2 text-sm text-muted-foreground">{body}</p>
    </div>
  );
}
