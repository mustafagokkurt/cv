# Mustafa Gökkurt — Interactive CV Website

React 18 + TypeScript + Vite ile geliştirilmiş, **GitHub Pages** üzerinden yayınlanmaya hazır etkileşimli özgeçmiş (CV) web sitesi.

## Özellikler

- **Türkçe / İngilizce (TR / EN)** anlık dil değişimi
- **Koyu / Açık (Dark / Light)** tema desteği
- **Etkileşimli Sistem Mimarisi (COBOL → Java 21 / gRPC / React 18 / AI Akışı)** katman inceleme paneli
- **Teknik Yetkinlik Matrisi** ve deneyim zaman çizelgesi ile senkronize **teknoloji filtreleme**
- **Hızlı Komut Paleti (`Ctrl + K` / `⌘ + K`)** ile bölümler arası geçiş ve filtreleme
- **Yazdır / PDF Olarak Kaydet (`@media print`)** desteği

## Yerel Geliştirme

```bash
npm install
npm run dev
```

Üretim derlemesi:

```bash
npm run build
```

## GitHub Pages Üzerinde Yayınlama

Bu depo `.github/workflows/deploy.yml` dosyası ile otomatik GitHub Pages dağıtımına hazırdır:

1. Değişiklikleri `main` branch'ine push edin.
2. GitHub deposunda **Settings → Pages → Build and deployment → Source** bölümünden **GitHub Actions** seçeneğini seçin.
3. Workflow tamamlandığında siteniz `https://mustafagokkurt.github.io/cv/` adresinde yayına alınacaktır.
