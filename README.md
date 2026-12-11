# REGENVELLE — متجر عناية بالبشرة

موقع React + Vite + Tailwind CSS (عربي/إنجليزي، الأسعار بالجنيه المصري).

## التشغيل على Visual Studio Code

1. ثبّت **Node.js** (نسخة LTS) من https://nodejs.org
2. افتح VS Code ← **File → Open Folder** ← اختر مجلد المشروع.
3. افتح الترمينال: **Terminal → New Terminal** ثم نفّذ:

```bash
npm install      # مرة واحدة فقط لتثبيت الحزم
npm run dev      # تشغيل الموقع للتطوير (يفتح على http://localhost:5173)
npm run build    # إنشاء النسخة النهائية داخل dist/
```

## أين أعدّل؟

| الملف | الغرض |
| --- | --- |
| `src/config.ts` | رسوم الشحن، حد الشحن المجاني، رقم واتساب، البريد |
| `src/content.ts` | كل النصوص (عربي/إنجليزي) + المنتجات والأسعار (بالجنيه) + المحافظات |
| `src/App.tsx` | هيكل الصفحة وأقسامها |
| `src/components/CartDrawer.tsx` | السلة ونموذج الطلب |
| `src/components/ProductModal.tsx` | نافذة تفاصيل المنتج |
| `src/index.css` | الألوان والخطوط والحركات |
| `index.html` | عنوان الصفحة والخطوط |

## إضافة منتج جديد
أضف عنصرًا جديدًا إلى مصفوفة `products` في `src/content.ts` (الاسم، الوصف، السعر بالجنيه، الصورة).

## استقبال الطلبات على واتساب
ضع رقمك في `WHATSAPP_NUMBER` داخل `src/config.ts` بصيغة دولية بدون `+`
(مثال: `201012345678`) فيظهر زر "أرسلي الطلب عبر واتساب" بعد تأكيد الطلب.

> ملاحظة: نموذج الطلب حاليًا تجريبي (بدون خادم). لحفظ الطلبات فعليًا اربطه بخدمة مثل Google Sheets أو Firebase أو API خاص بك داخل دالة `submit` في `CartDrawer.tsx`.

## الرفع على GitHub (لمشاركته أو للنشر)

```bash
git init
git add .
git commit -m "REGENVELLE store"
git branch -M main
git remote add origin https://github.com/USERNAME/regenvelle.git
git push -u origin main
```

للنشر المجاني: Netlify أو Vercel أو GitHub Pages — الأمر `npm run build` والمجلد `dist`.
