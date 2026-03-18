import React, { useEffect, useState } from "react";

const useDebounce = (val, delay = 1000) => {
	const [debouncedValue, setDebouncedValue] = useState(val);

	useEffect(() => {
		const timer = setTimeout(() => setDebouncedValue(val), delay);

		return () => clearTimeout(timer);
	}, [val]);

	return debouncedValue;
};

export default useDebounce;
