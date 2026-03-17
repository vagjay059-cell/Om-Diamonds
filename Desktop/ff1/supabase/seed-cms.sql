-- ============================================
-- OM Diamonds — CMS Seed Script
-- Run this in Supabase SQL Editor to create
-- tables and populate with initial data.
-- ============================================

-- ── Hero Slides ──
CREATE TABLE IF NOT EXISTS hero_slides (
  id            TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  eyebrow       TEXT NOT NULL DEFAULT '',
  headline      TEXT NOT NULL DEFAULT '',
  "headlineAccent" TEXT NOT NULL DEFAULT '',
  subheadline   TEXT NOT NULL DEFAULT '',
  "ctaPrimary"  JSONB NOT NULL DEFAULT '{"label":"","href":""}',
  "ctaSecondary" JSONB NOT NULL DEFAULT '{"label":"","href":""}',
  "accentColor" TEXT NOT NULL DEFAULT '#3B77D8',
  "textPosition" TEXT NOT NULL DEFAULT 'left',
  "imageUrl"    TEXT NOT NULL DEFAULT '',
  "order"       INT NOT NULL DEFAULT 0,
  created_at    TIMESTAMPTZ DEFAULT now()
);

INSERT INTO hero_slides (id, eyebrow, headline, "headlineAccent", subheadline, "ctaPrimary", "ctaSecondary", "accentColor", "textPosition", "imageUrl", "order")
VALUES
  ('slide-1', 'GIA · IGI Certified · Ethically Sourced', 'Discover Your', 'Perfect Diamond',
   'Browse thousands of GIA & IGI certified loose diamonds with real-time pricing, lab reports, and lifetime guarantees.',
   '{"label":"Start With a Diamond","href":"/diamonds"}', '{"label":"Learn About Diamonds","href":"/education"}',
   '#3B77D8', 'left', '/images/hero/hero_1.png', 1),
  ('slide-2', 'Exclusive Private Collection', 'Diamonds of', 'Extraordinary Quality',
   'Hand-selected stones graded in the top 1% of quality. Each diamond comes with a full GIA report and personal consultation.',
   '{"label":"View Collection","href":"/diamonds?grade=premium"}', '{"label":"Book Consultation","href":"/contact"}',
   '#1A5FC8', 'right', '/images/hero/hero_2.png', 2),
  ('slide-3', '30-Day Free Returns · Lifetime Warranty', 'Buy With', 'Total Confidence',
   'Every purchase is fully insured, independently certified, and backed by our 30-day no-questions return policy.',
   '{"label":"Shop All Diamonds","href":"/diamonds"}', '{"label":"Our Guarantee","href":"/about"}',
   '#1249A4', 'left', '/images/hero/hero_3.png', 3),
  ('slide-4', 'Rare & One-of-a-Kind Stones', 'Brilliance', 'Elevated Excellence',
   'Explore our curated selection of rare fancy-color and HPHT-treated diamonds, each a singular work of nature.',
   '{"label":"View Rare Diamonds","href":"/diamonds?type=rare"}', '{"label":"Learn More","href":"/education"}',
   '#2563EB', 'right', '/images/hero/hero_4.png', 4),
  ('slide-5', 'For Investors & Collectors', 'Your Collection', 'Begins Here',
   'Whether a safe-haven investment or a personal acquisition — find the diamond that carries the weight of the moment.',
   '{"label":"Start Your Search","href":"/diamonds"}', '{"label":"Education Center","href":"/education"}',
   '#1D4ED8', 'left', '/images/hero/hero_5.png', 5)
ON CONFLICT (id) DO NOTHING;

-- ── FAQs ──
CREATE TABLE IF NOT EXISTS faqs (
  id         TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  question   TEXT NOT NULL DEFAULT '',
  answer     TEXT NOT NULL DEFAULT '',
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

INSERT INTO faqs (id, question, answer, sort_order)
VALUES
  ('faq-1', 'Are your diamonds conflict-free?',
   'Absolutely. We are committed to ethical sourcing. Every diamond we sell is guaranteed conflict-free, adhering to the Kimberley Process and our own rigorous supply chain standards.',
   1),
  ('faq-2', 'How does the 30-day return policy work?',
   'We offer a 30-day, no-questions-asked return policy. If you are not completely satisfied with your purchase, simply contact our team and we will arrange a fully insured return shipment at no cost to you.',
   2),
  ('faq-3', 'Can I inspect the diamond before purchasing?',
   'While we operate primarily online to offer you exceptional value, we provide ultra-high-definition 360-degree videos, GIA/IGI certificates, and detailed specifications for every stone. Our gemologists are also available for live video consultations.',
   3)
ON CONFLICT (id) DO NOTHING;

-- ── Client Reviews ──
CREATE TABLE IF NOT EXISTS client_reviews (
  id         TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  name       TEXT NOT NULL DEFAULT '',
  location   TEXT NOT NULL DEFAULT '',
  rating     INT NOT NULL DEFAULT 5,
  text       TEXT NOT NULL DEFAULT '',
  stone      TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT now()
);

INSERT INTO client_reviews (id, name, location, rating, text, stone)
VALUES
  ('rev-1', 'Sarah M.', 'New York, NY', 5,
   'The diamond I received was absolutely breathtaking. The depth and brilliance are even better in person. Exceptional service from start to finish.',
   '2.01ct Round, D/VS1'),
  ('rev-2', 'David T.', 'London, UK', 5,
   'I was hesitant to buy such a significant item online, but the GIA certification and expert support gave me total confidence. Highly recommended.',
   '1.52ct Oval, E/VVS2'),
  ('rev-3', 'Elena R.', 'Milan, Italy', 5,
   'Beautiful experience. The diamond selection process was seamless and the final stone exceeded my expectations. A truly first-class service.',
   '0.95ct Pear, G/SI1')
ON CONFLICT (id) DO NOTHING;

-- ── Diamond Shapes ──
CREATE TABLE IF NOT EXISTS diamond_shapes (
  id         TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  name       TEXT NOT NULL DEFAULT '',
  slug       TEXT NOT NULL DEFAULT '',
  image      TEXT NOT NULL DEFAULT '',
  scale      NUMERIC(3,2) NOT NULL DEFAULT 1.00,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

INSERT INTO diamond_shapes (id, name, slug, image, scale, sort_order)
VALUES
  ('shape-round',    'Round',    'round',    '/images/shapes/round.png',    0.95, 1),
  ('shape-oval',     'Oval',     'oval',     '/images/shapes/oval.png',     1.15, 2),
  ('shape-emerald',  'Emerald',  'emerald',  '/images/shapes/emerald.png',  1.05, 3),
  ('shape-cushion',  'Cushion',  'cushion',  '/images/shapes/Cushion.png',  1.00, 4),
  ('shape-princess', 'Princess', 'princess', '/images/shapes/princess.png', 1.15, 5),
  ('shape-pear',     'Pear',     'pear',     '/images/shapes/pear.png',     1.10, 6),
  ('shape-radiant',  'Radiant',  'radiant',  '/images/shapes/Radiant.png',  1.10, 7),
  ('shape-asscher',  'Asscher',  'asscher',  '/images/shapes/asscher.png',  1.05, 8),
  ('shape-marquise', 'Marquise', 'marquise', '/images/shapes/marquise.png', 1.25, 9)
ON CONFLICT (id) DO NOTHING;

-- ── Education Posts ──
CREATE TABLE IF NOT EXISTS education_posts (
  id         TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  category   TEXT NOT NULL DEFAULT '',
  title      TEXT NOT NULL DEFAULT '',
  excerpt    TEXT NOT NULL DEFAULT '',
  image      TEXT NOT NULL DEFAULT '',
  link       TEXT NOT NULL DEFAULT '',
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

INSERT INTO education_posts (id, category, title, excerpt, image, link, sort_order)
VALUES
  ('edu-1', 'Buying Guide', 'Understanding the 4Cs: A Comprehensive Journey',
   'The 4Cs — Cut, Color, Clarity, and Carat — are the universal standard for diamond quality. Learn how to prioritize them.',
   '/images/education/4cs-guide.png', '/education/4cs-guide', 1),
  ('edu-2', 'Gemology', 'Natural vs. Lab-Grown Diamonds',
   'Explore the technical differences, environmental impact, and long-term value between natural and lab-grown stones.',
   '/images/education/natural-vs-lab.png', '/education/natural-vs-lab', 2),
  ('edu-3', 'History & Cut', 'The Evolution of Diamond Cuts',
   'From the ancient Point Cut to the modern Brilliant, discover how cutting techniques have evolved to maximize fire and light.',
   '/images/education/diamond-cuts.png', '/education/diamond-cuts', 3)
ON CONFLICT (id) DO NOTHING;

-- ── Trust Pillars ──
CREATE TABLE IF NOT EXISTS trust_pillars (
  id          TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  icon        TEXT NOT NULL DEFAULT 'Award',
  title       TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  sort_order  INT NOT NULL DEFAULT 0,
  created_at  TIMESTAMPTZ DEFAULT now()
);

INSERT INTO trust_pillars (id, icon, title, description, sort_order)
VALUES
  ('trust-1', 'Award', 'GIA & IGI Certified',
   'Every diamond comes with a full grading report from the world''s leading gemological laboratories.', 1),
  ('trust-2', 'Globe', 'Insured Global Shipping',
   'All orders are shipped fully insured via FedEx Priority Overnight at no extra cost.', 2),
  ('trust-3', 'Headphones', 'Expert Support',
   'Speak to a certified gemologist 7 days a week. Real humans, real expertise, real answers.', 3),
  ('trust-4', 'Scale', 'Transparent Pricing',
   'Honest, direct pricing with no middlemen markups. You get the true value of every stone.', 4)
ON CONFLICT (id) DO NOTHING;

-- ── Social Settings ──
CREATE TABLE IF NOT EXISTS social_settings (
  id                TEXT PRIMARY KEY DEFAULT 'singleton',
  "instagramImages" JSONB NOT NULL DEFAULT '[]',
  created_at        TIMESTAMPTZ DEFAULT now()
);

INSERT INTO social_settings (id, "instagramImages")
VALUES (
  'singleton',
  '[
    {"id":1,"src":"/images/social/insta_1.png","alt":"Luxury diamond close-up"},
    {"id":2,"src":"/images/social/insta_2.png","alt":"Loose diamond in luxury presentation"},
    {"id":3,"src":"/images/social/insta_3.png","alt":"Cushion cut diamond"},
    {"id":4,"src":"/images/social/insta_4.png","alt":"Rare blue diamond"},
    {"id":5,"src":"/images/social/insta_5.png","alt":"Luxury jewelry boutique"},
    {"id":6,"src":"/images/social/insta_6.png","alt":"Diamond pendant"}
  ]'
)
ON CONFLICT (id) DO NOTHING;

-- ── Footer Settings ──
CREATE TABLE IF NOT EXISTS footer_settings (
  id         TEXT PRIMARY KEY DEFAULT 'singleton',
  links      JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now()
);

INSERT INTO footer_settings (id, links)
VALUES (
  'singleton',
  '{
    "Diamonds": [
      {"label":"Shop All Diamonds","href":"/diamonds"},
      {"label":"Round Cut","href":"/diamonds?shape=round"},
      {"label":"Oval Cut","href":"/diamonds?shape=oval"},
      {"label":"Emerald Cut","href":"/diamonds?shape=emerald"},
      {"label":"Compare Diamonds","href":"/compare"}
    ],
    "Resources": [
      {"label":"Our Story","href":"/about"},
      {"label":"Diamond Education","href":"/education"},
      {"label":"Connect & Support","href":"/contact"}
    ],
    "Our Commitments": [
      {"label":"Shipping Promise","href":"/shipping"},
      {"label":"Return & Exchange","href":"/returns"},
      {"label":"Terms of Trust","href":"/terms"},
      {"label":"Privacy & Protection","href":"/privacy"}
    ]
  }'
)
ON CONFLICT (id) DO NOTHING;

-- ── Diamonds (Featured Inventory) ──
CREATE TABLE IF NOT EXISTS diamonds (
  id                  TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  sku                 TEXT NOT NULL DEFAULT '',
  title               TEXT,
  shape               TEXT NOT NULL DEFAULT 'round',
  carat               NUMERIC(6,2) NOT NULL DEFAULT 0,
  cut                 TEXT,
  color               TEXT,
  clarity             TEXT,
  polish              TEXT,
  symmetry            TEXT,
  fluorescence        TEXT,
  table_pct           NUMERIC(5,1),
  depth_pct           NUMERIC(5,1),
  ratio               NUMERIC(4,2),
  measurements        TEXT,
  lab                 TEXT,
  certificate_number  TEXT,
  culet               TEXT,
  price               NUMERIC(10,2) NOT NULL DEFAULT 0,
  is_featured         BOOLEAN NOT NULL DEFAULT false,
  is_available        BOOLEAN NOT NULL DEFAULT true,
  created_at          TIMESTAMPTZ DEFAULT now(),
  updated_at          TIMESTAMPTZ DEFAULT now()
);

INSERT INTO diamonds (id, sku, shape, carat, cut, color, clarity, lab, price, is_featured, is_available)
VALUES
  ('d-1', 'RD-1520', 'round',    1.52, 'Excellent', 'E', 'VS1',  'GIA',  8950,  true, true),
  ('d-2', 'OV-2010', 'oval',     2.01, 'Excellent', 'F', 'VVS2', 'IGI', 15400,  true, true),
  ('d-3', 'EM-1780', 'emerald',  1.78, 'Excellent', 'G', 'VS2',  'GIA',  9800,  true, true),
  ('d-4', 'CU-1300', 'cushion',  1.30, 'Excellent', 'D', 'IF',   'GIA', 11200,  true, true),
  ('d-5', 'RA-2250', 'radiant',  2.25, 'Excellent', 'E', 'VVS1', 'GIA', 18900,  true, true),
  ('d-6', 'PE-1100', 'pear',     1.10, 'Excellent', 'F', 'VS1',  'IGI',  6500,  true, true),
  ('d-7', 'PR-1800', 'princess', 1.80, 'Excellent', 'G', 'VVS2', 'GIA', 12400,  true, true),
  ('d-8', 'AS-1450', 'asscher',  1.45, 'Excellent', 'D', 'VS1',  'GIA', 10100,  true, true)
ON CONFLICT (id) DO NOTHING;

-- ── Navigation ──
CREATE TABLE IF NOT EXISTS navigation (
  id    TEXT PRIMARY KEY DEFAULT 'singleton',
  links JSONB NOT NULL DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT now()
);

INSERT INTO navigation (id, links) VALUES ('singleton', '[]')
ON CONFLICT (id) DO NOTHING;
