# AMR-Gym

منصة تدريب وتغذية عربية مبنية باستخدام React + TypeScript + Vite + Firebase، مع تجربة Mobile-first وPWA.

## ما الذي يعمل في النسخة الحالية؟

- صفحة هبوط وباقات تجريبية مع روابط التسجيل.
- تسجيل حساب ودخول المتدرب عبر Firebase Authentication عند ضبط إعدادات Firebase.
- وضع Demo محلي يعمل دون Firebase لتجربة التنقل والواجهات. بيانات Demo محفوظة في `localStorage` على الجهاز فقط، وليست نظام مصادقة آمنًا ولا تصلح للإنتاج.
- لوحة متدرب، مكتبة أطعمة محلية تضم أكثر من 200 صنف، إضافة/حذف الوجبات، وحساب السعرات والبروتين والكربوهيدرات والدهون حسب كمية الجرام.
- صفحة تمارين، مؤقت راحة، وتسجيل الجلسات.
- صفحة تقدم تعتمد على السجلات الفعلية بدل أرقام تجريبية ثابتة.
- لوحة مدرب، قائمة متدربين، تفاصيل المتدرب، ومحرر خطط الوجبات والتمارين.
- Firebase Security Rules وIndexes، وإعدادات PWA، واختبارات لحساب العناصر الغذائية.
- صورة Hero أصلية في `public/assets/hero-gym.png`، قابلة للاستبدال مع الاحتفاظ بنفس المسار أو تعديل المسار في المكون.

> أسعار العضويات، المراجعة المعروضة في Landing Page، وبعض بيانات التدريب في وضع Demo أمثلة شكلية فقط. لا توجد بوابة دفع حقيقية في هذا الإصدار. القيم الغذائية تقديرية داخل ملف JSON، ويجب مراجعتها بقاعدة بيانات موثوقة أو ملصقات المنتجات قبل تشغيل الخدمة تجاريًا.

## المتطلبات

- Node.js 22.12 أو أحدث (مناسب لـ Vite 8).
- npm.
- مشروع Firebase (للمصادقة والبيانات الحقيقية).

## التشغيل محليًا

```bash
npm install
cp .env.example .env.local
npm run dev
```

يمكن فتح الموقع دون وضع قيم Firebase؛ سيعمل حينها في وضع Demo. لا تستخدم هذا الوضع لحسابات أو بيانات حقيقية.

## إعداد Firebase

1. أنشئ مشروعًا من Firebase Console.
2. فعّل Email/Password في Authentication.
3. أنشئ قاعدة Cloud Firestore.
4. انسخ إعدادات Firebase Web App إلى `.env.local`:

```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
VITE_COACH_LOGIN_EMAIL=admin@example.com
VITE_COACH_WHATSAPP=
VITE_FIREBASE_APPCHECK_SITE_KEY=
```

مفاتيح إعداد Firebase الخاصة بالويب ليست بديلًا عن قواعد Firestore. لا تضع Service Account JSON أو كلمات مرور أو مفاتيح Admin في مجلد `public` أو أي متغير `VITE_`.

5. انشر قواعد البيانات والفهارس:

```bash
npx firebase-tools login
npx firebase-tools use your-project-id
npx firebase-tools deploy --only firestore:rules,firestore:indexes
```

6. أنشئ حساب المدرب من بيئة موثوقة لديها Application Default Credentials. لا تضع كلمة المرور في الكود أو Git:

```bash
# سجل الدخول باستخدام gcloud ADC أو وفر هوية خدمة عبر بيئة آمنة
export GCLOUD_PROJECT="your-project-id"
export COACH_EMAIL="admin@example.com"
read -s COACH_PASSWORD
export COACH_PASSWORD
npx tsx scripts/create-coach.ts
unset COACH_PASSWORD
```

سيُنشأ/يُحدّث حساب Firebase Auth ويُمنح Custom Claim باسم `role: coach`. في واجهة الموقع يكون اسم المستخدم `admin`، ويحوّل التطبيق هذا الاسم إلى البريد العام المحدد في `VITE_COACH_LOGIN_EMAIL`، بينما تُفحص صلاحية المدرب من Custom Claims بعد الدخول.

7. اربط المتدرب بالمدرب من بيئة الإدارة الموثوقة فقط:

```bash
export GCLOUD_PROJECT="your-project-id"
export TRAINEE_UID="firebase-auth-uid-of-trainee"
export COACH_UID="firebase-auth-uid-of-coach"
npx tsx scripts/assign-trainee.ts
```

لا يستطيع المدرب أو المتدرب تغيير `coachUid` من الواجهة. قاعدة Firestore تسمح للمدرب بالوصول إلى سجلات وخطط المتدربين المرتبطين به فقط. عند إجراء Query لقائمة المتدربين يستخدم التطبيق شرط `coachUid == uid` ليتوافق مع قواعد Firestore.

8. اختياريًا: فعّل Firebase App Check لتطبيق الويب وأنشئ reCAPTCHA v3 site key، ثم أضفه إلى `VITE_FIREBASE_APPCHECK_SITE_KEY`. اختبره في وضع المراقبة قبل فرض التحقق في مشروعك.

9. حدّد رقم WhatsApp في `VITE_COACH_WHATSAPP` بصيغة أرقام دولية فقط دون `+` أو مسافات (مثل رمز الدولة متبوعًا برقم الهاتف بعد إزالة الصفر المحلي)، بعد التأكد من ملكية الرقم وصحته. اترك القيمة فارغة حتى التحقق.

## PWA والنشر

```bash
npm run build
npm run preview
```

لنشر Firebase Hosting:

```bash
npx firebase-tools deploy --only hosting
```

Service Worker يخزن ملفات التطبيق الثابتة والصور فقط. لا تضف قواعد Workbox لتخزين استجابات Firestore أو صفحات المستخدم الخاصة. يستخدم Firestore SDK ذاكرته المحلية في حال الاتصال، وتظل المزامنة خاضعة لنجاح Firebase.

## أوامر الاختبار

```bash
npm test
npm run build
```

لتشغيل Emulator Suite يدويًا:

```bash
npm run emulators
```

ولاختبار قواعد الوصول على Firestore Emulator (يشغّل المحاكي ويوقفه بعد الاختبار):

```bash
npm run test:rules
```

يجب تشغيل اختبارات Security Rules على Emulator قبل نشر أي تغيير في `firestore.rules`.

## هيكل مختصر

```text
src/
  auth/          Auth Context وRole Session
  components/    App Shell ومكونات UI مشتركة
  config/        إعدادات الباقات
  data/          foods.json وexercises.json
  features/      الصفحات العامة والمتدرب والمدرب
  lib/           إعداد Firebase وDemo Store
  services/      عمليات Firestore/Local Demo
  styles/        تصميم CSS وResponsive
  types/         أنواع TypeScript
  utils/         حساب التغذية
scripts/         إعداد المدرب وربط المتدربين عبر Admin SDK
firestore.rules
firestore.indexes.json
firebase.json
```

## ملاحظات أمان وتشغيل

- لا يوجد تخزين لكلمات مرور المتدربين في التطبيق.
- وضع Demo لا يثبت هوية المستخدم ولا يوفر حماية حقيقية؛ استخدم Firebase Auth للإنتاج.
- تعيين دور المدرب يتم عبر Firebase Admin SDK وCustom Claims فقط.
- يجب مراجعة قواعد Firestore واختبارها عبر Emulator قبل الإطلاق.
- لا توجد خدمة رفع صور للمستخدمين ولا إعداد Storage.
- لا توجد مدفوعات أو اشتراكات فعلية في هذه النسخة.
- مكتبة الأطعمة محلية، ما يوفر قراءات Firestore، لكنها تحتاج تحققًا غذائيًا/تحريريًا قبل استخدامها كمرجع دقيق.
- إعداد persistence في Firestore يستخدم persistent local cache. تجنب أجهزة عامة مشتركة، وأضف سياسة واضحة لمسح الجلسة والبيانات المحلية قبل النشر التجاري.
