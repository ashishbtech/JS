const ninjaToolPouch = []

if (ninjaToolPouch) {
    console.log("Got ninja tools");
} else {
    console.log("Don't have ninja tools");
}

// falsy values

// false, 0, -0, BigInt 0n, "", null, undefined, NaN

//truthy values
// "0", 'false', " ", [], {}, function(){}

// if (ninjaToolPouch.length === 0) {
//     console.log("Pouch is empty");
// }

const emptyScroll = {}

if (Object.keys(emptyScroll).length === 0) {
    console.log("Scroll is empty");
}

// Nullish Coalescing Operator (??): null undefined

let chakraBackup;
// chakraBackup = 5 ?? 10
// chakraBackup = null ?? 10
// chakraBackup = undefined ?? 15
chakraBackup = null ?? 10 ?? 20



console.log(chakraBackup);

// Terniary Operator

// condition ? true : false

const ramenBowlPrice = 100
ramenBowlPrice <= 80 ? console.log("less than 80") : console.log("more than 80")