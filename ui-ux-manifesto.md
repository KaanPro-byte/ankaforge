# **AnkaForge UI/UX Design & Hypnosis Manifesto**

## **🎯 Vizyon ve Ana Görev (AI Agent İçin Not)**

Bu projenin amacı sıradan bir e-ticaret veya dropshipping sitesi yapmak DEĞİLDİR. AnkaForge, kullanıcılara "Kişiye Özel Premium Yapay Zeka Sanatı" satan (tişört vb. ürünler üzerine) yüksek kaliteli bir SaaS platformudur. Kullanıcılar siteye girdikleri andan, kredi kartından parayı çektikleri ana kadar hipnotize edilmeli, pürüzsüz bir "sihir" deneyimi yaşamalıdır. Hiçbir bileşen ucuz, sıradan veya statik durmamalıdır. Tasarım dili **"Apple x Cyberpunk"** felsefesini yansıtmalıdır.

## **KURAL 1: Kesin "Mobile-First" ve Başparmak Mimarisi**

Trafiğin %90'ı TikTok ve Reels üzerinden mobil cihazlarla gelecektir. Masaüstü görünümü sadece bir adaptasyondur, asıl savaş alanı mobil ekrandır.

* **Tailwind Mantığı:** Tüm tasarımlar önce mobil ekranlar için (`sm` ve `md` breakpointleri altı) yazılacak. Masaüstü düzenlemeleri sonradan eklenecek.  
* **UX Prensibi:** Kullanıcının en çok kullanacağı "Fotoğraf Yükle", "Stil Seç" ve "Satın Al" gibi ana aksiyon butonları (CTA) ekranın altına, **başparmağın en rahat ulaştığı (Sticky Bottom Bar)** bölgeye sabitlenecek. Kullanıcıyı ekranın en üstüne uzanmaya zorlayan hiçbir kritik buton olmayacak.

## **KURAL 2: "Deep Dark Mode" ve Zıtlıkların Uyumu (Apple x Cyberpunk)**

Üretilen yapay zeka sanatının (neon renkler, yüksek kontrast) ekranda patlaması ve premium hissettirmesi için sitenin ana teması karanlık olmalıdır.

* **Arka Plan:** Göz yoran beyazlar veya ucuz griler yasak. "Abisal Karanlık" kullanılacak (Örn: Tailwind `bg-zinc-950` veya `bg-slate-950`).  
* **Vurgu (Accent) Renkleri:** Sadece kullanıcının tıklamasını istediğimiz kritik noktalarda, sihir hissini veren elektrik moru (`violet-600`) veya neon mavi (`indigo-500`) kullanılacak.  
* **Sıfır Çizgi:** Bileşenleri ayırmak için keskin ve kalın çizgiler (`border`) kullanılmayacak; onun yerine incecik, çok saydam çizgiler (`border-white/10`) veya hafif gölgeler tercih edilecek.

## **KURAL 3: Akışkan Derinlik (Glassmorphism)**

Site düz (flat) bir kağıt gibi değil, katmanlı ve yaşayan bir organizma gibi hissettirmelidir.

* **Cam Efekti:** Menüler, yüzen (floating) kartlar ve açılır pencereler (Modals) simsiyah arka planda hafif şeffaf ve arkası bulanık (`backdrop-blur-md`, `bg-black/40`) cam efektleriyle tasarlanacak.  
* Kullanıcı sayfayı kaydırdıkça arkadaki o neon vurguların camın arkasından süzüldüğünü görecek. Bu derinlik, sitenin "Premium" algısını anında yukarı çekecek.

## **KURAL 4: "Dopamin Döngüsü" ve Mikro-Animasyonlar**

Kullanıcı arayüzle oynamaktan keyif almalı, her dokunuşu ödüllendirilmelidir.

* **Statik Buton Yasak:** Hiçbir buton tıklandığında sadece renk değiştirmeyecek. `framer-motion` veya Tailwind animasyonları ile üstüne gelindiğinde hafifçe parlayacak, tıklandığında içe göçecek (`scale-95`).  
* **İllüzyon Bekleme Ekranları:** Yapay zeka API'leri çalışırken geçen o 10-15 saniyelik sürede klasik dönen yuvarlaklar (spinner) KESİNLİKLE KULLANILMAYACAK. Bunun yerine ekranda *"Sihir gerçekleşiyor..."*, *"Fırçalar temizleniyor..."* gibi değişen metinler ve dinamik olarak dalgalanan "Skeleton Loader" animasyonları gösterilecek. Müşteri beklediğini anlamayacak, şovu izleyecek.

## **KURAL 5: Tünel Vizyonu (Sıfır Sürtünmeli Satın Alma)**

Müşteri, tasarladığı o harika eseri sanal bir tişört üzerinde (Live Mockup) gördüğünde "Bunu istiyorum" moduna girer. Bu aşamada dikkat dağıtmak dönüşümü öldürür.

* **Checkout Akışı:** Sepet (Cart) veya ödeme sayfasına geçildiğinde sitedeki diğer tüm menüler, dışarı çıkan linkler ve dikkat dağıtıcı renkler gizlenecek.  
* Ekranda sadece ürün görseli, beden/renk seçimi ve nabız gibi atan (Pulse animation) devasa bir **"Güvenli Ödeme Yap"** butonu kalacak. Müşteri bir tünelin içinden doğrudan Stripe ödeme sayfasına kaydırılacak.

## **KURAL 6: "Anlatma, Göster" (Hero Section Şoku)**

* Ana sayfaya (Landing Page) giren kullanıcıyı uzun metinler değil, devasa bir görsel kanıt karşılayacak.  
* Arka planda sıradan bir köpek fotoğrafının veya metnin, 3 saniye içinde nasıl destansı bir yapay zeka sanatına dönüştüğünü gösteren yüksek kaliteli bir CSS animasyonu veya sessiz bir döngü videosu olacak. İlk 3 saniyede o "Vay canına" hissi verilecek.

