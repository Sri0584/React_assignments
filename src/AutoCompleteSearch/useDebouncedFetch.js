import { useCallback, useEffect, useRef, useState } from "react";

export const useDebouncedFetch = (query) => {
	const [state, setState] = useState({
		data: [],
		loading: false,
		error: "",
	});

	const controllerRef = useRef(null);
	const timerRef = useRef(null);

	const fetchData = useCallback(async () => {
		setState((prev) => ({ ...prev, loading: true }));
		try {
			const res = await fetch(`https://api.datamuse.com/sug?s=${query}`, {
				signal: controllerRef.current.signal,
			});
			if (!res.ok) {
				setState((prev) => ({ ...prev, error: "Something went wrong!!" }));
			}
			const data = await res.json();
			setState((prev) => ({
				...prev,
				data: data.map((item) => item.word),
				error: "",
			}));
		} catch (error) {
			if (error.name !== "AbortError") {
				setState((prev) => ({ ...prev, error: error.message }));
			}
		} finally {
			setState((prev) => ({ ...prev, loading: false }));
		}
	}, [query]);

	useEffect(() => {
		if (timerRef.current) clearTimeout(timerRef.current);
		if (controllerRef.current) controllerRef.current.abort();
		controllerRef.current = new AbortController();
		timerRef.current = setTimeout(() => {
			if (query) fetchData();
		}, 500);

		return () => {
			if (timerRef.current) clearTimeout(timerRef.current);
			if (controllerRef.current) controllerRef.current.abort();
		};
	}, [fetchData, query]);

	return { ...state };
};
