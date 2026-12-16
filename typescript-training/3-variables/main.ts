let str1: string = "Hello World! --> 1";
let str2: string = 'Hello World! --> 2';

let firstName: string = "Jiten";
let age: number = 43;
let hasKids: boolean = true;

type bool = boolean; // creating a alias type
let hasAGirlKid: bool = true;

console.log("Name:" + firstName + " age:" + age); // concatination or formatting a string

// formatting -> formatters

console.log(`Name:${firstName} Age: ${age} Has-Children: ${hasKids}`);

// any kind of data can be formatted into string, by using formatter syntax
let strFormat: string = `The Person details : Name:${firstName} Age: ${age} Has-Children: ${hasKids}`;

console.log(strFormat);

let a = 100;
let b = 200;

// expression --> expression gives a value
// statement  --> statement gets executed, does not give a value
// `` back quotes are very powerful in typescript
console.log(`${a} + ${b}-> ${a + b}`);
console.log(`${a} X ${b}-> ${a * b}`);

let result = `${a + b + 100 * 2 - 10}`; // the expression is evaluated and returned in the form string
console.log('Result:',result," Type:",typeof (result));

let resultNum1 = a + b + 100 * 2 - 10;
// a + b + 200 - 10
// 300 + 200 -10
// 500 - 10
// 490
//
let resultNum2 = (a + b + 100) * 2 - 10;

let resultNum3 = (a + b + 100) * 2 - 10 > 1000;


console.log('Result:', resultNum1, " Type:", typeof (resultNum1));
console.log('Result:', resultNum2, " Type:", typeof (resultNum2));
console.log('Result:', resultNum3, " Type:", typeof (resultNum3));

let str3 = '"Hello "World!"';

let str4 = `Hello World! \\nHow are you doing?`;

console.log(str3)
console.log(str4);

console.log(`a=${a} b=${b}`);

// arth  -> **, *,/,%,+,- ,
// logical -> && || !=
// comparision -> > < >= <= ==
// bitwise -> & | << >>
// uninary -> ++ ,--
// Assignment --> = Lowest Precedence
// Grouping -> ()  --> highest precedence




// shadowing
