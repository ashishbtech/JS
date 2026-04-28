const accountId = 69696;
let accountEmail = "a15@gamil.com";
var accountPassword = "NAruto@uzumaki";
accountCity = "Knohogakaru";
let accountState;

// accountId = 2323//const value does not change

accountEmail = "uzumaki@gmail.com";
accountPassword = "Hinata@Hyuga#123";
accountCity = "Hidden Leafe";

console.log(accountId);

// Not == Prefer not to use var because of issue in block scope and functional scope

console.table([
  accountId,
  accountEmail,
  accountPassword,
  accountCity,
  accountState,
]);
