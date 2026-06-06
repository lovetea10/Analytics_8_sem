// ЗАДАЧА 21 - Поиск объектов в массиве

const posts = [
  { postId: 1355, commentsQuantity: 5 },
  { postId: 5131, commentsQuantity: 13 },
  { postId: 6134, commentsQuantity: 2 },
]

function findPostById(id, postsArray) {
  console.log(`Ищем пост с ID: ${id}`);
  return postsArray.find(post => post.postId === id);
}

console.log(findPostById(6134, posts)); // { postId: 6134, commentsQuantity: 2 }
console.log(findPostById(4511, posts)); // undefined


// ЗАДАЧА 22 - Сравнение двух массивов
 
const a = [1, 2, 3]
const b = [1, 2, 3]

// a === b дает false, потому что это две разные ссылки в памяти на два разных массива.

const c = [2, 1, 3]
const d = [1, 2, 3, 4]

function areArraysEqual(firstArray, secondArray) {
  if (firstArray.length !== secondArray.length) {
    return false;
  }
  return firstArray.every((element, index) => element === secondArray[index]);
}

console.log(areArraysEqual(a, b)) // true
console.log(areArraysEqual(a, c)) // false
console.log(areArraysEqual(a, d)) // false


// ЗАДАЧА 23 - Поиск элементов в массивах

const tags = [
  ['javascript', 'es6'],
  ['css', 'flexbox'],
  ['html', 'web-browser'],
]

const fruits = [
  { title: 'Orange', quantity: 10 },
  { title: 'Banana', quantity: 5 },
  { title: 'Apple', quantity: 25 },
]

const primitiveTypesArray = [25, 'x', true, undefined, null]

function isElementInArray(searchElement, inputArray) {
  if (typeof searchElement === 'object' && searchElement !== null) {
    const stringifiedArray = inputArray.map(item => JSON.stringify(item));
    return stringifiedArray.includes(JSON.stringify(searchElement));
  }
  
  return inputArray.includes(searchElement);
}

console.log(isElementInArray(['css', 'flexbox'], tags)) // true
console.log(isElementInArray(['flexbox', 'css'], tags)) // false
console.log(isElementInArray({ title: 'Apple', quantity: 25 }, fruits)) // true
console.log(isElementInArray({ title: 'Banana' }, fruits)) // false
console.log(isElementInArray(25, primitiveTypesArray)) // true


// ЗАДАЧА 24 - Использование метода "reduce" для создания массива

const inputPosts = [
  { title: 'Как быстро выучить JavaScript?', postId: 3421, comments: 25 },
  { title: 'Где используется JavaScript?', postId: 5216, comments: 3 },
  { title: 'Какая разница между React и Angular?', postId: 8135, comments: 12 },
]

function popularPostsIds(posts, minimalComentsQty) {
  return posts.reduce((acc, post) => {
    if (post.comments >= minimalComentsQty) {
      acc.push(post.postId);
    }
    return acc;
  }, []);
}

console.log(popularPostsIds(inputPosts, 10)) // [3421, 8135]
console.log(popularPostsIds(inputPosts, 15)) // [3421]
console.log(popularPostsIds(inputPosts, 50)) // []


// ЗАДАЧА 25 - Сортировка объектов в массиве

const inputProducts = [
  {
    title: 'Phone case',
    price: 23,
    quantity: 2,
    category: 'Accessories',
  },
  {
    title: 'Android phone',
    price: 150,
    quantity: 1,
    category: 'Phones',
  },
  {
    title: 'Headphones',
    price: 78,
    quantity: 1,
    category: 'Accessories',
  },
  {
    title: 'Sport Watch',
    price: 55,
    quantity: 2,
    category: 'Watches',
  },
]

function sortProductsByPrice(products) {

  return [...products].sort((a, b) => a.price - b.price);
  }

const sortedProducts = sortProductsByPrice(inputProducts)

console.log('Отсортированный массив:', sortedProducts)

console.log('Оригинальный массив:', inputProducts) 

// ЗАДАЧА 26 - Операторы "rest" (остаток) и "spread" (распространение)

const scores1 = [0, 1.5, 2.5, 3.7]
const scores2 = [1.7, 4.5, 0, 4.9, 5.0, 4.2]
const scores3 = [1.3, 2.5, 1.9]
const scores4 = ['abc', 1.3, true, 2.5, 1.9]

const meanScore = (...args) => {
  if (args.some((arg) => typeof arg !== 'number')) {
    console.log("Все аргументы в вызове функции должны быть числами!")
    return
  }

  const sum = args.reduce((acc, num) => acc + num, 0)
  return Number((sum / args.length).toFixed(2))
}

console.log(meanScore(...scores1)) // 1.93
console.log(meanScore(...scores1, ...scores2)) // 2.8
console.log(meanScore(...scores1, ...scores2, ...scores3)) // 2.59
console.log(meanScore(...scores4)) // Все аргументы в вызове функции должны быть числами!

// ЗАДАЧА 27 - Сокращенное написание свойств объектов

const photosGallery = (title, dimensions, date) => {
  return {
    title, 
    date,  
    [dimensions]: true, 
    info() { 
      console.log(`Фото "${title}" имеет разрешение ${dimensions}`)
    },
    publishInfo() {
      console.log(
        `Фото "${title}" было опубликовано ${Math.floor(
          (new Date().getTime() - date.getTime()) / 1000
        )} секунды назад`
      )
    },
  }
}

const myDogPhoto = photosGallery("My dog", "1920x1080", new Date())

const testDimension1 = "1920x1080"
const testDimension2 = "1080x720"

myDogPhoto.info() 
setTimeout(() => myDogPhoto.publishInfo(), 2000) 

console.log(myDogPhoto[testDimension1]) // true
console.log(myDogPhoto[testDimension2]) // undefined

// ЗАДАЧА 28 - Деструктуризация результата функции

const minMax = (...args) => [Math.min(...args), Math.max(...args)]

let min, max

;[min, max] = minMax(24, 5, 34, 10)
console.log(min, max) // 5, 34

;[min, max] = minMax(18, 23, 103, 70, 80, 25)
console.log(min, max) // 18, 103


// ЗАДАЧА 28 - Трансформация массива объектов

const testPosts = [
  { postId: 234, author: 'robd', commentsQty: 5 },
  { postId: 823, author: 'sady' },
  { postId: 161, author: 'merryl', commentsQty: 8 },
]

const processPosts = (posts) => {

  return posts.map((post) => {
    const { postId, author, commentsQty = 0 } = post 
    return {
      postId: postId + 1000,
      postAuthor: author,
      postCommentsQty: commentsQty,
    }
  })
}

const processedPosts = processPosts(testPosts)

console.log(processedPosts)
/* Ожидаемый результат в консоли:
[
  { postId: 1234, postAuthor: 'robd', postCommentsQty: 5 },
  { postId: 1823, postAuthor: 'sady', postCommentsQty: 0 },
  { postId: 1161, postAuthor: 'merryl', postCommentsQty: 8 }
]
*/

console.log(testPosts) // Оригинал остался без изменений