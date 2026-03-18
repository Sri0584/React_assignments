import { folderData } from "./FileData";
import ShowChildren from "./ShowChildren";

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
