// const ninjaRegistry = new Object()
const ninjaRegistry = {}

ninjaRegistry.id = "012606"
ninjaRegistry.name = "Sasuke Uchiha"
ninjaRegistry.isRogue = true

// console.log(ninjaRegistry);

const regularShinobi = {
    email: "byakugan@leaf.com",
    identity: {
        clanDetails: {
            firstname: "Neji",
            lastname: "Hyuga"
        }
    }
}

// console.log(regularShinobi.identity.clanDetails.firstname);

const chakraNature1 = {1: "Fire", 2: "Water"}
const chakraNature2 = {3: "Wind", 4: "Earth"}
const chakraNature4 = {5: "Lightning", 6: "Yin-Yang"}

// const combinedNatures = { chakraNature1, chakraNature2 }
// const combinedNatures = Object.assign({}, chakraNature1, chakraNature2, chakraNature4)

const combinedNatures = {...chakraNature1, ...chakraNature2}
// console.log(combinedNatures);


const anbuSquad = [
    {
        id: 1,
        codename: "Yamato"
    },
    {
        id: 1,
        codename: "Yamato"
    },
    {
        id: 1,
        codename: "Yamato"
    },
]

anbuSquad[1].codename
// console.log(ninjaRegistry);

// console.log(Object.keys(ninjaRegistry));
// console.log(Object.values(ninjaRegistry));
// console.log(Object.entries(ninjaRegistry));

// console.log(ninjaRegistry.hasOwnProperty('isRogue'));


const missionInfo = {
    missionName: "Escort the Bridge Builder",
    rank: "A-Rank",
    teamLeader: "Kakashi Hatake"
}

// missionInfo.teamLeader

const {teamLeader: sensei} = missionInfo

// console.log(teamLeader);
console.log(sensei);

// {
//     "missionName": "Escort the Bridge Builder",
//     "rank": "A-Rank",
//     "teamLeader": "Kakashi Hatake"
// }

[
    {},
    {},
    {}
]