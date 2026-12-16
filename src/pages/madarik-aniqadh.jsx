import { Link } from "react-router";
import { showNoResults } from "../../show-no-results.js";

const subjects = ["رياضيات", "فيزياء", "كيمياء", "اللغة العربية", "التاريخ", "الجغرافيا"];
const issues = ["تراكم الدروس", "بفهم الشرح لكن ما بعرف أحل", "مش فاهم أساسيات المادة"];
const minuteOptions = [15, 30, 45, 60, 90];
const stages = ["بيانات البداية", "التشخيص", "النتيجة", "العلاج", "التحقق"];
const card = "rounded-2xl border border-slate-200 bg-white p-5 sm:p-6";
const blueButton = "bg-[#2459db] text-white hover:bg-[#1d46ad]";
const lightButton = "bg-[#eaf1ff] text-[#1d46ad] hover:bg-blue-100";

function Choices({ label, name, options, defaultOption, suffix = "" }) {
    return (
        <fieldset>
            <legend className="mb-2 text-sm font-bold">{label}</legend>
            <div className="flex flex-wrap gap-2">
                {options.map((option) => (
                    <label key={option} className="relative">
                        <input
                            type="radio"
                            name={name}
                            value={option}
                            defaultChecked={option === defaultOption}
                            className="peer sr-only"
                        />
                        <span className="inline-flex min-h-11 cursor-pointer items-center rounded-xl border border-slate-200 px-3 py-2 text-sm hover:bg-blue-50 peer-checked:border-blue-400 peer-checked:bg-blue-50 peer-focus-visible:outline-2 peer-focus-visible:outline-blue-600">
                            {option}{suffix}
                        </span>
                    </label>
                ))}
            </div>
        </fieldset>
    );
}

export default function RescuePage() {
    return (
        <main dir="rtl" className="madarik-page">
            <h1 className="mb-4">مَدارك إنقاذ</h1>

            <section className="flex items-center justify-between gap-5 rounded-[22px] bg-linear-to-bl from-[#0c315e] via-[#235da8] to-[#178e9c] p-5 text-white sm:min-h-52 sm:p-8">
                <div>
                    <p className="text-sm font-bold text-teal-100">RESCUE • تعلم من الأساس</p>
                    <h2 className="mt-2 text-xl font-extrabold leading-relaxed sm:text-2xl">مش لازم تعيد المنهاج كله حتى تفهم درس واحد.</h2>
                    <p className="mt-2 text-sm leading-relaxed text-blue-50">تشخيص قصير، ترتيب فجوات التأسيس، وخطوات مراجعة صغيرة قابلة للتنفيذ.</p>
                    <div className="mt-4 flex flex-wrap items-start gap-3">
                        <Link to="/react/my-study-plan" className="inline-flex min-h-11 items-center rounded-xl bg-white px-4 py-2 text-sm font-bold text-[#142847] hover:bg-blue-50">
                            <span aria-hidden="true">🚨 </span>الامتحان قرب وأنا متراكم
                        </Link>
                        <p className="py-2 text-sm text-blue-50">ابدأ من اختبار المهارات أدناه</p>
                    </div>
                </div>
                <span aria-hidden="true" className="hidden shrink-0 text-7xl drop-shadow-lg sm:block lg:mx-6">🛟</span>
            </section>

            <ol aria-label="مراحل مَدارك إنقاذ" className="my-4 grid grid-cols-5 gap-1.5 sm:gap-2">
                {stages.map((stage, index) => (
                    <li key={stage} aria-current={index === 0 ? "step" : undefined} className="rounded-xl border border-slate-200 bg-white p-2 text-center text-xs aria-[current=step]:border-blue-300 aria-[current=step]:bg-blue-50 sm:text-sm">
                        <span className="mx-auto mb-1 grid size-6 place-items-center rounded-full bg-blue-100 font-bold text-blue-900">{index + 1}</span>
                        {stage}
                    </li>
                ))}
            </ol>

            <div className="grid items-start gap-4 lg:grid-cols-[1.65fr_1fr]">
                <section className={card} aria-labelledby="rescue-setup-title">
                    <h2 id="rescue-setup-title" className="mb-4 text-lg font-extrabold">أولًا: اختر نقطة البداية</h2>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="rescue-subject" className="mb-2 block text-sm font-bold">المادة التي تريد إنقاذها</label>
                            <select id="rescue-subject" className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm">
                                {subjects.map((name) => <option key={name}>{name}</option>)}
                            </select>
                        </div>
                        <Choices label="شو المشكلة الأكبر عندك؟" name="rescue-issue" options={issues} defaultOption={issues[0]} />
                        <Choices label="كم دقيقة تقدر تخصص للمراجعة؟" name="rescue-minutes" options={minuteOptions} defaultOption={30} suffix=" دقيقة" />
                        <button type="button" className={"min-h-11 cursor-pointer rounded-xl px-4 text-sm font-bold " + blueButton} onClick={showNoResults}>ابدأ التشخيص</button>
                    </div>
                </section>

                <section aria-labelledby="rescue-follow-up-title" className={card}>
                    <h2 id="rescue-follow-up-title" className="font-extrabold">متابعة المراجعة</h2>
                    <div className="mt-3 flex flex-wrap gap-2">
                        <Link to="/react/my-study-plan" className={"inline-flex min-h-11 items-center rounded-xl px-4 py-2 text-sm font-bold " + blueButton}>افتح خطتي الدراسية</Link>
                        <Link to="/react/level-analysis" className={"inline-flex min-h-11 items-center rounded-xl px-4 py-2 text-sm font-bold " + lightButton}>تحليل المستوى</Link>
                    </div>
                </section>
            </div>
        </main>
    );
}
