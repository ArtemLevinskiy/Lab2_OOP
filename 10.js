function callAndLog(callback, ...args) {
	const name = callback.name || "<anonymous>";
	const time = new Date().toISOString();
	console.log(`Calling function: ${name}`);
	console.log(`Arguments:`, args);
	console.log(`Time: ${time}`);
	const result = callback(...args);
	console.log(`Result:`, result);
	return result;
}

function multiply(a, b) {
	return a * b;
}

callAndLog(multiply, 3, 4);