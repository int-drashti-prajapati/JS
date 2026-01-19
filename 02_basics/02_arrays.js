 const marvel_heros = ["Thor", "Ironman", "spiderman"]
 const dc_heros = ["Superman", "Batman", "flash"]

// pushh
//marvel_heros.push(dc_heros) //add the dc_heros to the marvel heros

// console.log(marvel_heros);
// console.log(marvel_heros[3]);
// console.log(marvel_heros[3][1]);
// dc_heros.push("Wonder Woman")
console.log(dc_heros)
//dc_heros.concat("Aquaman") // not allowed
console.log(dc_heros);

//concate
 let res = marvel_heros.concat(dc_heros); // does the same job as push 
console.log(res);
console.log(marvel_heros);

//marvel_heros.concat(dc_heros);  //useless alone
console.log(marvel_heros);


//Spread -> prevents nesting 
const all = [...marvel_heros, ...dc_heros]
console.log(all);

let arr = [1, 2, 3]
let arr1 = [4, 5, 6]
arr.push(arr1)

//flat -> removes nesting 
console.log(arr);
console.log(arr.flat()); // we can also give a depth to the flat and use infinity to falt all the nested arrays

//

console.log(Array.isArray("drashti")); //false
console.log(Array.isArray([])); //true


console.log(Array.from("Drashti"));  // converts the string into array 

console.log(Array.from({name: "Drashti"}));  

let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1, score2, score3));

//types arrays
let t = new Int16Array([10, "20", false]) // converts everything to numbers and store only numbers
console.log(t);





 




