//Reduce

const myNums = [1, 2, 3, 4, 5]

// const myTotal = myNums.reduce( function (acc, currval) {
//     console.log(`acc: ${acc} and currval: ${currval}` );
    
//     return acc + currval
// }, 3)

const myTotal = myNums.reduce( (acc, curr) => acc+curr, 0)

console.log(myTotal);


const shoppingCart = [
    {
        itemName: "js course",
        price: 2999
    },
    {
        itemName: "java course",
        price: 2990
    },
    {
        itemName: "python course",
        price: 299
    },
    {
        itemName: "ML course",
        price: 2997
    },
    {
        itemName: "CSS course",
        price: 299
    }
]

const priceToPay = shoppingCart.reduce((acc, item) => acc + item.price, 0)
console.log(priceToPay);
