

| Aşama | Adım / Modül | Kullanılacak Teknoloji & Araç | Sistemin Çalışma Mantığı ve Gizli Stratejiler |
| :---- | :---- | :---- | :---- |
| **1\. KULLANICI DENEYİMİ (FRONTEND)** | **Giriş ve "Odalar" Mimarisi** | Next.js \+ Tailwind CSS | Ziyaretçiye boş sayfa verilmez. İlgi alanına göre "Evcil Hayvan", "Oyuncu", "Çiftler" gibi odalara yönlendirilir. |
|  | **Psikolojik Bekleme Ekranı** | Next.js (Skeleton Loaders) | AI resmi çizerken geçen 10-15 saniyede müşteri sıkılmasın diye "Fırçalar temizleniyor, kumaşa aktarılıyor" yazan dinamik animasyonlar gösterilir. |
|  | **Müşteri Verisi Toplama (Lead)** | Supabase Auth | Bir kullanıcıya maksimum 2 bedava tasarım hakkı verilir. 3\. denemede "Tasarımlarını kaydetmek için giriş yap" denilerek e-postası alınır. |
| **2\. YAPAY ZEKA MOTORU (BACKEND)** | **Prompt Mühendisliği (Beyin)** | OpenAI (DALL-E 3\) API | Kullanıcı sadece "Köpeğim" yazar. Kod arka planda bunu *"Vektörel, beyaz arka planlı, detaylı tişört baskısına uygun köpek"* komutuna çevirip AI'a iletir. |
|  | **Arka Plan Temizliği (Altın Vuruş)** | Remove.bg veya Photoroom API | DALL-E'nin ürettiği kare görselin arka planı saniyeler içinde silinir ve şeffaf bir PNG'ye dönüştürülür (Tişörtte yama gibi durmasını engeller). |
|  | **Baskı Kalitesi Yükseltme** | AI Upscaler API (Örn: Replicate) | 1024x1024 olan görsel kalite kaybı yaşanmadan 4000x4000 piksel ve 300 DPI çözünürlüğe çıkarılır. Çamur gibi baskı riski sıfırlanır. |
| **3\. GÜVENLİK VE RİSK YÖNETİMİ** | **Telif Hakkı Kalkanı (Ban Önleyici)** | Backend Blacklist & System Prompt | Sistemin Disney, Marvel gibi telifli karakterleri çizmesi kod ile engellenir. Böylece Stripe ve Printify hesabının kapatılması önlenir. |
|  | **İade (Chargeback) Engelleyici** | Checkout (Ödeme) Sayfası | Sepetteki Stripe butonunun üstüne zorunlu *"Bu ürün yapay zeka ile bana özel üretilmiştir, iadesi yoktur"* onay kutucuğu konur. |
| **4\. OTONOM ÜRETİM (FİZİKSEL)** | **Tedarik ve Kargo Otomasyonu** | Printify API (Webhook) | Müşteri parayı ödediği an; PNG görseli, adres ve beden bilgisi insan eli değmeden Printify'a iletilir. Matbaa basıp kargolar. |
|  | **Premium Kalite Seçimi** | Bella+Canvas 3001 veya Eşdeğeri | Asla en ucuz tişört modeli seçilmez. 40$ ödeyen müşteriye pamuklu, yumuşak ve premium hissettiren kaliteli kumaş sunulur. |
| **5\. BÜYÜME VE PAZARLAMA** | **Truva Atı Stratejisi (Trafik)** | TikTok / Reels Organik Videolar | Reklamlar herkese açılmaz. Önce tek bir niş (örn: Evcil hayvan) hedeflenir. "Kedini astronot yap" konseptli eğlenceli videolarla siteye trafik çekilir. |
|  | **Sıfır Maliyetli Çapraz Satış (Upsell)** | Supabase \+ E-posta Otomasyonu | Sitede e-postasını bırakan ama almayanlara "Tasarımın bekliyor (%10 İndirim)", alanlara ise "Arkadaşına da tasarla" mailleri otomatik gider. |
| **6\. BİRİM MATEMATİĞİ** | **Fiyatlandırma ve Kâr Marjı** | Satış: 39.99$ | Üretim: \~18.00$ | Baskı, kargo, API maliyetleri (\~0.15$) ve Stripe kesintisi (\~1.50$) düşüldüğünde tişört başına **yaklaşık 15$ \- 20$ net kâr** kalır. |

