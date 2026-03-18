import React, { useEffect, useState } from "react";

const DigitalClock = () => {
	const [time, setTime] = useState(null);

	useEffect(() => {
		const timerId = setInterval(() => {
			const now = new Date();
			const timer = now.toLocaleTimeString();
			setTime(timer);
		}, 1000);

		return () => clearInterval(timerId);
	}, [time]);

	return (
		<div
			style={{
				color: "brown",
				width: "100px",
				height: "50px",
				border: "1px solid black",
			}}
		>
			{time}
		</div>
	);
};

export default DigitalClock;
