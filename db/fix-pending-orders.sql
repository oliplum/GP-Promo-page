-- Fix pending_orders table to allow default values for discount fields
-- This prevents null constraint violations

ALTER TABLE pending_orders 
  ALTER COLUMN subtotal SET DEFAULT 0,
  ALTER COLUMN discount_percent SET DEFAULT 0,
  ALTER COLUMN discount_amount SET DEFAULT 0;

-- Make discount fields nullable (they can be calculated from total if missing)
ALTER TABLE pending_orders 
  ALTER COLUMN discount_percent DROP NOT NULL,
  ALTER COLUMN discount_amount DROP NOT NULL;
