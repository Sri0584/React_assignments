import { useMemo } from "react";

export const useCalendarData = (year, month) => {
	const getMonthName = () => {
		return new Date(year, month).toLocaleString("default", {
			month: "long",
		});
	};

	const getDaysInMonth = (year, month) => {
		return new Date(year, month + 1, 0).getDate();
	};

	const dateArray = useMemo(() => {
		const dates = Array.from(
			{ length: getDaysInMonth(year, month) },
			(_, i) => i + 1,
		);

		const datesArr = [];
		for (let i = 0; i < dates.length; i += 7) {
			datesArr.push(dates.slice(i, i + 7));
		}
		return datesArr;
	}, [year, month]);

	return { dateArray, monthName: getMonthName() };
};
