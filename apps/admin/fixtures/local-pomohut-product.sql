-- LOCAL PREVIEW ONLY — do not apply remotely.
-- Seeds PomoHut so /render/products matches the intended public listing.
-- Production: create the same row via Admin → Products → 保存并发布.

DELETE FROM products;

INSERT INTO products (
  slug,
  name,
  summary,
  cover_image,
  status,
  product_type,
  price_text,
  external_url,
  cta_text,
  featured,
  tags,
  highlights,
  audience,
  faq,
  related_posts,
  seo_title,
  seo_description,
  og_image,
  content_markdoc
) VALUES (
  'pomohut',
  'PomoHut',
  '免费的陪伴式番茄钟，适合 Study With Me 和 Work With Me，带温馨专注场景和可选音乐。',
  NULL,
  'active',
  'software',
  '免费',
  'https://pomohut.com/',
  '访问产品',
  1,
  '[]',
  '[]',
  '[]',
  '[]',
  '[]',
  'PomoHut',
  '免费的陪伴式番茄钟，适合 Study With Me 和 Work With Me，带温馨专注场景和可选音乐。',
  NULL,
  ''
);
