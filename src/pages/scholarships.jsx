import React from "react";
import { Link } from "react-router";
export default function Scholarships() {
  const [show, setShow] = React.useState(false);

  return (
    <main className="madarik-page mt-20 md:mt-40 p-4 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h1 className="text-2xl font-bold">المنح الدراسية</h1>
          <p className="madarik-muted">استكشف المنح وشروط التقديم لكل جامعة.</p>
        </div>
        <a href="/Home.html" className="madarik-action p-3">
          العودة إلى الصفحة الرئيسية
        </a>
      </div>

      <section aria-labelledby="najah-title" className="madarik-panel border rounded-lg p-5 mb-6">
        <p className="madarik-success mb-3">منحة تفوق</p>
        <h2 id="najah-title" className="text-xl font-bold mb-3">جامعة النجاح الوطنية</h2>
        <p>الدولة: فلسطين - نابلس</p>
        <p className="mb-4">
          منحة دراسية للطلاب المتفوقين تصل إلى 50% من رسوم الساعات الدراسية.
        </p>

        <button
          id="toggle-terms"
          aria-expanded={show}
          onClick={() => setShow(!show)}
          className="madarik-action p-2"
        >
          {show ? "إخفاء شروط المنحة" : "عرض شروط المنحة"}
        </button>

        {show && (
          <div id="terms" className="border p-3 mt-3">
            <p className="font-bold mb-2">شروط الحصول على المنحة:</p>
            <p>معدل 3.65 فأعلى: خصم 50%</p>
            <p>معدل من 3.50 إلى 3.64: خصم 33%</p>
            <p>إتمام 24 ساعة معتمدة بنجاح على الأقل</p>
            <p>الدراسة لفصلين منتظمين على الأقل دون احتساب الصيفي</p>
            <p>أن يكون الطالب منتظماً في الدبلوم أو البكالوريوس</p>

            <a
              href="https://www.najah.edu/ar/about/nnu-offices/finance-department/scholarships-and-grants/"
              target="_blank"
              rel="noopener noreferrer"
              className="madarik-accent underline"
            >
              الموقع الرسمي للمنحة
            </a>
          </div>
        )}
      </section>

      <div className="grid md:grid-cols-3 gap-4 mb-5">
        <div className="madarik-panel border p-5">
          <p className="madarik-warning mb-3">قيد الإعداد</p>
          <h2 className="font-bold mb-3">فرص حسب المعدل</h2>
          <p className="mb-4">عرض المنح المناسبة لمعدل الطالب والدولة.</p>
          <Link
            to="/react/admin-dashboard"
            className="madarik-action p-2 inline-block"
          >
            إدارة المحتوى
          </Link>
        </div>

        <div className="madarik-panel border p-5">
          <p className="madarik-muted mb-3">قريباً</p>
          <h2 className="font-bold mb-3">تقويم مواعيد المنح</h2>
          <p>عرض مواعيد بداية ونهاية التقديم للمنح الدراسية.</p>
          <p className="mt-4 madarik-muted">لا توجد مواعيد حالياً</p>
        </div>

        <div className="madarik-panel border p-5">
          <h2 className="font-bold mb-3">المنح المتوفرة</h2>
          <p>عدد المنح: 11</p>
          <p>منحة حقيقية: 1</p>
          <p>منح تجريبية: 10</p>
        </div>
      </div>

      <h2 className="text-xl font-bold mb-4">المنح التجريبية</h2>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="madarik-panel border p-5">
          <p className="madarik-muted mb-3">منحة تجريبية</p>
          <h2 className="font-bold mb-3">جامعة الأفق للعلوم</h2>
          <p>الدولة: الأردن</p>
          <p>المعدل المطلوب: 90%</p>
          <p>نسبة المنحة: 50%</p>
          <p className="mt-3">منحة للطلاب المتفوقين</p>
        </div>

        <div className="madarik-panel border p-5">
          <p className="madarik-muted mb-3">منحة تجريبية</p>
          <h2 className="font-bold mb-3">جامعة المستقبل الدولية</h2>
          <p>الدولة: تركيا</p>
          <p>المعدل المطلوب: 85%</p>
          <p>نسبة المنحة: 75%</p>
          <p className="mt-3">منحة لدراسة الهندسة والتكنولوجيا</p>
        </div>

        <div className="madarik-panel border p-5">
          <p className="madarik-muted mb-3">منحة تجريبية</p>
          <h2 className="font-bold mb-3">جامعة النور للمعرفة</h2>
          <p>الدولة: مصر</p>
          <p>المعدل المطلوب: 80%</p>
          <p>نسبة المنحة: 40%</p>
          <p className="mt-3">منحة لطلاب البكالوريوس</p>
        </div>

        <div className="madarik-panel border p-5">
          <p className="madarik-muted mb-3">منحة تجريبية</p>
          <h2 className="font-bold mb-3">جامعة الريادة الرقمية</h2>
          <p>الدولة: ألمانيا</p>
          <p>المعدل المطلوب: 95%</p>
          <p>نسبة المنحة: 100%</p>
          <p className="mt-3">منحة لدراسة علوم الحاسوب</p>
        </div>

        <div className="madarik-panel border p-5">
          <p className="madarik-muted mb-3">منحة تجريبية</p>
          <h2 className="font-bold mb-3">جامعة المعرفة الحديثة</h2>
          <p>الدولة: ماليزيا</p>
          <p>المعدل المطلوب: 85%</p>
          <p>نسبة المنحة: 60%</p>
          <p className="mt-3">منحة للطلاب الدوليين</p>
        </div>

        <div className="madarik-panel border p-5">
          <p className="madarik-muted mb-3">منحة تجريبية</p>
          <h2 className="font-bold mb-3">جامعة الابتكار العالمية</h2>
          <p>الدولة: كندا</p>
          <p>المعدل المطلوب: 92%</p>
          <p>نسبة المنحة: 80%</p>
          <p className="mt-3">منحة للتخصصات العلمية</p>
        </div>

        <div className="madarik-panel border p-5">
          <p className="madarik-muted mb-3">منحة تجريبية</p>
          <h2 className="font-bold mb-3">جامعة القمة الأكاديمية</h2>
          <p>الدولة: قطر</p>
          <p>المعدل المطلوب: 90%</p>
          <p>نسبة المنحة: 100%</p>
          <p className="mt-3">منحة للطلاب المتفوقين</p>
        </div>

        <div className="madarik-panel border p-5">
          <p className="madarik-muted mb-3">منحة تجريبية</p>
          <h2 className="font-bold mb-3">جامعة التميز للعلوم</h2>
          <p>الدولة: السعودية</p>
          <p>المعدل المطلوب: 88%</p>
          <p>نسبة المنحة: 50%</p>
          <p className="mt-3">منحة لدراسة الهندسة</p>
        </div>

        <div className="madarik-panel border p-5">
          <p className="madarik-muted mb-3">منحة تجريبية</p>
          <h2 className="font-bold mb-3">جامعة الجيل الجديد</h2>
          <p>الدولة: بريطانيا</p>
          <p>المعدل المطلوب: 93%</p>
          <p>نسبة المنحة: 70%</p>
          <p className="mt-3">منحة لدراسة الذكاء الاصطناعي</p>
        </div>

        <div className="madarik-panel border p-5">
          <p className="madarik-muted mb-3">منحة تجريبية</p>
          <h2 className="font-bold mb-3">جامعة الطموح التقنية</h2>
          <p>الدولة: الإمارات</p>
          <p>المعدل المطلوب: 85%</p>
          <p>نسبة المنحة: 45%</p>
          <p className="mt-3">منحة لدراسة تكنولوجيا المعلومات</p>
        </div>
      </div>
    </main>
  );
}
