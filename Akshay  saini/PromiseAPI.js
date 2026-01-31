// const p1 = new Promise(function(resolve, reject){
//     setTimeout(() => {
//         resolve("p1 resolve")
//     }, 3000);
// })
const p1 = new Promise(function(resolve, reject){
    setTimeout(() => {
        reject("p1 fails")
    }, 3000);
})
// const p2 = new Promise(function(resolve, reject){
//     setTimeout(() => {
//         resolve("p2 resolve")
//     }, 1000);
// })

const p2 = new Promise(function(resolve, reject){
    setTimeout(() => {
        reject("p2 fails")
    }, 1000);
})

// const p3 = new Promise(function(resolve, reject){
//     setTimeout(() => {
//         resolve("p3 resolve")
//     }, 2000);
// })

const p3 = new Promise(function(resolve, reject){
    setTimeout(() => {
        reject("p3 fails")
    }, 2000);
})

// it will take 3 sec to get the result 
// Promise.all([p1,p2,p3])
// .then(res => { 
//     console.log(res);
// })

// .catch(err => {
//     console.error(err);
// });


// Promise.allSettled([p1,p2,p3])  // safest option among all the promise APIs
// .then(res => { 
//     console.log(res);
// })

// .catch(err => {
//     console.error(err);
// });

 
// Promise.race([p1,p2,p3])  // safest option among all the promise APIs
// .then(res => { 
//     console.log(res);
// })

// .catch(err => {
//     console.error(err);
// });

 
Promise.any([p1,p2,p3])  // wait for the first settled success ignoures all the rejected promises
.then(res => { 
    console.log(res);
})

.catch(err => {
    console.error(err);
    console.log(err.errors);   // gives the errors in a formof array
    
});

 