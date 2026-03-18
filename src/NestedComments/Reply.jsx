import { useState } from "react";
import Replies from "./Replies";

const Reply = ({ id, text, handlePostReply, replies }) => {
	const [enableReply, setEnableReply] = useState(false);
	const [reply, setReply] = useState("");

	const handleReply = (e) => {
		e.stopPropagation();
		setEnableReply(true);
	};

	const handlePostReplyWrapper = (id) => {
		handlePostReply(id, reply);
		setReply("");
		setEnableReply(false);
	};

	const handleChange = (e) => {
		setReply(e.target.value);
	};

	return (
		<div key={id}>
			<div className='comment'>
				<p style={{ marginLeft: "20px" }}>{text}</p>
				<button onClick={handleReply} className='post-button bg-color'>
					💬
				</button>
			</div>
			{enableReply && (
				<div style={{ marginLeft: "20px", display: "flex", gap: "10px" }}>
					<input
						type='text'
						value={reply}
						name='comment-reply'
						onChange={handleChange}
						aria-label='comment reply'
						style={{ borderRadius: "5px", border: "1px solid grey" }}
					/>
					<button
						onClick={() => handlePostReplyWrapper(id)}
						className={`reply-button bg-color ${reply.trim().length === 0 && "disabled"}`}
						disabled={reply.trim().length === 0}
					>
						🚩
					</button>
				</div>
			)}
			{replies?.length > 0 && <Replies replies={replies} />}
		</div>
	);
};

export default Reply;
