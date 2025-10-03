function createGreeting() {
	let lastArg = null;
	let lastResult = null;
	return function getGreeting(name) {
		if (name === lastArg) return lastResult;
		lastArg = name;
		lastResult = `Hello ${name}`;
		return lastResult;
	};
}

const getGreeting = createGreeting();
console.log(getGreeting("Artem"));
console.log(getGreeting("Anna"));
console.log(getGreeting("Masha"));