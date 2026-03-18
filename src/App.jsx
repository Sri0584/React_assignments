// import { useMemo, useState } from "react";
import "./App.css";
import FetchTableData from "./components/FetchTableData";
import Parenthesis from "./components/Parenthesis";
import DigitalClock from "./components/DigitalClock";
import ResizableBox from "./components/ResizableBox";
// import useDebounce from "./hooks/useDebounce";
import AutoCompleteSearch from "./AutoCompleteSearch/AutoCompleteSearch";
import OTPInput from "./OTPInput/OTPInput";
import Calendar from "./Calendar/Calendar";
import FileExplorer from "./FileExplorer/FileExplorer";
import NestedComments from "./NestedComments/NestedComments";

function App() {
	// const [value, setValue] = useState("");
	// const debouncedValue = useDebounce(value);
	// const [data, setData] = useState({ n: 1 });

	// data.n = 5;
	// console.log(data.n);

	// const handleChange = (e) => {
	// 	setValue(e.target.value);
	// };
	// const v = useMemo(() => Math.random(), []);
	// console.log(v);

	return (
		<>
			<NestedComments />
			<FileExplorer />
			{/* <Calendar />
			<OTPInput />
			<AutoCompleteSearch />
			<input value={value} onChange={handleChange} name='inputValue' />
			{debouncedValue}
			<ResizableBox />
			<DigitalClock />
			<Parenthesis /> */}
			{/* <FetchTableData /> */}
		</>
	);
}

export default App;
