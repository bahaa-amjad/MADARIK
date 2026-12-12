export default function NotificationItem({
  notification,
  isActionDisabled,
  onToggleRead,
}) {
  return (
    <article className={`flex items-center justify-between gap-3 rounded-[10px] border p-4 ${notification.isRead ? "border-gray-200 bg-white" : "border-[#D2DCEA] bg-[#EAF1FF]"}`}>
      <div>
        <strong className={`block text-[13px] ${notification.isRead ? "font-normal text-gray-500" : "font-bold text-black"}`}>{notification.title}</strong>
        <p className="mt-1 text-[12px] text-gray-500">{notification.message}</p>
        <span className="mt-1 block text-[12px] text-gray-400">{notification.isRead ? "مقروء" : "غير مقروء"}</span>
      </div>
      <button type="button" data-notification-id={notification.id} onClick={onToggleRead} disabled={isActionDisabled} className="shrink-0 rounded-[7px] border border-gray-200 bg-white px-3 py-2 text-[12px] font-bold text-[#2459DB] disabled:cursor-not-allowed disabled:opacity-50">
        {notification.isRead ? "تعليم كغير مقروء" : "تعليم كمقروء"}
      </button>
    </article>
  );
}
