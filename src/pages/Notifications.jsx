import { useEffect, useState } from "react";
import { useChecklist } from "../hooks/useChecklist";
import {
  deleteNotification,
  getNotifications,
  restoreNotification,
  updateNotificationRead,
} from "../services/mokaApi";

const notificationSteps = [
  "راجع الإشعارات غير المقروءة",
  "انتقل إلى نشاط من تنبيه",
  "نظّف التنبيهات القديمة",
];

const filterOptions = [
  { value: "all", label: "الكل" },
  { value: "unread", label: "غير المقروءة" },
  { value: "read", label: "المقروءة" },
];

function Notifications() {
  const { completedSteps, completedCount, setStepCompleted } =
    useChecklist(notificationSteps.length);
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const [bulkAction, setBulkAction] = useState(null);
  const [deletedNotifications, setDeletedNotifications] = useState([]);

  useEffect(() => {
    let isMounted = true;

    const loadNotifications = async () => {
      try {
        const data = await getNotifications();
        if (isMounted) {
          setNotifications(data);
          setErrorMessage(null);
        }
      } catch {
        if (isMounted) {
          setErrorMessage("تعذر تحميل الإشعارات من MockAPI.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void loadNotifications();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleToggleNotificationRead = async (event) => {
    if (bulkAction !== null) {
      return;
    }

    const id = event.currentTarget.dataset.notificationId;
    if (!id) {
      setErrorMessage("تعذر تحديد الإشعار المطلوب.");
      return;
    }

    const notification = notifications.find((item) => item.id === id);
    if (!notification) {
      setErrorMessage("الإشعار المطلوب غير موجود.");
      return;
    }

    setErrorMessage(null);
    try {
      const updatedNotification = await updateNotificationRead(
        notification,
        !notification.isRead,
      );
      setNotifications((current) =>
        current.map((item) =>
          item.id === updatedNotification.id ? updatedNotification : item,
        ),
      );
    } catch {
      setErrorMessage("تعذر تغيير حالة الإشعار. حاول مرة أخرى.");
    }
  };

  const handleMarkAllAsRead = async () => {
    if (bulkAction !== null) {
      return;
    }

    setErrorMessage(null);
    setBulkAction("mark-read");

    try {
      for (const notification of notifications) {
        if (!notification.isRead) {
          const updatedNotification = await updateNotificationRead(notification, true);
          setNotifications((current) =>
            current.map((item) =>
              item.id === updatedNotification.id ? updatedNotification : item,
            ),
          );
        }
      }
    } catch {
      setErrorMessage("تعذر تعليم كل الإشعارات كمقروءة. أعد المحاولة.");
    } finally {
      setBulkAction(null);
    }
  };

  const handleDeleteAllNotifications = async () => {
    if (bulkAction !== null) {
      return;
    }

    setErrorMessage(null);
    setBulkAction("delete");

    try {
      for (const notification of notifications) {
        await deleteNotification(notification.id);
        setNotifications((current) =>
          current.filter((item) => item.id !== notification.id),
        );
        setDeletedNotifications((current) =>
          current.some((item) => item.id === notification.id)
            ? current
            : [...current, notification],
        );
      }
    } catch {
      setErrorMessage(
        "تعذر مسح جميع الإشعارات. تم حذف الإشعارات التي نجح مسحها فقط.",
      );
    } finally {
      setBulkAction(null);
    }
  };

  const handleRestoreDeletedNotifications = async () => {
    if (bulkAction !== null || deletedNotifications.length === 0) {
      return;
    }

    setErrorMessage(null);
    setBulkAction("restore");

    try {
      for (const notification of deletedNotifications) {
        const restoredNotification = await restoreNotification(notification);
        setNotifications((current) => [...current, restoredNotification]);
        setDeletedNotifications((current) =>
          current.filter((item) => item.id !== notification.id),
        );
      }
    } catch {
      setErrorMessage("تعذر استعادة جميع الإشعارات. يمكنك إعادة المحاولة.");
    } finally {
      setBulkAction(null);
    }
  };

  const unreadCount = notifications.filter((notification) => !notification.isRead).length;
  const summaryMetrics = [
    { value: unreadCount, label: "غير مقروء" },
    { value: notifications.length, label: "إجمالي التنبيهات" },
    { value: notifications.length - unreadCount, label: "مقروء" },
  ];
  const filteredNotifications = notifications.filter((notification) => {
    if (filter === "unread") {
      return !notification.isRead;
    }

    if (filter === "read") {
      return notification.isRead;
    }

    return true;
  });

  return (
    <>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/hover.css/2.3.1/css/hover-min.css" />
      <main className="mr-0 pt-36 px-6 pb-6">
        <div dir="rtl" className="m-4 grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-5">
          <section className="flex items-center gap-2 rounded-[15px] bg-white bg-[linear-gradient(#EAF1FF,#FFFFFF)] p-3 sm:col-span-3 lg:col-span-2">
            <p className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[white] text-[#FF0000]">🔔</p>
            <div>
              <strong className="m-1 block p-1 text-[17px]">مركز المتابعة بدون إزعاج</strong>
              <p className="m-1 p-1 text-[11px] text-gray-500">صفِّ الإشعارات حسب حالتها، وتعامل مع المهم فقط بدل تراكم التنبيهات.</p>
            </div>
          </section>

          {summaryMetrics.map((metric) => (
            <section key={metric.label} className="flex min-w-0 items-center justify-center rounded-[15px] bg-white p-3">
              <div className="text-center">
                <strong className="m-1 block p-1 text-[23px] font-bold">{metric.value}</strong>
                <p className="m-1 p-1 text-[11px] text-gray-500">{metric.label}</p>
              </div>
            </section>
          ))}
        </div>

        {/* القسم الثاني */}
        <div dir="rtl" className="m-4 flex flex-wrap items-stretch gap-2">
          {/* المربع الأول */}
          <section className="flex min-w-[280px] flex-[2] flex-col gap-2 rounded-[15px] bg-[white] p-3">
            <div className="w-full">
              <div className="mb-5 flex items-center justify-between">
                <strong className="m-1 block p-1 text-[17px]">خطوات استخدام الصفحة</strong>
                <span className="rounded-[5px] bg-gray-300 px-2 py-1 text-[12px] font-bold text-gray-700">{completedCount} / {notificationSteps.length} خطوة</span>
              </div>
              <p className="m-1 p-1 text-[11px] text-gray-500">خطوات شخصية اختيارية تساعدك تتقن استخدام هذا القسم، ولا تمنح نقاطًا تلقائيًا.</p>

              {notificationSteps.map((step, index) => (
                <label key={step} className="m-2 flex cursor-pointer items-center gap-2 rounded-[10px] bg-[#EAF1FF] p-2">
                  <input type="checkbox" checked={completedSteps[index]} onChange={(event) => setStepCompleted(index, event.currentTarget.checked)} className="peer" />
                  <span className="text-[12px] text-black peer-checked:line-through peer-checked:text-gray-400">{step}</span>
                </label>
              ))}
            </div>

            <div className="flex">
              <a className="hvr-grow-shadow hvr-icon-wobble-horizontal m-3 block rounded-[10px] bg-[#2459DB] p-3 text-[12px] font-bold text-white hover:bg-[#1D46AD]" href="/my-study-plan.html">الخطة الدراسية <span className="hvr-icon inline-block">&gt;</span></a>
              <a className="hvr-grow-shadow hvr-icon-wobble-horizontal m-3 block rounded-[10px] bg-[#2459DB] p-3 text-[12px] font-bold text-white hover:bg-[#1D46AD]" href="/Home.html">القائمة الرئيسية <span className="hvr-icon inline-block">&gt;</span></a>
            </div>
            <hr className="my-2 border-gray-300" />
            <div>
              <h3 className="m-2 p-1 text-[14px] font-bold">اعرض ما تحتاجه فقط</h3>
              <div>
                {filterOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setFilter(option.value)}
                    aria-pressed={filter === option.value}
                    className={`m-2 rounded-[10px] border border-gray-300 p-2 text-[13px] font-bold ${filter === option.value ? "bg-[#2459DB] text-white" : "bg-white"}`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* المربع الثاني */}
          <section className="flex min-w-[250px] flex-1 flex-col justify-between gap-3 rounded-[15px] border border-gray-200 bg-white p-4">
            <div>
              <strong className="block text-[15px] text-gray-800">هدفي في هذا القسم</strong>
              <p className="mt-1 text-[12px] text-gray-600">سجّل هدفًا واضحًا أو ملاحظة خاصة بك. سيُحفظ على هذا الجهاز.</p>
            </div>

            {/*  الهدف الاسبوعي  */}
            <div className="flex flex-col gap-1">
              <label htmlFor="goal" className="text-[12px] font-bold text-gray-700">هدفي لهذا الأسبوع</label>
              <input id="goal" type="text" placeholder="اكتب هدفك هنا..." className="w-full rounded-[10px] border border-gray-200 bg-[#EAF1FF] p-2 text-[12px] text-black" />
            </div>

            {/* ملاحظاتي */}
            <div className="flex flex-col gap-1">
              <label htmlFor="notes" className="text-[12px] font-semibold text-gray-700">ملاحظاتي</label>
              <textarea id="notes" rows={3} placeholder="اكتب ملاحظاتك هنا..." className="w-full rounded-[10px] border border-gray-200 bg-[#EAF1FF] p-2 text-[12px] text-black"></textarea>
            </div>

            <p className="text-[11px] text-gray-500">الملاحظات شخصية وتجريبية؛ لا تظهر للطلاب الآخرين.</p>
          </section>
        </div>

        {/* المربع الاخير بالصفحة */}
        <section className="m-4 flex min-w-[280px] flex-[2] flex-col gap-2 rounded-[15px] bg-[white] p-3">
          <div className="w-full">
            <div className="flex items-center justify-between gap-2">
              <strong className="block p-1 text-[16px]">آخر التنبيهات</strong>
              <div className="flex translate-x-2 items-center gap-2">
                <button type="button" onClick={handleMarkAllAsRead} disabled={isLoading || bulkAction !== null || unreadCount === 0} className="inline-flex h-9 shrink-0 items-center justify-center whitespace-nowrap rounded-[5px] border border-gray-100 bg-white px-2.5 text-[11px] font-bold leading-none text-black disabled:cursor-not-allowed disabled:opacity-50">{bulkAction === "mark-read" ? "جارٍ التعليم..." : "تعليم الكل كمقروء"}</button>
                <button type="button" onClick={handleDeleteAllNotifications} disabled={isLoading || bulkAction !== null || notifications.length === 0} className="inline-flex h-9 shrink-0 items-center justify-center whitespace-nowrap rounded-[5px] bg-red-200 px-2.5 text-[11px] font-bold leading-none text-gray-700 disabled:cursor-not-allowed disabled:opacity-50">{bulkAction === "delete" ? "جارٍ المسح..." : "مسح الكل"}</button>
              </div>
            </div>

            {deletedNotifications.length > 0 && (
              <div role="status" className="mt-3 flex items-center justify-between gap-3 rounded-[8px] bg-emerald-50 p-3 text-[12px] text-emerald-800">
                <span>إشعارات محذوفة: {deletedNotifications.length}</span>
                <button type="button" onClick={handleRestoreDeletedNotifications} disabled={bulkAction !== null} className="inline-flex h-9 shrink-0 items-center justify-center whitespace-nowrap rounded-[6px] bg-white px-2.5 text-[11px] font-bold leading-none text-emerald-800 disabled:cursor-not-allowed disabled:opacity-50">
                  {bulkAction === "restore" ? "جارٍ الاستعادة..." : "استعادة الكل"}
                </button>
              </div>
            )}

            <div className="m-2 flex flex-col gap-2">
              {errorMessage && <p role="alert" className="rounded-[8px] bg-red-50 p-3 text-[12px] text-red-700">{errorMessage}</p>}
              {isLoading ? (
                <p className="rounded-[10px] border border-gray-200 bg-[#EAF1FF] p-6 text-center text-[12px] text-gray-500">جارٍ تحميل الإشعارات...</p>
              ) : notifications.length === 0 && errorMessage ? null : filteredNotifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-2 rounded-[10px] border border-gray-200 bg-[#EAF1FF] p-6">
                  <strong className="items-center text-[16px]">ما في إشعارات بهذه الحالة</strong>
                  <p className="items-center text-[12px] text-gray-500">غيّر الفلتر لعرض الإشعارات الأخرى.</p>
                </div>
              ) : (
                filteredNotifications.map((notification) => (
                  <article key={notification.id} className={`flex items-center justify-between gap-3 rounded-[10px] border p-4 ${notification.isRead ? "border-gray-200 bg-white" : "border-[#D2DCEA] bg-[#EAF1FF]"}`}>
                    <div>
                      <strong className={`block text-[13px] ${notification.isRead ? "font-normal text-gray-500" : "font-bold text-black"}`}>{notification.title}</strong>
                      <p className="mt-1 text-[12px] text-gray-500">{notification.message}</p>
                      <span className="mt-1 block text-[10px] text-gray-400">{notification.isRead ? "مقروء" : "غير مقروء"}</span>
                    </div>
                    <button type="button" data-notification-id={notification.id} onClick={handleToggleNotificationRead} disabled={bulkAction !== null} className="shrink-0 rounded-[7px] border border-gray-200 bg-white px-3 py-2 text-[11px] font-bold text-[#2459DB] disabled:cursor-not-allowed disabled:opacity-50">
                      {notification.isRead ? "تعليم كغير مقروء" : "تعليم كمقروء"}
                    </button>
                  </article>
                ))
              )}
            </div>
          </div>
        </section>

        <p className="m-5 text-center text-[12px] text-gray-500">يمكن إيقاف تسجيل تنبيهات النشاط من تفضيلات الملف الشخصي. لا نطلب إذن إشعارات المتصفح.</p>
      </main>
    </>
  );
}

export default Notifications;
