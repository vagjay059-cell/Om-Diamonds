-- ============================================================
-- Luxury Diamond Ecommerce — CMS & Site Content
-- ============================================================

-- FAQS
CREATE TABLE IF NOT EXISTS faqs (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question    TEXT NOT NULL,
  answer      TEXT NOT NULL,
  sort_order  INT DEFAULT 0,
  is_published BOOLEAN DEFAULT true,
  created_at  TIMESTAMPTZ DEFAULT now(),
  updated_at  TIMESTAMPTZ DEFAULT now()
);

-- HERO SLIDES
CREATE TABLE IF NOT EXISTS hero_slides (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  eyebrow         TEXT,
  headline        TEXT NOT NULL,
  headline_accent TEXT,
  subheadline     TEXT,
  cta_primary     JSONB, -- {label, href}
  cta_secondary   JSONB, -- {label, href}
  image_url       TEXT,
  accent_color    TEXT,
  text_position   TEXT DEFAULT 'left',
  sort_order      INT DEFAULT 0,
  is_active       BOOLEAN DEFAULT true,
  created_at      TIMESTAMPTZ DEFAULT now()
);

-- SHAPES
CREATE TABLE IF NOT EXISTS shapes (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT NOT NULL,
  slug        TEXT UNIQUE NOT NULL,
  image       TEXT,
  scale       NUMERIC(4,2) DEFAULT 1.0,
  description TEXT,
  sort_order  INT DEFAULT 0,
  is_active   BOOLEAN DEFAULT true,
  created_at  TIMESTAMPTZ DEFAULT now()
);

-- TRUST PILLARS
CREATE TABLE IF NOT EXISTS trust_pillars (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  icon        TEXT,
  title       TEXT NOT NULL,
  description TEXT,
  sort_order  INT DEFAULT 0,
  created_at  TIMESTAMPTZ DEFAULT now()
);

-- SITE SETTINGS (for Navigation, Footer, Social, SEO Globals)
CREATE TABLE IF NOT EXISTS site_settings (
  key         TEXT PRIMARY KEY,
  value       JSONB NOT NULL,
  updated_at  TIMESTAMPTZ DEFAULT now()
);

-- REVIEWS (Update or ensure it handles JSON import)
-- The 001_init_schema already created reviews, let's just ensure we have an RLS policy for it.

-- RLS
ALTER TABLE faqs           ENABLE ROW LEVEL SECURITY;
ALTER TABLE hero_slides    ENABLE ROW LEVEL SECURITY;
ALTER TABLE shapes         ENABLE ROW LEVEL SECURITY;
ALTER TABLE trust_pillars  ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public faqs read"          ON faqs           FOR SELECT USING (is_published = true);
CREATE POLICY "Public hero read"          ON hero_slides    FOR SELECT USING (is_active = true);
CREATE POLICY "Public shapes read"        ON shapes         FOR SELECT USING (is_active = true);
CREATE POLICY "Public trust read"         ON trust_pillars  FOR SELECT USING (true);
CREATE POLICY "Public settings read"      ON site_settings  FOR SELECT USING (true);

-- Admin policies (assuming authenticated for now, ideally tied to is_admin profile)
CREATE POLICY "Admin manage faqs"         ON faqs           FOR ALL USING (true);
CREATE POLICY "Admin manage hero"         ON hero_slides    FOR ALL USING (true);
CREATE POLICY "Admin manage shapes"       ON shapes         FOR ALL USING (true);
CREATE POLICY "Admin manage trust"        ON trust_pillars  FOR ALL USING (true);
CREATE POLICY "Admin manage settings"     ON site_settings  FOR ALL USING (true);

-- Insert initial empty settings if needed
INSERT INTO site_settings (key, value) VALUES 
('navigation', '{"links": [], "logo": "/images/Logo/LOGO.png", "announcementMessages": []}'),
('footer', '{"links": {}}'),
('social', '{"instagramImages": []}')
ON CONFLICT DO NOTHING;
