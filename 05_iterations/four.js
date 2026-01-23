const myObject = {
    js : 'javascript',
    cpp : 'C++',
    rb : 'ruby',
    swift : 'swify by apple'
}
// key only
for (const key in myObject) {
    console.log(key);   
}

// object only  
for (const key in myObject) {
    console.log(myObject[key]);   
}

//key value both
for (const key in myObject) {
    console.log(`${key} shortcut is for ${myObject[key]}`);   
}

const programming = ["js", "rb", "py", "java", "cpp"]

// key only
for(const key in programming) {
    console.log (key);
}

//values only
for(const key in programming) {
    console.log (programming[key]);
}

//map with for in loop (map is not iteratable)
const map = new Map()
map.set('IN',"India")
map.set('USA',"United States of America")
map.set('Fr',"France")
map.set('Ge',"Germany")

for(const key in map) {
   console.log(key);
}
 

//arrays for of
//objects for in 
