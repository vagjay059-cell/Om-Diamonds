-- ============================================================
-- Luxury Diamond Ecommerce — Initial Schema
-- ============================================================

-- PROFILES (extends auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id        UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  email     TEXT UNIQUE,
  phone     TEXT,
  is_admin  BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- DIAMONDS
CREATE TABLE IF NOT EXISTS diamonds (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sku                TEXT UNIQUE NOT NULL,
  shape              TEXT NOT NULL,
  carat              NUMERIC(6,3) NOT NULL,
  cut                TEXT,
  color              TEXT,
  clarity            TEXT,
  polish             TEXT,
  symmetry           TEXT,
  fluorescence       TEXT,
  table_pct          NUMERIC(5,2),
  depth_pct          NUMERIC(5,2),
  ratio              NUMERIC(5,2),
  measurements       TEXT,
  lab                TEXT,
  certificate_number TEXT,
  culet              TEXT,
  price              NUMERIC(12,2) NOT NULL,
  is_featured        BOOLEAN DEFAULT false,
  is_available       BOOLEAN DEFAULT true,
  created_at         TIMESTAMPTZ DEFAULT now(),
  updated_at         TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_diamonds_shape     ON diamonds(shape);
CREATE INDEX IF NOT EXISTS idx_diamonds_carat     ON diamonds(carat);
CREATE INDEX IF NOT EXISTS idx_diamonds_price     ON diamonds(price);
CREATE INDEX IF NOT EXISTS idx_diamonds_color     ON diamonds(color);
CREATE INDEX IF NOT EXISTS idx_diamonds_clarity   ON diamonds(clarity);
CREATE INDEX IF NOT EXISTS idx_diamonds_lab       ON diamonds(lab);
CREATE INDEX IF NOT EXISTS idx_diamonds_available ON diamonds(is_available);
CREATE INDEX IF NOT EXISTS idx_diamonds_featured  ON diamonds(is_featured);

-- DIAMOND IMAGES
CREATE TABLE IF NOT EXISTS diamond_images (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  diamond_id   UUID REFERENCES diamonds(id) ON DELETE CASCADE,
  storage_path TEXT NOT NULL,
  sort_order   INT  DEFAULT 0,
  is_primary   BOOLEAN DEFAULT false,
  created_at   TIMESTAMPTZ DEFAULT now()
);

-- DIAMOND VIDEOS
CREATE TABLE IF NOT EXISTS diamond_videos (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  diamond_id   UUID REFERENCES diamonds(id) ON DELETE CASCADE,
  storage_path TEXT NOT NULL,
  created_at   TIMESTAMPTZ DEFAULT now()
);

-- CERTIFICATES
CREATE TABLE IF NOT EXISTS certificates (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  diamond_id         UUID UNIQUE REFERENCES diamonds(id) ON DELETE CASCADE,
  lab                TEXT,
  certificate_number TEXT,
  storage_path       TEXT,
  report_url         TEXT,
  created_at         TIMESTAMPTZ DEFAULT now()
);

-- ORDERS
CREATE TABLE IF NOT EXISTS orders (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id          UUID REFERENCES profiles(id),
  status           TEXT DEFAULT 'pending',
  total_amount     NUMERIC(12,2),
  shipping_address JSONB,
  payment_status   TEXT DEFAULT 'unpaid',
  payment_intent_id TEXT,
  created_at       TIMESTAMPTZ DEFAULT now(),
  updated_at       TIMESTAMPTZ DEFAULT now()
);

-- ORDER ITEMS
CREATE TABLE IF NOT EXISTS order_items (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id            UUID REFERENCES orders(id) ON DELETE CASCADE,
  diamond_id          UUID REFERENCES diamonds(id),
  price_at_purchase   NUMERIC(12,2),
  created_at          TIMESTAMPTZ DEFAULT now()
);

-- WISHLIST
CREATE TABLE IF NOT EXISTS wishlist (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID REFERENCES profiles(id) ON DELETE CASCADE,
  diamond_id UUID REFERENCES diamonds(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(user_id, diamond_id)
);

-- COMPARISONS
CREATE TABLE IF NOT EXISTS comparisons (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID REFERENCES profiles(id),
  diamond_ids UUID[] NOT NULL,
  share_token TEXT UNIQUE DEFAULT substr(md5(random()::text), 0, 16),
  created_at  TIMESTAMPTZ DEFAULT now()
);

-- REVIEWS
CREATE TABLE IF NOT EXISTS reviews (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID REFERENCES profiles(id),
  order_id     UUID REFERENCES orders(id),
  rating       INT CHECK (rating BETWEEN 1 AND 5),
  title        TEXT,
  body         TEXT,
  is_published BOOLEAN DEFAULT false,
  created_at   TIMESTAMPTZ DEFAULT now()
);

-- HOMEPAGE CONTENT
CREATE TABLE IF NOT EXISTS homepage_content (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  hero_headline     TEXT,
  hero_subheadline  TEXT,
  hero_video_url    TEXT,
  hero_cta_text     TEXT,
  announcement_text TEXT,
  updated_at        TIMESTAMPTZ DEFAULT now()
);

-- Insert default row
INSERT INTO homepage_content (hero_headline, hero_subheadline, hero_cta_text, announcement_text)
VALUES (
  'Discover Your Perfect Diamond',
  'Ethically sourced, GIA & IGI certified loose diamonds with complete transparency.',
  'Start With a Diamond',
  'Free Shipping  ·  Free Returns  ·  Lifetime Warranty'
) ON CONFLICT DO NOTHING;

-- EDUCATION ARTICLES
CREATE TABLE IF NOT EXISTS education_articles (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug             TEXT UNIQUE NOT NULL,
  title            TEXT NOT NULL,
  body             TEXT,
  meta_description TEXT,
  is_published     BOOLEAN DEFAULT true,
  created_at       TIMESTAMPTZ DEFAULT now(),
  updated_at       TIMESTAMPTZ DEFAULT now()
);

-- Seed education articles
INSERT INTO education_articles (slug, title, meta_description) VALUES
  ('4cs',           'Understanding the 4Cs',            'Learn about Cut, Color, Clarity and Carat weight.'),
  ('shapes',        'Diamond Shapes Guide',              'Explore all diamond shapes from round to marquise.'),
  ('buying-guide',  'Diamond Buying Guide for Beginners','Your complete guide to buying a loose diamond online.'),
  ('certification', 'GIA vs IGI Certification Guide',   'Understand the difference between GIA and IGI certified diamonds.')
ON CONFLICT DO NOTHING;

-- ============================================================
-- RLS POLICIES
-- ============================================================

ALTER TABLE profiles      ENABLE ROW LEVEL SECURITY;
ALTER TABLE wishlist       ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders         ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items    ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews        ENABLE ROW LEVEL SECURITY;
ALTER TABLE diamonds       ENABLE ROW LEVEL SECURITY;
ALTER TABLE diamond_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE diamond_videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE certificates   ENABLE ROW LEVEL SECURITY;

-- Public read on diamonds, images, videos, certs
CREATE POLICY "Public diamonds read"      ON diamonds       FOR SELECT USING (true);
CREATE POLICY "Public images read"        ON diamond_images FOR SELECT USING (true);
CREATE POLICY "Public videos read"        ON diamond_videos FOR SELECT USING (true);
CREATE POLICY "Public certs read"         ON certificates   FOR SELECT USING (true);
CREATE POLICY "Public education read"     ON education_articles FOR SELECT USING (is_published = true);
CREATE POLICY "Public homepage read"      ON homepage_content FOR SELECT USING (true);
CREATE POLICY "Public reviews read"       ON reviews        FOR SELECT USING (is_published = true);

-- User self-access
CREATE POLICY "User reads own profile"    ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "User updates own profile"  ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "User reads own wishlist"   ON wishlist FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "User manages own wishlist" ON wishlist FOR ALL   USING (auth.uid() = user_id);
CREATE POLICY "User reads own orders"     ON orders   FOR SELECT USING (auth.uid() = user_id);
