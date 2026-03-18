import React from "react";

const OTPInput = () => {
	const [otp, setOtp] = React.useState(new Array(6).fill(""));

	const handleChange = (e, index) => {
		// return if not number
		if (isNaN(e.target.value.trim())) return;

		const newOtp = [...otp];
		newOtp[index] = e.target.value;
		setOtp(newOtp);
		document.querySelectorAll(".otp-box")[index + 1].focus();
	};

	const handleKeyChange = (e, index) => {
		//keyboard navigation
		if (e.key === "Backspace" && index > 0) {
			const newOtp = [...otp];
			newOtp[index] = "";
			setOtp(newOtp);
			document.querySelectorAll(".otp-box")[index].focus();
			return;
		} else if (e.key === "ArrowLeft" && index > 0) {
			document.querySelectorAll(".otp-box")[index - 1].focus();
			return;
		} else if (e.key === "ArrowRight" && index < otp.length - 1) {
			document.querySelectorAll(".otp-box")[index + 1].focus();
			return;
		} else if (e.key === "Enter") {
			console.log(otp.join(""));
			return;
		}
	};
	return (
		<>
			<h2>OTP</h2>
			{otp.map((value, index) => (
				<input
					type='text'
					value={value}
					maxLength={1}
					className='otp-box'
					key={index}
					onChange={(e) => handleChange(e, index)}
					onKeyDown={(e) => handleKeyChange(e, index)}
				/>
			))}
		</>
	);
};

export default OTPInput;
