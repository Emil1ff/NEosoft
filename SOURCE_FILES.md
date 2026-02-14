# Source Faylları Serverə Köçürmək

## Problem: Serverdə source kodlar yoxdur

### Həll: Bütün source faylları serverə köçürün

#### Serverdə nə olmalıdır:

```
/var/www/html/
├── .next/              (build edilmiş fayllar - build-dən sonra)
├── node_modules/       (dependencies)
├── package.json
├── package-lock.json
├── public/            (statik fayllar)
├── src/               ⚠️ BU YOXDUR - KÖÇÜRMƏK LAZIMDIR
│   ├── app/
│   ├── components/
│   ├── resources/
│   └── ...
├── next.config.mjs    ⚠️ BU DA YOXDUR
├── tsconfig.json      ⚠️ BU DA YOXDUR
└── ...
```

#### WinSCP/FileZilla ilə köçürmək lazım olan fayllar:

**Mütləq köçürmək lazımdır:**
- ✅ `src/` qovluğu (bütün source kodlar)
- ✅ `next.config.mjs`
- ✅ `tsconfig.json`
- ✅ `.env.local` (əgər varsa)

**Artıq köçürülmüşdür:**
- ✅ `package.json`
- ✅ `package-lock.json`
- ✅ `public/`
- ✅ `node_modules/` (və ya serverdə quraşdırılacaq)

#### Addımlar:

**1. Lokalda (Windows):**
- WinSCP/FileZilla açın
- `src/` qovluğunu serverə köçürün
- `next.config.mjs` köçürün
- `tsconfig.json` köçürün

**2. Serverdə:**
```bash
cd /var/www/html

# Yoxlayın
ls -la
# src/ qovluğu görünməlidir

# Build edin
npm run build

# İşə salın
pm2 start npm --name "nesoft" -- start
pm2 save
```

---

## Alternativ: Lokalda Build Edib Serverə Atmaq

**Əgər source kodları köçürmək istəmirsinizsə:**

**1. Lokalda build edin:**
```bash
cd C:\Users\vivex\Desktop\magic-portfolio
npm run build
```

**2. Serverə köçürün:**
- `.next/` qovluğunu köçürün (build edilmiş)
- `package.json`, `package-lock.json`
- `public/`

**3. Serverdə:**
```bash
cd /var/www/html
npm install --production
pm2 start npm --name "nesoft" -- start
```

**Bu variant daha yaxşıdır çünki:**
- ✅ Source kodları serverdə olmaya bilər
- ✅ Build lokalda daha sürətli
- ✅ Serverdə yalnız production faylları

