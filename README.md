# DOUGH THEORY — Premium Donut Shop

موقع كامل لمحل دونتس (Next.js 16 + React 19 + TypeScript + Tailwind CSS v4).

## التشغيل على جهازك (VS Code)

### 1) المتطلبات
- Node.js نسخة 20 أو أحدث — حمّلها من https://nodejs.org (اختار LTS)
- VS Code

### 2) فك الضغط وافتح الفولدر
فك ضغط الملف، وفي VS Code: `File → Open Folder` واختار الفولدر اللي فيه `package.json`.

### 3) نزّل المكتبات (مرة واحدة بس)
افتح التيرمنال في VS Code (`Ctrl + ~`) واكتب:

```bash
npm install
```

> استخدم `npm install` مش `npm ci` عشان الـ lockfile يتحدّث لو النسخ اختلفت شوية.

### 4) شغّل الموقع

```bash
npm run dev
```

افتح المتصفح على http://localhost:3000

### 5) رقم الواتساب
اعمل ملف اسمه `.env.local` في نفس مكان `package.json` وحط فيه:

```
NEXT_PUBLIC_WHATSAPP_NUMBER=201012345678
```

- الرقم بصيغة دولية، أرقام بس، من غير `+` ولا مسافات.
- مثال لمصري: `20` + رقم الموبايل من غير الصفر اللي في الأول.
- لو الملف مش موجود، الموقع بيستخدم رقم مؤقت `201000000000` (طلبات واتساب مش هتوصل لحد).
- بعد تعديل الملف لازم تعمل restart للسيرفر (`Ctrl + C` وبعدين `npm run dev` تاني).

## أوامر مفيدة

| الأمر | بيعمل إيه |
| --- | --- |
| `npm run dev` | سيرفر التطوير على بورت 3000 |
| `npm run build` | build للإنتاج (لازم يعدي من غير أخطاء قبل النشر) |
| `npm run start` | تشغيل نسخة الإنتاج بعد الـ build |
| `npm run lint` | فحص الكود |
| `npx tsc --noEmit` | فحص الأنواع (TypeScript) |

## أهم الملفات

```
app/
  page.tsx              الصفحة الرئيسية
  layout.tsx            الخطوط + الميتاداتا + الـ CartProvider
  globals.css           كل ألوان الموقع والخطوط (Design tokens)
  checkout/page.tsx     صفحة إتمام الطلب
  design-system/page.tsx  صفحة مراجعة نظام التصميم (مخفية من السيرش)
  sitemap.ts / robots.ts  SEO

components/
  layout/     الهيدر، الفوتر، درج السلة
  sections/   أقسام الصفحة الرئيسية (Hero, Featured, Story, ...)
  product/    كارت المنتج
  checkout/   فورم الطلب
  ui/         عناصر صغيرة (Button, Chip, Field, Price, ...)

lib/
  products.ts   بيانات المنتجات (الاسم، السعر، الصورة، التاجات)
  cart.ts       حساب الإجماليات
  cart-store.ts السلة + الحفظ في localStorage
  checkout.ts   فاليديشن الفورم + بناء رسالة الواتساب
  site.ts       رقم الواتساب، سعر التوصيل، اسم الموقع، الدومين

public/images/  صور المنتجات
```

## تعديل المحتوى

- **المنتجات والأسعار**: `lib/products.ts`
- **التوصيل المجاني ورسوم التوصيل**: `lib/site.ts`
- **رقم الواتساب**: `.env.local` (أو الـ fallback في `lib/site.ts`)
- **الألوان والخطوط**: `app/globals.css`
- **أقسام الصفحة الرئيسية**: `app/page.tsx` + `components/sections/`

## ملاحظات مهمة

- الدفع **مش أونلاين**: الفورم بيجهز رسالة واتساب فيها كل تفاصيل الطلب، والعميل بيبعتها للمحل ويتدفع عند الاستلام.
- السلة بتتحفظ في المتصفح (`localStorage`) وبتفضل بعد الـ refresh وبين التابات.
- كل الصور والبيانات الحالية (منتجات، أسعار، فروع، تقييمات) **محتوى تجريبي** — بدّله ببياناتك الحقيقية قبل النشر.
- لو هتنشر على Vercel: ارفع الفولدر على GitHub واستوردها في Vercel، وضيف `NEXT_PUBLIC_WHATSAPP_NUMBER` في Environment Variables.
