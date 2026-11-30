تشغيل الهيدر المشترك في مشروع مَدارِك
====================================

الهيدر موجود مرة واحدة في Sticky-Header.tsx، وكل صفحات HTML تستعمله.
ملف Sticky-Header.js جاهز داخل المشروع، لذلك يمكن فتح Home.html بواسطة
Live Server مباشرة. يحتاج تحميل Tailwind والأيقونات إلى اتصال بالإنترنت.

تركيب النسخة المعدلة:
1. فك ضغط الملف.
2. انسخ محتويات مجلد MADARIK-main إلى مجلد مشروعك الحالي، ووافق على
   استبدال الملفات المتطابقة. احتفظ بمجلد مشروعك الأصلي وبمجلد .git الموجود فيه.
3. افتح Home.html باستخدام Live Server.

تعديل الهيدر لاحقاً:
1. افتح Terminal داخل مجلد MADARIK-main في VS Code.
2. نفذ هذا الأمر مرة واحدة لتنزيل المكتبات المذكورة في package.json:

   npm.cmd install

3. شغل الأمر التالي واترك Terminal مفتوحاً أثناء العمل:

   npm.cmd run watch:header

4. عدل Sticky-Header.tsx واحفظ الملف. يتحدث Sticky-Header.js تلقائياً.
   حدث صفحة المتصفح إذا لم يحدثها Live Server تلقائياً.

لبناء الملف مرة واحدة:

   npm.cmd run build:header

لفحص TypeScript:

   npm.cmd run check:types

أي ملف أعدل؟
- Sticky-Header.tsx: كود React الذي نعدله.
- Sticky-Header.js: ملف يولده esbuild للمتصفح، ولا نعدله يدوياً.
- package.json: أوامر البناء والمكتبات المطلوبة.

إضافة الهيدر إلى صفحة HTML جديدة:
اترك تحميل Tailwind وLucide في head، وأضف داخل head:

   <script src="./Sticky-Header.js" defer></script>

وفي مكان الهيدر داخل body ضع:

   <div id="header"></div>

لا تضع هيدراً آخر أو تكرر هذا العنصر في الصفحة نفسها.
أعط المحتوى مسافة من الأعلى مثل pt-40 لأن الهيدر ثابت.

ملاحظات عن الكود:
- القائمة مكتوبة بعناصر div وروابط a وبكلاسات Tailwind بسيطة.
- linkClass تميز رابط الصفحة الحالية.
- useEffect تشغل الأيقونات بعد ظهور الهيدر.
- محتوى لوحة الإدارة وإضافة الأسئلة بقي كما هو. الأسئلة تجريبية وتختفي
  بعد تحديث الصفحة.

GitHub:
ارفع ملفات الكود وSticky-Header.js وpackage.json وpackage-lock.json
وtsconfig.json و.gitignore وصفحات HTML المعدلة.
ملف .gitignore يحتوي node_modules/ حتى يتجاهل Git المكتبات المثبتة.
مجلدا node_modules و.git غير مضمنين في هذه النسخة المضغوطة.
