function average(...nums) {
	if (nums.length === 0) return NaN;
	const sum = nums.reduce((acc, v) => acc + v, 0);
	return sum / nums.length;
}

console.log(average(4, 2, 33));
console.log(average(23));
console.log(average(""));
console.log(average());