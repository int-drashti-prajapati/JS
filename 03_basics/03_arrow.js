const user = {
    username:"Drashti",
    price: 999,

    welcomeMessage: function() {
        console.log(`${this.username}, welcome to the website`);
        console.log(this);
        
    }

}
user.welcomeMessage();

user.username = "sam"

user.welcomeMessage();

console.log(this);

function chai(){  // we cant get the value of the function using this 
    let username = "drashti"
    console.log(this.username);
}
chai()

//arrow function

const addtwo = (num1, num2) => {
    return num1 + num2   //explicit return 
}
console.log(addtwo(3,4));

const add = (num1, num2) => num1 + num2  //implicit return
console.log(add(3,4));

const added = (num1, num2) => ({username: "Drashti"})   // need to use parentheses to take object in arrow function
console.log(added(3,4));

const myArray = [100, 200, 300, 400]

myArray.forEach(() => {})
myArray.forEach(function () {})










const tea = () => {
    let user= "Drashti"
    console.log(this);
}
tea();