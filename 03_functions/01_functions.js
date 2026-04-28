function sayMyName(){
    console.log("N");
    console.log("A");
    console.log("R");
    console.log("U");
    console.log("T");
    console.log("O");
}

// sayMyName()

// function addTwoNumbers(number1, number2){

//     console.log(number1 + number2);
// }

function addTwoNumbers(number1, number2){

    // let result = number1 + number2
    // return result
    return number1 + number2
}

const result = addTwoNumbers(3, 5)

// console.log("Result: ", result);


function loginUserMessage(username = "Shikamaru"){
    if(!username){
        console.log("Please enter a username");
        return
    }
    return `${username} just entered the village`
}

// console.log(loginUserMessage("Naruto"))
// console.log(loginUserMessage("Naruto"))


function calculateMissionReward(val1, val2, ...num1){
    return num1
}

// console.log(calculateMissionReward(200, 400, 500, 2000))

const shinobi = {
    username: "Kakashi",
    prices: 199
}

function handleObject(anyobject){
    console.log(`Username is ${anyobject.username} and bounty is ${anyobject.price}`);
}

// handleObject(shinobi)
handleObject({
    username: "Itachi",
    price: 399
})

const myChakraReserves = [200, 400, 100, 600]

function returnSecondValue(getArray){
    return getArray[1]
}

// console.log(returnSecondValue(myChakraReserves));
console.log(returnSecondValue([200, 400, 500, 1000]));