const user = {
    username:"Drashti",
    price: 999,
 
    welcomeMessage: function() {   // methods functions inside methods and class are called as methods 
        console.log(`${this.username}, welcome to the website`);
        console.log(this);
        
    }

}
user.welcomeMessage();

user.username = "sam"

user.welcomeMessage();

console.log(this);  //{} empty object is created 

function chai(){  // we cant get the value of the function using this we oly can get the values of object using this
    let username = "drashti"
    console.log(this.username);
}
chai()  //undefined

//arrow function

const addtwo = (num1, num2) => {
    return num1 + num2   //explicit return 
}
console.log(addtwo(3,4));   //7

const add = (num1, num2) => num1 + num2  //implicit return
console.log(add(3,4));  //7

const added = (num1, num2) => ({username: "Drashti"})   // need to use parentheses to take object in arrow function
console.log(added(3,4)); //{username : "Drashti"}


const myArray = [100, 200, 300, 400]

myArray.forEach(() => {})   
myArray.forEach(function () {})

//Lexical scope -> can inherit properties of its own, parents and global 
// Lexical scope CAN access global variables.
//What it cannot do is magically connect global variables to this.
//Lexical scope allows access to outer variables including global variables, but it does not apply to this.

var name= "Drashti"
const us = {
    sayName: () => {
    console.log(this.name);
    }
};
us.sayName();



// Normal function used as constructor

function person(name){   // person is a normal function with a name parameter
    this.name = name;    // this means: the New object that will be created  and we are adding property 'name' to that object  { name : }
}

const p1 = new person("Drashti")  
 // 1. new will create a new empty object {} 
 // 2. set this to that new object 
 // 3. call the function 
 // 4. return the object automatically 
console.log(p1.name);


//Arrow funstion used as cnstructor 

const Person = (name) => {
    this.name = name 
} 
// const p11 =  new Person("Drashti")

// Arrow functions cannot be constructors because they do not have their own this.
// The new keyword needs a function with its own this to create and bind a new object, and arrow functions cannot do that.
//Without a function having its own this, new cannot bind this to a newly created object.

const tea = () => {
    let user= "Drashti"
    console.log(this);
}
tea();

globalThis.ne = "Drashti";

const sayName1 = () => {
  console.log(this.ne);
};

sayName1();
us.sayName();