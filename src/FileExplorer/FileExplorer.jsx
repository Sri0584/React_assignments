import { folderData } from "./FileData";
import ShowChildren from "./ShowChildren";
// import "./FileExplorer.css";

const FileExplorer = () => {
	return (
		<>
			{folderData.map((item) => (
				<ShowChildren key={item.name} item={item} />
			))}
		</>
	);
};

export default FileExplorer;
