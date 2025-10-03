const person = { name: "Masha" };
function introduce(greeting, punctuation) {
	console.log(`${greeting}, I'm ${this.name}${punctuation}`);
}

introduce.call(person, "Hello", "!");

introduce.apply(person, ["Hi", "."]);

const bound = introduce.bind(person, "Hey");
bound("?");