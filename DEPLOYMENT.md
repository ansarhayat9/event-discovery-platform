# Deployment Guide for EventSphere

This guide will help you deploy EventSphere to various platforms.

## 🚀 Vercel Deployment (Recommended)

### Step 1: Prepare Your Repository

1. **Clean up your project**:
   - Remove any unnecessary files
   - Ensure all dependencies are in `package.json`
   - Test your build locally: `npm run build`

2. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Initial commit - EventSphere ready for deployment"
   git push origin main
   ```

### Step 2: Deploy on Vercel

1. **Go to Vercel**:
   - Visit [vercel.com](https://vercel.com)
   - Sign up/Login with your GitHub account

2. **Import Project**:
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings

3. **Configure Build Settings**:
   - Framework Preset: Next.js
   - Build Command: `npm run build` (auto-detected)
   - Output Directory: `.next` (auto-detected)
   - Install Command: `npm install` (auto-detected)

4. **Deploy**:
   - Click "Deploy"
   - Wait for deployment to complete
   - Your site will be live at `https://your-project-name.vercel.app`

### Step 3: Custom Domain (Optional)

1. **Add Domain**:
   - Go to your project dashboard
   - Click "Domains" tab
   - Add your custom domain
   - Follow DNS configuration instructions

## 🌐 Alternative Deployment Options

### Netlify

1. **Connect Repository**:
   - Go to [netlify.com](https://netlify.com)
   - Connect your GitHub repository

2. **Build Settings**:
   - Build Command: `npm run build`
   - Publish Directory: `out` (for static export)
   - Or use: `.next` (for serverless functions)

3. **Deploy**:
   - Click "Deploy site"
   - Your site will be live

### Railway

1. **Connect Repository**:
   - Go to [railway.app](https://railway.app)
   - Connect your GitHub repository

2. **Configure**:
   - Railway auto-detects Next.js
   - No additional configuration needed

3. **Deploy**:
   - Automatic deployment on push

### DigitalOcean App Platform

1. **Create App**:
   - Go to DigitalOcean App Platform
   - Connect your GitHub repository

2. **Configure**:
   - Source: GitHub repository
   - Build Command: `npm run build`
   - Run Command: `npm start`

3. **Deploy**:
   - Click "Create Resources"

## 🔧 Environment Variables

If you need environment variables:

1. **In Vercel**:
   - Go to Project Settings → Environment Variables
   - Add your variables

2. **In Netlify**:
   - Go to Site Settings → Environment Variables
   - Add your variables

3. **In Railway**:
   - Go to Variables tab
   - Add your variables

## 📊 Analytics Setup

EventSphere includes Vercel Analytics. To enable:

1. **In Vercel Dashboard**:
   - Go to your project
   - Enable Analytics in the Analytics tab

2. **Custom Analytics**:
   - Add your analytics code to `app/layout.tsx`
   - Or use Google Analytics, Mixpanel, etc.

## 🚨 Troubleshooting

### Build Errors

1. **TypeScript Errors**:
   - Check `tsconfig.json` configuration
   - Ensure all types are properly defined

2. **Dependency Issues**:
   - Run `npm install` locally
   - Check `package.json` for missing dependencies

3. **Image Optimization**:
   - Ensure images are in the `public` folder
   - Check image paths in components

### Performance Issues

1. **Bundle Size**:
   - Use `npm run build` to check bundle size
   - Consider code splitting for large components

2. **Image Optimization**:
   - Use Next.js Image component
   - Optimize image sizes

## 📈 Post-Deployment

### SEO Optimization

1. **Meta Tags**:
   - Update `app/layout.tsx` with your site's metadata
   - Add Open Graph tags

2. **Sitemap**:
   - Generate sitemap for better SEO
   - Submit to Google Search Console

### Monitoring

1. **Analytics**:
   - Set up Google Analytics
   - Monitor user behavior

2. **Error Tracking**:
   - Use Sentry or similar service
   - Monitor for runtime errors

## 🔄 Continuous Deployment

### Automatic Deployments

- **Vercel**: Automatic on every push to main branch
- **Netlify**: Automatic on every push
- **Railway**: Automatic on every push

### Branch Deployments

- **Preview Deployments**: Automatic for pull requests
- **Staging**: Deploy from develop branch
- **Production**: Deploy from main branch

## 📝 Deployment Checklist

- [ ] Repository is clean and organized
- [ ] All dependencies are in `package.json`
- [ ] Build runs successfully locally (`npm run build`)
- [ ] No TypeScript errors
- [ ] Images are optimized and in `public` folder
- [ ] Environment variables are configured
- [ ] Analytics is set up
- [ ] Custom domain is configured (if needed)
- [ ] SSL certificate is active
- [ ] Site is accessible and functional

## 🆘 Support

If you encounter issues:

1. Check the platform's documentation
2. Review build logs for errors
3. Test locally first
4. Check environment variables
5. Verify all dependencies are installed

---

**Happy Deploying! 🚀**
