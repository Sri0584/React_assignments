import { useState } from "react";
import { fileIcon, folderIcon } from "./FileData";

const ShowChildren = ({ item }) => {
	const [showChildren, setShowChildren] = useState(false);
	//convert "1.3.2 into a number to find the index of the child in the children array of its parent"
	const depth = item.id.toString().split(".").length - 1;

	const marginLeft = depth * 20;
	const handleClick = (e) => {
		e.stopPropagation();
		setShowChildren((prev) => !prev);
	};

	return (
		<div
			key={item.name}
			style={{
				marginLeft: marginLeft + "px",
				cursor: item.type === "folder" ? "pointer" : "none",
			}}
			onClick={handleClick}
		>
			{item.type === "folder" ? folderIcon : fileIcon} {item.name}
			{item.type === "folder" &&
				item.children &&
				showChildren &&
				item.children.map((child) => (
					<ShowChildren key={child.name} item={child} />
				))}
		</div>
	);
};

export default ShowChildren;
