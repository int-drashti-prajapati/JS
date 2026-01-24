let n = 5;
let str=""
for(let i=1; i<=n; i++){         // i = 1
    for(let j=1; j<=i; j++){     //j = 1      1 < = 1  True  
        str+="*"                  // it will add one * in the str  
    }                             // it will agian chekc the condition....now j = 2 , 2 <= 1 Flase so loop break and jump outside to the loop 
    str+="\n"                     // str will go to the next line and again i = 2 and go on the same way 
    // console.log(str);
    
}
console.log()             // at the end the whole str is going to be printed

 str+="\n"  


for(let i=1; i<=n; i++){         // i = 1
    for(let j=1; j<=n; j++){     //j = 1      1 < = 1  True  
        str+="*"                  // it will add one * in the str  
    }                             // it will agian chekc the condition....now j = 2 , 2 <= 1 Flase so loop break and jump outside to the loop 
    str+="\n"                     // str will go to the next line and again i = 2 and go on the same way 
    // console.log(str);
}


//console.log(str) 


 str+="\n"

 for (let i = 1; i <=n; i++) {
    for (let j = 1; j <= n-i+1; j++) {
        str += "*"
    }
    str+="\n"
 }
 // console.log(str)

 str+="\n"

 for (let i = 1; i <=n; i++) {
    for (let j = 1; j <= i; j++) {
        str+=j;
        
    }
    str+="\n"
 }
 //console.log(str)

 for (let i=1; i<=n; i++) {
    for (let j=1; j<=i; j++) {
        str+="*";
        
    }
    str+="\n"
 }
 for(let i=1; i<=n-1; i++){
    for(let j=1; j<=(n-1)-i+1; j++){
        str+="*"
    }
    str+="\n"
 }
 console.log(str)

str+="\n"

 for (let i = 1; i < n * 2; i++) {
    let totalCalsInRow = i > n ? 2*n-i : i;
    for(let j=1; j<= totalCalsInRow; j++) {
        str+="*"
    }
    str+="\n" 
 }
 console.log(str);

 



 