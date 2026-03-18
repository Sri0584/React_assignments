const Replies = ({ replies }) => {
	return (
		<div>
			{replies.map((reply) => (
				<p key={reply.id} className='reply'>
					{reply.text}
				</p>
			))}
		</div>
	);
};

export default Replies;
