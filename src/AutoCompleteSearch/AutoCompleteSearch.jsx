import { useEffect, useRef, useState } from "react";
import { useDebouncedFetch } from "./useDebouncedFetch";

const AutoCompleteSearch = () => {
	const [visible, setVisible] = useState(false);
	const [query, setQuery] = useState("");
	const dataRef = useRef(null);
	const { data, isLoading, error } = useDebouncedFetch(query);

	if (isLoading) return <div>Loading...</div>;
	if (error) return <div>{error}</div>;

	useEffect(() => {
		const handleClickOutside = (event) => {
			if (dataRef.current && !dataRef.current.contains(event.target)) {
				setVisible(false);
			} else {
				setVisible(true);
			}
		};
		document.addEventListener("mousedown", handleClickOutside);
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, [dataRef]);

	const formatData = (word) => {
		//bold highlight the matched part of the word
		const index = word.toLowerCase().indexOf(query.toLowerCase());
		console.log(index);

		if (index === -1) return word;
		return (
			<>
				{word.substring(0, index)}
				<b>{word.substring(index, index + query.length)}</b>
				{word.substring(index + query.length)}
			</>
		);
	};
	return (
		<form style={{ position: "relative" }}>
			<h2>AutoComplete Search</h2>
			<label htmlFor='search-input'>Search: </label>
			<input
				value={query}
				onChange={(e) => setQuery(e.target.value)}
				name='search-input'
			/>

			{data && visible && (
				<ul className={data.length > 0 ? "list-box" : ""} ref={dataRef}>
					{data.map((item) => (
						<li key={item}>{formatData(item)}</li>
					))}
				</ul>
			)}
		</form>
	);
};

export default AutoCompleteSearch;
