class Shinobi {
    constructor(email, password){
        this.email = email;
        this.password = password
    }

    get email(){
        return this._email.toUpperCase()
    }
    set email(value){
        this._email = value
    }

    get password(){
        return `${this._password}uzumaki`
    }

    set password(value){
        this._password = value
    }
}

const kakashi = new Shinobi("k@anbu.com", "abc")
console.log(kakashi.email);