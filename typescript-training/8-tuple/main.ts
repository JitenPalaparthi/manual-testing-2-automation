console.log('Hello, World!');

// tuple special array type

let person1:[string,number,boolean] = ["Jiten", 43, true]; // object type
console.log(typeof person1,person1.length);

console.log(person1[0], person1[1], person1[2]);

// ts will be compiled and out of ts is js
// on v8 engine js array


// heap allocation of person1
// 0x1122 -> Jiten
// 0x1133 -> 43
// 0x1144 -> boolean
// Person1       0        1       2
// Person1       [0x1122  0x1133  0x1144]

let person2 = person1; // shallow copy

// heap allocation of person2
// 0x1122 -> Jiten
// 0x1133 -> 43
// 0x1144 -> boolean
// Person2       0        1       2
// Person2       [0x1122  0x1133  0x1144]

person2[0] = "JP";
console.log(person1[0], person1[1], person1[2]);

let a:number = 100; // primitive types

let b:number = a; // deep copy

b = 200;

console.log(a);


let person3 = [...person1]; // deep copy

person3[1] = 143; ///so it does not change the value of person1

console.log(person1[0], person1[1], person1[2]);
