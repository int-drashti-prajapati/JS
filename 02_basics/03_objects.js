// object literal 

const mySym1= Symbol("key1"); // declaration of symbol

const user = { 
    name : "drashti",
    "full Name" : "Drashti Prajapati",
    [mySym1]: "key11", //
    mySym: "key1", // string 
    age : 22,
    location : "patan",
    isLoggedIn : true
};

console.log(user.name);  

//console.log(user.full Name);  //when object is created using double quotes then wont be possile to get the object's Value with this way so we need to use (square notation)[] to get that object's Value
console.log(user["full Name"]);

console.log(user["name"]);

//symbol
const mySym = Symbol("key1");
console.log(user.mySym);
console.log(typeof(user.mySym)); // String


console.log(user[mySym1]); 
console.log(typeof[mySym1]); // object

//override the values
user.age  = 30
console.log(user.age);

//freeze object (lock value)
//Object.freeze(user)
user.age = 35
console.log(user.age);

console.log(user);

//addig function to the user
user.greeting = function() {
    console.log("Hello JS user");
}

user.greetingone = function() {
    console.log(`Hello JS user, ${this.name}`);
}
console.log(user.greeting());
console.log(user.greeting);  // function anonymous
console.log(user.greetingone());




