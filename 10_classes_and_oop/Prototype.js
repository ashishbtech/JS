// let myName = "naruto     "
// let myVillage = "leaf     "

// console.log(myName.trueLength);


let myTeam = ["naruto", "sasuke"]


let ninjaJutsu = {
    naruto: "rasengan",
    sasuke: "chidori",

    getSasukeJutsu: function(){
        console.log(`Sasuke's jutsu is ${this.sasuke}`);
    }
}

Object.prototype.hokage = function(){
    console.log(`hokage is present in all objects`);
}

Array.prototype.heyHokage = function(){
    console.log(`Hokage says hello`);
}

// ninjaJutsu.hokage()
// myTeam.hokage()
// myTeam.heyHokage()
// ninjaJutsu.heyHokage()

// inheritance

const Shinobi = {
    name: "naruto",
    email: "naruto@leaf.com"
}

const Jonin = {
    leadTeam: true
}

const ChuninSupport = {
    isAvailable: false
}

const GeninSupport = {
    completeMission: 'D-rank mission',
    fullTime: true,
    __proto__: ChuninSupport
}

Jonin.__proto__ = Shinobi

// modern syntax
Object.setPrototypeOf(ChuninSupport, Jonin)

let anotherShinobi = "SasukeUchiha     "

String.prototype.trueLength = function(){
    console.log(`${this}`);
    console.log(`True length is: ${this.trim().length}`);
}

anotherShinobi.trueLength()
"naruto".trueLength()
"kakashi".trueLength()