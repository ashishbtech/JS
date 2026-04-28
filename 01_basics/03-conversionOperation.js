let score = "Very Good";

console.log(typeof score);
console.log(typeof score);

let valueInNumber = Number(score);

console.log(typeof valueInNumber);
console.log(valueInNumber); //NaN

// "69" => 69
// "Very Good" => NaN
// "Ashish_a15" => NaN
// true => 1
// false => 0

let isHokage = "Naruto";

let NarutoIsHokage = Boolean(isHokage);
console.log(NarutoIsHokage);

// 1 => true
// 0 => false
// "" => false
// "string" => true

let someNumber = 69;

let stringNumber = String(someNumber);
console.log(stringNumber);
console.log(typeof stringNumber);

/*===========OPerations=========== */

let apple = 3;
let doctor = -apple;
console.log(doctor);

console.log(6 + 9);
console.log(6 - 9);
console.log(6 * 9);
console.log(6 ** 9);
console.log(6 / 9);
console.log(6 % 9);

let str1 = "Naruto";
let str2 = "Uzumaki";

let str3 = str1 + str2;
console.log(str3);

console.log("6" + 9);
console.log(6 + "9");
console.log("6" + 9 + 6);
console.log(9 + 6 + "9");

console.log(((3 + 4) * 5) % 3);

console.log(+true);
console.log(+"");

let num1, num2, num3;

num1 = num2 = num3 = 5 + 2;

let shinobi = 1000;
++shinobi;
console.log(shinobi);
