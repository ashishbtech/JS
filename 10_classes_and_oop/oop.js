const ninja = {
    shinobiName: "naruto",
    missionCount: 8,
    isActive: true,

    getNinjaDetails: function(){
        //console.log("Got ninja details from database");
        // console.log(`ShinobiName: ${this.shinobiName}`);
        console.log(this);
    }

}



//console.log(ninja.shinobiName)
//console.log(ninja.getNinjaDetails());
// console.log(this);


function Shinobi(shinobiName, missionCount, isActive){
    this.shinobiName = shinobiName;
    this.missionCount = missionCount;
    this.isActive = isActive

    this.greeting = function(){
        console.log(`Welcome to the village ${this.shinobiName}`);

    }

    return this
}

const ninjaOne = new Shinobi("naruto", 12, true)
const ninjaTwo = new Shinobi("sasuke", 11, false)
console.log(ninjaOne.constructor);
//console.log(ninjaTwo);