# Öz Serverinizə Deploy Etmək (Git olmadan)

## Variant 1: Node.js Server (Tövsiyə olunur) ⭐

### Addımlar:

#### 1. Lokalda Build Edin:
```bash
npm run build
```

#### 2. Serverə Atacaq Fayllar:
Aşağıdakı faylları və qovluqları serverə köçürün:

```
✅ .next/          (build edilmiş fayllar)
✅ package.json    (dependencies siyahısı)
✅ package-lock.json
✅ node_modules/   (və ya serverdə npm install edin)
✅ public/         (statik fayllar - şəkillər, vs.)
✅ .env.local      (əgər varsa - environment variables)
```

#### 3. Serverə Köçürmə:

**WinSCP və ya FileZilla ilə:**
- `.next` qovluğunu köçürün
- `package.json` və `package-lock.json` köçürün
- `public` qovluğunu köçürün
- `node_modules` köçürmək yerinə serverdə `npm install --production` edin (daha sürətli)

**SCP ilə (Linux/Mac terminal):**
```bash
scp -r .next package.json package-lock.json public server-user@your-server:/path/to/app
```

#### 4. Serverdə Quraşdırma:

SSH ilə serverə bağlanın:
```bash
ssh server-user@your-server
cd /path/to/app
```

Dependencies quraşdırın:
```bash
npm install --production
```

#### 5. Serveri İşə Salın:

**PM2 ilə (tövsiyə olunur):**
```bash
# PM2 quraşdırın (bir dəfə)
    npm install -g pm2

# Serveri işə salın
pm2 start npm --name "nesoft-portfolio" -- start

# Avtomatik restart üçün
pm2 save
pm2 startup
```

**Və ya sadəcə:**
```bash
npm start
```

#### 6. Nginx Konfiqurasiyası:

**IP ünvanı ilə (domain yoxdursa):**

`/etc/nginx/sites-available/nesoft` faylı yaradın:
```nginx
server {
    listen 80;
    server_name 100.123.115.33;  # Sizin IP ünvanınız

    location / {
        proxy_pass http://localhost:3000;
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

**Və ya default server kimi:**
```nginx
server {
    listen 80 default_server;
    server_name _;

    location / {
        proxy_pass http://localhost:3000;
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

Link yaradın və nginx-i restart edin:
```bash
sudo ln -s /etc/nginx/sites-available/nesoft /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

**Yoxlama:**
- Browser-də `http://100.123.115.33` açın
- Sayt görünməlidir

**Diqqət:** IP ünvanı ilə SSL (HTTPS) Let's Encrypt ilə işləməyəcək. SSL üçün domain lazımdır.

---

## Variant 2: Static Export (API routes işləməyəcək)

⚠️ **Diqqət:** Bu variant API routes işləməyəcək (authenticate, check-auth, rss, og/generate, vs.)

### Addımlar:

#### 1. next.config.mjs-i dəyişdirin:
```javascript
import mdx from "@next/mdx";

const withMDX = mdx({
  extension: /\.mdx?$/,
  options: {},
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Bu sətri əlavə edin
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  transpilePackages: ["next-mdx-remote"],
  images: {
    unoptimized: true, // Static export üçün lazımdır
  },
  sassOptions: {
    compiler: "modern",
    silenceDeprecations: ["legacy-js-api"],
  },
};

export default withMDX(nextConfig);
```

#### 2. Build Edin:
```bash
npm run build
```

#### 3. Export Olunmuş Fayllar:
- `.next/out/` qovluğunda statik fayllar olacaq
- Bu qovluğu serverə köçürün

#### 4. Serverdə:
- `.next/out/` qovluğundakı faylları web server-in root qovluğuna köçürün
- Nginx və ya Apache konfiqurasiyası edin

**Nginx konfiqurasiyası (static):**
```nginx
server {
    listen 80 default_server;
    server_name _;
    root /path/to/.next/out;
    index index.html;

    location / {
        try_files $uri $uri.html $uri/ =404;
    }
}
```

**Və ya IP ilə:**
```nginx
server {
    listen 80;
    server_name 100.123.115.33;
    root /path/to/.next/out;
    index index.html;

    location / {
        try_files $uri $uri.html $uri/ =404;
    }
}
```

---

## Environment Variables

Serverdə `.env.local` faylı yaradın:
```bash
PAGE_ACCESS_PASSWORD=your_password_here
NEXT_PUBLIC_BASE_URL=https://your-domain.com
```

---

## Yeniləmə Prosesi:

Hər dəfə yeniləmək üçün:

1. Lokalda dəyişiklik edin
2. `npm run build` edin
3. `.next` qovluğunu serverə köçürün
4. Serverdə `pm2 restart nesoft-portfolio` edin

---

## Tövsiyə: Variant 1 (Node.js Server)

Çünki:
- ✅ API routes işləyir
- ✅ Server-side rendering
- ✅ Dinamik məzmun
- ✅ Daha çox funksionallıq

