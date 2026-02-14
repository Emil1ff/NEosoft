# Final Fix: Build və Start

## Problem: Build edilməyib, 502 Bad Gateway

### Həll:

#### 1. PM2 prosesini dayandırın:
```bash
pm2 stop nesoft
pm2 delete nesoft
```

#### 2. Lock faylını silin:
```bash
cd /var/www/html
rm -rf .next/lock
```

#### 3. BUILD EDİN (vacibdir!):
```bash
cd /var/www/html
npm run build
```

**Build bir neçə dəqiqə çəkə bilər. Gözləyin.**

#### 4. Build uğurlu olduqdan sonra işə salın:
```bash
pm2 start npm --name "nesoft" -- start
pm2 save
```

#### 5. Status və log-lara baxın:
```bash
pm2 status
pm2 logs nesoft
```

#### 6. Test edin:
```bash
curl http://127.0.0.1:3000
```

---

## Tam Addımlar (Copy-Paste):

```bash
# 1. PM2 prosesini dayandırın
pm2 stop nesoft
pm2 delete nesoft

# 2. App qovluğuna keçin
cd /var/www/html

# 3. Lock faylını silin
rm -rf .next/lock

# 4. BUILD EDİN (bu vacibdir və bir neçə dəqiqə çəkə bilər)
npm run build

# 5. Build uğurlu olduqdan sonra (✓ Compiled successfully görsəniz)
pm2 start npm --name "nesoft" -- start

# 6. Status yoxlayın
pm2 status

# 7. Log-lara baxın
pm2 logs nesoft --lines 20

# 8. Test edin
curl http://127.0.0.1:3000

# 9. Save edin
pm2 save
```

---

## Build Uğurlu Olduqdan Sonra:

Build uğurlu olduqdan sonra belə bir mesaj görəcəksiniz:
```
✓ Compiled successfully
✓ Generating static pages
✓ Finalizing page optimization
```

**Ondan sonra** `pm2 start` edin.

