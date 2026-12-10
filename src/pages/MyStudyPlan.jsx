import { useState } from "react";
import { Link } from "react-router";

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&display=swap');

.study-plan * {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.study-plan {
  font-family: 'Cairo', sans-serif;
  background: #E8EDF6;
  color: #1E293B;
}

.study-plan button, .study-plan input { font-family: inherit; }

.app {
  display: flex;
  min-height: 100vh;
  direction: rtl;
  background: #E8EDF6;
}

.sidebar {
  width: 245px;
  background: #142847;
  color: white;
  padding: 30px 18px;
  flex-shrink: 0;
}

.logo {
  font-size: 25px;
  margin-bottom: 45px;
}

.logo span { color: #2459DB; }

.menu-title {
  color: #AAB8CC;
  margin-bottom: 15px;
  font-size: 13px;
}

.nav {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.nav a {
  text-decoration: none;
  color: #DCE5F3;
  padding: 13px;
  border-radius: 9px;
}

.nav a:hover, .nav a.active {
  background: #2459DB;
  color: white;
}

.profile {
  margin-top: 150px;
  padding-top: 20px;
  border-top: 1px solid #52647A;
}

.main {
  flex: 1;
  min-width: 0;
  padding: 30px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
  margin-bottom: 28px;
}

.header h1 {
  color: #142847;
  font-size: 28px;
}

.header p {
  color: #52647A;
  font-size: 14px;
}

.date {
  background: white;
  padding: 12px 18px;
  border: 1px solid #D2DCEA;
  border-radius: 10px;
  font-size: 13px;
}

.stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 15px;
  margin-bottom: 22px;
}

.stat {
  background: white;
  border: 1px solid #D2DCEA;
  padding: 20px;
  border-radius: 12px;
}

.stat-icon {
  background: #EAF1FF;
  padding: 10px;
  display: inline-block;
  border-radius: 9px;
  margin-bottom: 10px;
}

.stat p { color: #52647A; font-size: 13px; }
.stat h2 { color: #142847; font-size: 25px; }

.add-area {
  margin-bottom: 20px;
}

.add-btn {
  background: #2459DB;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 11px 20px;
  cursor: pointer;
}

.add-btn:hover { background: #1D46AD; }

.content {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 20px;
  align-items: start;
}

.column {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.card {
  background: white;
  border: 1px solid #D2DCEA;
  border-radius: 13px;
  padding: 22px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.card h2 { color: #142847; font-size: 19px; }
.card-header p { color: #52647A; font-size: 12px; }

.badge {
  background: #EAF1FF;
  color: #2459DB;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 12px;
}

.course {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 0;
  border-bottom: 1px solid #D2DCEA;
}

.course:last-child { border: none; }

.course-icon {
  background: #EAF1FF;
  padding: 12px;
  border-radius: 10px;
  font-size: 20px;
}

.course-info { flex: 1; min-width: 0; }
.course-info h3 { color: #142847; font-size: 14px; }
.course-info p { color: #52647A; font-size: 11px; }

.progress {
  background: #E8EDF6;
  height: 6px;
  border-radius: 10px;
  margin: 9px 0 5px;
  overflow: hidden;
}

.progress div {
  background: #2459DB;
  height: 100%;
}

.course-info small { color: #52647A; font-size: 10px; }

.day {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px 0;
  border-bottom: 1px solid #D2DCEA;
}

.day:last-child { border: none; }
.day strong { min-width: 65px; color: #142847; font-size: 13px; }

.subjects {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.subjects span {
  background: #EAF1FF;
  color: #2459DB;
  padding: 6px 10px;
  border-radius: 7px;
  font-size: 11px;
}

.task {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding: 15px 0;
  border-bottom: 1px solid #D2DCEA;
  font-size: 12px;
}

.task:last-child { border: none; }

.task label {
  display: flex;
  gap: 9px;
  align-items: center;
  cursor: pointer;
}

.task input { accent-color: #2459DB; }

.completed {
  text-decoration: line-through;
  color: #52647A;
}

.done {
  background: #EAF1FF;
  color: #2459DB;
  padding: 5px 8px;
  border-radius: 6px;
  font-size: 10px;
}

.pending {
  background: #FFF3E6;
  color: #92400E;
  padding: 5px 8px;
  border-radius: 6px;
  font-size: 10px;
}

.goal {
  background: #142847;
  color: white;
  padding: 23px;
  border-radius: 13px;
}

.goal h2 { color: white; margin: 10px 0; }
.goal p { color: #D2DCEA; font-size: 12px; line-height: 2; }

.goal-bar {
  height: 8px;
  background: #52647A;
  border-radius: 10px;
  margin: 18px 0 10px;
  overflow: hidden;
}

.goal-bar div {
  height: 100%;
  width: 70%;
  background: #2459DB;
}

.study-plan footer {
  text-align: center;
  padding: 30px;
  color: #52647A;
  font-size: 12px;
}

@media(max-width: 1050px) {
  .stats { grid-template-columns: repeat(2, 1fr); }
  .content { grid-template-columns: 1fr; }
}

@media(max-width: 700px) {
  .sidebar { width: 65px; padding: 20px 7px; }
  .logo { font-size: 12px; }
  .menu-title, .nav a:not(.active), .profile { display: none; }
  .nav a.active { font-size: 0; text-align: center; }
  .main { padding: 15px; }
  .header h1 { font-size: 22px; }
  .stats { gap: 8px; }
  .stat { padding: 12px; }
  .card { padding: 15px; }
}
`;

function MyStudyPlan() {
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
        name: name,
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
    <>
      <style>{styles}</style>

      <div className="app study-plan pt-20 md:pt-40">
        <aside className="sidebar">
          <h2 className="logo">Study<span>Plan</span></h2>
          <p className="menu-title">القائمة الرئيسية</p>

          <nav className="nav">
            <Link to="/">🏠 الرئيسية</Link>
            <a href="#" className="active">📚 خطتي الدراسية</a>
            <a href="#">📅 الجدول الأسبوعي</a>
            <a href="#">📝 المهام والواجبات</a>
            <a href="#">📊 تقدمي الدراسي</a>
          </nav>

          <div className="profile">👤 الطالب<br />طالب جامعي</div>
        </aside>

        <main className="main">
          <header className="header">
            <div>
              <h1>خطتي الدراسية</h1>
              <p>نظّم وقتك، تابع مهامك، وحقق أهدافك الدراسية.</p>
            </div>
            <div className="date">📅 الفصل الدراسي الأول 2026</div>
          </header>

          <section className="stats">
            <div className="stat">
              <span className="stat-icon">📚</span>
              <p>المواد الدراسية</p>
              <h2>{courses.length}</h2>
            </div>
            <div className="stat">
              <span className="stat-icon">⏰</span>
              <p>الساعات المعتمدة</p>
              <h2>{courses.reduce((sum, course) => sum + course.hours, 0)}</h2>
            </div>
            <div className="stat">
              <span className="stat-icon">✅</span>
              <p>المهام المكتملة</p>
              <h2>{completed}</h2>
            </div>
            <div className="stat">
              <span className="stat-icon">📝</span>
              <p>المهام المتبقية</p>
              <h2>{tasks.length - completed}</h2>
            </div>
          </section>

          <div className="add-area">
            <button className="add-btn" onClick={addCourse}>
              + إضافة مادة جديدة
            </button>
          </div>

          <div className="content">
            <div className="column">
              <section className="card">
                <div className="card-header">
                  <div>
                    <h2>المواد الدراسية</h2>
                    <p>المواد المسجلة لهذا الفصل</p>
                  </div>
                  <span className="badge">{courses.length} مواد</span>
                </div>

                {courses.map(course => (
                  <div className="course" key={course.id}>
                    <div className="course-icon">{course.icon}</div>
                    <div className="course-info">
                      <h3>{course.name}</h3>
                      <p>{course.code} · {course.hours} ساعات</p>
                      <div className="progress">
                        <div style={{ width: course.progress + "%" }}></div>
                      </div>
                      <small>نسبة الإنجاز {course.progress}%</small>
                    </div>
                    <span className="badge">مسجلة</span>
                  </div>
                ))}
              </section>

              <section className="card">
                <div className="card-header">
                  <div>
                    <h2>الخطة الأسبوعية</h2>
                    <p>المواد التي تحتاج إلى دراستها</p>
                  </div>
                </div>

                {days.map((item, index) => (
                  <div className="day" key={index}>
                    <strong>{item.day}</strong>
                    <div className="subjects">
                      {item.subjects.map((subject, i) => (
                        <span key={i}>{subject}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </section>
            </div>

            <div className="column">
              <section className="card">
                <div className="card-header">
                  <div>
                    <h2>المهام الدراسية</h2>
                    <p>تابع إنجاز مهامك اليومية</p>
                  </div>
                  <span className="badge">{completed}/{tasks.length}</span>
                </div>

                {tasks.map(task => (
                  <div className="task" key={task.id}>
                    <label>
                      <input
                        type="checkbox"
                        checked={task.done}
                        onChange={() => toggleTask(task.id)}
                      />
                      <span className={task.done ? "completed" : ""}>
                        {task.name}
                      </span>
                    </label>
                    <span className={task.done ? "done" : "pending"}>
                      {task.done ? "مكتملة" : "قيد الإنجاز"}
                    </span>
                  </div>
                ))}
              </section>

              <section className="goal">
                <div style={{ fontSize: "30px" }}>🎯</div>
                <h2>هدفك لهذا الفصل</h2>
                <p>
                  حافظ على استمراريتك وأنجز مهامك الدراسية
                  لتحقيق أفضل النتائج.
                </p>
                <div className="goal-bar"><div></div></div>
                <small>هدفك الدراسي: التميز والنجاح</small>
              </section>
            </div>
          </div>

          <footer>
            Study Plan © 2026 - جميع الحقوق محفوظة
          </footer>
        </main>
      </div>
    </>
  );
}

export default MyStudyPlan;