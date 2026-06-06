// ЗАДАЧА 30 - Модифицированный метод push для массивов
class CustomArray extends Array {
  customPush(newElement) {
    this[this.length] = newElement
    this.length = this.length + 1
    console.log(`Новый элемент ${newElement} был только что добавлен в массив`)
  }
}

const customArrayInstance = new CustomArray()
customArrayInstance.customPush(42)
customArrayInstance.customPush('hello')

const regularArray = []
regularArray.push(100)
console.log('Обычный push:', regularArray)

// Что будет, если назвать метод push?
class CustomArrayWithPush extends Array {
  push(newElement) {
    this[this.length] = newElement
    this.length = this.length + 1
    console.log(`Новый элемент ${newElement} был только что добавлен в массив`)
  }
}
const customWithPushInstance = new CustomArrayWithPush()
customWithPushInstance.push(999)
console.log('Custom push (переопределён):', customWithPushInstance)


// ЗАДАЧА 31 - Разница в объявлении функций
function firstFunction(a, b) {
  return a + b
}

const secondFunction = function (a, b) {
  return a + b
}

console.log('firstFunction до своего объявления:', typeof firstFunction)

console.log(firstFunction(5, 7))   // 12
console.log(secondFunction(5, 7))  // 12


// ЗАДАЧА 32 - Сумма чисел
function sumNumbers(...numbers) {
  let sum = 0
  for (let num of numbers) {
    sum += num
  }
  console.log(sum)
  return sum
}

sumNumbers(1, 3)
sumNumbers(10, 20, 5)
sumNumbers(2, 5, 80, 1, 10, 12)


// ЗАДАЧА 33 - Тернарный оператор
function isNumber(a) {
  return typeof a === 'number'
    ? `${a} - это число`
    : `${a} - это не число`
}

console.log(isNumber(10))
console.log(isNumber('Привет'))
console.log(isNumber(true))




// ЗАДАЧА 35 - Деструктуризация объектов
const objectWithNumbers35 = {
  x: 5,
  y: 20,
  z: 3,
}

const mult35 = ({ x, y, z }) => x * y * z
const result35 = mult35(objectWithNumbers35)
console.log(result35)


// ЗАДАЧА 37 - Шаблонные строки
const cars = [
  { brand: 'Honda', price: 13000 },
  { brand: 'Rolls-Royce', price: 120000 },
]

function carInfo(car) {
  const type = car.price <= 20000 ? 'дешёвая' : 'дорогая'
  return `Цена автомобиля ${car.brand} - ${car.price}$ и это ${type} машина`
}

cars.forEach((car) => console.log(carInfo(car)))


// ЗАДАЧА 38 - Перебор символов строки
let vowelsCount = 0
const vowels = ['a', 'e', 'i', 'o', 'u']
const str = 'Today is the best day of my life'

for (let char of str.toLowerCase()) {
  if (vowels.includes(char)) {
    vowelsCount++
  }
}

console.log(vowelsCount)


// ЗАДАЧА 39 - Классы
class Fruit {
  constructor(title, price) {
    this.title = title
    this.price = price
  }

  priceInfo() {
    return `Price of the ${this.title} is ${this.price}$`
  }
}

const apple = new Fruit('Apple', 2)
console.log(apple.priceInfo())

const orange = new Fruit('Orange', 3)
console.log(orange.priceInfo())


// ЗАДАЧА 40 - Перебор свойств объекта
const objectWithNumbers40 = {
  a: 10,
  b: 20,
  c: 'string',
  d: 12,
}

function sumObjectValues(obj) {
  let sum = 0
  for (let key in obj) {
    if (obj.hasOwnProperty(key) && typeof obj[key] === 'number') {
      sum += obj[key]
    }
  }
  return sum
}

const result40 = sumObjectValues(objectWithNumbers40)
console.log(result40)
// ЗАДАЧА 34 - Стрелочные функции
const mult = (a, b) => a * b

setTimeout(() => {
  console.log(mult(5, 10))
}, 1000)
