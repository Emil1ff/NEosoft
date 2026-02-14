# Lokalda Build Edib Serverə Atmaq (Daha Sürətli)

## Problem: Server yavaşdır (i3 2-ci nəsil, 8GB RAM, Live USB)

### Həll: Lokalda build edib serverə atın

#### 1. Lokalda (Windows) Build Edin:

```bash
# Windows PowerShell-də
cd C:\Users\vivex\Desktop\magic-portfolio
npm run build
```

**Build uğurlu olduqdan sonra `.next` qovluğu hazır olacaq.**

#### 2. Serverə Köçürün:

**WinSCP və ya FileZilla ilə:**
- `.next/` qovluğunu köçürün (build edilmiş fayllar)
- `package.json` və `package-lock.json` köçürün
- `public/` qovluğunu köçürün
- `node_modules/` köçürməyin (serverdə quraşdırın)

#### 3. Serverdə:

```bash
cd /var/www/html

# Dependencies quraşdırın (yalnız production)
npm install --production

# PM2 ilə işə salın
pm2 start npm --name "nesoft" -- start
pm2 save
```

---

## Avantajlar:

✅ **Çox daha sürətli** - Windows-da build daha sürətli olacaq
✅ **Server yükü azalır** - Build prosesi serverdə işləmir
✅ **Daha az problem** - Build xətaları lokalda görünür

---

## Alternativ: Serverdə Build Davam Etsin

Əgər serverdə build işləyirsə, gözləyin. Live USB-də çox yavaş ola bilər (10-20 dəqiqə çəkə bilər).

**Build zamanı:**
- Terminalı bağlamayın
- Gözləyin
- Build tamamlanana qədər

**Build tamamlandıqdan sonra:**
```bash
pm2 start npm --name "nesoft" -- start
pm2 save
curl http://127.0.0.1:3000
```

