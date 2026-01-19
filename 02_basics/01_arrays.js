const myArray = [1,2,3,4,5,6,7,8,9,0]

console.log(myArray);
console.log(myArray[0]);

// Array Methods
myArray.push(10)
console.log(myArray);

myArray.push(11)
console.log(myArray);

myArray.pop()
console.log(myArray);


// shift unshift
myArray.unshift(100) // Adds an element at the index number 0
console.log(myArray);

myArray.shift() //remove the unshifted element form the index number 0
console.log(myArray);


// includes and indexof
console.log(myArray.includes(10));
console.log(myArray.indexOf(4))

//split  String -> Array
let str = "hiee, I am Drashhti"
console.log(str.split(" "));


//join Array -> String
const newArr = myArray.join()

console.log(myArray);
console.log(newArr); //converts the array into string
console.log(typeof newArr) //string

const elements = ["Fire", "Air", "Water"];

console.log(elements.join());
// Expected output: "Fire,Air,Water"

console.log(elements.join(""));
// Expected output: "FireAirWater"

console.log(elements.join("-"));
// Expected output: "Fire-Air-Water"


//slice, splice

console.log("A ",myArray);

//slice 
const myn1 = myArray.slice(1, 3) // Returns the slice of an elements from the main Array
console.log(myn1);

console.log(myArray);

//splice
const myn2 = myArray.splice(1,3) // Removes the spliced elements from the array 
console.log(myn2);

console.log(myArray);

 














