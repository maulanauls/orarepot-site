import { nameInitials } from '@/lib/initials';

export const MEMBER_ROLES = [
  'owner',
  'manager',
  'cashier',
  'kitchen',
  'server',
  'admin',
  'agent',
] as const;

export type MemberRole = (typeof MEMBER_ROLES)[number];

export const ASSIGNABLE_ROLES = MEMBER_ROLES.filter(
  (role): role is Exclude<MemberRole, 'owner'> => role !== 'owner',
);

export function isMemberRole(value: string): value is MemberRole {
  return (MEMBER_ROLES as readonly string[]).includes(value);
}

export function isAssignableRole(value: string): value is Exclude<MemberRole, 'owner'> {
  return value !== 'owner' && isMemberRole(value);
}

export function memberRoleKey(role: string) {
  switch (role) {
    case 'owner':
      return 'members.roleOwner';
    case 'manager':
      return 'members.roleManager';
    case 'cashier':
      return 'members.roleCashier';
    case 'kitchen':
      return 'members.roleKitchen';
    case 'server':
      return 'members.roleServer';
    case 'admin':
      return 'members.roleAdmin';
    default:
      return 'members.roleAgent';
  }
}
export type MemberStatus = 'invited' | 'active' | 'suspended' | 'removed';

export type TeamMember = {
  id: string;
  fullName: string;
  email: string;
  role: MemberRole;
  status: MemberStatus;
  teamName: string | null;
  imageUrl?: string;
};

const STORAGE_KEY = 'orarepot.members';

const SEED: TeamMember[] = [
  {
    id: 'mem_owner',
    fullName: 'Dio',
    email: 'hello@orarepot.com',
    role: 'owner',
    status: 'active',
    teamName: null,
  },
];

function readMembers(): TeamMember[] {
  if (typeof window === 'undefined') return SEED;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED));
      return SEED;
    }
    return JSON.parse(raw) as TeamMember[];
  } catch {
    return SEED;
  }
}

function writeMembers(rows: TeamMember[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(rows));
}

export function getMembers(): TeamMember[] {
  return readMembers().filter((row) => row.status !== 'removed');
}

export function countByRole(rows: TeamMember[]) {
  const counts = Object.fromEntries(MEMBER_ROLES.map((role) => [role, 0])) as Record<
    MemberRole,
    number
  >;
  for (const row of rows) {
    if (isMemberRole(row.role)) counts[row.role] += 1;
  }
  return { all: rows.length, ...counts };
}

export function inviteMember(input: {
  fullName: string;
  email: string;
  role: Exclude<MemberRole, 'owner'>;
  teamName: string | null;
}): TeamMember {
  const row: TeamMember = {
    id: `mem_${Date.now()}`,
    fullName: input.fullName.trim() || input.email.split('@')[0],
    email: input.email.trim().toLowerCase(),
    role: input.role,
    status: 'invited',
    teamName: input.teamName,
  };
  writeMembers([row, ...getMembers()]);
  return row;
}

export function initials(name: string) {
  return nameInitials(name);
}
