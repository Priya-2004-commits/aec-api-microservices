let userObj = {
    name: "Priya",
    age: 20,
    email: "priya@email.com"
};

let jsonString = JSON.stringify(userObj);
console.log("JSON String:", jsonString);

let convertedObj = JSON.parse(jsonString);

console.log("Name:", convertedObj.name);