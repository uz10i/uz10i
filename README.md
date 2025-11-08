# Portföy Yatırımcı İlişkileri Sitesi

TradingView entegrasyonlu profesyonel portföy yönetimi ve yatırımcı ilişkileri web sitesi.

## 🚀 Özellikler

### TradingView Entegrasyonu
- **Ticker Tape Widget**: Gerçek zamanlı hisse senedi fiyatları ve piyasa hareketleri
- **Advanced Chart Widget**: Detaylı teknik analiz grafiği (RSI, MA indikatörleri)
- **Mini Chart Widget'ları**: Her hisse senedi için mini performans grafikleri
- **Market Overview Widget**: Piyasa genel görünümü ve endeks verileri

### Portföy Özellikleri
- 📊 Gerçek zamanlı portföy değeri takibi
- 📈 Günlük ve yıllık getiri hesaplaması
- 💼 Detaylı varlık dağılımı
- 🎯 Performans metrikleri

### Sayfalar ve Bölümler
1. **Genel Bakış** - Portföy özeti ve istatistikler
2. **Performans** - TradingView grafikleri ve hisse analizleri
3. **Raporlar** - Finansal raporlar ve sunumlar
4. **İletişim** - Yatırımcı ilişkileri iletişim formu

## 🛠️ Teknolojiler

- **HTML5** - Semantic markup
- **CSS3** - Modern styling, Grid, Flexbox, Animations
- **JavaScript** - TradingView API, DOM manipulation
- **TradingView Widgets** - Finansal veri entegrasyonu

## 📦 Kurulum

### Gereksinimler
- Modern web tarayıcısı (Chrome, Firefox, Safari, Edge)
- İnternet bağlantısı (TradingView widget'ları için)

### Kullanım

1. Projeyi klonlayın:
```bash
git clone <repo-url>
cd uz10i
```

2. `index.html` dosyasını bir web tarayıcısında açın:
```bash
# Veya basit bir HTTP server başlatın
python -m http.server 8000
# veya
npx serve
```

3. Tarayıcınızda `http://localhost:8000` adresini açın

## 🎨 Özelleştirme

### Portföy Verilerini Güncelleme

`script.js` dosyasındaki `portfolioData` objesini düzenleyin:

```javascript
const portfolioData = {
    totalValue: 1250000,
    dailyChange: 15750,
    dailyChangePercent: 1.28,
    yearlyReturn: 24.5,
    assets: [
        { symbol: 'AAPL', shares: 500, avgPrice: 150 },
        // Kendi varlıklarınızı ekleyin
    ]
};
```

### Hisse Senetlerini Değiştirme

TradingView sembollerini değiştirmek için `script.js` ve `index.html` dosyalarını düzenleyin:

```javascript
// Örnek: Tesla yerine başka bir hisse eklemek
{ "proName": "NASDAQ:NVDA", "title": "NVIDIA" }
```

### Renk Temasını Değiştirme

`styles.css` dosyasındaki CSS değişkenlerini düzenleyin:

```css
:root {
    --primary-color: #2962ff;
    --secondary-color: #00c853;
    /* Diğer renkler... */
}
```

## 📊 TradingView Widget'ları

Bu proje aşağıdaki TradingView widget'larını kullanır:

1. **Ticker Tape** - Hisse senedi banner'ı
2. **Advanced Chart** - Detaylı grafik analizi
3. **Mini Chart** - Kompakt performans grafikleri
4. **Market Overview** - Piyasa özeti

### Widget Konfigürasyonu

Her widget `script.js` dosyasında yapılandırılabilir:

```javascript
new TradingView.widget({
    "symbol": "NASDAQ:AAPL",  // Sembol değiştir
    "interval": "D",           // Zaman aralığı
    "timezone": "Europe/Istanbul",
    "theme": "dark",
    "locale": "tr"
});
```

## 🌐 Canlı Demo

Site doğrudan tarayıcıda çalışır ve herhangi bir backend gerektirmez.

## 📱 Responsive Tasarım

Site tüm cihazlarda çalışacak şekilde optimize edilmiştir:
- 📱 Mobil telefonlar
- 📱 Tabletler
- 💻 Dizüstü bilgisayarlar
- 🖥️ Masaüstü bilgisayarlar

## ⚡ Performans

- Lazy loading için optimize edilmiş
- Widget'lar asenkron yüklenir
- Smooth scroll animasyonları
- Responsive görsel öğeler

## 🔐 Güvenlik Notları

- Client-side only (backend yok)
- Hassas bilgiler saklanmaz
- TradingView resmi CDN kullanılır
- HTTPS önerilir (production için)

## 📝 Lisans

Bu proje özel kullanım içindir.

## 🤝 Katkıda Bulunma

1. Fork edin
2. Feature branch oluşturun (`git checkout -b feature/AmazingFeature`)
3. Commit edin (`git commit -m 'Add some AmazingFeature'`)
4. Push edin (`git push origin feature/AmazingFeature`)
5. Pull Request açın

## 📞 İletişim

Sorularınız için investor.relations@company.com adresine e-posta gönderin.

## 🙏 Teşekkürler

- [TradingView](https://www.tradingview.com/) - Finansal widget'lar için
- Modern CSS ve JavaScript topluluğu

---

**Not**: Bu site demo amaçlıdır. Gerçek finansal tavsiye sağlamaz. Yatırım kararları vermeden önce profesyonel danışman ile görüşün.
