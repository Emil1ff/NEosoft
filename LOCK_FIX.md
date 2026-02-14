# Build Lock Xətasını Həll Etmək

## Problem: Build lock faylı var

### Həll:

#### 1. Lock faylını silin:
```bash
cd /var/www/html
rm -rf .next/lock
```

#### 2. Əgər build prosesi işləyirsə, dayandırın:
```bash
# Build proseslərini tapın
ps aux | grep "next build"

# Prosesi dayandırın (PID-ni əvəz edin)
kill -9 PID

# Və ya
pkill -f "next build"
```

#### 3. Yenidən build edin:
```bash
cd /var/www/html
npm run build
```

#### 4. Build uğurlu olduqdan sonra işə salın:
```bash
pm2 start npm --name "nesoft" -- start
pm2 save
```

---

## Quick Fix:

```bash
# 1. Lock faylını silin
cd /var/www/html
rm -rf .next/lock

# 2. Build proseslərini dayandırın (əgər varsa)
pkill -f "next build"

# 3. Build edin
npm run build

# 4. İşə salın
pm2 start npm --name "nesoft" -- start
pm2 save
```

