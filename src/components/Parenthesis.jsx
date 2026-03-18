import React from "react";

const str = "lee()(t)c(o(d)e)(";
const Parenthesis = () => {
	const orderOfParenthesis = (str) => {
		const array = str.split("");

		let result = [];
		for (let i = 0; i < array.length; i++) {
			if (array[i] === "(") {
				result.push(i);
			} else if (array[i] === ")" && result.length > 0) {
				result.length === 1 ?
					array.splice(result[0], 1)
				:	array.splice(Math.max(...result), 1);

				array.splice(i - 1, 1);
				result.pop();
				i = i - 2;
			}
		}

		return array.includes("(") || array.includes(")") ?
				"false"
			:	array.join("");
	};
	return <div>{orderOfParenthesis(str)}</div>;
};

export default Parenthesis;
