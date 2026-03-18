import { useEffect, useRef, useState } from "react";

const ResizableBox = () => {
	const [height, setHeight] = useState(200);

	const isDragging = useRef(false);

	const startDrag = () => {
		isDragging.current = true;
		document.body.style.userSelect = "none";
	};

	useEffect(() => {
		const handleMove = (e) => {
			if (!isDragging.current) return;
			setHeight(e.clientY);
		};
		const stopDrag = () => {
			isDragging.current = false;
			document.body.style.userSelect = "";
		};
		window.addEventListener("mousemove", handleMove);
		window.addEventListener("mouseup", stopDrag);

		return () => {
			window.removeEventListener("mousemove", handleMove);
			window.removeEventListener("mouseup", stopDrag);
		};
	}, []);

	return (
		<div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
			<div style={{ height, backgroundColor: "#eee" }}>Top Panel</div>
			<div
				onMouseDown={startDrag}
				style={{ height: 6, cursor: "row-resize", background: "transparent" }}
			/>
			<div style={{ flex: 1, backgroundColor: "#ddd" }}>Bottom Panel</div>
		</div>
	);
};

export default ResizableBox;
