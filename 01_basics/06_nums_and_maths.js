const score = 400
console.log(score);

const Sname = new Number(100) // this will create a number only 
console.log(Sname)

console.log(Sname.toString())
console.log(typeof(Sname));

console.log(score.toFixed(5))

const hundreds =  1000000000
console.log(hundreds.toLocaleString('en-IN'))

Number.MAX_VALUE
Number.MAX_SAFE_INTEGER
Number.MIN_VALUE
Number.MIN_SAFE_INTEGER


//+++++++++++++++++++++ Maths ++++++++++++++++++++++

console.log(Math)
console.log(Math.abs(-42));
console.log(Math.round(4.8));
console.log(Math.ceil(4.8));
console.log(Math.floor(4.8));
console.log(Math.min(4,5,6,7,4));
console.log(Math.max(5,3,2,3,4,7));


console.log(Math.random());  // 0 to 1
console.log(Math.random() * 10); //shift one digit to the right  side so there is a chance that the value will become 0 so to not get 0 so we add 1console
console.log((Math.random() * 10) + 1);//1 to 9
console.log(Math.floor(Math.random() * 10) + 1); // if the random value is 0.44 then, the floor value becomes 0. to avoid that value we shoud add 1 

const min = 10
const max = 20

console.log(Math.floor(Math.random() * (max - min + 1)) + min) // when we have min and max values we write this line 





