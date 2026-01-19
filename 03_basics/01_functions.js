function sayMyName() {

    console.log("D")
    console.log("R")
    console.log("A")
    console.log("S")
    console.log("H")
    console.log("T")
    console.log("I")
}

sayMyName() //execution
//sayMyName -> Reference

function addTwoNumbers (Number1, Number2)  { // Parameters (Definition)
   console.log(Number1 + Number2 );
}

function addTwoNumbers (Number1, Number2)  { // Parameters (Definition)

//     let result = number1 + number2
//     return result
       return Number1 + Number2
//     console.log("Drashti") // cant access anything after returning the function
 } 


addTwoNumbers(3,4) // Arguments(calling function)
addTwoNumbers(3,"4")
addTwoNumbers(3,null)


const result = addTwoNumbers(3,4)
console.log("Result : ", result );

function loginUserMessage(username = "sam"){
   // if(username === undefined){
      if(!username){
        console.log("Please Enter a Username");
        return;

    }
    return`${username} just logged in`

   
}
 loginUserMessage("Drashti") 
 console.log(loginUserMessage("Drashti"))
  console.log(loginUserMessage(""))
   console.log(loginUserMessage()) //undefined 


   function calculateCartPrice(val1, val2, ...num1) { // rest 
        return num1
   }

   console.log(calculateCartPrice(2));
   console.log(calculateCartPrice(2,3,4,5));


   const user = {
    use : "Drashti",
    price : 999
   }
   
   function handleObject(anyobject){
    console.log(`username is ${anyobject.use} and price is ${anyobject.price}`);
    
   }
   handleObject(user)

   handleObject({
    use: "sam",  // passing values object 
    price:399
   })

   const myNewArray = [200, 300, 400, 500]

   function returnSecondValue(getArray){
    return getArray[1]                 //passing values by Array
   }

   console.log(returnSecondValue(myNewArray));

   console.log(returnSecondValue( [200, 300, 400, 500]))


   