// we are trying to get the value of the x before initializing it.
// it will show undefined because it is created using var keyword(default value is undefined).
// when we create any element using let or const it will give referencetype error.

console.log(x);  //undefined
//console.log(z);   // reference Error

let z = 10
var x = 10
const r = 23  // undefined(memory allocation)

const func = function func(){              // undefined while memory allocation because the function is stored inside a variable
    console.log("Namaste JavaScript!");  
}

console.log(x);
console.log(z);
console.log(r);




