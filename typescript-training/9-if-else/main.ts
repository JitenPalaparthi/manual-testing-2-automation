console.log('Hello, World!');

let n: number = 10;

if (n >= 0) {
  console.log(n, " is a positive number");
} else {
  console.log(n, " is a negative number");
}

let ok = false;

if (!ok && true) {
  console.log("Yes it is not okay, false");
} else {
  console.log("No it is  okay, true");
}

console.log(false || false && true);
console.log(true || false && true);
// true || false
// true
//
console.log(false && false || true);
// false || true
// true

console.log(!false && !false && false);
// true && false
// false

let a = 10;
let b = 20;

console.log(a > 10 && a > b && b > a);
//
console.log(false && false && true);
// false || true
// true


let age = 29;
let gender = "male";

if (age >= 18 && (gender == "female" || gender == "FEMALE")) {
  console.log("She is eligible for marriage according to India, becase her age is", age);
} else if (age >= 21 && (gender == "male" || gender == "MALE")) {
  console.log("He is eligible for marriage according to India, becase his age is", age);
} else {
  console.log("invalid gender or age is smaller");
}

// ----
// true && true -> true
// true && false -> false
// false && true -> false
// false && false -> false


// true || true -> true
// true || false -> true
// false || true -> true
// false || false -> false

// true XOR true -> false
// true XOR false -> true
// false XOR true -> true
// false XOR false -> false


// !true && !true -> false
// !true && !false -> false
// !false && !true -> false
// !false && !false -> true

// !true || !true -> false
// !true || !false -> true
// !false || !true -> true
// !false || !false -> true

// !true || true -> true
// true || !false -> true
// false || !true -> false
// !false || false -> true


// false || false && true
//
