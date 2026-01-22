//const userEmail = "h@hitesh.ai"
//const userEmail = ""
const userEmail = []
if(userEmail) {                //truthy value 
    console.log("Got user Email");
} else {
    console.log("Dont have user email");
}

//truthy values
// "0", 'false', " ", [], {}, function(){}, 

//  falsy values
// false, 0, -0, BigInt 0n, "", null, undefined, NaN

//empty array
if(userEmail.length === 0) {
    console.log("Array is Empty");
}

//empty object
const emptyobj = {}

if(Object.keys(emptyobj).length === 0){
    console.log("Object is Empty");    
}

//All are true
false == 0
false == ''
0 == ''

// Nullish Coalescing Operator (??): null undefined

let val1;
// val1 = 5 ?? 10
// val1 = null ?? 10
// val1 = undefined ?? 15

val1 = null ?? 10 ?? 20
console.log(val1);

//Ternery operator

//condition ?true : false
const iceTeaPrice = 100
iceTeaPrice >= 80 ? console.log("less than 80") : console.log("more than 80");
;


