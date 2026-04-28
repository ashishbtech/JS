const missionOne = new Promise(function(resolve, reject){
    //Do an async task
    // DB calls, cryptography, network
    setTimeout(function(){
        console.log('Anbu task is complete');
        resolve()
    }, 1000)
})

missionOne.then(function(){
    console.log("Mission accomplished");
})

new Promise(function(resolve, reject){
    setTimeout(function(){
        console.log("Anbu task 2");
        resolve()
    }, 1000)

}).then(function(){
    console.log("Anbu 2 resolved");
})

const missionThree = new Promise(function(resolve, reject){
    setTimeout(function(){
        resolve({shinobiName: "Naruto", village: "Hidden Leaf"})
    }, 1000)
})

missionThree.then(function(shinobi){
    console.log(shinobi);
})

const missionFour = new Promise(function(resolve, reject){
    setTimeout(function(){
        let rogueNinja = true
        if (!rogueNinja) {
            resolve({username: "Sasuke", clan: "Uchiha"})
        } else {
            reject('ERROR: Shinobi went rogue')
        }
    }, 1000)
})

 missionFour
 .then((shinobi) => {
    console.log(shinobi);
    return shinobi.username
}).then((username) => {
    console.log(username);
}).catch(function(error){
    console.log(error);
}).finally(() => console.log("The mission is either accomplished or failed"))



const missionFive = new Promise(function(resolve, reject){
    setTimeout(function(){
        let genjutsuActive = true
        if (!genjutsuActive) {
            resolve({jutsu: "Rasengan", type: "Wind"})
        } else {
            reject('ERROR: Caught in Genjutsu')
        }
    }, 1000)
});

async function consumeMissionFive(){
    try {
        const response = await missionFive
        console.log(response);
    } catch (error) {
        console.log(error);
    }
}

consumeMissionFive()

// async function getAllShinobi(){
//     try {
//         const response = await fetch('https://jsonplaceholder.typicode.com/users')

//         const data = await response.json()
//         console.log(data);
//     } catch (error) {
//         console.log("E: ", error);
//     }
// }

//getAllShinobi()

fetch('https://api.github.com/users/narutouzumaki')
.then((response) => {
    return response.json()
})
.then((data) => {
    console.log(data);
})
.catch((error) => console.log(error))

// promise.all
// yes this is also available, kuch jutsu training aap b kro.