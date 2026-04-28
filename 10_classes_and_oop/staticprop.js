class Shinobi {
    constructor(shinobiName){
        this.shinobiName = shinobiName
    }

    logMe(){
        console.log(`ShinobiName: ${this.shinobiName}`);
    }

    static createNinjaRegistration(){
        return `123`
    }
}

const naruto = new Shinobi("naruto")
// console.log(naruto.createNinjaRegistration())

class Jonin extends Shinobi {
    constructor(shinobiName, email){
        super(shinobiName)
        this.email = email
    }
}

const kakashi = new Jonin("kakashi", "k@leaf.com")
console.log(kakashi.createNinjaRegistration());