# Serverə Deploy Etmək

## 1. Vercel (Ən Asan Yol) ⭐

### Addımlar:
1. **Vercel hesabı yaradın**: https://vercel.com
2. **GitHub-a push edin** (əgər yoxdursa):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```
3. **Vercel-də import edin**:
   - Vercel dashboard-a daxil olun
   - "Add New Project" düyməsinə basın
   - GitHub repo-nuzu seçin
   - Vercel avtomatik olaraq Next.js-i tanıyacaq
   - "Deploy" düyməsinə basın

**Avantajlar:**
- ✅ Avtomatik build və deploy
- ✅ SSL sertifikatı (HTTPS)
- ✅ CDN
- ✅ Pulsuz plan mövcuddur
- ✅ Hər commit-dən sonra avtomatik deploy

---

## 2. Node.js Server (Manual Deploy)

### Server tələbləri:
- Node.js 18+ və npm
- PM2 (process manager)

### Addımlar:

#### A. Lokalda build edin:
```bash
npm run build
```

#### B. Serverə faylları köçürün:
```bash
# SCP ilə (Linux/Mac):
scp -r .next package.json package-lock.json node_modules server-user@your-server:/path/to/app

# WinSCP və ya FileZilla ilə (Windows):
# .next, package.json, package-lock.json, node_modules qovluqlarını köçürün
```

#### C. Serverdə quraşdırın:
```bash
# Serverə SSH ilə bağlanın
ssh server-user@your-server

# App qovluğuna keçin
cd /path/to/app

# Dependencies quraşdırın (əgər node_modules köçürməmisinizsə)
npm install --production

# PM2 ilə işə salın
npm install -g pm2
pm2 start npm --name "nesoft-portfolio" -- start
pm2 save
pm2 startup
```

#### D. Nginx konfiqurasiyası (nginx.conf):
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## 3. Static Export (Statik Fayllar)

### Əgər API routes və server-side rendering lazım deyilsə:

#### A. next.config.mjs-i dəyişdirin:
```javascript
const nextConfig = {
  output: 'export', // Bu sətri əlavə edin
  // ... digər konfiqurasiyalar
};
```

#### B. Build edin:
```bash
npm run build
```

#### C. Export olunmuş fayllar:
- `.next/out/` qovluğunda statik fayllar olacaq
- Bu faylları istənilən static hosting-ə (Netlify, GitHub Pages, vs.) yükləyə bilərsiniz

---

## 4. Docker ilə Deploy

### Dockerfile yaradın:
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

### Build və run:
```bash
docker build -t nesoft-portfolio .
docker run -p 3000:3000 nesoft-portfolio
```

---

## Environment Variables

Serverdə lazım ola biləcək environment variables:

```bash
# .env.local faylı yaradın
PAGE_ACCESS_PASSWORD=your_password_here
NEXT_PUBLIC_BASE_URL=https://your-domain.com
```

---

## Tövsiyə olunan: Vercel

Vercel Next.js üçün ən yaxşı seçimdir çünki:
- ✅ Sıfır konfiqurasiya
- ✅ Avtomatik optimizasiya
- ✅ Global CDN
- ✅ Pulsuz SSL
- ✅ Avtomatik scaling

