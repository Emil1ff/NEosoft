# Təmiz Restart - Bütün PM2 Proseslərini Dayandırmaq

## Problem: Çoxlu PM2 prosesləri və Internal Server Error

### Həll:

#### 1. Bütün PM2 proseslərini dayandırın:
```bash
pm2 stop all
pm2 delete all
```

#### 2. Port 3000-də qalan prosesləri tapın və dayandırın:
```bash
sudo lsof -i :3000
# Və ya
sudo netstat -tulpn | grep 3000

# Prosesi dayandırın
sudo kill -9 PID
```

#### 3. Təmiz restart:
```bash
cd /var/www/html

# Yalnız bir proses işə salın
pm2 start npm --name "nesoft" -- start

# Status yoxlayın
pm2 status

# Log-lara baxın
pm2 logs nesoft
```

#### 4. Əgər Internal Server Error varsa:

**Log-lara baxın:**
```bash
pm2 logs nesoft --lines 50
```

**Build edilməmiş ola bilər:**
```bash
cd /var/www/html
npm run build
pm2 restart nesoft
```

**Environment variables yoxdur:**
```bash
cd /var/www/html
# .env.local faylı yaradın (əgər lazımsa)
nano .env.local
```

#### 5. Test edin:
```bash
curl http://127.0.0.1:3000
```

---

## Quick Fix (Tam Təmizlik):

```bash
# 1. Bütün PM2 proseslərini dayandırın
pm2 stop all
pm2 delete all

# 2. Port 3000-də qalan prosesləri tapın
sudo lsof -i :3000
# Və ya
sudo pkill -f "next"

# 3. App qovluğuna keçin
cd /var/www/html

# 4. Build edin (əgər etməmisinizsə)
npm run build

# 5. Yalnız bir proses işə salın
pm2 start npm --name "nesoft" -- start

# 6. Status və log-lara baxın
pm2 status
pm2 logs nesoft

# 7. Test edin
curl http://127.0.0.1:3000

# 8. Save edin
pm2 save
```

