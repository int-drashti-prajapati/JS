
const coding  = ["js", "ruby", "java", "python", "cpp"]


coding.forEach(function (item){ // callback function deos not have any name 
        console.log(item);     
})
 
// Arrow function
coding.forEach((item) => {
    console.log(item);  
})

// Normal function
function printMe(item){
    console.log(item); 
}

//giving the reference  of the function to forEach loop
coding.forEach(printMe)

coding.forEach((item, index, arr ) => {
    console.log(item, index, arr);
})

// object inside array

const myCoding = [
    {
        languageName: "JavaScript",
        languageFileName: "JS"
    },
    {
        languageName: "Java",
        languageFileName: "Java"
    },
    {
        languageName: "Python",
        languageFileName: "py"
    }
]

//object properies
myCoding.forEach((item) => {
    console.log(item);   
})

//keys only
myCoding.forEach((item) => {
    console.log(item.languageName);   
})

//values only
myCoding.forEach((item) => {
    console.log(myCoding[]);   
})