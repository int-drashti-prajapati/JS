const coding  = ["js", "ruby", "java", "python", "cpp"]


const values = coding.forEach( (item) => {
    //console.log(item);
    return item  // undefined  foreach does not return any values
    
})
console.log(values);   //undefined


const myNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

//filter operation
//  const newNums = myNums.filter( (num) => num > 4)
// console.log(newNums);

 const newNums = myNums.filter( (num) => {
    return num > 4   // we need to add return key word when we want to give the condition inside the scope
})
console.log(newNums);

//forEach 

const newNums1 = []

myNums.forEach( (num) => {
    if(num > 4) {
        newNums1.push(num)
    }
} )
console.log(newNums1);

const books = [
    {title: 'Book One', genre: 'Fiction', publish:  1981, edition: 2004},
    {title: 'Book Two', genre: 'Non-Fiction', publish:  1981, edition: 2004},
    {title: 'Book Three', genre: 'History', publish:  1981, edition: 2004},
    {title: 'Book Four', genre: 'Non-Fiction', publish:  1981, edition: 2010},
    {title: 'Book Five', genre: 'Science', publish:  2009, edition: 2014},
    {title: 'Book Six', genre: 'Fiction', publish:  1981, edition: 2010},
    {title: 'Book Seven', genre: 'Fiction', publish:  1987, edition: 2004},
    {title: 'Book Eight', genre: 'History', publish:  1986, edition: 1996},
    {title: 'Book Nine', genre: 'Science', publish:  2011, edition: 2016},
    {title: 'Book Ten', genre: 'Non-Fiction', publish:  1981, edition: 1989},
];
    
// const userBooks = books.filter( (bk) => bk.genre === 'History' )
// console.log(userBooks);


// if you add curly br
// let userBooks = books.filter( (bk) => bk.publish >= 2010 )
// console.log(userBooks);

let userBooks = books.filter( (bk) => bk.publish >= 2010 && bk.genre ==='Science')
console.log(userBooks);

