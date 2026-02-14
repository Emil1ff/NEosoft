# 502 Bad Gateway Xətasını Həll Etmək

## Problem: Nginx Next.js server-ə qoşula bilmir

### 1. Next.js Server-in İşlədiyini Yoxlayın:

```bash
# Next.js server-in işlədiyini yoxlayın
curl http://localhost:3000

# Və ya
netstat -tulpn | grep 3000

# Və ya
ss -tulpn | grep 3000
```

**Əgər işləmirsə:**
```bash
cd /var/www/html  # və ya app qovluğunuz
npm start
```

**Və ya PM2 ilə:**
```bash
pm2 list
pm2 logs nesoft  # və ya app adınız
```

### 2. Nginx Konfiqurasiyasını Yoxlayın:

```bash
# Konfiqurasiya faylını açın
sudo nano /etc/nginx/sites-available/nesoft
```

**Düzgün konfiqurasiya belə olmalıdır:**
```nginx
server {
    listen 80;
    server_name 100.123.115.33;

    location / {
        proxy_pass http://127.0.0.1:3000;  # 127.0.0.1 istifadə edin, localhost deyil
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### 3. Nginx Log Fayllarına Baxın:

```bash
# Error log
sudo tail -f /var/log/nginx/error.log

# Və ya spesifik log
sudo tail -f /var/log/nginx/nesoft-error.log
```

### 4. Next.js Server-in Portunu Yoxlayın:

```bash
# Port 3000-də nə işləyir?
sudo lsof -i :3000

# Və ya
sudo netstat -tulpn | grep 3000
```

### 5. Firewall Yoxlayın:

```bash
# Firewall status
sudo ufw status

# Əgər aktivdirsə, 80 portunu açın
sudo ufw allow 80
sudo ufw allow 3000  # yalnız test üçün
```

### 6. Test Edin:

```bash
# Nginx konfiqurasiyasını test edin
sudo nginx -t

# Nginx-i reload edin (restart deyil)
sudo systemctl reload nginx

# Və ya restart
sudo systemctl restart nginx
```

### 7. Əgər Hələ Də İşləmirsə:

**A. Next.js server-i başqa terminalda işə salın:**
```bash
cd /var/www/html
npm start
```

**B. Başqa terminalda test edin:**
```bash
curl http://127.0.0.1:3000
```

**C. Nginx error log-a baxın:**
```bash
sudo tail -20 /var/log/nginx/error.log
```

### 8. PM2 ilə İşə Salın:

```bash
# PM2 quraşdırın
npm install -g pm2

# App-i işə salın
cd /var/www/html
pm2 start npm --name "nesoft" -- start

# Status yoxlayın
pm2 status
pm2 logs nesoft

# Avtomatik restart
pm2 save
pm2 startup
```

### 9. Əsas Səbəblər:

1. ✅ Next.js server işləmir → `npm start` və ya `pm2 start`
2. ✅ Yanlış port → `proxy_pass http://127.0.0.1:3000` yoxlayın
3. ✅ Firewall → Port 3000 açıq olmalıdır (localhost üçün)
4. ✅ Nginx konfiqurasiyası → `127.0.0.1` istifadə edin, `localhost` deyil

### 10. Quick Fix:

```bash
# 1. Next.js-i işə salın
cd /var/www/html
pm2 start npm --name "nesoft" -- start

# 2. Nginx konfiqurasiyasını düzəldin
sudo nano /etc/nginx/sites-available/nesoft
# proxy_pass http://127.0.0.1:3000; olduğundan əmin olun

# 3. Nginx-i reload edin
sudo nginx -t
sudo systemctl reload nginx

# 4. Test edin
curl http://127.0.0.1:3000
curl http://100.123.115.33
```

