import { useEffect, useState } from "react";

// كل صفحة تطلب ملف JSON الخاص بها من مجلد public/mock.
export function usePageMock(page, fallback) {
    const [data, setData] = useState(null);

    useEffect(() => {
        let active = true;

        async function load() {
            try {
                const response = await fetch(import.meta.env.BASE_URL + "mock/" + page + ".json");
                if (!response.ok) {
                    throw new Error("تعذّر تحميل البيانات التجريبية");
                }

                const result = await response.json();
                if (active) {
                    setData(result);
                }
            } catch {
                if (active) {
                    setData(fallback);
                }
            }
        }

        load();
        return () => {
            active = false;
        };
    }, [page, fallback]);

    return data;
}
