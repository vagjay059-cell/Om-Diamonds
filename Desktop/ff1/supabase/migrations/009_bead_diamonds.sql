-- Migration to add Bead Diamond support
ALTER TABLE diamonds 
ADD COLUMN IF NOT EXISTS is_bead BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS carat_max NUMERIC(6,3),
ADD COLUMN IF NOT EXISTS price_max NUMERIC(12,2);

-- Update indexes if needed (though ranges might be queried differently)
CREATE INDEX IF NOT EXISTS idx_diamonds_is_bead ON diamonds(is_bead);
