export default function SubjectProgressRow({ subject }) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <strong className="text-[12px]">{subject.name}</strong>
        <span className="text-[12px] text-gray-500">0% · لا توجد إجابات بعد · 0 مهمة</span>
      </div>
      <div role="progressbar" aria-label={subject.ariaLabel} aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} className="h-3 w-full overflow-hidden rounded-full bg-gray-200">
        <div className="h-full rounded-full bg-[#2459DB]" style={{ width: "0%" }}></div>
      </div>
    </div>
  );
}
