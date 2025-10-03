function memoizeLast(fn, ttlMs = 10000) {
	let lastArgs = null;
	let lastResult = null;
	let lastTime = 0;

	return function (...args) {
		const now = Date.now();
		const sameArgs = lastArgs && args.length === lastArgs.length && args.every((v, i) => v === lastArgs[i]);


		if (sameArgs && (now - lastTime) <= ttlMs) {
			return lastResult;
		}

		lastArgs = args.slice();
		lastResult = fn(...args);
		lastTime = now;
		return lastResult;
	};
}

function slowSum(a, b) {
	return a + b;
}
const cachedSum = memoizeLast(slowSum, 10000);

console.log(cachedSum(2, 3));
console.log(cachedSum(2, 3));
setTimeout(() => console.log(cachedSum(2, 3)), 11000);