const Shinobi = {
    _email: 'h@hokage.com',
    _password: "abc",


    get email(){
        return this._email.toUpperCase()
    },

    set email(value){
        this._email = value
    }
}

const naruto = Object.create(Shinobi)
console.log(naruto.email);