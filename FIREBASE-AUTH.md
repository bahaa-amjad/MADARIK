# تسجيل الدخول في مدارك

## ربط تطبيق الويب

1. من Firebase Console افتح مشروع `wep1-eea95`. من **Project settings → Your apps** سجّل تطبيق Web باسم Madarik أو افتح التطبيق المسجّل.
2. انسخ ملف `.env.example` إلى `.env.local` وضع القيم من `firebaseConfig`.
   - `VITE_FIREBASE_API_KEY` من `apiKey`
   - `VITE_FIREBASE_AUTH_DOMAIN` من `authDomain`
   - `VITE_FIREBASE_PROJECT_ID` من `projectId`
   - `VITE_FIREBASE_APP_ID` من `appId`
3. من **Authentication → Sign-in method** فعّل **Email/Password**، ثم أعد تشغيل `npm run dev`.
4. افتح **تسجيل الدخول** من الهيدر. جرّب إنشاء حساب، العودة للرئيسية، تحديث الصفحة، والخروج. بعد الخروج، جرّب فتح `/react/admin-dashboard` مباشرة للتأكد من التحويل للدخول.

استخدم إعدادات **تطبيق الويب** فقط في ملفات `VITE_`. مفاتيح حساب الخدمة وبيانات إدارة Google مكانها بيئة الإدارة الموثوقة. عند النشر على GitHub Pages، يجب أن تتوفر نفس قيم إعدادات الويب أثناء البناء.

## صلاحية الإدارة

الحساب الجديد يبدأ كمستخدم عادي. راوتر مدارك يقرأ صلاحية `admin` من توكن Firebase ويعرض لوحة الإدارة للحساب اللي إله الصلاحية.

صاحب مشروع Firebase يقدر يمنحها باستخدام Firebase Admin SDK من بيئة موثوقة، مثل Cloud Shell بعد تجهيز Application Default Credentials لحساب مخوّل بإدارة مستخدمي Firebase. أولًا انسخ **User UID** للحساب المقصود من **Authentication → Users**. بعد تثبيت `firebase-admin` في مجلد عمل إداري منفصل عن الفرونت إند، شغّل المقطع التالي في ملف `.mjs` مع تمرير الـ UID كأول وسيط.

```js
import { applicationDefault, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

const uid = process.argv[2];
if (!uid) throw new Error("Pass the Firebase user UID.");

initializeApp({ credential: applicationDefault(), projectId: "wep1-eea95" });
const adminAuth = getAuth();
const user = await adminAuth.getUser(uid);
await adminAuth.setCustomUserClaims(uid, { ...user.customClaims, admin: true });
```

بعد منح الصلاحية، سجّل خروج من الحساب المقصود وادخل مرة ثانية. رابط لوحة الإدارة بظهر في الهيدر والملف الشخصي. اللوحة فيها زر خروج بيرجع للرئيسية.

## كيف تشرحها بالمناقشة

- `AuthPage.jsx` فيه النموذج نفسه للدخول وإنشاء الحساب. Firebase بسجّل المستخدم بعد إنشاء الحساب، وبعد وصول حالة الدخول الصفحة بتحوّل للرئيسية.
- `AuthProvider.jsx` بتابع جلسة Firebase وبيقرأ دور الإدارة من التوكن. `App.tsx` بستخدم النتيجة لحماية مسار لوحة الإدارة.
- `SignOutButton.jsx` بينهي جلسة Firebase وبرجّع المستخدم للرئيسية.
- إعلان المنح والمقترحات وإعدادات لوحة الإدارة لسا بيانات تجريبية. التعديلات المعمولة من اللوحة بتنحفظ في نفس المتصفح حسب وظيفة الصفحة.
