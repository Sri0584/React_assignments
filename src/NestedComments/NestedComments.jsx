import { posts } from "./Posts";
import Comments from "./Comments";
import { useMemo, useState } from "react";

const NestedComments = () => {
	const [postsData, setPostsData] = useState(posts);
	const memoizedPostsData = useMemo(() => postsData, [postsData]);
	return (
		<>
			<h3>Nested Comments</h3>
			{postsData.map((post) => (
				<Comments
					post={post}
					key={post.id}
					setPostsData={setPostsData}
					postsData={memoizedPostsData}
				/>
			))}
		</>
	);
};

export default NestedComments;
