function createContainsChecker(arr) {
	const set = new Set(arr);
	return function (str) {
		return set.has(str);
	};
}

const fruits = ["apple", "banana", "pear"];
const hasFruit = createContainsChecker(fruits);
console.log(hasFruit("banana"));
console.log(hasFruit("orange"));