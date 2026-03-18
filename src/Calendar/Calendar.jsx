import { useState } from "react";
import { useCalendarData } from "./useCalendarData";

const Calendar = () => {
	const [month, setMonth] = useState(0);
	const [year, setYear] = useState(2024);
	const { dateArray, monthName } = useCalendarData(year, month);

	const handleLeftClick = () => {
		if (month < 10 && month > 0) {
			setMonth(month - 1);
		} else {
			setYear(year - 1);
			setMonth(11);
		}
	};
	const handleRightClick = () => {
		if (month <= 10) {
			setMonth(month + 1);
		} else {
			setYear(year + 1);
			setMonth(0);
		}
	};
	return (
		<div className='calender-container'>
			<div className='year-month'>
				<span onClick={handleLeftClick} style={{ cursor: "pointer" }}>
					←
				</span>
				<div>{year}</div>
				<div>{monthName}</div>
				<span onClick={handleRightClick} style={{ cursor: "pointer" }}>
					→
				</span>
			</div>
			{dateArray?.map((dates, i) => (
				<div key={i}>
					{dates?.map((dt, i) => (
						<div className='date-row' key={i}>
							{dt.map((d, i) => (
								<div
									key={d}
									className={
										i === 5 || i === 6 ? "date-box weekend" : "date-box"
									}
								>
									{d}
								</div>
							))}
						</div>
					))}
				</div>
			))}
		</div>
	);
};

export default Calendar;
