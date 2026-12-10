# Architecture — Kasir prototype

Continues the existing Ora Repot Next.js app. No new service, database, or payment integration in this pass.

## Stack

| layer | choice | why |
| --- | --- | --- |
| web | Next.js App Router + TypeScript already in the landing app | the dashboard the user asked to extend |
| style | Tailwind 4 and the current dashboard components | same shell, Poppins already loaded |
| data | `localStorage` key `orarepot-kasir-v1` via `lib/pos/store.tsx` | prototype with no backend; guest and counter share one browser |
| auth | existing dashboard gate, skipped only for `/dashboard/pos` and public `/order` | the view can be opened before a session exists |
| database, payments, email, jobs | not in this pass | user asked for the view first |

## Schema to use when a backend is added

Money stays integer rupiah. Times are `timestamptz`. Every row is owned by `merchant_id`.

```sql
create table outlets (
  id uuid primary key default gen_random_uuid(),
  merchant_id uuid not null,
  name text not null,
  tax_percent numeric(5,2) not null default 0 check (tax_percent between 0 and 100),
  service_percent numeric(5,2) not null default 0 check (service_percent between 0 and 100),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table menu_items (
  id uuid primary key default gen_random_uuid(),
  merchant_id uuid not null,
  category_id uuid not null,
  name text not null,
  price_idr integer not null check (price_idr >= 0),
  available boolean not null default true,
  created_at timestamptz not null default now()
);

create table orders (
  id uuid primary key default gen_random_uuid(),
  outlet_id uuid not null references outlets(id),
  merchant_id uuid not null,
  code text not null,
  table_label text not null,
  channel text not null check (channel in ('kasir','menu-tamu')),
  status text not null check (status in ('menunggu-bayar','masuk','dimasak','siap','selesai','batal')),
  payment_label text not null,
  subtotal_idr integer not null,
  service_idr integer not null,
  tax_idr integer not null,
  total_idr integer not null,
  created_at timestamptz not null default now(),
  unique (outlet_id, code)
);
```

Access rule for later: a merchant member can only read rows with their `merchant_id`. Guest create-order is a public action scoped to one outlet id, and it cannot update menu or tax.

## Routes in this prototype

| path | who | flow |
| --- | --- | --- |
| /dashboard/pos | merchant, prototype is open without a token | F01 context |
| /dashboard/pos/kasir | merchant | F01 |
| /dashboard/pos/pesanan | merchant | F01 F02 |
| /dashboard/pos/menu | merchant | F03 |
| /dashboard/pos/meja | merchant | F05 |
| /dashboard/pos/outlet | merchant | F04 |
| /order | guest | F02 |
| /order/[itemId] | guest | F02 |
| /order/keranjang | guest | F02 |
| /order/bayar | guest | F02 |
| /order/selesai | guest | F02 |

## Risks left for a real backend

Two bills on the same table are a data rule, not only a badge. Payment notifications arrive twice and need an idempotency key. Tax must be stored on the order so a later settings change does not rewrite history — the prototype already snapshots totals. Guest pages are public and must not expose other outlets' orders beyond the receipt id they were just given.

## Build order used

1. Shared browser store and bill math.
2. S02 counter, then S07–S11 guest, because that is the loop the recording showed.
3. S03 status, S04 menu, S01 summary, S05 tables, S06 outlet settings.
4. Sidebar group Kasir on the existing merchant dashboard.

Next step after this prototype, when a backend is wanted: `/replica-backend` against the schema above. Not part of this pass.
