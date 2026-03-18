import { useEffect, useState } from "react";

export const useCalendarData = (year, month) => {
	const [dateArray, setDateArray] = useState([]);
	const getMonthName = () => {
		return new Date(2024, month).toLocaleString("default", {
			month: "long",
		});
	};
	const monthName = getMonthName();
	useEffect(() => {
		const getDaysInMonth = (year, month) => {
			return new Date(year, month + 1, 0).getDate();
		};

		const dates = Array.from(
			{ length: getDaysInMonth(year, month) },
			(_, i) => i + 1,
		);

		const datesArr = [];
		for (let i = 0; i < dates.length; i += 7) {
			datesArr.push([dates.slice(i, i + 7).map((item) => [item])]);
		}

		setDateArray(datesArr);
	}, [year, month]);

	return { dateArray, monthName };
};
