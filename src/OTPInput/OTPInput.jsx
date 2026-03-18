import React from "react";

const OTPInput = () => {
	const [otp, setOtp] = React.useState(new Array(6).fill(""));
	const otpRef = React.useRef([]);
	const handleChange = (e, index) => {
		// return if not number
		if (isNaN(e.target.value.trim())) return;

		const newOtp = [...otp];
		newOtp[index] = e.target.value;
		setOtp(newOtp);
		if (index < otp.length - 1 && e.target.value) {
			otpRef.current[index + 1].focus();
		}
	};

	const handleKeyChange = (e, index) => {
		//keyboard navigation
		if (e.key === "Backspace" && index > 0) {
			const newOtp = [...otp];
			if (otp[index]) {
				newOtp[index] = "";
				setOtp(newOtp);
				otpRef.current[index].focus();
			} else {
				newOtp[index - 1] = "";
				setOtp(newOtp);
				otpRef.current[index - 1].focus();
			}
			return;
		} else if (e.key === "ArrowLeft" && index > 0) {
			otpRef.current[index - 1].focus();
			return;
		} else if (e.key === "ArrowRight" && index < otp.length - 1) {
			otpRef.current[index + 1].focus();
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
					ref={(el) => (otpRef.current[index] = el)}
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
