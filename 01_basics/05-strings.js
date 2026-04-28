const name = "Naruto"
const killCount = 0

console.log(name + " Uzumaki");

console.log(`Hello my name is ${name} and my kill count is ${killCount}`);

const gameName = new String('ashish-a15-com')

console.log(gameName[0]);
console.log(gameName.__proto__);


console.log(gameName.length);
console.log(gameName.toUpperCase());

console.log(gameName.charAt(2));
console.log(gameName.indexOf('i'));

const newString = gameName.substring(0, 4)
console.log(newString);

const anotherString = gameName.slice(-8, 4)
console.log(anotherString);

const newStringOne = "    Hinata    "
console.log(newStringOne);
console.log(newStringOne.trim());

const url = "https://letterboxd.com/ashish%40a15/"

console.log(url.replace('%40', '-'))

console.log(url.includes('pervy'))

console.log(gameName.split('-'));