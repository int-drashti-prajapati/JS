// 4 ways to creat variable in JS

const accountId = 12343 // immutable
let accountEmail = "Drashti123@gmail.com"
var accountPass = "12345"
accountCity = "jaipur"

let accountState;
var accounts;

//accountId = 2 // not allowed

accountEmail = "dras12@gmail.com"
accountPass = "1234567890"
accountCity = "patan"

console.log(accountId);

console.table([accountEmail, accountPass, accountCity])

// Var 
//Default value undefined initialized by JS when we create variable using var keyword
console.log(a);
var a; // undefined 

//let
let b;
console.log(b);

// let with Reference Error
// console.log(c);
// let c;

//const
const d = 2;
console.log(d)

// Const with Referece Error

//console.log(e);
const e = 90;
console.log(e);

console.log(accountState)
console.log(accounts)

// Prefer not to be use var because of issue in block and functional scope




