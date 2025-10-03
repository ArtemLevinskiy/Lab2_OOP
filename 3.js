function callWithContext(obj, callback) {
	callback.call(obj);
}

const person = {name: "Artem", age: 19}
function greet() {
	const date = new Date().toLocaleDateString();
	console.log(`Today is ${date}! Happy birthday ${this.name}`);	
}

callWithContext(person, greet)