const shinobi = {
    username: "Naruto",
    price: 999,

    welcomeMessage: function() {
        console.log(`${this.username} , welcome to the Hidden Leaf`);
        console.log(this);
    }

}

// shinobi.welcomeMessage()
// shinobi.username = "Sasuke"
// shinobi.welcomeMessage()

// console.log(this);

// function ramen(){
//     let username = "Naruto"
//     console.log(this.username);
// }

// ramen()

// const ramen = function () {
//     let username = "Naruto"
//     console.log(this.username);
// }

const ramen =  () => {
    let username = "Naruto"
    console.log(this);
}


// ramen()

// const addChakra = (num1, num2) => {
//     return num1 + num2
// }

// const addChakra = (num1, num2) =>  num1 + num2

// const addChakra = (num1, num2) => ( num1 + num2 )

const addChakra = (num1, num2) => ({username: "Naruto"})


console.log(addChakra(3, 4))


// const myChakraLevels = [2, 5, 3, 7, 8]

// myChakraLevels.forEach()