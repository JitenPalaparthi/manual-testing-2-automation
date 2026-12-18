"use strict";
console.log('Hello, World!');
let dt = new Date();
console.log(dt, typeof dt);
console.log(dt instanceof Date);
console.log(dt instanceof Error);
{
    let dt1 = new Date("Hello World!");
    let dt2 = new Date("12-12-2026");
    let dt3 = new Date("12/12/2026");
    let dt4 = new Date("Dec/12/2026");
    let dt5 = new Date("12/december/2026");
    let dt6 = new Date("2026/december/12");
    let dt7 = new Date("2026/december/12 12:45");
    let dt8 = new Date("2026-12-17T10:30:00+05:30");
    console.log("dt1:", dt1);
    console.log("dt2:", dt2);
    console.log("dt3:", dt3);
    console.log("dt4:", dt4);
    console.log("dt5:", dt5);
    console.log("dt6:", dt6);
    console.log("dt7:", dt7);
    console.log("dt8:", dt8);
    let dt9 = new Date();
    //2026-12-17T15:31:51.312Z
    console.log(dt9);
    console.log(dt9.toLocalString("en-IN", { timeZone: "Asia/Kolkata", hour12: false }));
}
