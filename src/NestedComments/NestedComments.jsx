import { posts } from "./Posts";
import Comments from "./Comments";
import { useState } from "react";

const NestedComments = () => {
	const [postsData, setPostsData] = useState(posts);
	//since the data is nested, we need to use structuredClone to create a deep copy of the data and update the state immutably. We can use recursion to find the comment that we want to update and add the reply to it. We can also use a unique id for each comment and reply to keep track of them.
	//postsData is the state that holds the data for the posts and comments. We can pass this state and the setPostsData function to the Comments component so that we can update the state when a new reply is added. The Comments component will render the post and its comments, and when a comment is clicked, it will show the replies for that comment. The Reply component will handle the logic for adding a new reply to a comment.
	//we need not use useMemo on postsData since we are not doing any expensive calculations on it. We are just passing it down to the Comments component and updating it when a new reply is added. The Comments component will re-render when the postsData state changes, but this is expected since we want to show the updated comments and replies.
	return (
		<>
			<h3>Nested Comments</h3>
			{postsData.map((post) => (
				<Comments
					post={post}
					key={post.id}
					setPostsData={setPostsData}
					postsData={postsData}
				/>
			))}
		</>
	);
};

export default NestedComments;
