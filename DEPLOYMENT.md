# Deployment Guide

This guide explains how to deploy OceanData to various platforms.

## Prerequisites

- Node.js v16 or higher
- npm or yarn package manager
- Git
- Account on deployment platform

## Local Deployment

### Development Environment

```bash
# Clone the repository
git clone <repository-url>
cd ocean-data

# Install dependencies
npm install

# Start development server
npm run dev
```

Server will run at `http://localhost:5173`

### Production Build

```bash
# Install dependencies
npm install

# Build for production
npm run build

# Preview production build locally
npm run preview
```

---

## Deployment Platforms

### Vercel (Recommended)

Vercel is optimized for Vite and React applications.

**Steps:**

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Set environment variables in Vercel dashboard
7. Deploy

**Environment Variables:**
```
VITE_API_URL=https://your-api.com
VITE_ENABLE_ANIMATIONS=true
```

---

### Netlify

**Steps:**

1. Connect your GitHub repository to Netlify
2. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
3. Add environment variables:
   ```
   VITE_API_URL=https://your-api.com
   ```
4. Deploy

**netlify.toml Configuration:**
```toml
[build]
command = "npm run build"
publish = "dist"

[build.environment]
NODE_VERSION = "18"
```

---

### GitHub Pages

**Steps:**

1. Update `vite.config.ts`:
   ```typescript
   export default defineConfig({
     base: '/ocean-data/', // your repo name
   })
   ```

2. Create `.github/workflows/deploy.yml`:
   ```yaml
   name: Deploy

   on:
     push:
       branches: [ main ]

   jobs:
     build:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v3
         - uses: actions/setup-node@v3
           with:
             node-version: 18
         - run: npm install
         - run: npm run build
         - uses: peaceiris/actions-gh-pages@v3
           with:
             github_token: ${{ secrets.GITHUB_TOKEN }}
             publish_dir: ./dist
   ```

3. Go to Settings → Pages → Build and deployment
4. Select "Deploy from a branch" and choose `gh-pages` branch

---

### Docker Deployment

**Dockerfile:**
```dockerfile
FROM node:18-alpine as builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=builder /app/dist dist
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]
```

**Build and Run:**
```bash
docker build -t ocean-data .
docker run -p 3000:3000 ocean-data
```

---

### AWS Deployment

#### S3 + CloudFront (Static)

```bash
# Build the project
npm run build

# Upload to S3
aws s3 sync dist/ s3://your-bucket-name/

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
```

#### EC2 (Full Server)

1. Launch EC2 instance (Ubuntu 20.04)
2. Connect via SSH
3. Install Node.js:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```
4. Clone repository and build
5. Use PM2 for process management:
   ```bash
   npm install -g pm2
   pm2 start npm --name "ocean-data" -- start
   pm2 startup
   pm2 save
   ```

---

### Heroku (Deprecated)

Heroku removed its free tier, but Heroku deployment process remains available for paid plans.

---

## Environment Variables

Required environment variables for production:

```
# API Configuration
VITE_API_URL=https://api.youromain.com
VITE_API_TIMEOUT=5000

# Feature Flags
VITE_ENABLE_ANIMATIONS=true
VITE_ENABLE_3D_VISUALIZATION=true

# Analytics
VITE_ANALYTICS_ID=your-analytics-id

# Theme
VITE_DEFAULT_THEME=dark

# Debug Mode
VITE_DEBUG=false
```

---

## Performance Optimization

### Before Deployment

1. **Run build analysis:**
   ```bash
   npm run build
   ```

2. **Check bundle size:**
   ```bash
   npm install -g vite-plugin-visualizer
   ```

3. **Optimize images:**
   - Compress all images before deployment
   - Use WebP format where possible

4. **Enable compression:**
   - Gzip compression on server
   - Enable minification in build

### CDN Configuration

- Use a CDN for static assets
- Set appropriate cache headers
- Enable GZIP compression

---

## SSL/TLS Certificate

For HTTPS deployment:

### Let's Encrypt (Free)

```bash
# Using Certbot
sudo certbot certonly --standalone -d yourdomain.com

# Renew automatically
sudo systemctl enable certbot.timer
```

---

## Monitoring and Logging

### Error Tracking
- Set up Sentry for error tracking
- Monitor error rates in dashboard

### Analytics
- Configure Google Analytics
- Track user behavior and performance

### Performance Monitoring
- Use New Relic or DataDog
- Monitor API response times

---

## Rollback Procedure

If issues occur after deployment:

1. **Vercel:** Click "Deployments" → Select previous version → "Promote to Production"
2. **Netlify:** Go to "Deploys" → Select previous → "Publish deploy"
3. **GitHub Pages:** Revert to previous commit and push

---

## Post-Deployment Checklist

- [ ] Test all functionality
- [ ] Verify environment variables are set
- [ ] Check error logs
- [ ] Monitor performance metrics
- [ ] Test on multiple browsers
- [ ] Verify SSL certificate
- [ ] Check API connectivity
- [ ] Validate mobile responsiveness

---

## Troubleshooting

### Build Fails
```bash
# Clear node modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### API Connection Issues
- Verify API URL in environment variables
- Check CORS settings
- Verify firewall rules

### Performance Issues
- Check bundle size
- Enable caching
- Optimize images
- Consider CDN

---

For support, please open an issue on GitHub or contact the maintainers.
