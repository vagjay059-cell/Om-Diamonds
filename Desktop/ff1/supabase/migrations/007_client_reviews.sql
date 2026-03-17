-- ============================================================
-- Luxury Diamond Ecommerce — Client Reviews (Testimonials)
-- ============================================================

CREATE TABLE IF NOT EXISTS client_reviews (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name         TEXT NOT NULL,
  location     TEXT,
  rating       INT CHECK (rating BETWEEN 1 AND 5),
  text         TEXT NOT NULL,
  stone        TEXT,
  sort_order   INT DEFAULT 0,
  is_published BOOLEAN DEFAULT true,
  created_at   TIMESTAMPTZ DEFAULT now(),
  updated_at   TIMESTAMPTZ DEFAULT now()
);

-- RLS
ALTER TABLE client_reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public reviews read" ON client_reviews FOR SELECT USING (is_published = true);
CREATE POLICY "Admin manage reviews" ON client_reviews FOR ALL USING (true);

-- Migration Data from local reviews.json
INSERT INTO client_reviews (name, location, rating, text, stone, sort_order)
VALUES
  ('Sarah M.', 'New York, NY', 5, 'The diamond I received was absolutely breathtaking. The grading report matched perfectly and the entire experience — from browsing to delivery — was seamless and luxurious.', '2.01ct Round, D/VS1', 1),
  ('James K.', 'London, UK', 5, 'I compared dozens of platforms before choosing OM Diamonds. The transparency, the real pricing, and the quality of the stone exceeded every expectation. My fiancée was speechless.', '1.52ct Oval, F/VVS2', 2),
  ('Priya S.', 'San Francisco, CA', 5, 'The GIA certificate matched the stone exactly. Packaging was exquisite. The gemologist I spoke with took 45 minutes to answer all my questions. Real expertise, real care.', '1.20ct Cushion, G/VS2', 3),
  ('Michael R.', 'Austin, TX', 5, 'Found the perfect diamond selection. The search filters made it so easy to find exactly what I was looking for. Highly recommend for any serious buyer.', '1.80ct Radiant, E/VVS1', 4),
  ('Elena V.', 'Paris, France', 5, 'Exceptional quality and service. The diamond is even more beautiful in person than on the site. Shipping was fast, secure, and the presentation was flawless.', '1.15ct Emerald, E/VS1', 5),
  ('David L.', 'Sydney, Australia', 5, 'Great experience buying such a significant piece online. The certification and transparent pricing gave me complete confidence in my investment.', '2.50ct Round, G/VS1', 6),
  ('Sophia T.', 'Toronto, Canada', 5, 'Beautifully crafted and the service was beyond expectation. The diamond''s fire is incredible. Thank you for making this moment so incredibly special.', '1.05ct Pear, F/VVS1', 7)
ON CONFLICT DO NOTHING;
