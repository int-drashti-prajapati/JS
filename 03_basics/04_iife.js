// Immediately Invoked Function Expression 

//to remove the polutionof the global scope we use iife

//named iife
(function chai() {
    console.log(`DATABASE CONNECTED`);
    
})();

// when we are using more than one iife then we need to terminate iife by ; 
( (name) => {
    console.log(`DATABASE CONNECTED TWO ${name}`);
    })("Drashti");

(function aurcode() {
    console.log(`DB CONNECTED`);
}) ();

