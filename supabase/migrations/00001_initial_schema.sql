-- ============================================================================
-- ANKAFORGE — VERITABANI ŞEMASI (DATABASE SCHEMA)
-- Versiyon: 1.0.0
-- Açklama: Tüm çekirdek tabloları, ENUM tiplerini, RLS politikalarını,
--           indeksleri ve auth.users tetikleyicisini içerir.
-- Kullanım: Bu scripti Supabase SQL Editor'e KES-YAPIŞTIR yapıp çalıştırın.
-- ============================================================================

-- ────────────────────────────────────────────────────────────────────────────
-- 0. UZANTILAR (EXTENSIONS) — Supabase'de varsayılan gelir ama garanti alalım
-- ────────────────────────────────────────────────────────────────────────────
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ────────────────────────────────────────────────────────────────────────────
-- 1. ENUM TİPLERİ (CUSTOM TYPES)
-- ────────────────────────────────────────────────────────────────────────────

-- Kullanıcı rolleri: Sadece 'user' veya 'superadmin' olabilir.
DO $$ BEGIN
  CREATE TYPE public.user_role AS ENUM ('user', 'superadmin');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

-- Sipariş durumları: Ödeme alındı → Printify'a gönderildi → Kargolandı
DO $$ BEGIN
  CREATE TYPE public.order_status AS ENUM ('pending', 'paid', 'processing', 'shipped', 'cancelled', 'refunded');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

-- ────────────────────────────────────────────────────────────────────────────
-- 2. TABLOLAR (TABLES)
-- ────────────────────────────────────────────────────────────────────────────

-- ─── 2.1 USERS ─────────────────────────────────────────────────────────────
-- auth.users ile 1:1 ilişki. Auth sign-up trigger'ı otomatik insert eder.
-- ────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.users (
  id            UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email         TEXT NOT NULL UNIQUE,
  role          public.user_role NOT NULL DEFAULT 'user',
  free_credits  INTEGER NOT NULL DEFAULT 2
    CONSTRAINT free_credits_non_negative CHECK (free_credits >= 0),
  avatar_url    TEXT,
  full_name     TEXT,
  is_banned     BOOLEAN NOT NULL DEFAULT FALSE,
  banned_reason TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.users IS 'AnkaForge kullanıcı profilleri — auth.users ile 1:1 eşleşme';
COMMENT ON COLUMN public.users.free_credits IS 'Anonim/yeni kullanıcıya verilen ücretsiz AI tasarım hakkı (varsayılan: 2)';
COMMENT ON COLUMN public.users.role IS 'user = standart, superadmin = God Mode erişimi';
COMMENT ON COLUMN public.users.is_banned IS 'Trol Kalkanı: true ise tüm API istekleri 403 ile reddedilir';

-- ─── 2.2 DESIGNS ───────────────────────────────────────────────────────────
-- Üretilen her AI görselinin kaydı. Pipeline'ın her aşamasının URL'si tutulur.
-- ────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.designs (
  id                 UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id            UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  prompt             TEXT NOT NULL,
  category           TEXT NOT NULL,  -- 'pets', 'gaming', 'couples', vs.
  style              TEXT NOT NULL,  -- 'cyberpunk', 'minimalist', 'watercolor', vs.
  -- Pipeline URL'leri (her aşamada güncellenir)
  raw_image_url      TEXT,           -- DALL-E 3 ham çıktısı (beyaz arka planlı)
  clean_image_url    TEXT,           -- Remove.bg sonrası şeffaf PNG
  printify_ready_url TEXT,           -- Upscaler sonrası 4000x4000 / 300 DPI nihai PNG
  -- Supabase Storage path (kalıcı depolama)
  storage_path       TEXT,           -- Bucket içindeki dosya yolu
  -- Durum & meta
  is_favorite        BOOLEAN NOT NULL DEFAULT FALSE,
  generation_time_ms INTEGER,        -- Pipeline toplam süresi (performans metriği)
  created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.designs IS 'AI Pipeline ile üretilen tüm tasarımlar';
COMMENT ON COLUMN public.designs.printify_ready_url IS 'Baskıya hazır nihai PNG — 4000x4000 px, 300 DPI, şeffaf arka plan';
COMMENT ON COLUMN public.designs.generation_time_ms IS 'Toplam pipeline süresi (ms) — Admin analytics için';

-- ─── 2.3 ORDERS ────────────────────────────────────────────────────────────
-- Stripe → Printify otonom zincirinin merkez tablosu.
-- stripe_session_id UNIQUE = Idempotency Kalkanı (çift sipariş koruması)
-- ────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.orders (
  id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id             UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  design_id           UUID NOT NULL REFERENCES public.designs(id) ON DELETE RESTRICT,
  -- Stripe verileri
  stripe_session_id   TEXT UNIQUE,     -- Idempotency key: Aynı webhook 2 kez gelirse çift sipariş engellenir
  stripe_payment_intent TEXT,
  -- Printify verileri
  printify_order_id   TEXT,            -- Printify tarafından atanan sipariş numarası
  printify_status     TEXT,            -- Printify'ın kendi iç durumu (raw)
  tracking_number     TEXT,            -- Kargo takip numarası
  tracking_url        TEXT,            -- Kargo takip linki
  -- Ürün detayları
  product_variant_id  TEXT,            -- Printify variant ID (beden + renk kombinasyonu)
  product_size        TEXT,            -- S, M, L, XL
  product_color       TEXT,            -- black, white, navy
  -- Teslimat
  shipping_name       TEXT,
  shipping_address    JSONB,           -- { line1, line2, city, state, zip, country }
  -- Finansal
  total_price         DECIMAL(10, 2) NOT NULL,
  currency            TEXT NOT NULL DEFAULT 'usd',
  production_cost     DECIMAL(10, 2), -- Printify + API maliyetleri (admin net kâr hesabı)
  -- Durum makinesi
  status              public.order_status NOT NULL DEFAULT 'pending',
  -- Chargeback kalkanı
  tos_accepted        BOOLEAN NOT NULL DEFAULT FALSE,
  tos_accepted_at     TIMESTAMPTZ,
  -- Zaman damgaları
  paid_at             TIMESTAMPTZ,
  shipped_at          TIMESTAMPTZ,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.orders IS 'Stripe ödeme → Printify üretim otonom sipariş zinciri';
COMMENT ON COLUMN public.orders.stripe_session_id IS 'UNIQUE constraint = Idempotency kalkanı. Aynı webhook çift sipariş yaratamaz.';
COMMENT ON COLUMN public.orders.tos_accepted IS 'Chargeback kalkanı: Kullanıcı iade olmadığını kabul etti mi?';

-- ─── 2.4 ADMIN_ANALYTICS ──────────────────────────────────────────────────
-- Super Admin dashboard'a veri besleyen olay (event) tablosu.
-- Kategori dönüşüm oranları, buton tıklamaları, sepet terk oranları.
-- ────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.admin_analytics (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_type  TEXT NOT NULL,        -- 'page_view', 'design_generated', 'checkout_started', 'purchase_completed', 'cart_abandoned'
  user_id     UUID REFERENCES public.users(id) ON DELETE SET NULL,
  session_id  TEXT,                  -- Anonim kullanıcı takibi (fingerprint/cookie)
  category    TEXT,                  -- '/pets', '/gaming' vs. — dönüşüm karşılaştırması
  metadata    JSONB DEFAULT '{}',   -- Esnek veri: { button_id, referrer, device_type, ip_address, ... }
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.admin_analytics IS 'God Mode dashboard — tüm kullanıcı davranış metrikleri';
COMMENT ON COLUMN public.admin_analytics.metadata IS 'Esnek JSONB: her event tipine özel ek veri taşır';

-- ─── 2.5 IP_BLACKLIST ──────────────────────────────────────────────────────
-- Trol Kalkanı: Banlanan IP adresleri ve parmak izleri
-- ────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.ip_blacklist (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ip_address      TEXT,
  fingerprint     TEXT,
  reason          TEXT NOT NULL DEFAULT 'rate_limit_abuse',
  blocked_by      UUID REFERENCES public.users(id) ON DELETE SET NULL,  -- Admin kim banladı
  is_active       BOOLEAN NOT NULL DEFAULT TRUE,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at      TIMESTAMPTZ  -- NULL = kalıcı ban
);

COMMENT ON TABLE public.ip_blacklist IS 'Trol Kalkanı — yasaklanan IP ve tarayıcı parmak izleri';

-- ────────────────────────────────────────────────────────────────────────────
-- 3. İNDEKSLER (INDEXES) — Performans hedefi: TTFB < 200ms
-- ────────────────────────────────────────────────────────────────────────────

-- Users
CREATE INDEX IF NOT EXISTS idx_users_email ON public.users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON public.users(role);

-- Designs
CREATE INDEX IF NOT EXISTS idx_designs_user_id ON public.designs(user_id);
CREATE INDEX IF NOT EXISTS idx_designs_category ON public.designs(category);
CREATE INDEX IF NOT EXISTS idx_designs_created_at ON public.designs(created_at DESC);

-- Orders
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON public.orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_design_id ON public.orders(design_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON public.orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_stripe_session ON public.orders(stripe_session_id);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON public.orders(created_at DESC);

-- Admin Analytics
CREATE INDEX IF NOT EXISTS idx_analytics_event_type ON public.admin_analytics(event_type);
CREATE INDEX IF NOT EXISTS idx_analytics_user_id ON public.admin_analytics(user_id);
CREATE INDEX IF NOT EXISTS idx_analytics_category ON public.admin_analytics(category);
CREATE INDEX IF NOT EXISTS idx_analytics_created_at ON public.admin_analytics(created_at DESC);

-- IP Blacklist
CREATE INDEX IF NOT EXISTS idx_blacklist_ip ON public.ip_blacklist(ip_address) WHERE is_active = TRUE;
CREATE INDEX IF NOT EXISTS idx_blacklist_fingerprint ON public.ip_blacklist(fingerprint) WHERE is_active = TRUE;

-- ────────────────────────────────────────────────────────────────────────────
-- 4. ROW LEVEL SECURITY (RLS) — Veri İzolasyonu Kalkanı
-- ────────────────────────────────────────────────────────────────────────────

-- ─── 4.0 HEPSİNDE RLS AKTİF ET ────────────────────────────────────────────
ALTER TABLE public.users            ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.designs          ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders           ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_analytics  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ip_blacklist     ENABLE ROW LEVEL SECURITY;

-- ─── 4.1 YARDIMCI FONKSİYON: Mevcut kullanıcının rolünü döndür ─────────
CREATE OR REPLACE FUNCTION public.get_user_role()
RETURNS public.user_role
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT role FROM public.users WHERE id = auth.uid();
$$;

COMMENT ON FUNCTION public.get_user_role() IS 'RLS policy helper: Oturumdaki kullanıcının rolünü döndürür';

-- ─── 4.2 USERS TABLOSU RLS POLİTİKALARI ───────────────────────────────────

-- Kullanıcı kendi profilini okuyabilir
CREATE POLICY "users_select_own"
  ON public.users FOR SELECT
  TO authenticated
  USING (id = auth.uid());

-- Kullanıcı kendi profilini güncelleyebilir (role hariç — güvenlik)
CREATE POLICY "users_update_own"
  ON public.users FOR UPDATE
  TO authenticated
  USING (id = auth.uid())
  WITH CHECK (
    id = auth.uid()
    AND role = (SELECT role FROM public.users WHERE id = auth.uid())  -- Role değiştiremez!
  );

-- SuperAdmin: Tüm kullanıcıları görebilir
CREATE POLICY "users_superadmin_select"
  ON public.users FOR SELECT
  TO authenticated
  USING (public.get_user_role() = 'superadmin');

-- SuperAdmin: Tüm kullanıcıları güncelleyebilir (ban, role değişikliği vb.)
CREATE POLICY "users_superadmin_update"
  ON public.users FOR UPDATE
  TO authenticated
  USING (public.get_user_role() = 'superadmin');

-- SuperAdmin: Kullanıcı silebilir
CREATE POLICY "users_superadmin_delete"
  ON public.users FOR DELETE
  TO authenticated
  USING (public.get_user_role() = 'superadmin');

-- ─── 4.3 DESIGNS TABLOSU RLS POLİTİKALARI ─────────────────────────────────

-- Kullanıcı sadece kendi tasarımlarını görebilir
CREATE POLICY "designs_select_own"
  ON public.designs FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

-- Kullanıcı yeni tasarım oluşturabilir (user_id kendisi olmalı)
CREATE POLICY "designs_insert_own"
  ON public.designs FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

-- Kullanıcı kendi tasarımını güncelleyebilir (favori işaretleme vb.)
CREATE POLICY "designs_update_own"
  ON public.designs FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- SuperAdmin: Tüm tasarımları görebilir
CREATE POLICY "designs_superadmin_select"
  ON public.designs FOR SELECT
  TO authenticated
  USING (public.get_user_role() = 'superadmin');

-- SuperAdmin: Tüm tasarımları güncelleyebilir/silebilir
CREATE POLICY "designs_superadmin_update"
  ON public.designs FOR UPDATE
  TO authenticated
  USING (public.get_user_role() = 'superadmin');

CREATE POLICY "designs_superadmin_delete"
  ON public.designs FOR DELETE
  TO authenticated
  USING (public.get_user_role() = 'superadmin');

-- ─── 4.4 ORDERS TABLOSU RLS POLİTİKALARI ──────────────────────────────────

-- Kullanıcı sadece kendi siparişlerini görebilir
CREATE POLICY "orders_select_own"
  ON public.orders FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

-- Kullanıcı sipariş oluşturabilir (checkout akışı)
CREATE POLICY "orders_insert_own"
  ON public.orders FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

-- Kullanıcı kendi siparişini güncelleyebilir (tos_accepted vb.)
CREATE POLICY "orders_update_own"
  ON public.orders FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- SuperAdmin: Tüm siparişleri görebilir
CREATE POLICY "orders_superadmin_select"
  ON public.orders FOR SELECT
  TO authenticated
  USING (public.get_user_role() = 'superadmin');

-- SuperAdmin: Tüm siparişleri güncelleyebilir (durum değişikliği, manual retry)
CREATE POLICY "orders_superadmin_update"
  ON public.orders FOR UPDATE
  TO authenticated
  USING (public.get_user_role() = 'superadmin');

-- SuperAdmin: Sipariş silebilir
CREATE POLICY "orders_superadmin_delete"
  ON public.orders FOR DELETE
  TO authenticated
  USING (public.get_user_role() = 'superadmin');

-- Service Role (Webhook'lar): Stripe webhook handler sipariş INSERT/UPDATE yapabilmeli
-- Not: service_role key kullanan istemciler RLS'i bypass eder, ek policy gerekmez.

-- ─── 4.5 ADMIN_ANALYTICS TABLOSU RLS POLİTİKALARI ─────────────────────────

-- Authenticated kullanıcılar analitik event ekleyebilir (sayfa görüntüleme vb.)
CREATE POLICY "analytics_insert_authenticated"
  ON public.admin_analytics FOR INSERT
  TO authenticated
  WITH CHECK (TRUE);

-- Anonim kullanıcılar da event ekleyebilir (landing page tracking)
CREATE POLICY "analytics_insert_anon"
  ON public.admin_analytics FOR INSERT
  TO anon
  WITH CHECK (TRUE);

-- Sadece SuperAdmin okuyabilir (God Mode Analytics)
CREATE POLICY "analytics_superadmin_select"
  ON public.admin_analytics FOR SELECT
  TO authenticated
  USING (public.get_user_role() = 'superadmin');

-- SuperAdmin: Analitik verileri yönetebilir
CREATE POLICY "analytics_superadmin_all"
  ON public.admin_analytics FOR ALL
  TO authenticated
  USING (public.get_user_role() = 'superadmin');

-- ─── 4.6 IP_BLACKLIST TABLOSU RLS POLİTİKALARI ────────────────────────────

-- Sadece SuperAdmin görebilir, ekleyebilir, güncelleyebilir
CREATE POLICY "blacklist_superadmin_all"
  ON public.ip_blacklist FOR ALL
  TO authenticated
  USING (public.get_user_role() = 'superadmin');

-- Service Role'ün rate-limiter'dan INSERT yapabilmesi için RLS bypass'ı yeterli

-- ────────────────────────────────────────────────────────────────────────────
-- 5. OTOMATİK TETİKLEYİCİLER (TRIGGERS & FUNCTIONS)
-- ────────────────────────────────────────────────────────────────────────────

-- ─── 5.1 updated_at OTOMATİK GÜNCELLEME ────────────────────────────────────
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- Users tablosunda updated_at trigger'ı
DROP TRIGGER IF EXISTS trigger_users_updated_at ON public.users;
CREATE TRIGGER trigger_users_updated_at
  BEFORE UPDATE ON public.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- Orders tablosunda updated_at trigger'ı
DROP TRIGGER IF EXISTS trigger_orders_updated_at ON public.orders;
CREATE TRIGGER trigger_orders_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- ─── 5.2 AUTH SIGN-UP → USERS TABLOSUNA OTOMATİK INSERT ────────────────────
-- Supabase Auth'da bir kullanıcı kayıt olduğunda (sign up),
-- users tablomuza otomatik olarak role='user', free_credits=2 ile eklenir.
-- ────────────────────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.users (id, email, role, free_credits)
  VALUES (
    NEW.id,
    NEW.email,
    'user',
    2
  )
  ON CONFLICT (id) DO NOTHING;  -- Çift kayıt koruması

  RETURN NEW;
END;
$$;

COMMENT ON FUNCTION public.handle_new_user() IS 'Auth sign-up sonrası users tablosuna otomatik profil oluşturur';

-- Trigger: auth.users INSERT sonrası tetiklenir
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- ────────────────────────────────────────────────────────────────────────────
-- 6. SUPABASE STORAGE BUCKET (Tasarım görselleri için)
-- ────────────────────────────────────────────────────────────────────────────
-- Not: Storage bucket'ları SQL ile oluşturulabilir:
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'designs',
  'designs',
  TRUE,  -- Public URL erişimi (mockup'ta göstermek için)
  52428800,  -- 50MB limit (4000x4000 PNG'ler büyük olabilir)
  ARRAY['image/png', 'image/webp', 'image/jpeg']
)
ON CONFLICT (id) DO NOTHING;

-- Storage RLS: Kullanıcı kendi klasörüne yükleyebilir
CREATE POLICY "designs_storage_insert"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'designs'
    AND (storage.foldername(name))[1] = auth.uid()::TEXT
  );

-- Storage RLS: Herkes okuyabilir (public mockup görüntüleme)
CREATE POLICY "designs_storage_select"
  ON storage.objects FOR SELECT
  TO public
  USING (bucket_id = 'designs');

-- Storage RLS: Kullanıcı kendi dosyasını silebilir
CREATE POLICY "designs_storage_delete"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'designs'
    AND (storage.foldername(name))[1] = auth.uid()::TEXT
  );

-- ────────────────────────────────────────────────────────────────────────────
-- ✅ KURULUM TAMAMLANDI
-- Doğrulama: Supabase Dashboard → Table Editor'de 5 tablo görünmeli:
--   1. users
--   2. designs
--   3. orders
--   4. admin_analytics
--   5. ip_blacklist
-- Authentication → Policies'de tüm RLS kuralları listelenmelidir.
-- ────────────────────────────────────────────────────────────────────────────
