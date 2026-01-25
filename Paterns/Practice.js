let n = 5;
let str=""

str+="\n"  

 // Pattern 1
      
    // *
    // **
    // ***
    // ****
    // *****
    // ****
    // ***
    // **
    // *
   
 for (let i=1; i<=n; i++) {
    for (let j=1; j<=i; j++) {
        str+="*";
        
    }
    str+="\n"
 }  for(let i=1; i<=n-1; i++){
    for(let j=1; j<=(n-1)-i+1; j++){
        str+="*"
    }
    str+="\n"
}
 //console.log(str)

    // OR

str+="\n"

 for (let i = 1; i < n * 2; i++) {
    let totalCalsInRow = i > n ? 2*n-i : i;
    for(let j=1; j<= totalCalsInRow; j++) {
        str+="*"
    }
    str+="\n" 
 }
 //console.log(str);

    //Pattern 2
    
    //      *
    //     **
    //    ***
    //   ****
    //  *****
    //   ****
    //    ***
    //     **
    //      *
     
 for (let i = 1; i < n * 2; i++) {
    let totalCalsInRow = i > n ? 2*n-i : i;

    let noOfSpaces = n - totalCalsInRow;
    for(let s=0; s<noOfSpaces; s++){
        str+=" ";
    }
    for(let j=1; j<= totalCalsInRow; j++) {
        str+="*"
    }
    str+="\n"; 
 }
 str+="\n" 
 //console.log(str);


    // pattern 3

      // *****
      // *****
      // *****
      // *****

for(let i=1; i<=n; i++){         // i = 1
    for(let j=1; j<=n; j++){     //j = 1      1 < = 1  True  
        str+="*"                  // it will add one * in the str  
    }                             // it will agian chekc the condition....now j = 2 , 2 <= 1 Flase so loop break and jump outside to the loop 
    str+="\n"                     // str will go to the next line and again i = 2 and go on the same way 
 } 
 str+="\n" 
 //console.log(str);
 for (let i = 1; i <= n; i++) {                                 
    for (let j = 1; j <= n+1; j++) {
        str+="*";
    }
    str+="\n";
 }
 str+="\n" 
 //console.log(str);
     
    // Pattern 4

    // ******
    // *    *
    // *    *
    // *    *
    // ******


 for (let i = 1; i <= n; i++) {                                 
    for (let j = 1; j <= n + 1; j++) {
        if(i === 1 || j === 1 || i === n || j === n+1){
            str+="*";
        } else {
             str+=" "   
        } 
    }
    str+="\n";
 }
 str+="\n" 
 //console.log(str);
    
    // Pattern 5
    
    // *
    // **
    // ***
    // ****
    // *****
    
for(let i=1; i<=n; i++){         // i = 1
    for(let j=1; j<=i; j++){     //j = 1      1 < = 1  True  
        str+="*"                  // it will add one * in the str  
    }                             // it will agian chekc the condition....now j = 2 , 2 <= 1 Flase so loop break and jump outside to the loop 
    str+="\n"                     // str will go to the next line and again i = 2 and go on the same way 
    // console.log(str);        // at the end the whole str is going to be printed
}
str+="\n"

    // Pattern 6

    // *****
    // ****
    // ***
    // **
    // *

for (let i = 1; i <= n; i++) {
    for (let j = 0; j < n-i+1; j++) {
        str+="*"
    }
    str+="\n" 
}
str+="\n" 
//console.log(str);

//OR

for (let i = n; i >= 1; i--) {
    for (let j = 1; j <= i; j++) {
        str+="*"
    }
    str+="\n" 
}
str+="\n" 
//console.log(str);

    // Pattern 7

    //     *
    //    **
    //   ***
    //  ****
    // *****

for (let i = 1; i <= n; i++) {
    for (let s = 1; s <= n-i ; s++) {
        str+=" ";        
    }    
    for (let j = 1; j <= i; j++) {
        str+="*";
    }
    str+="\n";   
}
str+="\n" 
//console.log(str);

    // Pattern 8

    // 1
    // 12
    // 123
    // 1234
    // 12345

for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= i; j++) {
         str+=j       
    }
    str+="\n"
}
//console.log(str);
str+="\n";     

    // Pattern 9 

    // 12345
    // 1234
    // 123
    // 12
    // 1

for (let i = n; i >= 1; i--) {
    for (let j = 1; j <= i; j++) {
        str+=j;
    }
    str+="\n"; 
}
str+="\n" 
//console.log(str);


// OR

for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= n-i+1; j++) {
        str+=j;        
    }    
    str+="\n"
}
//console.log(str);
str+="\n";
    
    // Pattern 10 (Floyd's Triangle)

    // 1  
    // 2  3  
    // 4  5  6  
    // 7  8  9  10  
    // 11  12  13  14  15  

let num = 1;
for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= i; j++) {
        str+=num + "  ";    
        num++;   
    }
    str+="\n";   
}
str+="\n" 
//console.log(str);
     
    // Pattern 11

    // 1 
    // 0 1 
    // 1 0 1 
    // 0 1 0 1 
    // 1 0 1 0 1 

for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= i; j++) {
        if(((i + j) % 2) === 0){
            str+="1 ";
        } else {
            str+="0 ";
        }      
    } 
     str+="\n";  
}
str+="\n";

//console.log(str);

  //Paterns 12

  for (let i = 0; i < 2*n; i++) {
    let totalColsInRow = i > n ? 2*n - i : i;
    for (let s = 0; s < (n - totalColsInRow); s++) {
        str+=" ";    
    }

    for (let j = 0; j < 2*totalColsInRow - 1; j++) {
        str+="*";
    }
    str+="\n"; 
  }
  console.log(str);