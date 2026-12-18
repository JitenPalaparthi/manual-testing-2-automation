"use strict";
// any is a special type , allows a variable to hold value of any type
// bypasses the most compile type checks (some problems of using any exists)
let x = 100;
let y = "Jiten";
console.log("x:", x, "Type of x:", typeof x, "y:", y, "Type of y:", typeof y);
x = true;
y = 100;
console.log("x:", x, "Type of x:", typeof x, "y:", y, "Type of y:", typeof y);
x = "Jiten";
y = false;
console.log("x:", x, "Type of x:", typeof x, "y:", y, "Type of y:", typeof y);
x = null;
y = { "name": "Jiten" };
console.log("x:", x, "Type of x:", typeof x, "y:", y, "Type of y:", typeof y);
x = undefined;
y = Symbol("Jiten");
console.log("x:", x, "Type of x:", typeof x, "y:", y, "Type of y:", typeof y);
function sum(a, b) {
    let s = 0;
    s = a + b;
    return s;
}
function sub(a, b) {
    let s = 0;
    s = a - b;
    return s;
}
function subA(a, b) {
    let s = 0;
    if (typeof a === "number" && typeof b === "number") {
        s = a - b;
        return s;
    }
    throw new Error("both a and b should be numbers");
    return s;
}
let r1 = sum(100, 200);
console.log("result:", r1);
let r2 = sum(100, true);
console.log("result:", r2);
let r3 = sum(100, "xyz");
console.log("result:", r3);
let r4 = sum(100, null);
console.log("result:", r4);
let r5 = sum(undefined, null);
console.log("result:", r5);
{
    let r1 = sub(100, 200);
    console.log("result:", r1);
    let r2 = sub(100, true);
    console.log("result:", r2);
    let r3 = sub(100, "xyz");
    console.log("result:", r3);
    let r4 = sub(100, null);
    console.log("result:", r4);
    let r5 = sub(undefined, null);
    console.log("result:", r5);
}
{
    try {
        let r1 = subA(100, 200);
        console.log("result:", r1);
        let r2 = subA(100, "Hello World");
        console.log("result:", r2);
    }
    catch (err) {
        if (err instanceof Error) {
            console.log(err.message);
        }
    }
}
console.log(100 + "Jiten");
