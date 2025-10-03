function add(number1) {
	return function (number2) {
		return number1 + number2;
	};
}

const add5 = add(5);
console.log(add5(13));
console.log(add(3));
console.log(add(2)(4));