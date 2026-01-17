const name = 'Drashti'
const repocount = 50

// Conctination of the strings

// Outdated mathod
console.log(name + repocount)

// Morden way and Good Practice
console.log(`Hello world! my name is ${name} and my repo count is ${repocount}`)

console.log(`Hello world! my name is ${name.toUpperCase()} and my repo count is ${repocount}`)


//Declaration of The String 

const stringName = new String('Drashti-Rahul-Divy')

console.log(stringName.length)
console.log(stringName.charAt(1))
console.log(stringName.indexOf('r'))
console.log(stringName.toUpperCase())
console.log(stringName.__proto__)

const newString = stringName.substring(2,4)

//slice takes negative values and substring doesnt
const newString1 = stringName.slice(-5,5)

console.log(newString)
console.log(newString1)

const news = String("    Drashti    ")
console.log(news);
console.log(news.trim())

console.log(news.replace('D','T'))
console.log(news.includes("Drash"))
console.log(news.includes("trash"))
console.log(stringName.split('-',2))


