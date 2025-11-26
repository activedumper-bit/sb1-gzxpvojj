# Quick Start Deployment Guide

## Before You Deploy

### 1. Generate PWA Icons
```bash
# Open the icon generator in your browser
open src/utils/generateIcons.html
# Or manually open in browser, download icons, and place in public/icons/
```

### 2. Configure Environment Variables
Copy the example file and fill in your Supabase credentials:
```bash
cp .env.example .env
```

Edit `.env` with your actual values from Supabase dashboard.

---

## Deploy to Vercel (Recommended - Fastest)

### Method 1: CLI
```bash
npm install -g vercel
npm run deploy:vercel
```

### Method 2: Git Integration
1. Push code to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your repository
4. Add environment variables
5. Deploy

**Time to deploy:** ~2 minutes

---

## Deploy to Netlify

### Method 1: CLI
```bash
npm install -g netlify-cli
netlify login
npm run deploy:netlify
```

### Method 2: Drag & Drop
```bash
npm run build
```
Then drag the `dist` folder to [app.netlify.com/drop](https://app.netlify.com/drop)

**Time to deploy:** ~2 minutes

---

## Deploy to Firebase

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
# Select: Use existing project or create new
# Public directory: dist
# Single-page app: Yes
npm run deploy:firebase
```

**Time to deploy:** ~3 minutes

---

## Post-Deployment Checklist

After deploying:

1. **Test HTTPS**: Ensure site loads with `https://`
2. **Test Installation**: Look for install button in browser
3. **Test Offline**: Install app, go offline, verify it works
4. **Run Lighthouse**: Chrome DevTools → Lighthouse → PWA audit
5. **Test on Mobile**: Try installing on real device

---

## Common Issues

### Icons Not Showing
- Generate icons using `src/utils/generateIcons.html`
- Place in `public/icons/` directory
- Rebuild: `npm run build`
- Redeploy

### Service Worker Not Registering
- Verify HTTPS is enabled (not HTTP)
- Check browser console for errors
- Clear cache and hard refresh

### Environment Variables Not Working
- Prefix all variables with `VITE_`
- Add them in hosting platform dashboard
- Redeploy after adding variables

---

## Next Steps

1. Set up custom domain
2. Configure analytics
3. Monitor performance
4. Test on multiple devices

See `DEPLOYMENT.md` for detailed instructions.
