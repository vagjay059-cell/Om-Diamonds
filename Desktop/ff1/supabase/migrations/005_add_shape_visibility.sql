-- Add missing columns to shapes table for homepage visibility, SEO, and banners
-- Use DO block to safely add columns if they don't exist

DO $$ 
BEGIN 
    -- 1. Homepage visibility
    IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='shapes' AND COLUMN_NAME='show_on_homepage') THEN
        ALTER TABLE shapes ADD COLUMN show_on_homepage BOOLEAN DEFAULT FALSE;
    END IF;

    -- 2. SEO Title
    IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='shapes' AND COLUMN_NAME='meta_title') THEN
        ALTER TABLE shapes ADD COLUMN meta_title TEXT;
    END IF;

    -- 3. SEO Description
    IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='shapes' AND COLUMN_NAME='meta_description') THEN
        ALTER TABLE shapes ADD COLUMN meta_description TEXT;
    END IF;

    -- 4. Hero Title
    IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='shapes' AND COLUMN_NAME='hero_title') THEN
        ALTER TABLE shapes ADD COLUMN hero_title TEXT;
    END IF;

    -- 5. Hero Description
    IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='shapes' AND COLUMN_NAME='hero_description') THEN
        ALTER TABLE shapes ADD COLUMN hero_description TEXT;
    END IF;

    -- 6. Banner Image
    IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME='shapes' AND COLUMN_NAME='banner_image') THEN
        ALTER TABLE shapes ADD COLUMN banner_image TEXT;
    END IF;

END $$;

-- Update existing shapes to show on homepage by default if you prefer
-- UPDATE shapes SET show_on_homepage = TRUE WHERE show_on_homepage IS NULL;
