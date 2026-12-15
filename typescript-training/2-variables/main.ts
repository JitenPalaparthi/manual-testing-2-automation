// just the beginning of a demo file
console.log('Hello, World!');

let age: number = 43;

age = 44;

console.log('Age is:'+ age);

var x:number=42;
x = 44;

var x:number=100; // reinitialization is allowed in typescript but not in javascript

console.log('x is:'+ x);


const PI: number = 3.14;
console.log('pi is:'+ PI);
// PI=3.145;
// to compile this file run tsc main.ts
// to run the compiled file run node main.js

let y:number= -42; // when a variable is declared but not initialized it is undefined
// assigning a value to y always makes it defined

console.log('y is:'+ y); // y is undefined

let z = 100; // type inference is used here to infer the type of z as number

console.log('z is:'+typeof(z)); // z is 100
