let a : string = "appple";
let num : number = 100.234;
let num1 : number = 5/2;
console.log(num1);          //prints 2.5 as value

let isActive: boolean = true;
let b1: bigint = BigInt(100000000.00);
console.log ("b1: " + b1);

let x:any = "I can take any data type"; // here x is considered string
x= 20;  // valid as it can take any value

//Array
let numArr : number[] = [1, 15, 22, 35.6, 5/2];

// objects
let user1 : {name: string, age: number} = {name: "ABC", age:25};

//[key:string]: any - for dynamically adding the parameters
let user : {name: string, age?: number, [key:string]: any} = {name: "ABC"};
user.location =  "Hyderabad";
user.isadult = true;
console.log ("user details: ");
// Iterating through all parameters of object
for(let z of Object.entries(user)) {
    console.log(z);
}

// Objects using Interfaces
interface book {
    title : string,
    author?: string,
    price: number
}

let book1: book = {title: "DEF", author: "Charlie", price:100};
let book2: book = {title: "LHI", price:20};

// Array of objects
let books: book[] = [book1];
books.push(book2);
books.push({title: "HJDB",price:50});

console.log("Books array: ");
for (let y of books) {
    console.log(y);
}