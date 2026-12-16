import { parseBool } from "./helper";

console.log("Hello, World!");

let str1 = "123.45"; // type inference

let num1: number = Number(str1); // conversion

console.log(num1, typeof num1);

let num2 = parseInt(str1, 10);
console.log(num2, typeof num2);

let num3: number = 123343.3434;
console.log(parseInt(num3.toString(), 10)); // 10 is a decimal format

let ok: boolean = true;
console.log(String(ok));
console.log(ok.toString());

let str2 = "false";

console.log(Boolean(str2)); // it is returning whether it is converted or not

try {
  let str3 = "hello";
  let result = parseBool(str3);
  console.log(result);
} catch (err) {
  if (err instanceof Error) {
    console.log("error:",err.message);
  }
}

// type casting
// type conversion
// type assertion
