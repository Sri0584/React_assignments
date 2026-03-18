export const folderIcon = "📁";
export const fileIcon = "📄";
export const folderData = [
	{
		id: "1",
		name: "Documents",
		type: "folder",
		children: [
			{
				id: "1.1",
				name: "Resume.docx",
				type: "file",
			},
			{
				id: "1.2",
				name: "CoverLetter.docx",
				type: "file",
			},
			{
				id: "1.3",
				name: "Projects",
				type: "folder",
				children: [
					{
						id: "1.3.1",
						name: "Project1.docx",
						type: "file",
					},
					{
						id: "1.3.2",
						name: "Project2.docx",
						type: "file",
					},
				],
			},
		],
	},
	{
		id: "2",
		name: "Pictures",
		type: "folder",
		children: [
			{
				id: "2.1",
				name: "Vacation.jpg",
				type: "file",
			},
			{
				id: "2.2",
				name: "Family.png",
				type: "file",
			},
		],
	},
	{
		id: 3,
		name: "Music",
		type: "folder",
		children: [
			{
				id: "3.1",
				name: "Song1.mp3",
				type: "file",
			},
			{
				id: "3.2",
				name: "Song2.mp3",
				type: "file",
			},
		],
	},
	{
		id: "4",
		name: "Notes.txt",
		type: "file",
	},
];
