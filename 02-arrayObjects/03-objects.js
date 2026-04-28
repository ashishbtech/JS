// singleton
// Object.create

// object literals

const mySym = Symbol("key1")


const JsUser = {
    name: "Boruto",
    "full name": "Boruto Uzumaki",
    [mySym]: "mykey1",
    age: 18,
    location: "Konohogakaru",
    email: "hyuga-boruto@smail..com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]
}

// console.log(JsUser.email)
// console.log(JsUser["email"])
// console.log(JsUser["full name"])
// console.log(JsUser[mySym])

JsUser.email = "pervy-sage@.com"
// Object.freeze(JsUser)
JsUser.email = "lady-403@.com"
// console.log(JsUser);

JsUser.greeting = function(){
    console.log("Hello JS user");
}
JsUser.greetingTwo = function(){
    console.log(`Hello JS user, ${this.name}`);
}

console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());