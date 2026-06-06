let isStudent;
isStudent = true;
console.log(isStudent);
isStudent = false;
console.log(isStudent);

let myName = "Алина";
let mySurname = "Люлюшкина";
let myProfession = "Инженер";
let fullGreeting = `Меня зовут ${myName} ${mySurname} и я ${myProfession}`;
console.log(fullGreeting);

let str = "Hello";
let num = 100;
let bool = true;
let n = null;
let u = undefined;
let obj = { id: 1 };
let arr = [1, 2];
console.log(typeof stringVar);
console.log(typeof numberVar);
console.log(typeof booleanVar);
console.log(typeof nullVar);
console.log(typeof undefinedVar);
console.log(typeof objectVar);
console.log(typeof arrayVar);

const greet = function(name) {
    return "Привет, " + name;
};
console.log(greet("Алина"));
console.log(greet("Лиза"));

/**
 * Возвращает разницу двух чисел
 * Тип параметров: number
 * Тип возвращаемого значения: number
 * Разница чисел
 */
function getDiff(a, b) {
    return a - b;
}
console.log(getDiff(20, 5));

const person = {
    name: "Алина",
    surname: "Люлюшкина",
    favoriteNumber: 8
};
console.log(`Меня зовут ${person.name} ${person.surname} и мое любимое число ${person.favoriteNumber}`);

let myString = "аналитика";
console.log(myString instanceof String);
console.log(typeof myString === "string");
let upperString = myString.toUpperCase();
console.log(upperString);

const mixedArray = ["Привет", 2026, true]; 
console.log(mixedArray[0]); 
console.log(mixedArray.length); 

const items = ["Привет", "весна", "2026"];
items.forEach(item => console.log(item));

let currentTime = Date.now();
console.log(currentTime);