# 🚀 Deployment Guide for IboyIndustries Landing Page

## Quick Deploy Options

### 1. **Vercel** (Recommended - Easiest)

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy from project directory
vercel

# Follow prompts (all defaults work fine)
```

**Result**: Live on `iboy-industries.vercel.app`  
**Pros**: Free, automatic deployment on git push, fast CDN  
**Time**: 2 minutes

---

### 2. **Netlify**

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod

# Build output: dist/
```

**Result**: Live on `iboy-industries.netlify.app`  
**Pros**: Free, GitHub integration, form handling, edge functions  
**Time**: 3 minutes

---

### 3. **GitHub Pages**

```bash
# 1. Create GitHub repo: iboy-industries
# 2. Add to package.json:
"homepage": "https://username.github.io/iboy-industries"

# 3. Add deploy script
npm install gh-pages --save-dev

# 4. Update package.json scripts:
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"

# 5. Deploy
npm run deploy
```

**Result**: Live on `username.github.io/iboy-industries`  
**Pros**: Free with GitHub, integrated with version control  
**Time**: 5 minutes

---

### 4. **Traditional Web Host** (cPanel, etc.)

```bash
# 1. Build locally
npm run build

# 2. Upload dist/ folder contents via FTP
#    to your public_html or www folder

# 3. OR use SSH:
scp -r dist/* user@host:/public_html/

# 4. Access via domain: example.com
```

**Result**: Live on your domain  
**Pros**: Full control, custom domain immediately  
**Time**: 10 minutes

---

### 5. **Docker Deployment** (Advanced)

Create `Dockerfile`:
```dockerfile
FROM node:25-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

Build and deploy:
```bash
docker build -t iboy-industries .
docker run -p 3000:3000 iboy-industries
```

---

## Pre-Deployment Checklist

### ✅ Code Quality
- [ ] Run `npm run build` successfully
- [ ] No console errors or warnings
- [ ] All links working
- [ ] Form validation tested
- [ ] Mobile responsiveness verified

### ✅ Content Updates
- [ ] Company name/branding correct
- [ ] Contact information updated
- [ ] Service descriptions finalized
- [ ] All social links working
- [ ] Email/WhatsApp links functional

### ✅ Performance
- [ ] Build size < 100KB gzipped
- [ ] All images optimized
- [ ] Animations smooth (60fps)
- [ ] Mobile load time < 3s
- [ ] Lighthouse score > 90

### ✅ SEO & Analytics (Optional)
- [ ] Meta tags updated in index.html
- [ ] Open Graph tags added
- [ ] Google Analytics ID (if using)
- [ ] Sitemap.xml (optional)
- [ ] robots.txt (optional)

### ✅ Security
- [ ] No API keys exposed
- [ ] .env.local not committed
- [ ] .gitignore includes node_modules
- [ ] Form endpoints secure
- [ ] HTTPS enabled

---

## Environment Setup for Production

### Update .env.local (Create if deploying):

```env
VITE_API_ENDPOINT=https://api.yourdomain.com
VITE_CONTACT_EMAIL=info@iboyindustries.com
VITE_CONTACT_PHONE=+1 (555) 123-4567
VITE_CONTACT_WHATSAPP=https://wa.me/15551234567
VITE_GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
```

---

## Post-Deployment Steps

### 1. **Verify Live Site**
```
✓ Site loads on custom domain
✓ All pages accessible
✓ Mobile view works
✓ Forms functional
✓ Links working
✓ No 404 errors
```

### 2. **Set Up Analytics** (Optional)
```javascript
// Add to App.jsx for Google Analytics
useEffect(() => {
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
}, [])
```

### 3. **Configure Domain**
```
For custom domain (example.com):

1. Update DNS records to point to host
2. Set SSL certificate (usually automatic)
3. Update CNAME or A records
4. Wait 24-48 hours for propagation
```

### 4. **Monitor Performance**
```
Use Tools:
- Google Lighthouse (DevTools)
- Pagespeed Insights
- GTmetrix
- WebPageTest
```

---

## Deployment Platform Comparison

| Platform | Cost | Setup Time | CDN | SSL | GitHub Integration |
|----------|------|-----------|-----|-----|------------------|
| **Vercel** | Free | 2 min | ✅ | ✅ | ✅ |
| **Netlify** | Free | 3 min | ✅ | ✅ | ✅ |
| **GitHub Pages** | Free | 5 min | ✅ | ✅ | ✅ |
| **Traditional Host** | $5-20/mo | 10 min | ❌ | ✅ | ❌ |
| **AWS** | Free tier | 15 min | ✅ | ✅ | ✅ |

---

## Custom Domain Setup (Vercel)

```
1. Register domain (GoDaddy, Namecheap, etc.)
2. In Vercel dashboard → Settings → Domains
3. Add your domain
4. Update DNS records:
   - CNAME: alias.vercel-dns.com
   - Or use A records provided
5. SSL certificate auto-provisioned
6. Wait 24-48 hours
```

---

## Troubleshooting

### **Build Fails**
```bash
# Clear cache and rebuild
rm -rf node_modules dist
npm install
npm run build

# Check for TypeScript errors
npm run build -- --verbose
```

### **White Screen on Deploy**
```
1. Check console for errors
2. Verify build output (dist/ folder)
3. Confirm correct build command
4. Check environment variables
5. Clear browser cache (Ctrl+Shift+Delete)
```

### **Animations Slow on Production**
```
1. Check bundle size
2. Disable browser extensions
3. Test on different browsers
4. Profile with DevTools Performance tab
5. Ensure hardware acceleration enabled
```

### **Form Not Submitting**
```
1. Check network tab for API errors
2. Verify CORS headers (if using API)
3. Test locally first
4. Check backend endpoint
5. Validate form data
```

---

## Continuous Deployment (GitHub)

### Auto-deploy on push (Vercel):

```bash
# 1. Push code to GitHub
git add .
git commit -m "Update landing page"
git push origin main

# 2. Vercel automatically deploys
# 3. Check https://vercel.com/dashboard
```

### Auto-deploy on push (Netlify):

```bash
# 1. Connect GitHub repo in Netlify UI
# 2. Set build command: npm run build
# 3. Set publish directory: dist
# 4. Save
# 5. Any git push triggers deploy
```

---

## Performance Optimization (Post-Deploy)

### Enable Compression
```
Most platforms do this automatically:
- Gzip compression for assets
- Brotli for modern browsers
- Image optimization
- Cache headers
```

### Add Caching Headers
```
dist/index.html
- Cache-Control: no-cache, no-store

dist/assets/*
- Cache-Control: max-age=31536000, immutable
```

### Monitor Metrics
```
Core Web Vitals:
- LCP (Largest Contentful Paint): < 2.5s
- FID (First Input Delay): < 100ms
- CLS (Cumulative Layout Shift): < 0.1
```

---

## Rollback Procedure

### Vercel
```
1. Dashboard → Deployments
2. Find previous version
3. Click "..." → "Promote to Production"
```

### Netlify
```
1. Deploys tab
2. Select earlier deployment
3. Click "Restore this deploy"
```

### GitHub Pages
```
git log --oneline
git revert <commit-hash>
git push origin main
```

---

## Final Checklist Before Going Live

```
HOSTING
☐ Domain registered
☐ DNS configured
☐ SSL certificate active
☐ Environment variables set

CONTENT
☐ Brand name correct
☐ Contact info updated
☐ Services accurate
☐ No placeholder text
☐ Images optimized

FUNCTIONALITY
☐ Forms working
☐ Links functional
☐ Animations smooth
☐ Mobile responsive
☐ No console errors

PERFORMANCE
☐ <3s load time
☐ >90 Lighthouse score
☐ Animations 60fps
☐ No memory leaks

SEO & SECURITY
☐ Meta tags set
☐ Mobile-friendly
☐ HTTPS enabled
☐ No API keys exposed
☐ Form validation active

TESTING
☐ Desktop testing
☐ Mobile testing
☐ Cross-browser
☐ Speed test
☐ SEO audit
```

---

## Post-Launch Monitoring

### Daily (First Week)
- Monitor uptime
- Check error logs
- Track visitor analytics
- Test all forms

### Weekly (First Month)
- Review Core Web Vitals
- Check for broken links
- Monitor performance
- Track conversions

### Monthly
- Review analytics
- Update content as needed
- Check SSL certificate
- Backup files

---

## Support & Help

### Common Issues & Solutions
1. **High bounce rate** → Improve page speed, check analytics
2. **Form not receiving emails** → Check email service, spam folder
3. **Mobile layout broken** → Test with Chrome DevTools responsive mode
4. **Animations laggy** → Reduce animation count, check hardware acceleration

### Additional Resources
- Vercel Docs: vercel.com/docs
- Netlify Docs: netlify.com/docs
- Framer Motion: framer.com/motion
- Tailwind CSS: tailwindcss.com/docs

---

## Next Steps

1. **Choose Platform**: Vercel recommended (easiest)
2. **Prepare Content**: Update all text and contact info
3. **Test Locally**: `npm run dev` and `npm run build`
4. **Deploy**: Follow selected platform guide
5. **Verify**: Test live site thoroughly
6. **Promote**: Share your new landing page!

---

**Ready to go live? Pick a platform and deploy!** 🚀

Time from now to live site: **5-15 minutes**
