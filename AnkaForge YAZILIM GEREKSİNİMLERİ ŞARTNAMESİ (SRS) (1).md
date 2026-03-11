# **AnkaForge YAZILIM GEREKSİNİMLERİ ŞARTNAMESİ (SRS)**

# 

[**1\. GİRİŞ (INTRODUCTION)	3**](#1.-gi̇ri̇ş-\(introduction\))

[1.1 Projenin Amacı ve Vizyonu (Purpose)	3](#1.1-projenin-amacı-ve-vizyonu-\(purpose\))

[1.2 Kapsam (Scope) Sistemin Kapsadığı Özellikler (In-Scope):	3](#1.2-kapsam-\(scope\)-sistemin-kapsadığı-özellikler-\(in-scope\):)

[1.3 Tanımlar, Terimler ve Kısaltmalar (Glossary)	4](#1.3-tanımlar,-terimler-ve-kısaltmalar-\(glossary\))

[1.4 Referanslar ve Bağlılıklar (Dependencies)	4](#1.4-referanslar-ve-bağlılıklar-\(dependencies\))

[**2\. SİSTEM MİMARİSİ VE TEKNOLOJİ YIĞINI (SYSTEM ARCHITECTURE)	4**](#2.-si̇stem-mi̇mari̇si̇-ve-teknoloji̇-yiğini-\(system-architecture\))

[2.1 Yüksek Seviye Mimari Şeması (High-Level Architecture)	4](#2.1-yüksek-seviye-mimari-şeması-\(high-level-architecture\))

[2.2 Teknoloji Yığını (Tech Stack)	5](#2.2-teknoloji-yığını-\(tech-stack\))

[2.3 Veri Akış Diyagramları (Data Flow Logic)	5](#2.3-veri-akış-diyagramları-\(data-flow-logic\))

[2.4 Veritabanı Şeması (Database Schema \- Çekirdek Tablolar)	6](#2.4-veritabanı-şeması-\(database-schema---çekirdek-tablolar\))

[**3\. KULLANICI ROLLERİ VE ERİŞİM (USER ROLES & AUTHENTICATION)	6**](#3.-kullanici-rolleri̇-ve-eri̇şi̇m-\(user-roles-&-authentication\))

[3.1 Anonim Ziyaretçi (Anonymous User)	6](#3.1-anonim-ziyaretçi-\(anonymous-user\))

[3.2 Doğrulanmış Kullanıcı (Authenticated User / Lead)	7](#3.2-doğrulanmış-kullanıcı-\(authenticated-user-/-lead\))

[3.3 Sistem Yöneticisi (Super Admin \- God Mode)	7](#3.3-sistem-yöneticisi-\(super-admin---god-mode\))

[**4\. YAPAY ZEKA VE İŞLEM BORU HATTI (AI PIPELINE LOGIC)	8**](#4.-yapay-zeka-ve-i̇şlem-boru-hatti-\(ai-pipeline-logic\))

[4.1 Kategori Bazlı Prompt Mühendisliği (Dynamic Prompt Injection)	8](#4.1-kategori-bazlı-prompt-mühendisliği-\(dynamic-prompt-injection\))

[4.3 Görsel Temizleme Fazı (Remove.bg / Photoroom API Entegrasyonu)	8](#4.3-görsel-temizleme-fazı-\(remove.bg-/-photoroom-api-entegrasyonu\))

[4.4 Çözünürlük Yükseltme ve Depolama Fazı (AI Upscaler & Supabase Storage)	9](#4.4-çözünürlük-yükseltme-ve-depolama-fazı-\(ai-upscaler-&-supabase-storage\))

[4.5 Hata Yönetimi (Pipeline Fallback)	9](#4.5-hata-yönetimi-\(pipeline-fallback\))

[**5\. FONKSİYONEL GEREKSİNİMLER (FUNCTIONAL REQUIREMENTS)	9**](#5.-fonksi̇yonel-gereksi̇ni̇mler-\(functional-requirements\))

[5.1 Önyüz (Frontend) İşlevleri ve Kullanıcı Deneyimi	9](#5.1-önyüz-\(frontend\)-i̇şlevleri-ve-kullanıcı-deneyimi)

[● 5.1.1 Dinamik Kategori Odaları (Dynamic Routing):	9](#5.1.1-dinamik-kategori-odaları-\(dynamic-routing\):)

[● 5.1.2 İllüzyon Bekleme Ekranları (Psychological UX & Skeleton Loaders):	10](#5.1.2-i̇llüzyon-bekleme-ekranları-\(psychological-ux-&-skeleton-loaders\):)

[● 5.1.3 Sanal Ürün Giydirme (Live Mockup Generator):	10](#5.1.3-sanal-ürün-giydirme-\(live-mockup-generator\):)

[5.2 Sipariş ve Otomasyon Motoru (Fulfillment)	10](#5.2-sipariş-ve-otomasyon-motoru-\(fulfillment\))

[● 5.2.1 Printify Catalog API Senkronizasyonu:	10](#5.2.1-printify-catalog-api-senkronizasyonu:)

[● 5.2.2 Otonom Sipariş İletimi (Zero-Touch Fulfillment):	10](#5.2.2-otonom-sipariş-i̇letimi-\(zero-touch-fulfillment\):)

[● 5.3.1 Stripe Checkout Oturum Yönetimi:	11](#5.3.1-stripe-checkout-oturum-yönetimi:)

[● 5.3.2 Yasal Onay Kutusu (Chargeback Kalkanı):	11](#5.3.2-yasal-onay-kutusu-\(chargeback-kalkanı\):)

[**6\. HARİCİ SİSTEM VE API ENTEGRASYONLARI (API CONTRACTS)	11**](#6.-hari̇ci̇-si̇stem-ve-api-entegrasyonlari-\(api-contracts\))

[6.1 Kritik API Rotaları (Endpoints) ve Payload Yapıları	11](#6.1-kritik-api-rotaları-\(endpoints\)-ve-payload-yapıları)

[● 6.1.1 Görsel Üretim Rotası: POST /api/ai/generate	11](#6.1.1-görsel-üretim-rotası:-post-/api/ai/generate)

[● 6.1.2 Ödeme Oturumu Başlatma Rotası:	12](#6.1.2-ödeme-oturumu-başlatma-rotası:)

[6.2 Webhook Dinleyicileri (Listeners) ve Asenkron Tetikleyiciler	12](#6.2-webhook-dinleyicileri-\(listeners\)-ve-asenkron-tetikleyiciler)

[● 6.2.1 Stripe Başarılı Ödeme Dinleyicisi:	12](#6.2.1-stripe-başarılı-ödeme-dinleyicisi:)

[6.3 API Limitlendirme (Rate Limiting) ve Kötüye Kullanım Koruması	12](#6.3-api-limitlendirme-\(rate-limiting\)-ve-kötüye-kullanım-koruması)

[**7\. FONKSİYONEL OLMAYAN GEREKSİNİMLER (NON-FUNCTIONAL REQUIREMENTS)	13**](#7.-fonksi̇yonel-olmayan-gereksi̇ni̇mler-\(non-functional-requirements\))

[7.1 Performans Metrikleri (API Yanıt Süreleri ve Yükleme Hızları)	13](#7.1-performans-metrikleri-\(api-yanıt-süreleri-ve-yükleme-hızları\))

[7.2 Güvenlik ve Uyumluluk (Security & Compliance)	13](#7.2-güvenlik-ve-uyumluluk-\(security-&-compliance\))

[● 7.2.1 Telif Hakkı ve NSFW Filtresi (System Prompt Kalkanı):	14](#7.2.1-telif-hakkı-ve-nsfw-filtresi-\(system-prompt-kalkanı\):)

[● 7.2.2 PCI-DSS Uyumluluğu ve Veri İzolasyonu:	14](#7.2.2-pci-dss-uyumluluğu-ve-veri-i̇zolasyonu:)

[● 7.2.3 Veritabanı Güvenliği (Supabase RLS):	14](#7.2.3-veritabanı-güvenliği-\(supabase-rls\):)

[7.3 Ölçeklenebilirlik (Scalability & High Availability)	14](#7.3-ölçeklenebilirlik-\(scalability-&-high-availability\))

[**8\. UÇ DURUMLAR VE HATA YÖNETİMİ (EDGE CASES & EXCEPTION HANDLING)	14**](#8.-uç-durumlar-ve-hata-yöneti̇mi̇-\(edge-cases-&-exception-handling\))

[8.1 Senaryo A: Yapay Zeka (DALL-E / Remove.bg) API Çökmesi veya Zaman Aşımı	15](#8.1-senaryo-a:-yapay-zeka-\(dall-e-/-remove.bg\)-api-çökmesi-veya-zaman-aşımı)

[8.2 Senaryo B: Parası Alınan Ürünün Anlık Stokta Bitmesi (Fulfillment Kapanı)	15](#8.2-senaryo-b:-parası-alınan-ürünün-anlık-stokta-bitmesi-\(fulfillment-kapanı\))

[8.3 Senaryo C: Hayalet Ödeme (Stripe Başarılı, Ancak AnkaForge Sunucusu Çöktü)	15](#8.3-senaryo-c:-hayalet-ödeme-\(stripe-başarılı,-ancak-ankaforge-sunucusu-çöktü\))

[8.4 Senaryo D: Kötü Niyetli Saldırı ve Limit Aşımı (Trol Kalkanı)	16](#8.4-senaryo-d:-kötü-niyetli-saldırı-ve-limit-aşımı-\(trol-kalkanı\))

# **1\. GİRİŞ (INTRODUCTION)** {#1.-gi̇ri̇ş-(introduction)}

## **1.1 Projenin Amacı ve Vizyonu (Purpose)** {#1.1-projenin-amacı-ve-vizyonu-(purpose)}

 AnkaForge, son kullanıcıların hiçbir tasarım yeteneğine veya karmaşık "Prompt" (komut) mühendisliği bilgisine ihtiyaç duymadan, saniyeler içinde benzersiz yapay zeka sanat eserleri oluşturup bu eserleri yüksek kaliteli fiziksel ürünler (tişört vb.) olarak sipariş edebilecekleri tam otonom bir Hizmet Olarak Yazılım (SaaS) ve E-Ticaret hibrit platformudur.

Sistemin temel amacı; DALL-E 3 (üretim), arka plan silme/kalite artırma (işleme), Stripe (tahsilat) ve Printify (üretim/kargo) API'lerini tek bir pürüzsüz akışta birleştirerek insan müdahalesini sıfıra indirmek ve kar marjını maksimize etmektir. Ayrıca, platformun tüm satış, analitik ve operasyonel verilerini tek bir merkezden yönetecek, sadece yetkili kurucuya (Super Admin) açık, yüksek güvenlikli bir komuta merkezi sunmayı hedefler.

## **1.2 Kapsam (Scope)** **Sistemin Kapsadığı Özellikler (In-Scope):** {#1.2-kapsam-(scope)-sistemin-kapsadığı-özellikler-(in-scope):}

* İlgi alanlarına (Evcil Hayvan, Oyuncular vb.) göre ayrılmış, kapalı uçlu ve yönlendirmeli dinamik kullanıcı arayüzleri.  
* Kullanıcı girdilerini (basit kelimeleri) arka planda zengin ve baskıya uygun profesyonel promptlara çeviren "Prompt Enjeksiyon" motoru.  
* Üretilen kare görsellerin (DALL-E 3 çıkışı) arka planlarını otomatik silen ve baskı kalitesi için çözünürlüğü (300 DPI) artıran görüntü işleme boru hattı (Image Pipeline).  
* Sanal ürün giydirme (Live Mockup) modülü.  
* Stripe ödeme altyapısı ve yasal onay mekanizmaları (Chargeback koruması).  
* Printify API üzerinden otonom sipariş yönlendirme ve kargo takip numarası senkronizasyonu.  
* **Super Admin Yönetici Paneli:** Sadece kurucu erişimine açık; anlık satışları, kar marjlarını, dönüşüm oranlarını, buton tıklama/kullanıcı davranış analizlerini izleme ve kullanıcı/sistem limitlerini yönetme arayüzü.

**Sistemin Kapsamadığı Özellikler (Out-of-Scope):**

* Açık uçlu, kuralsız metin kutuları (Kullanıcıların genel amaçlı bir ChatGPT gibi sistemi kullanması engellenmiştir).  
* Telif hakkı içeren (Disney, Marvel vb.) veya uygunsuz (NSFW) görsel üretimi (Sistem bazında filtrelenir).  
* Fiziksel envanter yönetimi veya manuel kargo işlemleri (Tamamen Printify'a devredilmiştir).

## 1.3 Tanımlar, Terimler ve Kısaltmalar (Glossary) {#1.3-tanımlar,-terimler-ve-kısaltmalar-(glossary)}

* **PoD (Print-on-Demand):** Talep üzerine baskı. Ürünlerin sadece sipariş geldikten sonra üretilmesi modeli.  
* **SaaS (Software as a Service):** Hizmet olarak yazılım.  
* **Prompt Injection:** Kullanıcının yazdığı basit metni, arka planda sistemin kendi belirlediği stil ve kalite komutlarıyla birleştirerek API'ye gönderme işlemi.  
* **Webhook:** Bir sistemde (örneğin Stripe) ödeme gerçekleştiğinde, diğer sistemi (Printify) anında haberdar eden otomatik HTTP tetikleyicisi.  
* **Chargeback:** Müşterinin kredi kartı harcamasına bankası üzerinden itiraz etmesi (Ters İbraz).  
* **DPI (Dots Per Inch):** Baskı kalitesini belirleyen inç başına düşen nokta sayısı. PoD için minimum 300 DPI hedeflenir.  
* **Super Admin:** Sistemdeki her türlü veriyi (analitik, finans, kullanıcı yönetimi) okuma ve yazma yetkisine sahip en üst düzey sistem yöneticisi.

## **1.4 Referanslar ve Bağlılıklar (Dependencies)**  {#1.4-referanslar-ve-bağlılıklar-(dependencies)}

Sistemin kesintisiz çalışması aşağıdaki üçüncü parti servislerin çalışma süresine (uptime) %100 bağlıdır:

1. **OpenAI API (DALL-E 3):** Görsel üretimi.  
2. **Remove.bg / Photoroom API & AI Upscaler:** Görüntü işleme ve arka plan temizliği.  
3. **Supabase:** Veritabanı, kullanıcı kimlik doğrulama (Auth) ve Edge Fonksiyonları.  
4. **Stripe API:** Ödeme geçidi ve faturalandırma.  
5. **Printify API:** Ürün kataloğu, üretim ve kargo lojistiği.

# **2\. SİSTEM MİMARİSİ VE TEKNOLOJİ YIĞINI (SYSTEM ARCHITECTURE)** {#2.-si̇stem-mi̇mari̇si̇-ve-teknoloji̇-yiğini-(system-architecture)}

## **2.1 Yüksek Seviye Mimari Şeması (High-Level Architecture)** {#2.1-yüksek-seviye-mimari-şeması-(high-level-architecture)}

 AnkaForge sistemi, modern bir **İstemci-Sunucu-Üçüncü Parti (Client-Server-ThirdParty)** entegrasyon modeli üzerine inşa edilmiştir. Sistemde merkezi bir geleneksel sunucu (monolith) bulunmaz; bunun yerine görevler "Serverless Edge" fonksiyonlarına ve mikro servislere (API'lere) dağıtılmıştır.

* **İstemci Katmanı (Client Layer):** Kullanıcı ve Super Admin'in etkileşime girdiği tarayıcı tabanlı arayüz.  
* **Orkestrasyon Katmanı (BFF \- Backend for Frontend):** İstemciden gelen istekleri karşılayan, API'leri sırasıyla tetikleyen ve güvenlik filtrelerini uygulayan Next.js sunucu katmanı.  
* **Veri Katmanı (Data Layer):** Kullanıcı, tasarım ve sipariş verilerinin asenkron olarak güvenle tutulduğu PostgreSQL tabanlı Supabase mimarisi.

## **2.2 Teknoloji Yığını (Tech Stack)**  {#2.2-teknoloji-yığını-(tech-stack)}

Platformun inşasında en yüksek hız, güvenlik ve düşük bakım maliyeti (Low-Maintenance) hedeflenerek aşağıdaki teknolojiler standart olarak belirlenmiştir:

* **Önyüz (Frontend):** Next.js 14+ (App Router mimarisi ile SEO ve hız optimizasyonu), Tailwind CSS (Hızlı ve responsive UI tasarımı), Zustand veya React Context (Global state yönetimi).  
* **Arkayüz & Veritabanı (BaaS):** Supabase (PostgreSQL veritabanı, Row Level Security \- RLS ile veri güvenliği, Supabase Auth ile kimlik doğrulama, Storage ile şeffaf PNG'leri barındırma, Edge Functions ile arka plan görevleri).  
* **Yapay Zeka Boru Hattı (AI Pipeline):**  
  * *Üretim:* OpenAI API (DALL-E 3).  
  * *İşleme:* Photoroom API veya Remove.bg API (Arka plan silme).  
  * *İyileştirme:* Replicate API veya Let's Enhance (Çözünürlüğü 300 DPI / 4000x4000 px seviyesine çıkarma).  
* **E-Ticaret & Otomasyon:** Stripe API (Ödeme geçidi, Chargeback koruması), Printify API (Katalog çekimi ve otonom sipariş iletimi).  
* **Hosting & CI/CD:** Vercel (Next.js için sıfır ayar ile global serverless dağıtım ve otomatik GitHub deployment).

## **2.3 Veri Akış Diyagramları (Data Flow Logic)**  {#2.3-veri-akış-diyagramları-(data-flow-logic)}

Sistemin baştan sona veri akış mantığı 6 ana fazdan oluşur:

1. **Girdi Fazı:** Kullanıcı (/pets veya /gaming gibi) dinamik bir odada fotoğraf yükler/seçim yapar. Sistem bu veriyi alır ve gizli "System Prompt" ile birleştirerek zenginleştirilmiş bir metne (String) dönüştürür.  
2. **Üretim & Temizlik Fazı (Senkron):** Next.js Server Actions, DALL-E 3 API'sini tetikler. Gelen görsel (URL) anında Remove.bg API'sine iletilerek şeffaflaştırılır. Şeffaf görsel Upscaler API'sine gönderilip büyütülür ve son PNG dosyası Supabase Storage alanına kaydedilir.  
3. **Önizleme Fazı:** Supabase Storage'daki URL, Next.js önyüzündeki sanal tişörtün (Mockup) üzerine bindirilir ve kullanıcıya sunulur.  
4. **Ödeme Fazı:** Kullanıcı "Satın Al" butonuna bastığında Stripe Checkout oturumu açılır. Siparişin meta verileri (Tasarım URL'si, Beden, Printify Ürün ID'si) Stripe oturumuna eklenir (Metadata).  
5. **Webhook & Fulfillment Fazı (Asenkron):** Stripe ödemeyi başarıyla aldığında (`checkout.session.completed` event'i), Supabase'deki bir Edge Function veya Next.js API Route tetiklenir. Bu fonksiyon Stripe'daki meta verileri okur ve **insan onayı olmadan** doğrudan Printify API'sine `POST /v1/shops/{shop_id}/orders.json` isteği atar.  
6. **Admin İzleme Fazı:** Gerçekleşen ödeme, API maliyetleri (OpenAI vb.) düşülerek net kar olarak hesaplanır ve eşzamanlı olarak Super Admin Dashboard'daki (Yönetici Paneli) satış grafiğine yansıtılır.

## **2.4 Veritabanı Şeması (Database Schema \- Çekirdek Tablolar)**  {#2.4-veritabanı-şeması-(database-schema---çekirdek-tablolar)}

Supabase üzerinde PostgreSQL ilişkisel veri modeli kullanılacaktır. Temel tablolar şunlardır:

* `users`: Sistemdeki kullanıcıların (Auth) ve Super Admin yetkilerinin tutulduğu tablo (Role tabanlı erişim).  
* `designs`: Üretilen her yapay zeka görselinin URL'si, kullanılan prompt, oluşturulma tarihi ve aidiyetinin (user\_id) saklandığı tablo.  
* `orders`: Başarılı Stripe ödemelerinin (`stripe_session_id`), Printify sipariş ID'lerinin (`printify_order_id`) ve sipariş durumlarının (Hazırlanıyor, Kargolandı vb.) tutulduğu merkez tablo.  
* `admin_analytics`: Tıklama oranları, sayfa ziyaretleri, kategori bazlı dönüşüm oranları (Örn: /pets odası %4 dönüştürdü, /gaming %1.2 dönüştürdü) gibi Super Admin paneline veri besleyen metrik tablosu.

# **3\. KULLANICI ROLLERİ VE ERİŞİM (USER ROLES & AUTHENTICATION)** {#3.-kullanici-rolleri̇-ve-eri̇şi̇m-(user-roles-&-authentication)}

Sistemdeki veri güvenliği, yetkilendirme ve kimlik doğrulama süreçleri tamamen Supabase Auth altyapısı üzerinden yönetilecektir. Platformda hiyerarşik olarak 3 farklı erişim seviyesi bulunmaktadır. Her rolün sınırları, API tüketim hakları ve veri okuma/yazma yetkileri kesin çizgilerle ayrılmıştır.

## **3.1 Anonim Ziyaretçi (Anonymous User)**  {#3.1-anonim-ziyaretçi-(anonymous-user)}

Sisteme herhangi bir kayıt işlemi yapmadan, TikTok veya Meta reklamlarından doğrudan iniş yapan (landing) standart trafik profilidir.

* **Yetkiler:** Kategoriler (Odalar) arasında gezinebilir, örnek (mockup) tasarımları inceleyebilir.  
* **Kısıtlamalar ve API Kalkanı:**  
  * "Tembel Tüketici" psikolojisini bozmamak için ilk aşamada giriş yapmaya zorlanmaz. Ancak API suistimalini (OpenAI bütçesinin troller tarafından yakılmasını) önlemek için **IP adresi ve Tarayıcı Parmak İzi (Browser Fingerprinting)** tabanlı bir kısıtlamaya tabidir.  
  * Anonim bir kullanıcı maksimum **2 (iki) kez** ücretsiz yapay zeka tasarımı ürettirebilir.  
    3. üretim talebinde sistem otomatik olarak "Soft Wall" (Yumuşak Duvar) çıkarır ve "Bu harika tasarımları kaybetmemek ve yenilerini üretmek için e-posta adresini gir" diyerek kullanıcıyı Auth akışına yönlendirir.

## **3.2 Doğrulanmış Kullanıcı (Authenticated User / Lead)**  {#3.2-doğrulanmış-kullanıcı-(authenticated-user-/-lead)}

Sisteme e-posta/şifre veya Google Auth (Supabase OAuth) ile kayıt olmuş, kimliği doğrulanmış kullanıcıdır. Asıl gelir ve yeniden pazarlama (Retargeting) kaynağımızdır.

* **Yetkiler:**  
  * Sınırsız (veya sistem yöneticisi tarafından belirlenmiş adil kullanım kotası dahilinde) yapay zeka tasarımı üretebilir.  
  * Kendisine ait özel "Hesabım" (Dashboard) sayfasında geçmiş tasarımlarını, sipariş durumlarını (Printify kargo takip numaraları) ve favorilerini görebilir.  
  * Stripe Checkout üzerinden ödeme yapabilir.  
* **Veri İzolasyonu (RLS):** Supabase Row Level Security kuralları gereği, bir kullanıcı veritabanındaki `designs` veya `orders` tablolarında **sadece kendi `user_id`'sine ait** satırları okuyabilir ve güncelleyebilir. Başka bir kullanıcının tasarımını veya siparişini görmesi kriptografik olarak imkansızdır.

## **3.3 Sistem Yöneticisi (Super Admin \- God Mode)**  {#3.3-sistem-yöneticisi-(super-admin---god-mode)}

Platformun tek ve mutlak hakimidir. Sistemin genel işleyişini, finansal akışını ve kullanıcı davranışlarını izleyip müdahale edebildiği, şifrelenmiş özel bir `/admin` rotası üzerinden erişim sağlar.

* **Yetki Kapsamı:** Supabase veritabanındaki tüm tablolarda sınırsız Okuma, Yazma, Güncelleme ve Silme (CRUD) yetkisine sahiptir.  
* **Yönetici Paneli (Admin Dashboard) Modülleri:**  
  * **Finansal Komuta Merkezi:** Stripe'dan gelen brüt gelir, Printify ve OpenAI maliyetleri düşüldükten sonra hesaplanan "Gerçek Zamanlı Net Kâr" grafikleri.  
  * **Analitik ve Dönüşüm İzleme (Heatmap & Event Tracking):** Hangi kategorinin (/pets vs /gaming) daha çok tıklama aldığı, hangi butonların dönüşüm (satın alma) getirdiği ve sepeti terk etme (Cart Abandonment) oranları.  
  * **Kullanıcı ve API Yönetimi:** Şüpheli IP adreslerini tek tıkla banlama (Blacklist), çok para harcayan VIP müşterileri görüntüleme ve OpenAI API anlık tüketim kotalarını izleme.  
  * **Operasyon Merkezi:** Printify API senkronizasyon durumunu izleme, hata veren veya iptal edilen siparişleri manuel olarak yeniden tetikleme yetkisi.  
  * *Not:* `/admin` rotası Next.js Middleware seviyesinde korunur. Sadece veritabanında `role = 'superadmin'` olarak işaretlenmiş spesifik e-posta adresleri (Kurucu) bu arayüze erişebilir.

# **4\. YAPAY ZEKA VE İŞLEM BORU HATTI (AI PIPELINE LOGIC)** {#4.-yapay-zeka-ve-i̇şlem-boru-hatti-(ai-pipeline-logic)}

Bu bölüm, AnkaForge'un asıl "Haksız Rekabet" avantajını oluşturan çekirdek motorudur. Kullanıcının arayüzde (Frontend) yaptığı basit seçimler, arka planda (Backend) asenkron olarak çalışan 4 aşamalı ve hata toleranslı bir API zincirinden (Pipeline) geçer.

## **4.1 Kategori Bazlı Prompt Mühendisliği (Dynamic Prompt Injection)** {#4.1-kategori-bazlı-prompt-mühendisliği-(dynamic-prompt-injection)}

 Kullanıcılar asla DALL-E 3 ile doğrudan, kuralsız bir şekilde konuşamaz. Kullanıcının girdisi, sistemin "Gizli Kasası"nda tutulan kategoriye özel ön-komutlarla (System Prompts) birleştirilerek zenginleştirilir.

* **Akış Mantığı:** Kullanıcı `/pets` (Evcil Hayvan) odasında "Kedi" yazar ve arayüzden "Cyberpunk" stilini seçer. *Kullanıcı Girdisi:* `Kedi` *Sistem Enjeksiyonu (Gizli):* `A highly detailed, vector-style illustration of a [Kullanıcı Girdisi], in the style of [Seçilen Stil]. The subject must be centered. Solid white background. No text, no watermarks, clean lines, suitable for premium t-shirt printing.`  
* **Güvenlik ve Telif Kalkanı:** Prompt enjeksiyonunun sonuna mutlaka şu güvenlik parametresi eklenir (Negative Prompting): `Do not generate any copyrighted characters, logos, or trademarked intellectual property (e.g., Disney, Marvel, Nintendo). If requested, create a generic, legally safe alternative.`

**4.2 Görsel Üretim Fazı (OpenAI DALL-E 3 API İşleyişi)** Zenginleştirilmiş prompt, Next.js Server Actions veya Supabase Edge Functions üzerinden güvenli bir şekilde (API anahtarları asla önyüze sızdırılmadan) OpenAI DALL-E 3 uç noktasına (Endpoint) gönderilir.

* **Parametreler:** \* Model: `dall-e-3`  
  * Çözünürlük: `1024x1024` (Kare format \- tişört göğüs baskısı için ideal oran)  
  * Kalite: `standard` (Hız ve maliyet optimizasyonu için)  
* **Çıktı:** OpenAI, görseli üretip geçici bir URL (`image_url`) döndürür. Bu aşamada görselin arka planı hala beyazdır ve doğrudan baskıya uygun DEĞİLDİR.

## **4.3 Görsel Temizleme Fazı (Remove.bg / Photoroom API Entegrasyonu)**  {#4.3-görsel-temizleme-fazı-(remove.bg-/-photoroom-api-entegrasyonu)}

DALL-E'den dönen URL, vakit kaybetmeden asenkron olarak arka plan silme API'sine (Örn: Photoroom API) iletilir.

* **Amaç:** Tasarımın tişört üzerinde ucuz bir "kare yama" gibi durmasını engellemek. Görüntüdeki ana objenin hatları yapay zeka ile kusursuzca kesilir.  
* **İşlem:** Beyaz arka plan tamamen silinir (`transparent` alpha channel eklenir).  
* **Çıktı:** Şeffaf arka planlı bir PNG dosyası.

## **4.4 Çözünürlük Yükseltme ve Depolama Fazı (AI Upscaler & Supabase Storage)** {#4.4-çözünürlük-yükseltme-ve-depolama-fazı-(ai-upscaler-&-supabase-storage)}

 Printify gibi premium matbaaların kabul edeceği kalite standardı minimum 300 DPI'dır. 1024x1024 çözünürlüğündeki şeffaf PNG doğrudan basılırsa sonuç bulanık (pixelated) olur.

* **Upscaling (Büyütme):** Şeffaf PNG, Replicate API (veya Let's Enhance) üzerindeki bir yapay zeka modeline gönderilerek detay kaybı yaşanmadan `4000x4000` piksel ve `300 DPI` çözünürlüğe ölçeklenir.  
* **Kalıcı Depolama:** Kusursuz hale gelmiş bu nihai ve devasa PNG dosyası, Supabase Storage (S3 uyumlu Bucket) alanına yüklenir.  
* **Veritabanı Kaydı:** Üretilen nihai dosyanın Supabase kalıcı URL'si (`public_url`), kullanıcının kimliği (`user_id`) ve kullanılan prompt bilgisiyle birlikte `designs` tablosuna satır olarak eklenir.

## **4.5 Hata Yönetimi (Pipeline Fallback)**  {#4.5-hata-yönetimi-(pipeline-fallback)}

Boru hattındaki herhangi bir API (OpenAI, Photoroom, Upscaler) zaman aşımına uğrar (Timeout) veya HTTP 500 hatası döndürürse:

1. Sistem anında işlemi durdurur.  
2. Kullanıcının ücretsiz hakkı (limit) **düşülmez.**  
3. Önyüze "Sanatçımız fırçasını düşürdü, lütfen tekrar deneyin" şeklinde UX dostu bir hata mesajı basılır.

# **5\. FONKSİYONEL GEREKSİNİMLER (FUNCTIONAL REQUIREMENTS)** {#5.-fonksi̇yonel-gereksi̇ni̇mler-(functional-requirements)}

Bu bölüm, sistemin kullanıcı arayüzü (Frontend) davranışlarını, finansal tahsilat adımlarını ve fiziksel üretim (Fulfillment) otomasyonunu belirler. Her bir fonksiyon, sıfır insan müdahalesi (Zero-Touch Operations) prensibine göre tasarlanmıştır.

## **5.1 Önyüz (Frontend) İşlevleri ve Kullanıcı Deneyimi**  {#5.1-önyüz-(frontend)-i̇şlevleri-ve-kullanıcı-deneyimi}

Sistemin vitrini olan Next.js uygulaması, milisaniyelik tepki süreleri ve "Premium" bir hissiyat sunmak zorundadır.

* ### **5.1.1 Dinamik Kategori Odaları (Dynamic Routing):** {#5.1.1-dinamik-kategori-odaları-(dynamic-routing):}

  * Kullanıcılar `ankaforge.com/pets` veya `ankaforge.com/gaming` gibi spesifik rotalara (odalar) yönlendirilir.  
  * Her odanın kendi "State" (durum) yönetimi vardır. Evcil hayvan odasında "Tür (Kedi/Köpek)" ve "Sanat Akımı" seçilirken; Oyuncu odasında "Karakter Sınıfı" ve "Silah" butonları dinamik olarak render edilir.  
  * Kullanıcı girdi yaptığında (Fotoğraf yükleme veya buton seçimi), form verileri `FormData` objesi olarak paketlenip güvenli bir Next.js Server Action üzerinden backend'e iletilir.

* ### **5.1.2 İllüzyon Bekleme Ekranları (Psychological UX & Skeleton Loaders):** {#5.1.2-i̇llüzyon-bekleme-ekranları-(psychological-ux-&-skeleton-loaders):}

  4. Bölümdeki ağır AI boru hattı çalışırken geçecek olan \~15 saniyelik sürede, kullanıcının siteyi terk etmesini önlemek (Bounce Rate düşürmek) için dinamik bir yükleme ekranı (Loading State) tetiklenir.  
  * *Akış:* Ekranda dönen basit bir ikon yerine, 3 saniyede bir değişen metinler gösterilir: *"Yapay zeka fırçalarını hazırlıyor..." \-\> "Arka plan sihirle temizleniyor..." \-\> "Tişört kumaşına yüksek çözünürlükte işleniyor..."*  
  * Bu işlem süresince tarayıcının `beforeunload` eventi dinlenerek, kullanıcının sekmeyi yanlışlıkla kapatması engellenir (Uyarı çıkarılır).

* ### **5.1.3 Sanal Ürün Giydirme (Live Mockup Generator):** {#5.1.3-sanal-ürün-giydirme-(live-mockup-generator):}

  * Supabase Storage'dan dönen nihai şeffaf PNG URL'si, arayüzdeki boş tişört görselinin (Mockup) üzerine CSS `z-index` ve `position: absolute` özellikleri kullanılarak milimetrik olarak oturtulur.  
  * Müşteri, tişörtün rengini değiştirdiğinde (Örn: Siyah'tan Beyaz'a), alttaki mockup görseli değişir ancak üstteki AI tasarımı sabit kalarak gerçekçi bir önizleme sunar.

## **5.2 Sipariş ve Otomasyon Motoru (Fulfillment)**  {#5.2-sipariş-ve-otomasyon-motoru-(fulfillment)}

Bu modül, yazılımın fiziksel dünyaya temas ettiği kritik köprüdür.

* ### **5.2.1 Printify Catalog API Senkronizasyonu:** {#5.2.1-printify-catalog-api-senkronizasyonu:}

  * Ürün sayfasında gösterilen Beden (S, M, L, XL) ve Renk seçenekleri statik olarak yazılmaz.  
  * Sistem, günde bir kez arka planda (Cron Job) Printify Catalog API'sine bağlanarak *Bella+Canvas 3001* modelinin güncel stok ve renk varyantlarını (Variant IDs) çeker ve Supabase'e kaydeder. Böylece müşteriye stokta olmayan bir ürün satılması %100 engellenir.

* ### **5.2.2 Otonom Sipariş İletimi (Zero-Touch Fulfillment):** {#5.2.2-otonom-sipariş-i̇letimi-(zero-touch-fulfillment):}

  * Siparişin Printify'a iletilmesi **asla** müşteri "Satın Al" butonuna bastığında gerçekleşmez. (Bu, sahte kredi kartlarıyla matbaayı çalıştırma riskini doğurur).  
  * Sipariş oluşturma tetikleyicisi, **sadece ve sadece Stripe'dan gelen "Ödeme Başarılı" (checkout.session.completed) Webhook bildirimidir.**

**5.3 Ödeme Geçidi (Payment Gateway & Security)** Finansal güvenlik ve yasal koruma kalkanının kodlandığı aşamadır.

* ### **5.3.1 Stripe Checkout Oturum Yönetimi:** {#5.3.1-stripe-checkout-oturum-yönetimi:}

  * Kullanıcı "Satın Al" dediğinde, sistem Next.js üzerinden Stripe API'sine bir oturum (Checkout Session) açma isteği yollar.  
  * **Kritik Mimari Detayı:** Bu oturum oluşturulurken, Stripe'ın `metadata` objesine şu hayati veriler gömülür: `user_id`, `design_url` (Supabase PNG linki), `printify_variant_id` (Beden/Renk), `shipping_address`.  
  * Stripe ödemeyi başarıyla aldığında, bu `metadata` objesini Webhook aracılığıyla bizim sunucumuza geri fırlatır. Bizim sistemimiz de bu veriyi alıp Printify API'sine (Bölüm 5.2.2) göndererek otonom döngüyü tamamlar. Veri kaybı riski sıfıra iner.

* ### **5.3.2 Yasal Onay Kutusu (Chargeback Kalkanı):** {#5.3.2-yasal-onay-kutusu-(chargeback-kalkanı):}

  * Sepet (Cart) veya ödeme öncesi ekranda, `TOS_Accepted` (Kullanım Şartları Kabul Edildi) isimli bir `boolean` state bulunur.  
  * Ekranda *"Bu tasarım yapay zeka ile bana özel üretilmiştir, iade edilemeyeceğini onaylıyorum."* metninin yanındaki Checkbox işaretlenmeden, "Güvenli Ödeme Yap" (Stripe yönlendirme) butonu `disabled` (devre dışı) kalır. Bu sayede olası banka itirazlarında (Chargeback) %100 yasal haklılık sağlanır.

# **6\. HARİCİ SİSTEM VE API ENTEGRASYONLARI (API CONTRACTS)** {#6.-hari̇ci̇-si̇stem-ve-api-entegrasyonlari-(api-contracts)}

Sistemin kendi içindeki (Next.js & Supabase) ve dışındaki (OpenAI, Stripe, Printify vb.) tüm iletişim, RESTful standartlarına uygun, JSON formatında ve yüksek güvenlikli uç noktalar (Endpoints) üzerinden sağlanır.

## **6.1 Kritik API Rotaları (Endpoints) ve Payload Yapıları**  {#6.1-kritik-api-rotaları-(endpoints)-ve-payload-yapıları}

Önyüz (Frontend), dış API'lerle asla doğrudan konuşmaz. Tüm iletişim Next.js Backend (Route Handlers) üzerinden şifreli bir şekilde gerçekleştirilir.

* ### **6.1.1 Görsel Üretim Rotası: `POST /api/ai/generate`** {#6.1.1-görsel-üretim-rotası:-post-/api/ai/generate}

  * **İşlev:** Kullanıcı girdisini alır, prompt enjeksiyonunu yapar, DALL-E ve Remove.bg işlemlerini sırasıyla yürütür.  
  * **İstek (Request Payload):** \`\`\`json { "category": "pets", "style": "cyberpunk", "user\_input": "golden retriever", "user\_id": "uuid-v4-string" }  
  * **Yanıt (Response Payload):**

{

  "status": "success",

  "final\_image\_url": "https://supabase.../designs/123.png",

  "design\_id": "uuid-v4-string"

}

* ### **6.1.2 Ödeme Oturumu Başlatma Rotası:**  {#6.1.2-ödeme-oturumu-başlatma-rotası:}

* `POST /api/checkout/create-session`  
  * **İşlev:** Müşteriyi Stripe'ın güvenli ödeme sayfasına yönlendirecek oturumu (Session) oluşturur.  
  * **Kritik Metadata Enjeksiyonu:** İstek gövdesine kullanıcının seçtiği tişört bedeni, rengi ve tasarım ID'si `metadata` objesi olarak eklenir. Bu veri, ödeme sonrası Printify'a iletilecek kargodur.

## **6.2 Webhook Dinleyicileri (Listeners) ve Asenkron Tetikleyiciler**  {#6.2-webhook-dinleyicileri-(listeners)-ve-asenkron-tetikleyiciler}

Sistemin otonom kalbi Webhook'lardır. Sürekli çalışan bir sunucu (polling) yerine, dış sistemlerden gelen olay (Event) bildirimlerini dinleyen "Serverless" uç noktalarımız vardır.

* ### **6.2.1 Stripe Başarılı Ödeme Dinleyicisi:**  {#6.2.1-stripe-başarılı-ödeme-dinleyicisi:}

* `POST /api/webhooks/stripe`  
  * **Siber Güvenlik Kilidi:** Bu uç noktaya gelen her istek, başlığındaki (header) `stripe-signature` ile doğrulanır. Sahte isteklerle bedavaya tişört bastırma (Spoofing) girişimleri `401 Unauthorized` ile reddedilir.  
  * **Akış:** Sistem, `checkout.session.completed` olayını yakalar. Oturumun içindeki `metadata` objesini (Beden, Renk, Tasarım URL'si, Teslimat Adresi) çözer.  
  * **Otonom İletim:** Çözülen bu veri, anında Printify API'sinin `POST /v1/shops/{shop_id}/orders.json` uç noktasına gönderilir ve matbaa robotları çalışmaya başlar.

## **6.3 API Limitlendirme (Rate Limiting) ve Kötüye Kullanım Koruması**  {#6.3-api-limitlendirme-(rate-limiting)-ve-kötüye-kullanım-koruması}

Platformun yapay zeka entegrasyonları maliyetlidir. Trollerin veya bot ağlarının (DDoS) OpenAI bakiyeni sömürmesini engellemek için aşılmaz bir kalkan kurulmuştur.

* **IP ve Oturum Bazlı Limitlendirme (Upstash Redis / Supabase Edge):**  
  * `POST /api/ai/generate` rotasına bir IP adresinden dakikada maksimum **3 istek** yapılabilir.  
  * Anonim bir çerez (Cookie) veya IP, toplamda maksimum **2 başarılı üretim** gerçekleştirebilir.  
  * Sınır aşıldığında sistem otomatik olarak `429 Too Many Requests` HTTP durum kodunu döndürür ve önyüzde "Lütfen giriş yapın veya biraz bekleyin" uyarısı gösterilir.  
* **Maliyet Tavanı (Circuit Breaker Pattern):**  
  * Eğer OpenAI API'si ardı ardına 5 kez hata verirse (Örn: OpenAI sunucuları çöktüyse), sistem otomatik olarak "Devre Kesici" (Circuit Breaker) moduna geçer.  
  * Yeni istekleri OpenAI'a göndermeyi 15 dakika boyunca durdurur ve müşterilere "Sanatçılarımız şu an çok yoğun, lütfen daha sonra tekrar deneyin" mesajı verir. Bu sayede sonsuz hata döngülerinde para yakılması engellenir.  
* **Idempotency (Tekrarlayan İşlem Koruması):**  
  * Stripe'dan aynı Webhook olayı ağ gecikmesi nedeniyle yanlışlıkla iki kez gelirse, sistem `stripe_session_id` verisini Supabase'de kontrol eder. Eğer bu sipariş daha önce Printify'a iletilmişse, ikinci isteği sessizce düşürür (Drop). Böylece müşteriye yanlışlıkla 2 tişört gidip maliyet yazması %100 engellenir.

# **7\. FONKSİYONEL OLMAYAN GEREKSİNİMLER (NON-FUNCTIONAL REQUIREMENTS)** {#7.-fonksi̇yonel-olmayan-gereksi̇ni̇mler-(non-functional-requirements)}

Bu bölüm, AnkaForge platformunun performans hedeflerini, güvenlik kalkanlarını, yasal uyumluluk standartlarını ve altyapının anlık trafik patlamalarına karşı nasıl ölçekleneceğini (Scalability) tanımlar.

## **7.1 Performans Metrikleri (API Yanıt Süreleri ve Yükleme Hızları)** {#7.1-performans-metrikleri-(api-yanıt-süreleri-ve-yükleme-hızları)}

 Kullanıcı terk oranlarını (Bounce Rate) minimumda tutmak için sistemin milisaniyelerle yarışması şarttır.

* **Önyüz Yükleme Hızı (LCP \- Largest Contentful Paint):** Next.js App Router ve statik ön-oluşturma (SSG) sayesinde, açılış sayfasının ve kategori odalarının yüklenme süresi **maksimum 1.5 saniye** olmalıdır.  
* **Yapay Zeka Boru Hattı Gecikmesi (AI Pipeline Latency):** DALL-E 3 üretimi, Remove.bg arka plan silme ve Upscaler işlemlerinin toplam süresi, üçüncü parti API'lerin sağlık durumuna bağlı olarak **maksimum 15-20 saniye** olarak hedeflenir. Bu süre boyunca önyüz, kullanıcıyı psikolojik olarak meşgul edecek "Skeleton Loader" (bekleme) animasyonlarını kesintisiz oynatmalıdır.  
* **Veritabanı Sorguları (TTFB \- Time to First Byte):** Supabase (PostgreSQL) üzerindeki standart okuma/yazma işlemleri, Edge Function'lar ve önbellekleme (Caching) sayesinde **200 milisaniyenin altında** gerçekleşmelidir.

## **7.2 Güvenlik ve Uyumluluk (Security & Compliance)**  {#7.2-güvenlik-ve-uyumluluk-(security-&-compliance)}

Sistemin yasal otoriteler, ödeme kuruluşları ve matbaa partnerleri tarafından yasaklanmasını (Ban) engellemek için kurulan üçlü savunma hattıdır.

* ### **7.2.1 Telif Hakkı ve NSFW Filtresi (System Prompt Kalkanı):** {#7.2.1-telif-hakkı-ve-nsfw-filtresi-(system-prompt-kalkanı):}

  * **Risk:** Kullanıcıların şiddet, cinsellik (NSFW) veya Disney/Nintendo gibi tescilli markaların tasarımlarını üretip basmaya çalışması. Bu durum Printify sözleşmesini ihlal eder ve Stripe hesabının dondurulmasına yol açar.  
  * **Önlem:** OpenAI istekleri gönderilmeden önce Next.js arka planında sisteme "Zorunlu Moderasyon" uygulanır. System Prompt içine kesin kurallar yazılır. OpenAI'ın dahili içerik filtresine ek olarak, prompt içinde belirli yasaklı kelimeler (Blacklist) tespit edilirse işlem `400 Bad Request` ile reddedilir ve kullanıcıya kibar bir uyarı gösterilir.

* ### **7.2.2 PCI-DSS Uyumluluğu ve Veri İzolasyonu:** {#7.2.2-pci-dss-uyumluluğu-ve-veri-i̇zolasyonu:}

  * Kredi kartı verileri **kesinlikle** kendi veritabanımızda (Supabase) tutulmaz veya sunucularımızdan geçmez.  
  * Tüm ödeme işlemleri Stripe'ın kendi güvenli ortamında (Stripe Hosted Checkout) gerçekleşir. Bu sayede platform otomatik olarak en üst düzey PCI uyumluluğuna sahip olur.

* ### **7.2.3 Veritabanı Güvenliği (Supabase RLS):** {#7.2.3-veritabanı-güvenliği-(supabase-rls):}

  * Kullanıcıların, URL manipülasyonu yaparak başkalarının tasarımlarına veya sipariş adreslerine erişmesi engellenmelidir. Supabase üzerinde yazılacak katı RLS (Row Level Security) kuralları sayesinde, bir işlem sadece işlemi yapan `user_id` veya `Super Admin` yetkisine sahipse onaylanır.

## **7.3 Ölçeklenebilirlik (Scalability & High Availability)**  {#7.3-ölçeklenebilirlik-(scalability-&-high-availability)}

Sistem, bir TikTok veya Reels videosunun viral olması durumunda aniden gelebilecek on binlerce ziyaretçiyi sunucu çökmesi yaşamadan karşılayabilecek "Serverless" mimariye sahiptir.

* **Otomatik Ölçeklenme (Auto-Scaling):** Uygulama Vercel üzerinde barındırıldığı için, trafik saniyede 1 kişiden 10.000 kişiye çıksa bile Vercel Edge Network anında yeni sunucu kopyaları ayağa kaldırır (Cold Start süresi \< 50ms). Herhangi bir "Sunucu çöktü" hatası (502 Bad Gateway) yaşanmaz.  
* **Veritabanı Bağlantı Havuzu (Connection Pooling):** Anlık trafik patlamalarında veritabanının (Supabase) bağlantı sınırını aşmamak için PgBouncer veya Supavisor kullanılarak bağlantı havuzlaması yapılır.  
* **Maliyet Kontrolü:** Sistem sunucusuz olduğu için, boşta kaldığı (gece saatleri) zamanlarda sunucu maliyeti sıfıra iner. Sadece kullanılan işlem gücü ve API çağrısı kadar ödeme yapılır.

# **8\. UÇ DURUMLAR VE HATA YÖNETİMİ (EDGE CASES & EXCEPTION HANDLING)** {#8.-uç-durumlar-ve-hata-yöneti̇mi̇-(edge-cases-&-exception-handling)}

Bu modül, dış API'lerin çökmesi, stokların anlık tükenmesi veya siber saldırılar gibi "Mutlu Yol"un (Happy Path) dışına çıkıldığı kriz anlarında sistemin otonom olarak nasıl tepki vereceğini ve kendini nasıl onaracağını tanımlar.

## **8.1 Senaryo A: Yapay Zeka (DALL-E / Remove.bg) API Çökmesi veya Zaman Aşımı** {#8.1-senaryo-a:-yapay-zeka-(dall-e-/-remove.bg)-api-çökmesi-veya-zaman-aşımı}

* **Kriz Durumu:** Kullanıcı "Çiz" butonuna bastı ancak OpenAI sunucuları o an dünya genelinde çöktü veya yanıt 15 saniyeyi aştı.  
* **Otonom Müdahale:** \* Sistem asla sonsuz bir bekleme döngüsüne girmez. Tam 12\. saniyede "Timeout" (Zaman Aşımı) tetiklenir ve bağlantı kesilir.  
  * Kullanıcının veritabanındaki "Ücretsiz Tasarım Hakkı" **kesinlikle düşülmez.**  
  * Önyüzde (Frontend) zarif bir UX manevrası yapılır: *"Sanatçımız fırçasını düşürdü veya şu an çok yoğun. Lütfen birkaç saniye sonra tekrar dene."* uyarısı çıkarılır. Müşteri panik yapmaz.

## **8.2 Senaryo B: Parası Alınan Ürünün Anlık Stokta Bitmesi (Fulfillment Kapanı)** {#8.2-senaryo-b:-parası-alınan-ürünün-anlık-stokta-bitmesi-(fulfillment-kapanı)}

* **Kriz Durumu:** Müşteri 40$'ı ödedi, Stripe işlemi onayladı. Ancak tam o saniyede Printify'daki matbaanın elinde *Siyah renk, M beden* tişört tükendi. Matbaa siparişi reddetti.  
* **Otonom Müdahale (Order Routing & Auto-Refund):**  
  * **Adım 1:** Printify API ayarlarındaki "Order Routing" (Sipariş Yönlendirme) özelliği kod seviyesinde aktiftir. Eğer ilk matbaa ürünü basamazsa, sistem aynı kalite ve fiyata sahip ağdaki 2\. matbaaya siparişi saniyesinde, insan eli değmeden kaydırır.  
  * **Adım 2 (Tam Tükenme):** Eğer tüm ABD'de o tişört bittiyse, sistem Super Admin paneline (sana) acil bir bildirim (Kırmızı Alarm) düşürür. Eş zamanlı olarak Stripe API'sine bir "Full Refund" (Tam İade) komutu yollar.  
  * **Adım 3:** Müşteriye otomatik bir e-posta gider: *"Seçtiğiniz efsanevi renk maalesef tükendi. Paranız anında iade edildi, işte size bir sonraki siparişiniz için %20 telafi indirimi."* Chargeback riski doğmadan kriz fırsata çevrilir.

## **8.3 Senaryo C: Hayalet Ödeme (Stripe Başarılı, Ancak AnkaForge Sunucusu Çöktü)** {#8.3-senaryo-c:-hayalet-ödeme-(stripe-başarılı,-ancak-ankaforge-sunucusu-çöktü)}

* **Kriz Durumu:** Müşteri kredi kartından parayı çektiği tam o milisaniyede bizim Next.js/Vercel sunucumuz yeniden başlatıldı ve Stripe'dan gelen Webhook mesajını alamadı. Sipariş Printify'a iletilemedi.  
* **Otonom Müdahale (Idempotency & Exponential Backoff):**  
  * Stripe Webhook'ları, bizim sunucumuzdan `200 OK` (Aldım ve işledim) yanıtını görene kadar pes etmez.  
  * İlk denemede sunucumuz kapalıysa, Stripe bu veriyi 1 saat sonra, sonra 3 saat sonra, sonra 12 saat sonra tekrar tekrar bizim sistemimize vurur.  
  * Sunucumuz ayağa kalktığı an veriyi yakalar, daha önce işlenip işlenmediğini `idempotency_key` ile kontrol eder ve çift sipariş yaratmadan doğrudan Printify'a iletir. Tek bir kuruş veya sipariş havada kaybolmaz.

## **8.4 Senaryo D: Kötü Niyetli Saldırı ve Limit Aşımı (Trol Kalkanı)** {#8.4-senaryo-d:-kötü-niyetli-saldırı-ve-limit-aşımı-(trol-kalkanı)}

* **Kriz Durumu:** Bir rakip veya trol, VPN kullanarak sürekli IP değiştiriyor ve bot ağlarıyla bedava yapay zeka tasarımları üreterek Anka LLC'nin OpenAI bakiyesini eritmeye çalışıyor.  
* **Otonom Müdahale:**  
  * Sadece IP adresi değil, Supabase Auth ve Edge Functions kullanılarak **Tarayıcı Parmak İzi (Canvas Fingerprinting)** kontrolü yapılır.  
  * Sistem, IP'si değişse bile aynı cihazdan gelen olağandışı istek silsilesini fark eder.  
  * API geçidi anında kapanır ve bu cihaza `403 Forbidden` yanıtı döndürülerek "God Mode" (Yönetici Paneli) üzerindeki Blacklist (Kara Liste) tablosuna loglanır. Trol duvarla baş başa kalır.

