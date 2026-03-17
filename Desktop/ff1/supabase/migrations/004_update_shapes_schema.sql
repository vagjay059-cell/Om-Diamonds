-- Add SEO and Hero fields to shapes table
ALTER TABLE shapes
ADD COLUMN IF NOT EXISTS meta_title TEXT,
ADD COLUMN IF NOT EXISTS meta_description TEXT,
ADD COLUMN IF NOT EXISTS hero_title TEXT,
ADD COLUMN IF NOT EXISTS hero_description TEXT,
ADD COLUMN IF NOT EXISTS banner_image TEXT;

-- Update existing shapes with default hero titles if they don't have them
UPDATE shapes SET hero_title = name || ' Diamonds' WHERE hero_title IS NULL;
UPDATE shapes SET hero_description = 'Discover our exquisite collection of ' || name || ' cut diamonds.' WHERE hero_description IS NULL;
