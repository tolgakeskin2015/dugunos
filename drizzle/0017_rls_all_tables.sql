-- Tüm uygulama tablolarında satır düzeyi güvenlik (RLS) açık olsun.
-- Uygulama veritabanına tablo sahibi "postgres" rolüyle bağlanır (RLS'yi aşar), bu yüzden çalışan özellikler etkilenmez.
-- Supabase'in herkese açık Data API'si (anon / authenticated rolleri) ise politika olmadığı için hiçbir satır göremez.
-- Yeni tablolarda Supabase'in "otomatik RLS" ayarına güvenmek yerine bu adım her ortamda aynı sonucu verir; tekrar çalıştırılabilir.
DO $$
DECLARE t record;
BEGIN
  FOR t IN
    SELECT c.relname FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE n.nspname = 'public' AND c.relkind = 'r' AND NOT c.relrowsecurity
  LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t.relname);
  END LOOP;
END $$;
