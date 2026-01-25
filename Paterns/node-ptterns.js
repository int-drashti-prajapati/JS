// Pattern 1: The program should prompt the user to enter the length of the pattern.

let n = 5;

// for (let i = 1; i <= n; i++) {         
    
//     for (let j = 1; j <= n; j++) {
//         if(i === j || i + j === n + 1){   // 1-based index so n + 1, if 0-based index then n - 1
//             process.stdout.write("*");
//         } else {
//             process.stdout.write(" ");  // It prints text to the terminal without automatically going to a new line.
//         }   
//     }   
//     process.stdout.write("\n");    //  process.stdout.write("\n"); this doesnt work in browser so you need to take one empty string to store all the star with pattern to get the appropriate output. 
    
// }

for (let i = 1; i <= n; i++) {         
    
    for (let j = 1; j <= n; j++) {
        if(i === j || i + j === n + 1){   
            process.stdout.write("*");
        } else {
            process.stdout.write(" ");  
        }   
    }   
    process.stdout.write("\n");    
    
}

// Pattern 2: The program should prompt the user to enter the length of the pattern.

for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= n + 1; j++) {
        if(i === j || i === 1 || i === n || j === n+1) {
            process.stdout.write("*");
        } else {
            process.stdout.write(" ");  
        }      
    }
    process.stdout.write("\n");       
}


// Pattern 3: The program should prompt the user to enter the length of the pattern.


for (let i = 1; i <= n*2 ; i++) {
    for (let s = 0; s < ; s++) {
       
        
    }
    
}   