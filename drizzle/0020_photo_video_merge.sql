-- "Fotoğrafçı" ve "Video çekimi" alt kategorileri tek "Fotoğraf & Video" kategorisinde birleşir.
-- Kayıtlar ana kategoriye taşınır; eski iki satır silinmez, pasifleştirilir. Boş veritabanında hiçbir şey yapmaz.
DO $$
DECLARE
  target uuid := (SELECT id FROM categories WHERE slug = 'fotograf-ve-video');
  olds uuid[] := ARRAY(SELECT id FROM categories WHERE slug IN ('fotografci', 'video-cekimi'));
BEGIN
  IF target IS NULL OR cardinality(olds) = 0 THEN
    RETURN;
  END IF;

  INSERT INTO business_categories (business_id, category_id)
    SELECT DISTINCT business_id, target FROM business_categories WHERE category_id = ANY(olds)
    ON CONFLICT DO NOTHING;
  DELETE FROM business_categories WHERE category_id = ANY(olds);

  UPDATE businesses SET primary_category_id = target WHERE primary_category_id = ANY(olds);
  UPDATE services SET category_id = target WHERE category_id = ANY(olds);
  UPDATE products SET category_id = target WHERE category_id = ANY(olds);
  UPDATE package_items SET category_id = target WHERE category_id = ANY(olds);
  UPDATE request_items SET category_id = target WHERE category_id = ANY(olds);
  UPDATE wedding_tasks SET category_id = target WHERE category_id = ANY(olds);
  UPDATE vendor_invites SET category_id = target WHERE category_id = ANY(olds);

  -- Yöneticinin yazdığı yerel metinler yeni adrese taşınır (yeni adreste metin yoksa)
  UPDATE seo_texts t SET path = regexp_replace(t.path, '/(fotografci|video-cekimi)$', '/fotograf-ve-video')
    WHERE t.path ~ '/(fotografci|video-cekimi)$'
      AND NOT EXISTS (SELECT 1 FROM seo_texts x WHERE x.path = regexp_replace(t.path, '/(fotografci|video-cekimi)$', '/fotograf-ve-video'))
      AND NOT (t.path ~ '/video-cekimi$' AND EXISTS (SELECT 1 FROM seo_texts x WHERE x.path = regexp_replace(t.path, '/video-cekimi$', '/fotografci')));

  UPDATE categories SET is_active = false WHERE id = ANY(olds);
END $$;
