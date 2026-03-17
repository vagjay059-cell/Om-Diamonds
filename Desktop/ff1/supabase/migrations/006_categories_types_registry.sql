-- ============================================================
-- Migration: Categories, Types, Tags, and URL Registry
-- ============================================================

-- DIAMOND CATEGORIES
CREATE TABLE IF NOT EXISTS diamond_categories (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name             TEXT NOT NULL,
  slug             TEXT UNIQUE NOT NULL,
  is_enabled       BOOLEAN DEFAULT true,
  meta_title       TEXT,
  meta_description TEXT,
  hero_title       TEXT,
  hero_description TEXT,
  banner_image     TEXT,
  created_at       TIMESTAMPTZ DEFAULT now(),
  updated_at       TIMESTAMPTZ DEFAULT now()
);

-- DIAMOND TYPES
CREATE TABLE IF NOT EXISTS diamond_types (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name             TEXT NOT NULL,
  slug             TEXT UNIQUE NOT NULL,
  is_enabled       BOOLEAN DEFAULT true,
  meta_title       TEXT,
  meta_description TEXT,
  hero_title       TEXT,
  hero_description TEXT,
  banner_image     TEXT,
  created_at       TIMESTAMPTZ DEFAULT now(),
  updated_at       TIMESTAMPTZ DEFAULT now()
);

-- DIAMOND TAGS
CREATE TABLE IF NOT EXISTS diamond_tags (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name             TEXT NOT NULL,
  slug             TEXT UNIQUE NOT NULL,
  description      TEXT,
  meta_title       TEXT,
  meta_description TEXT,
  created_at       TIMESTAMPTZ DEFAULT now(),
  updated_at       TIMESTAMPTZ DEFAULT now()
);

-- URL REGISTRY
CREATE TABLE IF NOT EXISTS url_registry (
  slug             TEXT PRIMARY KEY,
  type             TEXT NOT NULL, -- product, category, tag, etc.
  entity_id        TEXT,          -- UUID or identifier
  meta             JSONB DEFAULT '{}'::jsonb,
  status           TEXT DEFAULT 'active',
  redirect_target  TEXT,
  seo_title        TEXT,
  seo_description  TEXT,
  is_modified      BOOLEAN DEFAULT false,
  created_at       TIMESTAMPTZ DEFAULT now(),
  updated_at       TIMESTAMPTZ DEFAULT now()
);

-- RLS
ALTER TABLE diamond_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE diamond_types      ENABLE ROW LEVEL SECURITY;
ALTER TABLE diamond_tags       ENABLE ROW LEVEL SECURITY;
ALTER TABLE url_registry       ENABLE ROW LEVEL SECURITY;

-- Public READ policies
CREATE POLICY "Public diamond_categories read" ON diamond_categories FOR SELECT USING (is_enabled = true);
CREATE POLICY "Public diamond_types read"      ON diamond_types      FOR SELECT USING (is_enabled = true);
CREATE POLICY "Public diamond_tags read"       ON diamond_tags       FOR SELECT USING (true);
CREATE POLICY "Public url_registry read"       ON url_registry       FOR SELECT USING (true);

-- Admin ALL policies (Service Role / Admin Client will bypass or use these)
CREATE POLICY "Admin manage diamond_categories" ON diamond_categories FOR ALL USING (true);
CREATE POLICY "Admin manage diamond_types"      ON diamond_types      FOR ALL USING (true);
CREATE POLICY "Admin manage diamond_tags"       ON diamond_tags       FOR ALL USING (true);
CREATE POLICY "Admin manage url_registry"       ON url_registry       FOR ALL USING (true);

-- Indices for performance
CREATE INDEX IF NOT EXISTS idx_dc_slug ON diamond_categories(slug);
CREATE INDEX IF NOT EXISTS idx_dt_slug ON diamond_types(slug);
CREATE INDEX IF NOT EXISTS idx_dtag_slug ON diamond_tags(slug);
CREATE INDEX IF NOT EXISTS idx_ur_entity ON url_registry(entity_id);
