function getSponsorshipLogoUrl(logoUrl) {
  if (logoUrl.startsWith("http://") || logoUrl.startsWith("https://")) {
    return logoUrl;
  }

  const basePath = import.meta.env.BASE_URL;
  const imagePath = `/${logoUrl.replace(/^\/+/, "")}`;
  return imagePath.startsWith(basePath) ? imagePath : basePath + imagePath.slice(1);
}

export default function SponsorshipCard({ sponsorship }) {
  const isNajahUniversity = sponsorship.name === "جامعة النجاح الوطنية";
  const logoUrl = sponsorship.logoUrl ? getSponsorshipLogoUrl(sponsorship.logoUrl) : "";
  const subtitle =
    sponsorship.subtitle ||
    (isNajahUniversity ? "An-Najah National University" : "");
  const heading =
    sponsorship.heading ||
    (isNajahUniversity ? "تعرّف على جامعة النجاح الوطنية" : "");
  const description =
    isNajahUniversity && !sponsorship.heading
      ? "مثال توضيحي لمساحة إعلان تعليمي داخل مَدارك. يمكنك زيارة الموقع الرسمي للجامعة لمعرفة المعلومات المنشورة هناك."
      : sponsorship.description;
  const buttonText =
    sponsorship.buttonText ||
    (isNajahUniversity ? "استكشف موقع الجامعة الرسمي" : "زيارة الموقع");
  const disclaimer = isNajahUniversity ? "" : sponsorship.disclaimer || "";

  return (
    <article dir="rtl" className="flex flex-col items-center justify-between gap-6 rounded-[20px] border border-[#cbddea] bg-[linear-gradient(115deg,#f3f9fa,#e3f1f5)] p-5 md:flex-row md:p-7">
      <div className="min-w-0 flex-1 text-right">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border border-[#cbdedb] bg-white text-[25px] font-bold text-[#08766d] shadow-sm">
            {logoUrl ? (
              <img
                src={logoUrl}
                alt=""
                aria-hidden="true"
                className="h-full w-full rounded-[14px] object-contain p-1"
              />
            ) : (
              isNajahUniversity ? "ن" : sponsorship.name.charAt(0)
            )}
          </div>
          <div>
            <strong className="block text-[20px] text-[#075b5a]">{sponsorship.name}</strong>
            {subtitle && <p className="mt-1 text-[12px] text-[#66849a]">{subtitle}</p>}
          </div>
        </div>
        {heading && (
          <h3 className="mt-2 text-[24px] font-bold text-[#143b64]">{heading}</h3>
        )}
        <p className="mt-3 text-[12px] leading-6 text-[#66849a]">{description}</p>
        {sponsorship.websiteUrl && (
          <a href={sponsorship.websiteUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-3 rounded-[10px] bg-[#075b5a] px-5 py-3 text-[14px] font-bold text-white hover:bg-[#064947]">
            {buttonText}
            <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3 w-3" fill="none">
              <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        )}
        {disclaimer && (
          <p className="mt-4 text-[12px] text-[#7890a0]">{disclaimer}</p>
        )}
      </div>
      {logoUrl && (
        <div className="flex h-52 w-60 shrink-0 items-center justify-center overflow-hidden rounded-[18px] bg-transparent">
          <img src={logoUrl} alt={sponsorship.name} className="h-44 w-44 object-contain mix-blend-multiply" />
        </div>
      )}
    </article>
  );
}
