// ЗАДАЧА 11
const myNumber1 = 10 
const myNumber2 = 3
console.log(myNumber1 % myNumber2)

// ЗАДАЧА 12
let a = 10
a += 1
a *= 2
a -= 5
a /= 2
console.log(a)

// ЗАДАЧА 14 — ИСПРАВЛЕНО

let myFavoriteAnimal = 'Monkey' 
console.log(myFavoriteAnimal)

myFavoriteAnimal = 'Cat' 
console.log(myFavoriteAnimal)

// ЗАДАЧА 15
function myFn() {
  console.log('Привет из функции myFn')
}
setTimeout(myFn, 2000)
myFn()

// ЗАДАЧА 16
const myArray = [true, null]
myArray.unshift("Привет")
myArray.unshift(100)
console.log(myArray.length) 
console.log(myArray)

// ЗАДАЧА 17
const cars = [
  { carBrand: 'Tesla', price: 50000, isAvailableForSale: true },
  { carBrand: 'BMW', price: 45000, isAvailableForSale: false },
  { carBrand: 'Audi', price: 40000, isAvailableForSale: true }
]
cars.push({ carBrand: 'Lada', price: 15000, isAvailableForSale: true })
console.log(cars)

// ЗАДАЧА 18
const MIN = 1000
const MAX = 9999
const myNumbers = [2355, 7235, 8135, 1762, 2361, 8351]

const generateRandom = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min 

const addUniqueNumber = (arr, min, max) => {
  let newNum
  do {
    newNum = generateRandom(min, max)
  } while (arr.includes(newNum))
  
  return [...arr, newNum]
}

const updatedNumbers = addUniqueNumber(myNumbers, MIN, MAX)
console.log(updatedNumbers)

// ЗАДАЧА 19
const isArrayEmpty = (inputArray) => 
  inputArray.length > 0 ? 'Массив не пустой' : 'Массив пустой'

console.log(isArrayEmpty([1, 3]))
console.log(isArrayEmpty([]))

// ЗАДАЧА 20
const postsJSON = [
  '{"postId":1355,"commentsQuantity":5}',
  '{"postId":5131,"commentsQuantity":13}',
  '{"postId":6134,"commentsQuantity":2}',
  '{"postId":2351,"commentsQuantity":8}',
]

const postsJS = postsJSON.map(json => JSON.parse(json))
console.log(postsJS)
console.log(postsJS[1].postId)
console.log(postsJS[postsJS.length - 1].commentsQuantity)