# CipherShield Deployment Guide

Deploy CipherShield to Vercel with MongoDB Atlas.

## 1. MongoDB Atlas Setup

1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a database user with read/write permissions
3. Whitelist IP addresses:
   - For development: your local IP
   - For Vercel: `0.0.0.0/0` (allow all — Atlas handles auth)
4. Get your connection string:
   ```
   mongodb+srv://<user>:<password>@cluster.mongodb.net/ciphershield?retryWrites=true&w=majority
   ```

## 2. Vercel Deployment

### Option A: Vercel CLI

```bash
npm i -g vercel
cd ciphershield
vercel
```

### Option B: GitHub Integration

1. Push code to GitHub
2. Import project in [vercel.com/new](https://vercel.com/new)
3. Set root directory to `ciphershield`
4. Framework preset: Next.js

## 3. Environment Variables (Vercel Dashboard)

Add these in **Settings → Environment Variables**:

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB Atlas connection string | `mongodb+srv://...` |
| `AUTH_SECRET` | Auth.js secret (32+ chars) | Generate with `openssl rand -base64 32` |
| `AUTH_URL` | Production URL | `https://your-domain.vercel.app` |
| `NEXT_PUBLIC_APP_URL` | Public app URL | `https://your-domain.vercel.app` |
| `NEXT_PUBLIC_APP_NAME` | App name | `CipherShield` |
| `JWT_SECRET` | JWT signing secret | Generate with `openssl rand -base64 32` |
| `SMTP_HOST` | Email SMTP host | `smtp.gmail.com` |
| `SMTP_PORT` | SMTP port | `587` |
| `SMTP_USER` | SMTP username | `your@gmail.com` |
| `SMTP_PASSWORD` | SMTP app password | Gmail app password |
| `SMTP_FROM` | From address | `CipherShield <noreply@ciphershield.com>` |
| `ADMIN_EMAIL` | Seeder admin email | `admin@ciphershield.com` |
| `ADMIN_PASSWORD` | Seeder admin password | Strong password |
| `RATE_LIMIT_MAX` | Max requests per window | `100` |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window (ms) | `60000` |

## 4. Post-Deployment Steps

1. **Seed the database:**
   ```bash
   curl -X POST https://your-domain.vercel.app/api/seed
   ```

2. **Verify admin login:**
   - Visit `/login`
   - Sign in with admin credentials
   - Confirm redirect to `/admin`

3. **Change default admin password** immediately in production

4. **Configure custom domain** in Vercel dashboard

5. **Enable HTTPS** (automatic on Vercel)

## 5. Security Checklist

- [ ] Change default admin password
- [ ] Use strong `AUTH_SECRET` and `JWT_SECRET`
- [ ] Restrict MongoDB Atlas IP whitelist if possible
- [ ] Configure SMTP for email verification
- [ ] Review rate limit settings
- [ ] Enable Vercel Analytics (optional)
- [ ] Set up monitoring/alerts

## 6. Custom Domain

1. Add domain in Vercel → Settings → Domains
2. Update DNS records as instructed
3. Update `AUTH_URL` and `NEXT_PUBLIC_APP_URL` to custom domain
4. Redeploy

## 7. Troubleshooting

### Database connection fails
- Verify `MONGODB_URI` is correct
- Check Atlas IP whitelist includes `0.0.0.0/0`
- Ensure database user has correct permissions

### Auth not working
- Verify `AUTH_SECRET` is set
- Ensure `AUTH_URL` matches deployment URL exactly
- Check browser cookies are enabled

### Emails not sending
- Verify SMTP credentials
- For Gmail: use App Password, not account password
- Check spam folder for test emails

### Build fails
- Ensure all environment variables are set
- Run `npm run build` locally to debug
- Check Node.js version (18+ required)

## 8. Scaling Considerations

- **Rate limiting:** Replace in-memory limiter with Redis (Upstash) for multi-instance
- **File uploads:** Use AWS S3 or Cloudinary for document/report storage
- **Real-time messaging:** Add Pusher or Socket.io for true real-time
- **Caching:** Add Redis cache for frequently accessed data
- **CDN:** Vercel Edge Network handles static assets automatically

## 9. Monitoring

Recommended tools:
- **Vercel Analytics** — Performance monitoring
- **MongoDB Atlas Monitoring** — Database metrics
- **Sentry** — Error tracking (add `@sentry/nextjs`)

## 10. Backup Strategy

- Enable MongoDB Atlas automated backups
- Export enrollments regularly via admin CSV export
- Keep environment variables backed up securely (1Password, etc.)
