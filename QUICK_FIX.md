# Quick Fix: 502 Bad Gateway

## Problem: Next.js server işləmir

### Həll:

#### 1. App qovluğuna keçin:
```bash
cd /var/www/html
```

#### 2. Next.js server-i işə salın:

**Variant A: PM2 ilə (tövsiyə olunur):**
```bash
# PM2 quraşdırın (əgər yoxdursa)
npm install -g pm2

# Serveri işə salın
pm2 start npm --name "nesoft" -- start

# Status yoxlayın
pm2 status

# Log-lara baxın
pm2 logs nesoft

# Avtomatik restart
pm2 save
pm2 startup
```

**Variant B: Sadəcə npm start:**
```bash
npm start
```

#### 3. Port 3000-in işlədiyini yoxlayın:
```bash
# Port 3000-də nə işləyir?
sudo netstat -tulpn | grep 3000

# Və ya
sudo ss -tulpn | grep 3000

# Test edin
curl http://127.0.0.1:3000
```

#### 4. Əgər port 3000-də heç nə yoxdursa:

**Build edilməmiş ola bilər:**
```bash
cd /var/www/html

# Build edin
npm run build

# Sonra işə salın
pm2 start npm --name "nesoft" -- start
```

#### 5. Nginx-i reload edin:
```bash
sudo systemctl reload nginx
```

#### 6. Test edin:
```bash
# Browser-də açın
http://100.123.115.33
```

---

## Əgər Hələ Də İşləmirsə:

### Build edilməmişdirsə:
```bash
cd /var/www/html
npm run build
pm2 restart nesoft
```

### Dependencies yoxdursa:
```bash
cd /var/www/html
npm install --production
npm run build
pm2 start npm --name "nesoft" -- start
```

### Port başqa bir şey tərəfindən istifadə olunur:
```bash
# Port 3000-də nə var?
sudo lsof -i :3000

# Əgər başqa proses varsa, onu dayandırın
# Və ya Next.js-i başqa portda işə salın
PORT=3001 npm start
```

### PM2 prosesi yoxdursa:
```bash
pm2 list
# Əgər boşdursa:
cd /var/www/html
pm2 start npm --name "nesoft" -- start
pm2 save
```

---

## Əsas Addımlar (Qısa):

```bash
# 1. App qovluğuna keçin
cd /var/www/html

# 2. Build edin (əgər etməmisinizsə)
npm run build

# 3. PM2 ilə işə salın
pm2 start npm --name "nesoft" -- start

# 4. Status yoxlayın
pm2 status
pm2 logs nesoft

# 5. Test edin
curl http://127.0.0.1:3000
```

