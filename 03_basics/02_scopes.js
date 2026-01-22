
// let a = 10 
// const b = 20
var c = 300 


 
//scope

 if(true){
    let a =10
    const b = 20
    let c = 3
    console.log("INNER :",c);
    
 }

//  for (let i=0; i<Array.length; i++){
//     const element = array[i];
//  }

 //var c = 200
// console.log(a);
// console.log(b);
console.log(c); // 30 
console.log(global.c)

function one() {
    const username = "Drashti"

    function two(){
        const website = "Youtube"
        console.log(username);
    }
   // console.log(webiste);
    two( ) 
}
one()

if(true) {
    const username  = "Drashti"
    if(username === "Drashti"){
        const website = "youtube"
        console.log(username + website);
    }
    //console.log(website);   
}
//console.log(username);

//+++++++++++++++++++++++++++++ interesting ++++++++++++++++++++++++++++++

function addone(num){  //Normal function
    return num + 1
}

console.log(addone(5))

// addtwo(5)    cant call it before declaring it 
const addtwo = function(num) {  // Expression
    return num +2
}
 console.log(addtwo(5))

 globalThis.ne = "Drashti";

const sayName1 = () => {
  console.log(globalThis.ne);
};

sayName1();

 
