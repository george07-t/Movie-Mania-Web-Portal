# 🚀 Production Deployment Checklist

## ✅ Pre-Deployment

- [x] All documentation files cleaned up (only README.md and SETUP.md remain)
- [x] .env.local configured with production API URL
- [x] .gitignore properly excludes .env files and build artifacts
- [x] Production build successful (`npm run build`)
- [x] All TypeScript types valid
- [x] ESLint passed

## 📦 What to Push to GitHub

### Files to Include:
- ✅ All source code (`app/`, `components/`, `store/`, `lib/`, `types/`)
- ✅ Configuration files (`package.json`, `tsconfig.json`, `next.config.mjs`, `tailwind.config.ts`, etc.)
- ✅ Documentation (`README.md`, `SETUP.md`)
- ✅ `.gitignore` file

### Files Automatically Excluded:
- ❌ `node_modules/` (dependencies)
- ❌ `.next/` (build output)
- ❌ `.env.local` (environment variables - **NEVER commit this!**)
- ❌ Build artifacts

## 🔧 Vercel Deployment Steps

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Production ready"
   git push origin main
   ```

2. **Deploy on Vercel:**
   - Visit [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel auto-detects Next.js settings

3. **Add Environment Variable:**
   - In project settings → Environment Variables
   - Add: `NEXT_PUBLIC_API_URL` = `https://movie-mania-agent.onrender.com`
   - Apply to: Production, Preview, Development

4. **Deploy:**
   - Click "Deploy"
   - Wait ~2 minutes
   - Your app is live! 🎉

## 🌐 Post-Deployment

### Verify Deployment:
- [ ] Visit your Vercel URL
- [ ] Test chat functionality
- [ ] Wait for cold start (1-2 min on first load)
- [ ] Verify session persistence
- [ ] Test on mobile device

### Custom Domain (Optional):
- Go to Vercel project settings → Domains
- Add your custom domain
- Follow DNS configuration instructions

## 🔒 Security Checks

- [x] `.env.local` is in `.gitignore`
- [x] No API keys or secrets in code
- [x] Environment variables configured in Vercel
- [x] CORS enabled on backend

## 📊 Performance

- Build Size: ~158 KB First Load JS
- Static Generation: All routes pre-rendered
- Lighthouse Score Target: 90+

## 🐛 Common Issues

### Issue: "API connection failed"
**Solution:** Verify `NEXT_PUBLIC_API_URL` is set in Vercel environment variables

### Issue: "Module not found"
**Solution:** Clear Vercel build cache and redeploy

### Issue: Cold start taking too long
**Expected:** Backend cold starts take 1-2 minutes (Render free tier behavior)

## 📈 Monitoring

After deployment, monitor:
- Response times
- Error rates
- Session creation success
- API cold start frequency

## 🔄 Future Updates

To deploy updates:
```bash
git add .
git commit -m "Update: description"
git push origin main
```

Vercel automatically redeploys on push to main branch.

## 📝 Environment Variables Reference

| Variable | Value | Required |
|----------|-------|----------|
| `NEXT_PUBLIC_API_URL` | `https://movie-mania-agent.onrender.com` | ✅ Yes |

---

**Status:** ✅ Production Ready  
**Build:** ✅ Successful  
**Deploy Target:** Vercel  
**Estimated Deploy Time:** 2 minutes
