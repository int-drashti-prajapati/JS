// const cart = ["shoes", "pants", "kurtas"];

// createOrder(cart, function(orderId){
//     proceedToPayment(orderId)
// });


// const promise = createOrder(cart)

// promise.then(function(orderId){
//     proceedToPayment(orderId);
// })

//  createOrder(cart)
//  .then((orderId) => proceedToPayment(orderId))
//  .then((paymentInfo) => showOrderSummary(paymentInfo))
//  .then((paymentInfo) => proceedToPayment(paymentInfo))
 

// // fetching the user info throgh the API

const GITHUB_API = "https://api.github.com/users/int-drashti-prajapati"

//user is promise representing future data
const user = fetch(GITHUB_API) // after execution of this line we will get a promise object inside this user so fetch returns us a promise

console.log(user);  // promise return a response Object


// when this promise is fullfilled run this function and pass the result of the promise into it.
// the promise it self does pass the argument to this funtions parameter(data)
// we are not calling this function manually

// Internally what promise does when the promise is fullfilled ?
// callback(promiseResult);
// promiseResult = ResponseObject


user.then(function(data){  // then registers a call back it does not execute it immediately 
   console.log("Promise returned:",user); 
   console.log("------------------------------------------") 
   console.log("data",data);  
})


// You store a URL string in a variable — it does nothing by itself. Then you call fetch() with that URL and store the returned value in a variable user. fetch() always returns a Promise, so user references a Promise object. That Promise starts in the pending state. JavaScript does not wait; the browser handles the network request in the background. When you attach .then() to the promise, the function you pass is stored in the promise’s reaction list, but it is not executed immediately. While the promise is still pending, nothing happens with that function. Once the browser completes the network request and the promise is fulfilled, the promise’s state changes to fulfilled and the result is set to the response object. Then the stored .then() callback is automatically queued into the microtask queue, and when the event loop finds the call stack empty, it pushes the callback onto the call stack where it finally executes, with the fulfilled value passed as an argument to the callback function.


const cart = ["shoes", "pants", "kurta"]

const promise = createOrder(cart);

// called when the promise is resolved
promise
.then(function (orderId){ 
    console.log(orderId);
    return orderId;   
})
.then(function(orderId){
    return proccedToPayment(orderId);
})
.then(function(paymentInfo){
    console.log(paymentInfo);
    
})
// catch will only catch the errors of the top then functions only and then function will always called if its comming after the catch 
.catch(function(Error){
    console.log(Error.message);
})
.then(function(orderId){
    console.log("No matter what happend, I will definietely be called");
});
// there is also generic then 
console.log(promise);


// called when the promise is Rejected(gracefully handeling the rejection of a promise)

function proccedToPayment(orderId){
    return new Promise(function(resolve, reject){
         resolve("Payment Successfull!")
    }); 
}

function createOrder(cart) {
const pr = new Promise(function(resolve, reject){
    if(!validateCart(cart)){
        const er = new Error("The cart is not valid!")
        reject(er);
    } 
    const orderId = "12345"
    if(orderId){
        setTimeout(function(){
            resolve(orderId);
        },10000)
    }
});
return pr;
}

// function validateCart(cart){
//     return false;
// }

function validateCart(cart){
    return true;
}
