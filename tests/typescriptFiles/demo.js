var a = "appple";
var num = 100.234;
var num1 = 5 / 2;
console.log(num1); //prints 2.5 as value
var isActive = true;
var b1 = BigInt(100000000.00);
console.log("b1: " + b1);
var x = "I can take any data type"; // here x is considered string
x = 20; // valid as it can take any value
//Array
var numArr = [1, 15, 22, 35.6, 5 / 2];
// objects
var user1 = { name: "ABC", age: 25 };
//[key:string]: any - for dynamically adding the parameters
var user = { name: "ABC" };
user.location = "Hyderabad";
user.isadult = true;
console.log("user details: ");
// Iterating through all parameters of object
for (var _i = 0, _a = Object.entries(user); _i < _a.length; _i++) {
    var z = _a[_i];
    console.log(z);
}
var book1 = { title: "DEF", author: "Charlie", price: 100 };
var book2 = { title: "LHI", price: 20 };
// Array of objects
var books = [book1];
books.push(book2);
books.push({ title: "HJDB", price: 50 });
console.log("Books array: ");
for (var _b = 0, books_1 = books; _b < books_1.length; _b++) {
    var y = books_1[_b];
    console.log(y);
}
