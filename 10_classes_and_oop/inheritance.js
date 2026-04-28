class Shinobi {
    constructor(shinobiName){
        this.shinobiName = shinobiName
    }

    logMe(){
        console.log(`SHINOBINAME is ${this.shinobiName}`);
    }
}

class Sensei extends Shinobi{
    constructor(shinobiName, email, password){
        super(shinobiName)
        this.email = email
        this.password = password
    }

    assignMission(){
        console.log(`A new mission was assigned by ${this.shinobiName}`);
    }
}

const kakashi = new Sensei("kakashi", "kakashi@leaf.com", "123")

kakashi.logMe()
const iruka = new Shinobi("iruka")

iruka.logMe()

console.log(kakashi instanceof Shinobi);