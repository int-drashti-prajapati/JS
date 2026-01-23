// for 

for (let i = 0; i < 10; i++) {
    const element = i;  
    if(element == 5) {
        console.log("5 is best number");
        
    } 
    console.log(element);    
}
    
//console.log(element);    

// for (let i = 1; i < 10; i++) {
//     console.log(`Outer loop value: ${i}`);
//     for (let j = 1; j < 10; j++) {
//        // console.log(`Inner loop value: ${j} and Inner loop value ${j}`);  
//        console.log(i + '*' + j + ' = ' + i * j);
//     }
    
// }


let myArray = ["flash", "batman","superman"]
console.log(myArray.length);

for (let index = 0; index < myArray.length; index++) {
    const element = myArray[index]; 
    console.log(element);
    
}

// break and continue

for (let index = 1; index < 20; index++) {
    if(index == 5){
        console.log(`Detected 5`);
        break;   
    }
    console.log(`value of i is ${index}`);     
}

for (let index = 1; index < 20; index++) {
    if(index == 5){
        console.log(`Detected 5`);
        continue;   
    }
    console.log(`value of i is ${index}`);     
}

// console.log([] + []);
console.log({} + {});
console.log(typeof typeof 1);


class Test {

  static show() {
    console.log(this);
  }
}

Test.show();
console.log("5" - 2);
console.log("5"  + 2);

for (let step = 0; step < 5; step++) {
  // Runs 5 times, with values of step 0 through 4.
  console.log("Walking east one step");
}



console.log([10, 20, 30].reduce((a, b) => a + b));
console.log([].reduce((a, b) => a + b),1);