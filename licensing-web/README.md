# Licensing Web (iPhone-friendly deploy)

هذا مشروع Next.js جاهز لموقع + لوحة تحكم:
- العميل يسجّل دخول بـ (Telegram Username + Password)
- الأدمن ينشئ عميل ويعطيه باسورد + يفعّل 30 يوم
- صفحة Status للعميل تعرض انتهاء الاشتراك

## المتطلبات (بدون لابتوب)
- GitHub repo
- Vercel
- Supabase (Postgres)

## الخطوات (من iPhone / Safari)
1) أنشئ مشروع في Supabase > Database > احصل على Connection string (DATABASE_URL).
2) ارفع ملفات المشروع إلى GitHub (Upload files).
3) في Vercel: Import Project من GitHub.
4) في Vercel > Settings > Environment Variables أضف:
   - DATABASE_URL = (من Supabase)
   - JWT_SECRET = أي سترنق طويل (مثلاً 40+ حرف)
   - ADMIN_PASSWORD = باسورد الأدمن
5) Deploy

## تهيئة قاعدة البيانات (مهم)
في Vercel > Deployments > افتح آخر Deployment Logs:
- أول تشغيل لازم تعمل migrate
- أسهل طريقة: من Supabase SQL Editor نفّذ جداول Prisma يدويًا أو استخدم `prisma migrate deploy` عبر بيئة Codespaces/Gitpod.
أفضل حل بدون لابتوب: افتح GitHub Codespaces للمشروع وشغل:
  npm i
  npx prisma migrate dev
ثم ادفع التغييرات (سيتم إنشاء prisma/migrations).

بعدها Vercel سيشغل `prisma migrate deploy` تلقائيًا أثناء build.

## صفحات
- /           دخول العميل
- /status     حالة الاشتراك
- /admin      دخول الأدمن
- /admin/dashboard لوحة الأدمن
