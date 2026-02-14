# Port 3000 Artıq İstifadə Olunur

## Problem: Port 3000 artıq istifadə olunur

### Həll:

#### 1. Port 3000-də nə işləyir yoxlayın:

```bash
# Port 3000-də nə var?
sudo lsof -i :3000

# Və ya
sudo netstat -tulpn | grep 3000

# Və ya
sudo ss -tulpn | grep 3000
```

#### 2. PM2 prosesləri yoxlayın:

```bash
pm2 list
pm2 logs
```

#### 3. Əgər PM2-də proses varsa:

**Status yoxlayın:**
```bash
pm2 status
```

**Əgər işləyirsə, log-lara baxın:**
```bash
pm2 logs nesoft
```

**Əgər işləmir, restart edin:**
```bash
pm2 restart nesoft
```

**Əgər yoxdursa, yeni işə salın:**
```bash
cd /var/www/html
pm2 start npm --name "nesoft" -- start
```

#### 4. Əgər başqa proses istifadə edirsə:

**Prosesi tapın və dayandırın:**
```bash
# Proses ID-ni tapın
sudo lsof -i :3000

# Prosesi dayandırın (PID-ni əvəz edin)
sudo kill -9 PID

# Və ya
sudo pkill -f "next start"
```

**Sonra yenidən işə salın:**
```bash
cd /var/www/html
pm2 start npm --name "nesoft" -- start
```

#### 5. Əgər .next qovluğu yoxdursa:

**Build edin:**
```bash
cd /var/www/html
npm run build
pm2 start npm --name "nesoft" -- start
```

#### 6. Test edin:

```bash
# Port 3000-in işlədiyini yoxlayın
curl http://127.0.0.1:3000

# Browser-də açın
http://100.123.115.33
```

---

## Quick Fix:

```bash
# 1. PM2 proseslərini yoxlayın
pm2 list

# 2. Əgər nesoft varsa, restart edin
pm2 restart nesoft

# 3. Əgər yoxdursa, işə salın
cd /var/www/html
pm2 start npm --name "nesoft" -- start

# 4. Status yoxlayın
pm2 status
pm2 logs nesoft

# 5. Test edin
curl http://127.0.0.1:3000
```

