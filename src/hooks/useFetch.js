import { useEffect, useState } from "react";

const useFetch = (pageNum) => {
	const [state, setState] = useState({ data: [], loading: false, error: "" });

	useEffect(() => {
		const controller = new AbortController();

		const fetchData = async () => {
			try {
				setState((prev) => ({ ...prev, loading: true, error: "" }));
				const res = await fetch(
					`https://api.spacexdata.com/v3/launches?limit=10&offset=${pageNum}`,
					{ signal: controller.signal },
				);
				if (!res.ok) {
					throw new Error(res.status);
				}
				const result = await res.json();
				setState((prev) => ({
					...prev,
					data: result,
					loading: false,
					error: "",
				}));
			} catch (error) {
				if (error.name !== "AbortError") {
					setState((prev) => ({
						...prev,
						error: error.message,
						loading: false,
					}));
				}
			}
		};

		fetchData();
		return () => controller.abort();
	}, [pageNum]);

	return { ...state };
};

export default useFetch;
