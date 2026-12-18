console.log('Hello, World!');
// string --> immutable sequence of utf-16 bit code units.
// Go, Rust, C++ ,Java -> UTF-8
// UTF-16 -> Every Char is either 2 bytes or 4 bytes
// UTF-8 -> Every Char is 1,2,3, or 4 bytes

let firstName = "Jiten"; // In C++,Go, Rust, Java, etc stored in DS
// Text/Code Segment , Data Segment, Stack and Heap -> When the application is strted,a process

firstName = "Jitendranadh" // allocating a new memory and assigningn it to the variable

let x:undefined = undefined;// primitive type and also a primitive value
console.log(typeof (x), x);

let y;
console.log(typeof (y), y);

let result = greet("Jiten");

console.log(typeof (result), result);

function greet(str: string) { // the function does not return anything
  console.log(`Hello ${str}`);
}

let value: string | number | undefined = undefined;

value = "Two Thousand";
value = 200;
value = undefined;

value = "Two Thousand Rupees"
if (typeof value !== "number" && value !== undefined) {
  console.log(value.toUpperCase());
}
// null in type script
let var1 = null; // noreference to the object
console.log(typeof (var1), var1);

var1 = {
  "name": "Jiten"
};
if (var1 != null) {
  console.log(typeof (var1), var1);
}


let x1 = 100;
let x2 = 3.14159;

let x3:number = 21243413432424.234234324324234234234234234324234324324233244234234;

console.log(x3, typeof x3);

console.log(Number.MAX_VALUE);
console.log(Number.MIN_VALUE);

console.log(Number.MAX_SAFE_INTEGER);
console.log(Number.MIN_SAFE_INTEGER);

let x4: bigint = 21332423423423423412342343423424234n;
console.log(x4, typeof x4);

let x5 = 2n ** 64n;
let x6 = 2n ** 128n;
let x7 = 2n ** 1024n;
console.log(x5, typeof x5,"\n>>>>");
console.log(x6, typeof x6,"\n>>>>");
console.log(x7, typeof x7,"\n>>>>");

// symbol

let s1: symbol = Symbol("Jiten");

console.log(s1, typeof s1);
console.log(s1.description);

s1 = Symbol("Jitendra");
console.log(s1, typeof s1);
console.log(s1.description);

{

  let s1 = "Jiten";
  let s2 = "Jiten";
  console.log(s1 === s2);
}

{
  let s1 = Symbol("Jiten");
  {
    let s1 = Symbol("Jiten"); // inner scope s1
     console.log(s1 === s1); // inner scope s1 === inner scope s1
  }
}


{
  let s1 = Symbol("Jiten");
  {
    let s2 = Symbol("Jiten"); // inner scope s1
     console.log(s1 === s2); // outer scope s1 === inner scope s2
  }
}
