# TEKRA Commerce V4

Next.js App Router, React, GSAP, PostgreSQL. This is a development release, not a verified production deployment.

## Local setup
Requires Node.js 22, npm, Docker Compose.
1. Copy `.env.example` to `.env`. Set a URL-safe database password in both DATABASE_URL and POSTGRES_PASSWORD, a strong admin password and a random secret of at least 32 characters (generate with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`).
2. `docker compose up -d --wait` (initializes schema on a fresh volume).
3. `npm install`
4. `npm run dev`
5. Visit http://localhost:3000/admin and sign in. Seed products are unpublished and stock is zero. Enter verified product data, upload photos, set stock and publish.
6. Enable `ORDERS_ENABLED=true` in .env and restart to accept manual-payment order requests. No online payment is implemented. Confirm payment and shipping manually before marking confirmed/shipped.
7. `npm test` runs pure order-validation tests. `npm run build` and `npm start` require a configured database. Production cookies require HTTPS.

## Routes
- `/` animated storefront; `/products/[slug]` canonical product detail
- `/admin` Persian admin; `/api/admin` revision-checked catalog updates
- `/api/orders` creates pending requests with server-side pricing and transactional stock decrement
- `/api/admin/orders` list and state transitions; cancellation restores existing SKU stock
- `/api/admin/media` upload JPEG/PNG/WebP (5 MB maximum); `/api/media/[id]` serves bytes
- `/sitemap.xml`, `/robots.txt`

## Data and deployment limitations
Catalog is JSONB inside PostgreSQL with a row lock and revision counter; orders and media use separate tables. Each product represents one color; sizes have separate inventory. Avoid removing sizes or changing product IDs after orders. Database media storage is adequate for a small initial catalog; migrate to object storage for scale. The global login attempt limit is a basic safeguard, not a full identity system. Before public exposure add checkout abuse prevention, idempotency, reservation expiry, audit logging, backup/restore procedures, HTTPS, secure secrets, dependency/security review and integration tests. Pending orders reserve stock until manually cancelled or confirmed. Orders listing is limited to the latest 200. No customer accounts, payment gateway, automated shipping, coupon engine or full CMS yet. The storefront remains primarily English and checkout/admin Persian; full RTL storefront and Persian copy are pending. Seed photos are placeholders. No live Google indexing until SITE_LIVE=true and SITE_URL is set to the actual HTTPS domain. Confirm product schema, Lighthouse and Search Console after deployment. Do not publish placeholder products.

## Verification
Five pure Node unit tests passed. Dependency installation/build/browser/database integration were not verified in the creation environment (dependencies not available offline). Run the setup above and test purchase/cancellation, concurrent orders, uploads and admin sign-in on a staging server before launch.

## نسخه فارسی V5
فروشگاه به فارسی و RTL تبدیل شده؛ لوگوی لاتین، تصاویر و GSAP حفظ شده‌اند. داده اولیه فارسی فقط برای دیتابیس تازه اعمال می‌شود؛ در دیتابیس موجود، نام و شرح محصولات و محتوای Hero را از پنل مدیریت فارسی کنید. شماره تلفن با ارقام فارسی نیز پذیرفته و پیش از ارسال نرمال می‌شود. پنج تست واحد سفارش موفق بوده‌اند؛ Build و تست مرورگری تأیید نشده‌اند. درگاه پرداخت هنوز متصل نیست.
