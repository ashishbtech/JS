// ES6

class Shinobi {
    constructor(shinobiName, email, password){
        this.shinobiName = shinobiName;
        this.email = email;
        this.password = password
    }

    encryptScroll(){
        return `${this.password}abc`
    }
    changeShinobiName(){
        return `${this.shinobiName.toUpperCase()}`
    }

}

const naruto = new Shinobi("naruto", "naruto@leaf.com", "123")

console.log(naruto.encryptScroll());
console.log(naruto.changeShinobiName());

// behind the scene

function Shinobi(shinobiName, email, password){
    this.shinobiName = shinobiName;
    this.email = email;
    this.password = password
}

Shinobi.prototype.encryptScroll = function(){
    return `${this.password}abc`
}
Shinobi.prototype.changeShinobiName = function(){
    return `${this.shinobiName.toUpperCase()}`
}


const sasuke = new Shinobi("sasuke", "sasuke@leaf.com", "123")

console.log(sasuke.encryptScroll());
console.log(sasuke.changeShinobiName());