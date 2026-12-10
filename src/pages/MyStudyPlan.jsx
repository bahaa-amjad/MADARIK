import { useState } from "react";

const cardClass = "rounded-xl border border-[#D2DCEA] bg-white p-4 min-[701px]:p-[22px]";
const badgeClass = "shrink-0 rounded-full bg-[#EAF1FF] px-3 py-1.5 text-xs text-[#2459DB]";

function StudySidebar() {
  const links = [
    { href: import.meta.env.BASE_URL, title: "🏠 الرئيسية" },
    { href: "#study-plan", title: "📚 خطتي الدراسية" },
    { href: "#weekly-plan", title: "📅 الجدول الأسبوعي" },
    { href: "#study-tasks", title: "📝 المهام والواجبات" },
    { href: "#study-progress", title: "📊 تقدمي الدراسي" },
  ];

  return (
    <aside className="hidden w-[245px] shrink-0 bg-[#142847] px-[18px] py-[30px] text-white min-[701px]:block">
      <h2 className="mb-[45px] text-[25px] font-bold">Study<span className="text-[#89aaff]">Plan</span></h2>
      <p className="mb-[15px] text-[13px] text-[#AAB8CC]">القائمة الرئيسية</p>
      <nav className="flex flex-col gap-2.5" aria-label="أقسام خطتي الدراسية">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={"rounded-[9px] p-[13px] hover:bg-[#2459DB] hover:text-white " +
              (link.href === "#study-plan" ? "bg-[#2459DB] text-white" : "text-[#DCE5F3]")}
          >
            {link.title}
          </a>
        ))}
      </nav>
      <div className="mt-[150px] border-t border-[#52647A] pt-5">👤 الطالب<br />طالب جامعي</div>
    </aside>
  );
}

function PlanStats({ courses, completed, taskCount }) {
  const stats = [
    { icon: "📚", label: "المواد الدراسية", value: courses.length },
    { icon: "⏰", label: "الساعات المعتمدة", value: courses.reduce((sum, course) => sum + course.hours, 0) },
    { icon: "✅", label: "المهام المكتملة", value: completed },
    { icon: "📝", label: "المهام المتبقية", value: taskCount - completed },
  ];

  return (
    <section id="study-progress" className="mb-[22px] grid scroll-mt-36 grid-cols-2 gap-2 min-[701px]:gap-[15px] min-[1051px]:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="rounded-xl border border-[#D2DCEA] bg-white p-3 min-[701px]:p-5">
          <span className="mb-2.5 inline-block rounded-[9px] bg-[#EAF1FF] p-2.5" aria-hidden="true">{stat.icon}</span>
          <p className="text-[13px] text-[#52647A]">{stat.label}</p>
          <p className="text-[25px] font-bold text-[#142847]">{stat.value}</p>
        </div>
      ))}
    </section>
  );
}

function PlanCard({ id, title, description, badge, children }) {
  return (
    <section id={id} className={cardClass + " scroll-mt-36"}>
      <header className="mb-5 flex items-center justify-between gap-2">
        <div>
          <h2 className="text-[19px] font-bold text-[#142847]">{title}</h2>
          <p className="text-xs text-[#52647A]">{description}</p>
        </div>
        {badge && <span className={badgeClass}>{badge}</span>}
      </header>
      {children}
    </section>
  );
}

function CourseList({ courses }) {
  return (
    <PlanCard title="المواد الدراسية" description="المواد المسجلة لهذا الفصل" badge={courses.length + " مواد"}>
      {courses.map((course) => (
        <div key={course.id} className="flex items-center gap-3 border-b border-[#D2DCEA] py-4 last:border-0">
          <div className="rounded-[10px] bg-[#EAF1FF] p-3 text-xl" aria-hidden="true">{course.icon}</div>
          <div className="min-w-0 flex-1">
            <h3 className="break-words text-sm font-bold text-[#142847]">{course.name}</h3>
            <p className="text-[11px] text-[#52647A]">{course.code} · {course.hours} ساعات</p>
            <progress
              aria-label={"نسبة إنجاز " + course.name}
              className="mt-[9px] mb-[5px] block h-1.5 w-full appearance-none overflow-hidden rounded-full bg-[#E8EDF6] [&::-moz-progress-bar]:bg-[#2459DB] [&::-webkit-progress-bar]:bg-[#E8EDF6] [&::-webkit-progress-value]:bg-[#2459DB]"
              value={course.progress}
              max={100}
              dir="ltr"
            />
            <small className="text-[10px] text-[#52647A]">نسبة الإنجاز {course.progress}%</small>
          </div>
          <span className={badgeClass}>مسجلة</span>
        </div>
      ))}
    </PlanCard>
  );
}

function WeeklyPlan({ days }) {
  return (
    <PlanCard id="weekly-plan" title="الخطة الأسبوعية" description="المواد التي تحتاج إلى دراستها">
      {days.map((item) => (
        <div key={item.day} className="flex items-center gap-[15px] border-b border-[#D2DCEA] py-[15px] last:border-0">
          <strong className="min-w-[65px] text-[13px] text-[#142847]">{item.day}</strong>
          <div className="flex flex-wrap gap-[7px]">
            {item.subjects.map((subject) => (
              <span key={subject} className="rounded-[7px] bg-[#EAF1FF] px-2.5 py-1.5 text-[11px] text-[#2459DB]">{subject}</span>
            ))}
          </div>
        </div>
      ))}
    </PlanCard>
  );
}

function TaskList({ tasks, completed, onToggle }) {
  return (
    <PlanCard id="study-tasks" title="المهام الدراسية" description="تابع إنجاز مهامك اليومية" badge={completed + "/" + tasks.length}>
      {tasks.map((task) => (
        <div key={task.id} className="flex items-center justify-between gap-2 border-b border-[#D2DCEA] py-[15px] text-xs last:border-0">
          <label className="flex cursor-pointer items-center gap-[9px]">
            <input type="checkbox" checked={task.done} onChange={() => onToggle(task.id)} className="accent-[#2459DB]" />
            <span className={task.done ? "text-[#52647A] line-through" : ""}>{task.name}</span>
          </label>
          <span className={"shrink-0 rounded-md px-2 py-[5px] text-[10px] " +
            (task.done ? "bg-[#EAF1FF] text-[#2459DB]" : "bg-[#FFF3E6] text-[#92400E]")}>
            {task.done ? "مكتملة" : "قيد الإنجاز"}
          </span>
        </div>
      ))}
    </PlanCard>
  );
}

function SemesterGoal() {
  return (
    <section className="rounded-xl bg-[#142847] p-[23px] text-white">
      <div className="text-3xl" aria-hidden="true">🎯</div>
      <h2 className="my-2.5 font-bold">هدفك لهذا الفصل</h2>
      <p className="text-xs leading-loose text-[#D2DCEA]">حافظ على استمراريتك وأنجز مهامك الدراسية لتحقيق أفضل النتائج.</p>
      <div className="mt-[18px] mb-2.5 h-2 overflow-hidden rounded-full bg-[#52647A]" aria-hidden="true">
        <div className="h-full w-[70%] bg-[#2459DB]" />
      </div>
      <small>هدفك الدراسي: التميز والنجاح</small>
    </section>
  );
}

export default function MyStudyPlan() {
  const [courses, setCourses] = useState([
    { id: 1, name: "مقدمة في البرمجة", code: "CS101", hours: 3, progress: 80, icon: "💻" },
    { id: 2, name: "تطوير تطبيقات الويب", code: "CS202", hours: 3, progress: 65, icon: "🌐" },
    { id: 3, name: "قواعد البيانات", code: "CS203", hours: 3, progress: 50, icon: "🗄️" },
    { id: 4, name: "الرياضيات", code: "MATH101", hours: 3, progress: 75, icon: "📐" },
    { id: 5, name: "اللغة الإنجليزية", code: "ENG101", hours: 3, progress: 90, icon: "📖" }
  ]);

  const [tasks, setTasks] = useState([
    { id: 1, name: "حل واجب البرمجة", done: true },
    { id: 2, name: "مراجعة محاضرة React", done: false },
    { id: 3, name: "دراسة فصل قواعد البيانات", done: false },
    { id: 4, name: "حل مسائل الرياضيات", done: true }
  ]);

  const completed = tasks.filter(task => task.done).length;

  function toggleTask(id) {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, done: !task.done } : task
    ));
  }

  function addCourse() {
    const name = prompt("أدخل اسم المادة:");

    if (name && name.trim()) {
      setCourses([...courses, {
        id: Date.now(),
        name: name.trim(),
        code: "NEW",
        hours: 3,
        progress: 0,
        icon: "📘"
      }]);
    }
  }

  const days = [
    { day: "الأحد", subjects: ["برمجة", "رياضيات"] },
    { day: "الإثنين", subjects: ["قواعد بيانات"] },
    { day: "الثلاثاء", subjects: ["React", "إنجليزي"] },
    { day: "الأربعاء", subjects: ["برمجة"] },
    { day: "الخميس", subjects: ["رياضيات", "React"] }
  ];

  return (
    <div className="flex min-h-screen bg-[#E8EDF6] pt-16 text-[#1E293B] lg:pt-32" dir="rtl">
      <StudySidebar />
      <main id="study-plan" className="min-w-0 flex-1 scroll-mt-36 p-[15px] min-[701px]:p-[30px]">
        <header className="mb-7 flex flex-wrap items-center justify-between gap-[15px]">
          <div>
            <h1 className="text-[22px] font-bold text-[#142847] min-[701px]:text-[28px]">خطتي الدراسية</h1>
            <p className="text-sm text-[#52647A]">نظّم وقتك، تابع مهامك، وحقق أهدافك الدراسية.</p>
          </div>
          <div className="rounded-[10px] border border-[#D2DCEA] bg-white px-[18px] py-3 text-[13px]">📅 الفصل الدراسي الأول 2026</div>
        </header>

        <PlanStats courses={courses} completed={completed} taskCount={tasks.length} />

        <button type="button" onClick={addCourse} className="mb-5 cursor-pointer rounded-lg bg-[#2459DB] px-5 py-[11px] text-white hover:bg-[#1D46AD]">
          + إضافة مادة جديدة
        </button>

        <div className="grid items-start gap-5 min-[1051px]:grid-cols-[3fr_2fr]">
          <div className="flex flex-col gap-5">
            <CourseList courses={courses} />
            <WeeklyPlan days={days} />
          </div>
          <div className="flex flex-col gap-5">
            <TaskList tasks={tasks} completed={completed} onToggle={toggleTask} />
            <SemesterGoal />
          </div>
        </div>

        <footer className="p-[30px] text-center text-xs text-[#52647A]">Study Plan © 2026 - جميع الحقوق محفوظة</footer>
      </main>
    </div>
  );
}
