// if

const temerature = 41

// if (conditoin){

// }
if ( 2!= 3) {
    console.log("executed");
}

if( 2 == "2"){
    console.log("executed");   
}

if(temerature < 50){
    console.log("less than 50");  
} else {
console.log("tempareture is greater than 50");
}

if(temerature == 41){
    console.log("less than 50");  
} else {
    console.log("Execute");
    
}
 
// <, >, <=, >=, ==, ===, !=, !==

const score = 200
if(score > 100){
    const power = "fly"
    console.log(`User power: ${power}`); 
}
    // console.log(`User power: ${power}`); 

 const balance = 1000

 //implicit scope
 if(balance > 500) console.log("test"),   // can use implicit scope in multiple lines by seperating the statements by coma(,)
 console.log("test2");   // unreadable code bad practice
 
 if(balance < 500){
    console.log("less than 500");
} else if ( balance < 750){
    console.log("less than 750");
} else if (balance < 900){
    console.log("less than 900");
} else {
    console.log("less than 1200");
}

const userLoggedIn = true
const debitCard = true
const LoggedInFromGoogle = false
const loggedInFromEmail = true

if(userLoggedIn && debitCard && 2 == 2){
    console.log("Allow to buy course");   
}

if(LoggedInFromGoogle || loggedInFromEmail) {
    console.log("User logged in");   
}




  

 


 