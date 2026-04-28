function SetShinobiName(shinobiName){
    //complex DB calls
    this.shinobiName = shinobiName
    console.log("called");
}

function createNinja(shinobiName, clan, rank){
    SetShinobiName.call(this, shinobiName)
   
    this.clan = clan
    this.rank = rank
}

const naruto = new createNinja("naruto", "uzumaki", "genin")
console.log(naruto);