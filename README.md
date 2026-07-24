# Ati Kahve web sitesi

React + Vite + Framer Motion ile kurulu, responsive tek sayfa site.

## Geliştirme

```powershell
npm install
npm run dev
```

Ardından Vite'ın verdiği adrese (genelde `http://localhost:5173`) gidin.

## Yayın derlemesi

```powershell
npm run build
```

`vite build` çıktıyı `dist/` içine üretir, ardından `scripts/prepare-hosting.js`
onu OpenAI Sites runtime'ına (`dist/server/index.js` + `dist/.openai/`) paketler.

## Yapı

- `index.html` — Vite giriş noktası (`#root` + `/src/main.jsx`)
- `src/App.jsx` — bölümleri birleştirir
- `src/components/` — Header, Hero, Story, Menu, Experience, Gallery, Location, Visit, Footer
- `src/data.js` — menü, galeri, iletişim verileri
- `src/motion.js` — ortak Framer Motion presetleri (reveal / stagger / inView)
- `src/index.css` — tüm stiller
- `public/assets/` — görseller (build'de `/assets/...` olarak servis edilir)

Menü fiyatları kaynaklarda doğrulanamadığı için bilerek `₺—` olarak bırakıldı.
