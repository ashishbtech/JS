const chakraCosts = [1, 2, 3]

// const totalChakra = chakraCosts.reduce(function (acc, currval) {
//     console.log(`acc: ${acc} and currval: ${currval}`);
//     return acc + currval
// }, 0)

const totalChakra = chakraCosts.reduce( (acc, curr) => acc+curr, 0)

console.log(totalChakra);


const ninjaToolsCart = [
    {
        itemName: "kunai set",
        price: 2999
    },
    {
        itemName: "shuriken",
        price: 999
    },
    {
        itemName: "paper bombs",
        price: 5999
    },
    {
        itemName: "summoning scroll",
        price: 12999
    },
]

const ryoToPay = ninjaToolsCart.reduce((acc, item) => acc + item.price, 0)

console.log(ryoToPay);