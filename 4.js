function createConter(initial = 0) {
	let value = initial;
	return {
		increment() {
			value += 1;
			return value;
		},
		getValue() {
			return value;
		}
	};
}

const counter = createConter(5);
console.log((counter.getValue()));
counter.increment();
console.log(counter.getValue());