export default function UpcomingFeatureCard({ feature }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-dashed border-[#D2DCEA] bg-[#F7F9FC] p-5">
      <span className="grid size-11 place-items-center rounded-xl bg-[#EAF1FF] text-[#2459DB]">
        <i data-lucide={feature.icon} className="h-5 w-5" aria-hidden="true"></i>
      </span>
      <h3 className="mt-3 text-base font-bold text-[#142847]">{feature.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-[#52647A]">{feature.description}</p>
      <span className="mt-4 inline-flex w-fit rounded-full bg-[#EAF1FF] px-3 py-1.5 text-sm font-bold text-[#2459DB]">قريبًا</span>
    </article>
  );
}
