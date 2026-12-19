-- Existing databases already have member_role ('owner','admin','agent').
-- Add the fixed F&B roles. Do not drop the old values; current members keep them.
ALTER TYPE member_role ADD VALUE IF NOT EXISTS 'manager';
ALTER TYPE member_role ADD VALUE IF NOT EXISTS 'cashier';
ALTER TYPE member_role ADD VALUE IF NOT EXISTS 'kitchen';
ALTER TYPE member_role ADD VALUE IF NOT EXISTS 'server';
