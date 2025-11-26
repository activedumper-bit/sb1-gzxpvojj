# Deployment Guide - Smackky Jackzz PWA

## Pre-Deployment Checklist

- [x] Build completes successfully (`npm run build`)
- [x] PWA manifest configured
- [x] Service worker implemented
- [x] Icons prepared (need generation)
- [ ] Environment variables configured
- [ ] Domain/hosting selected
- [ ] HTTPS certificate (required for PWA)

## Deployment Options

### Option 1: Vercel (Recommended)

**Pros:** Zero config, automatic HTTPS, CDN, great for React/Vite apps

#### Steps:

1. **Install Vercel CLI** (optional):
   ```bash
   npm install -g vercel
   ```

2. **Deploy via CLI**:
   ```bash
   vercel
   ```
   Or **Deploy via Git**:
   - Push code to GitHub
   - Import project at [vercel.com/new](https://vercel.com/new)
   - Vercel auto-detects Vite configuration

3. **Configure Environment Variables** (if needed):
   - Go to Project Settings → Environment Variables
   - Add your Supabase variables:
     - `VITE_SUPABASE_URL`
     - `VITE_SUPABASE_ANON_KEY`

4. **Custom Domain** (optional):
   - Go to Project Settings → Domains
   - Add your domain (e.g., smackkyjackzz.com)
   - Update DNS records as instructed

**Build Settings:**
- Framework Preset: Vite
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

---

### Option 2: Netlify

**Pros:** Excellent PWA support, serverless functions, form handling

#### Steps:

1. **Install Netlify CLI** (optional):
   ```bash
   npm install -g netlify-cli
   ```

2. **Create netlify.toml**:
   ```toml
   [build]
     command = "npm run build"
     publish = "dist"

   [[redirects]]
     from = "/*"
     to = "/index.html"
     status = 200

   [[headers]]
     for = "/*"
       [headers.values]
       X-Frame-Options = "DENY"
       X-Content-Type-Options = "nosniff"
       X-XSS-Protection = "1; mode=block"
       Referrer-Policy = "strict-origin-when-cross-origin"

   [[headers]]
     for = "/sw.js"
       [headers.values]
       Cache-Control = "public, max-age=0, must-revalidate"
       Service-Worker-Allowed = "/"

   [[headers]]
     for = "/manifest.json"
       [headers.values]
       Content-Type = "application/manifest+json"
   ```

3. **Deploy**:
   - Connect GitHub repo at [app.netlify.com](https://app.netlify.com)
   - Or use CLI: `netlify deploy --prod`

4. **Environment Variables**:
   - Site Settings → Environment Variables
   - Add Supabase credentials

---

### Option 3: GitHub Pages

**Pros:** Free, simple for static sites

#### Steps:

1. **Install gh-pages**:
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**:
   ```json
   {
     "homepage": "https://yourusername.github.io/repo-name",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Update vite.config.ts**:
   ```typescript
   export default defineConfig({
     base: '/repo-name/', // if using project pages
     plugins: [react()],
   })
   ```

4. **Deploy**:
   ```bash
   npm run deploy
   ```

5. **Enable HTTPS**:
   - GitHub Settings → Pages → Enforce HTTPS

**Note:** Service workers require HTTPS. Use custom domain for production.

---

### Option 4: Cloudflare Pages

**Pros:** Fast global CDN, DDoS protection, free SSL

#### Steps:

1. **Connect Repository**:
   - Go to [dash.cloudflare.com](https://dash.cloudflare.com)
   - Pages → Create a project → Connect to Git

2. **Build Configuration**:
   - Framework preset: Vite
   - Build command: `npm run build`
   - Build output directory: `dist`

3. **Environment Variables**:
   - Settings → Environment variables
   - Add Supabase credentials

4. **Custom Domain**:
   - Custom domains → Set up custom domain

---

### Option 5: Firebase Hosting

**Pros:** Google infrastructure, free SSL, easy rollbacks

#### Steps:

1. **Install Firebase CLI**:
   ```bash
   npm install -g firebase-tools
   firebase login
   ```

2. **Initialize Firebase**:
   ```bash
   firebase init hosting
   ```
   - Select: Use existing project or create new
   - Public directory: `dist`
   - Single-page app: `Yes`
   - GitHub deploys: `Optional`

3. **Deploy**:
   ```bash
   npm run build
   firebase deploy --only hosting
   ```

---

## PWA-Specific Deployment Requirements

### 1. HTTPS is Mandatory
- PWAs require HTTPS (except localhost)
- All recommended platforms provide automatic SSL
- Service workers won't register without HTTPS

### 2. Service Worker Headers
Ensure your hosting serves the service worker with correct headers:
```
Service-Worker-Allowed: /
Cache-Control: no-cache
```

### 3. Manifest Headers
```
Content-Type: application/manifest+json
```

### 4. Icon Generation
Before deploying, generate actual icons:
1. Open `src/utils/generateIcons.html` in browser
2. Download all generated icons
3. Place in `public/icons/` directory
4. Rebuild: `npm run build`

### 5. Cache Busting
When deploying updates:
- Update `CACHE_NAME` in `public/sw.js`
- Example: `smackky-jackzz-v2`, `smackky-jackzz-v3`, etc.
- This forces service worker to update

---

## Environment Variables Setup

Create `.env.production` (don't commit):
```bash
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Add these to your hosting platform's environment variables.

---

## Post-Deployment Testing

### 1. Lighthouse Audit
- Open deployed site in Chrome
- DevTools → Lighthouse
- Run PWA audit
- Should score 100 on PWA category

### 2. Test Installation
- Desktop: Look for install icon in address bar
- Android: Menu → Install app
- iOS: Share → Add to Home Screen

### 3. Test Offline Mode
- Install the app
- Turn off network
- App should still load

### 4. Verify Service Worker
- DevTools → Application → Service Workers
- Should show "activated and running"

### 5. Test on Multiple Devices
- iPhone Safari
- Android Chrome
- Desktop Chrome/Edge
- Desktop Safari/Firefox

---

## Monitoring & Analytics

### Recommended Tools:
1. **Google Analytics 4** - Track installations and usage
2. **Sentry** - Error tracking
3. **Lighthouse CI** - Automated PWA audits
4. **Web Vitals** - Performance monitoring

### Key Metrics to Track:
- PWA installation rate
- Offline usage
- Service worker update success rate
- Performance (FCP, LCP, CLS, FID)
- User engagement (installed vs browser)

---

## Troubleshooting

### Service Worker Not Updating
```bash
# Clear all caches
# Update CACHE_NAME in sw.js
# Rebuild and redeploy
```

### Icons Not Showing
- Verify icons are in `public/icons/`
- Check manifest.json paths
- Clear browser cache
- Use absolute paths in manifest

### App Not Installable
- Ensure HTTPS is enabled
- Check manifest is served correctly
- Verify service worker is registered
- Use Chrome DevTools → Application → Manifest

### Install Prompt Not Appearing
- Must be served over HTTPS
- User must visit site at least once
- User hasn't dismissed prompt before
- Check browser install criteria

---

## Quick Deploy Commands

### Vercel
```bash
npm run build && vercel --prod
```

### Netlify
```bash
npm run build && netlify deploy --prod
```

### Firebase
```bash
npm run build && firebase deploy --only hosting
```

---

## Security Considerations

1. **Never commit** `.env` files
2. **Enable CORS** properly for Supabase
3. **Set CSP headers** for production
4. **Use RLS policies** in Supabase
5. **Validate all user inputs** server-side
6. **Keep dependencies updated**: `npm audit fix`

---

## Support & Resources

- [PWA Checklist](https://web.dev/pwa-checklist/)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [Supabase Docs](https://supabase.com/docs)
- [Web.dev PWA](https://web.dev/progressive-web-apps/)

---

## Next Steps

1. ✅ Choose hosting platform
2. ✅ Generate PWA icons
3. ✅ Configure environment variables
4. ✅ Deploy to staging
5. ✅ Test thoroughly
6. ✅ Deploy to production
7. ✅ Set up custom domain
8. ✅ Configure analytics
9. ✅ Monitor performance
