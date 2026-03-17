-- ============================================================
-- Luxury Diamond Ecommerce — Currencies
-- ============================================================

CREATE TABLE IF NOT EXISTS currencies (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code         TEXT UNIQUE NOT NULL, -- e.g. 'USD', 'EUR', 'GBP'
  symbol       TEXT NOT NULL,        -- e.g. '$', '€', '£'
  rate         NUMERIC(12,6) NOT NULL DEFAULT 1.0, -- relative to USD
  flag_url     TEXT,
  is_active    BOOLEAN DEFAULT true,
  is_default   BOOLEAN DEFAULT false,
  created_at   TIMESTAMPTZ DEFAULT now(),
  updated_at   TIMESTAMPTZ DEFAULT now()
);

-- RLS
ALTER TABLE currencies ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public currencies read" ON currencies FOR SELECT USING (is_active = true);
CREATE POLICY "Admin manage currencies" ON currencies FOR ALL USING (true);

-- Initial Data
INSERT INTO currencies (code, symbol, rate, flag_url, is_active, is_default)
VALUES
  ('USD', '$', 1.0, 'https://flagcdn.com/w40/us.png', true, true),
  ('EUR', '€', 0.92, 'https://flagcdn.com/w40/eu.png', true, false),
  ('GBP', '£', 0.79, 'https://flagcdn.com/w40/gb.png', true, false),
  ('INR', '₹', 83.12, 'https://flagcdn.com/w40/in.png', true, false)
ON CONFLICT (code) DO NOTHING;
