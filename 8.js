const capitalizeProperty = (arr, prop = "name") => {
	return arr.map(item => {
		const newItem = { ...item };
		if (typeof newItem[prop] === "string" && newItem[prop].length > 0) {
			newItem[prop] = newItem[prop][0].toUpperCase() + newItem[prop].slice(1);
		}
		return newItem;
	});
};

const people = [{ name: "artEm", age: 19 }, { name: "Alina", age: 14 }];
console.log(capitalizeProperty(people, "name"));