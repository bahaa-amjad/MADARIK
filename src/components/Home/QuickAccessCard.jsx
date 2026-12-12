import { Link } from "react-router";

export default function QuickAccessCard({ item }) {
  return (
    <Link
      to={item.to}
      className="group flex min-h-[168px] flex-col items-start rounded-2xl border border-[#D2DCEA] bg-white p-4 text-right shadow-sm transition hover:-translate-y-0.5 hover:border-[#2459DB] hover:shadow-md focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#2459DB] sm:p-5"
    >
      <span className="grid size-11 place-items-center rounded-xl bg-[#EAF1FF] text-[#2459DB] transition group-hover:bg-[#2459DB] group-hover:text-white">
        <i data-lucide={item.icon} className="h-5 w-5" aria-hidden="true"></i>
      </span>
      <strong className="mt-3 text-base font-bold text-[#142847]">{item.title}</strong>
      <span className="mt-1 text-sm leading-relaxed text-[#52647A]">{item.description}</span>
      <span className="mt-auto pt-4 text-sm font-bold text-[#2459DB]">افتح الصفحة <span aria-hidden="true">←</span></span>
    </Link>
  );
}
