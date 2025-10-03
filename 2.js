function values(f, low, high) {
	if (high < low) return [];
	const result = [];
	for (let i = low; i <= high; i++) {
		result.push(f(i));
	}
	return result;
}

const square = x => x * x;
console.log(values(square, 2, 5));