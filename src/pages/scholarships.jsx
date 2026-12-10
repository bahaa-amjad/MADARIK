import React from "react";
import { Link } from "react-router";

const exampleScholarships = [
  {
    university: "جامعة الأفق للعلوم",
    country: "الأردن",
    grade: "90%",
    discount: "50%",
    description: "منحة للطلاب المتفوقين",
  
  },
  {
    university: "جامعة المستقبل الدولية",
    country: "تركيا",
    grade: "85%",
    discount: "75%",
    description: "منحة لدراسة الهندسة والتكنولوجيا",
  },
  {
    university: "جامعة النور للمعرفة",
    country: "مصر",
    grade: "80%",
    discount: "40%",
    description: "منحة لطلاب البكالوريوس",
  },
  {
    university: "جامعة الريادة الرقمية",
    country: "ألمانيا",
    grade: "95%",
    discount: "100%",
    description: "منحة لدراسة علوم الحاسوب",
  },
  {
    university: "جامعة المعرفة الحديثة",
    country: "ماليزيا",
    grade: "85%",
    discount: "60%",
    description: "منحة للطلاب الدوليين",
  },
  {
    university: "جامعة الابتكار العالمية",
    country: "كندا",
    grade: "92%",
    discount: "80%",
    description: "منحة للتخصصات العلمية",
  },
  {
    university: "جامعة القمة الأكاديمية",
    country: "قطر",
    grade: "90%",
    discount: "100%",
    description: "منحة للطلاب المتفوقين",
  },
  {
    university: "جامعة التميز للعلوم",
    country: "السعودية",
    grade: "88%",
    discount: "50%",
    description: "منحة لدراسة الهندسة",
  },
  {
    university: "جامعة الجيل الجديد",
    country: "بريطانيا",
    grade: "93%",
    discount: "70%",
    description: "منحة لدراسة الذكاء الاصطناعي",
  },
  {
    university: "جامعة الطموح التقنية",
    country: "الإمارات",
    grade: "85%",
    discount: "45%",
    description: "منحة لدراسة تكنولوجيا المعلومات",
  },
];

export default function Scholarships() {
  const [showTerms, setShowTerms] = React.useState(false);

  return (
    <main className="bg-[#E8EDF6] text-[#1E293B] [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-2 [&_:focus-visible]:outline-[#2459DB] mt-20 md:mt-40 p-4 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h1 className="text-[#142847] text-2xl font-bold">المنح الدراسية</h1>
          <p className="text-[#52647A]">استكشف المنح وشروط التقديم لكل جامعة.</p>
        </div>
        <a href={import.meta.env.BASE_URL + "Home.html"} className="bg-[#2459DB] text-white hover:bg-[#1D46AD] p-3">
          العودة إلى الصفحة الرئيسية
        </a>
      </div>

      <section aria-labelledby="najah-title" className="bg-white border border-[#D2DCEA] rounded-lg p-5 mb-6">
        <p className="text-[#166534] mb-3">منحة تفوق</p>
        <h2 id="najah-title" className="text-[#142847] text-xl font-bold mb-3">جامعة النجاح الوطنية</h2>
        <p>الدولة: فلسطين - نابلس</p>
        <p className="mb-4">
          منحة دراسية للطلاب المتفوقين تصل إلى 50% من رسوم الساعات الدراسية.
        </p>

        <button id="toggle-terms"aria-expanded={showTerms}onClick={() => setShowTerms(!showTerms)}className="bg-[#2459DB] text-white hover:bg-[#1D46AD] p-2">{showTerms ? "إخفاء شروط المنحة" : "عرض شروط المنحة"}</button>

        {showTerms && (
          <div id="terms" className="border border-[#D2DCEA] p-3 mt-3">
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
              className="text-[#2459DB] hover:text-[#1D46AD] underline"
            >
              الموقع الرسمي للمنحة
            </a>
          </div>
        )}
      </section>

      <div className="grid md:grid-cols-3 gap-4 mb-5">
        <div className="bg-white border border-[#D2DCEA] p-5">
          <p className="text-[#92400E] mb-3">قيد الإعداد</p>
          <h2 className="text-[#142847] font-bold mb-3">فرص حسب المعدل</h2>
          <p className="mb-4">عرض المنح المناسبة لمعدل الطالب والدولة.</p>
          <Link to="/react/admin-dashboard"className="bg-[#2459DB] text-white hover:bg-[#1D46AD] p-2 inline-block"> إدارة المحتوى</Link>
        </div>

        <div className="bg-white border border-[#D2DCEA] p-5">
          <p className="text-[#52647A] mb-3">قريباً</p>
          <h2 className="text-[#142847] font-bold mb-3">تقويم مواعيد المنح</h2>
          <p>عرض مواعيد بداية ونهاية التقديم للمنح الدراسية.</p>
          <p className="mt-4 text-[#52647A]">لا توجد مواعيد حالياً</p>
        </div>

        <div className="bg-white border border-[#D2DCEA] p-5">
          <h2 className="text-[#142847] font-bold mb-3">المنح المتوفرة</h2>
          <p>عدد المنح: {1 + exampleScholarships.length}</p>
          <p>منحة حقيقية: 1</p>
          <p>منح تجريبية: {exampleScholarships.length}</p>
        </div>
      </div>

      <h2 className="text-[#142847] text-xl font-bold mb-4">المنح التجريبية</h2>

      <div className="grid md:grid-cols-3 gap-4">
        {exampleScholarships.map((scholarship) => (
          <div key={scholarship.university} className="bg-white border border-[#D2DCEA] p-5">
            <p className="text-[#52647A] mb-3">منحة تجريبية</p>
            <h2 className="text-[#142847] font-bold mb-3">{scholarship.university}</h2>
            <p>الدولة: {scholarship.country}</p>
            <p>المعدل المطلوب: {scholarship.grade}</p>
            <p>نسبة المنحة: {scholarship.discount}</p>
            <p className="mt-3">{scholarship.description}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
