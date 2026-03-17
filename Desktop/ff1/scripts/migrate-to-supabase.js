const { createClient } = require("@supabase/supabase-js");
const fs = require("fs");
const path = require("path");

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing Supabase credentials in .env.local");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function migrate() {
  console.log("Starting Supabase data migration...");
  
  const dataDir = path.join(__dirname, "..", "data");

  // Helper to read JSON
  const readJson = (file) => {
    const p = path.join(dataDir, file);
    return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, "utf-8")) : null;
  };

  // 1. Migrate Diamonds
  const diamondsData = readJson("diamonds.json");
  if (diamondsData) {
    console.log(`Found ${diamondsData.length} diamonds. Migrating...`);
    for (const d of diamondsData) {
      const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(d.id);
      await supabase.from('diamonds').upsert({
        id: isUUID ? d.id : undefined,
        sku: d.sku,
        shape: d.shape,
        carat: d.carat,
        cut: d.cut,
        color: d.color,
        clarity: d.clarity,
        polish: d.polish,
        symmetry: d.symmetry,
        fluorescence: d.fluorescence,
        price: d.price,
        lab: d.lab,
        certificate_number: d.certificate_number,
        is_featured: d.is_featured,
        is_available: d.is_available,
        created_at: d.created_at || new Date().toISOString()
      }, { onConflict: 'sku' });
    }
    console.log("✓ Diamonds migrated.");
  }

  // 2. Migrate FAQs
  const faqsData = readJson("faqs.json");
  if (faqsData) {
    for (const f of faqsData) {
      await supabase.from('faqs').upsert({
        question: f.question,
        answer: f.answer,
        sort_order: f.sort_order || 0
      });
    }
    console.log("✓ FAQs migrated.");
  }

  // 3. Migrate Hero Slides
  const heroData = readJson("hero.json");
  if (heroData) {
    for (const h of heroData) {
      await supabase.from('hero_slides').upsert({
        eyebrow: h.eyebrow,
        headline: h.headline,
        headline_accent: h.headlineAccent,
        subheadline: h.subheadline,
        cta_primary: h.ctaPrimary,
        cta_secondary: h.ctaSecondary,
        image_url: h.imageUrl,
        accent_color: h.accentColor,
        text_position: h.textPosition,
        sort_order: h.order || 0
      });
    }
    console.log("✓ Hero slides migrated.");
  }

  // 4. Migrate Shapes
  const shapesData = readJson("shapes.json");
  if (shapesData) {
    for (const s of shapesData) {
      await supabase.from('shapes').upsert({
        name: s.name,
        slug: s.slug,
        image: s.image,
        scale: s.scale,
        description: s.description,
        sort_order: s.sort_order || 0
      }, { onConflict: 'slug' });
    }
    console.log("✓ Shapes migrated.");
  }

  // 5. Migrate Trust Pillars
  const trustData = readJson("trust.json");
  if (trustData) {
    for (const t of trustData) {
      await supabase.from('trust_pillars').upsert({
        icon: t.icon,
        title: t.title,
        description: t.description,
        sort_order: t.sort_order || 0
      });
    }
    console.log("✓ Trust pillars migrated.");
  }

  // 6. Migrate Site Settings (JSONB)
  const settingsToMigrate = [
    { key: 'navigation', file: 'navigation.json' },
    { key: 'footer', file: 'footer.json' },
    { key: 'social', file: 'social.json' },
    { key: 'featured_education', file: 'education.json' }
  ];

  for (const s of settingsToMigrate) {
    const val = readJson(s.file);
    if (val) {
      await supabase.from('site_settings').upsert({
        key: s.key,
        value: val,
        updated_at: new Date().toISOString()
      });
      console.log(`✓ Site Setting [${s.key}] migrated.`);
    }
  }

  console.log("✨ All CMS data successfully migrated to Supabase!");
}

migrate().catch(console.error);

