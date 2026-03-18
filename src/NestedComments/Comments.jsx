import { useState } from "react";
import Reply from "./Reply";

const Comments = ({ post, setPostsData, postsData }) => {
	const [showComments, setshowComments] = useState(false);

	const handleShowComments = (e) => {
		e.stopPropagation();
		setshowComments((prev) => !prev);
	};
	const handlePostReply = (id, reply) => {
		const updatedPosts = structuredClone(postsData);
		const postToUpdate = updatedPosts.find((p) => p.id === post.id);
		const commentToUpdate = postToUpdate.comments.find((c) => c.id === id);
		commentToUpdate.comments.push({
			id: formCommentsID(id),
			text: reply,
			comments: [],
		});

		setPostsData(updatedPosts);
	};

	const formCommentsID = (commentID) => {
		const post1 = post.comments.find((c) => c.id === commentID);

		const commentsLength = post1.comments.length;
		return `${commentID}.${commentsLength + 1}`;
	};

	return (
		<div key={post.id} className='post-container'>
			<div className='post'>
				<p>{post.text}</p>
				<button onClick={handleShowComments} className='post-button'>
					📰
				</button>
			</div>
			{showComments &&
				post.comments.map((comment) => (
					<Reply
						key={comment.id}
						id={comment.id}
						handlePostReply={handlePostReply}
						text={comment.text}
						replies={comment.comments}
					/>
				))}
		</div>
	);
};

export default Comments;
