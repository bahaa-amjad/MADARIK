import { useEffect, useState } from "react";

const endpoint = "https://6b1d31607373e3cd83ecfdde.mockapi.io/api/v1/page-settings";

export function usePageMock(page, fallback) {
    const [data, setData] = useState(null);

    useEffect(() => {
        let active = true;

        async function load() {
            try {
                const response = await fetch(endpoint);
                if (!response.ok) throw new Error("تعذّر تحميل البيانات التجريبية");

                const records = await response.json();
                const record = records.find((item) => item && item.page === page);
                if (active) setData(record && record.data ? record.data : fallback);
            } catch {
                if (active) setData(fallback);
            }
        }

        load();
        return () => {
            active = false;
        };
    }, [page, fallback]);

    return data;
}
