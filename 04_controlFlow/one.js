// if
const isNinjaRegistered = true
const chakraLevel = 41

// if ( chakraLevel === 40 ){
//     console.log("less than 50");
// } else {
//     console.log("chakra level is greater than 50");
// }

// console.log("Execute");
// <, >, <=, >=, ==, !=, ===, !==

// const missionScore = 200

// if (missionScore > 100) {
//     let jutsu = "Rasengan"
//     console.log(`Shinobi jutsu: ${jutsu}`);
// }

// console.log(`Shinobi jutsu: ${jutsu}`);


// const ryoBalance = 1000

// if (ryoBalance > 500) console.log("test"),console.log("test2");

// if (ryoBalance < 500) {
//     console.log("less than 500");
// } else if (ryoBalance < 750) {
//     console.log("less than 750");
    
// } else if (ryoBalance < 900) {
//     console.log("less than 750");
    
// } else {
//     console.log("less than 1200");

// }

const isChunin = true
const hasMissionScroll = true
const enteringFromMainGate = false
const enteringFromSecretPassage = true

if (isChunin && hasMissionScroll && 2==3) {
    console.log("Allow to depart for mission");
}

if (enteringFromMainGate || enteringFromSecretPassage) {
    console.log("Shinobi has entered the village");
}