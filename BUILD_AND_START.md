# Build və Start

## Problem: Build edilməyib

### Həll:

#### 1. PM2 prosesini dayandırın:
```bash
pm2 stop nesoft
pm2 delete nesoft
```

#### 2. Build edin:
```bash
cd /var/www/html
npm run build
```

#### 3. Build uğurlu olduqdan sonra işə salın:
```bash
pm2 start npm --name "nesoft" -- start
pm2 save
```

#### 4. Test edin:
```bash
curl http://127.0.0.1:3000
```

---

## Tam Addımlar:

```bash
# 1. PM2 prosesini dayandırın
pm2 stop nesoft
pm2 delete nesoft

# 2. App qovluğuna keçin
cd /var/www/html

# 3. Build edin (bu bir neçə dəqiqə çəkə bilər)
npm run build

# 4. Build uğurlu olduqdan sonra işə salın
pm2 start npm --name "nesoft" -- start

# 5. Status yoxlayın
pm2 status

# 6. Log-lara baxın
pm2 logs nesoft

# 7. Test edin
curl http://127.0.0.1:3000

# 8. Save edin
pm2 save
```

---

## Əgər Build Xətası Varsa:

**Dependencies yoxdursa:**
```bash
cd /var/www/html
npm install
npm run build
```

**Memory problemi varsa:**
```bash
# Node.js memory limit artırın
export NODE_OPTIONS="--max-old-space-size=4096"
npm run build
```

