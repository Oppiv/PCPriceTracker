// const array = [
//     {
//         name: 'Вася',
//         age: 9
//     },
//     {
//         name: 'Петя',
//         age: 29
//     },
//     {
//         name: 'Михаил Петрович',
//         age: 91
//     },
//     {
//         name: 'Сергей Шишкин',
//         age: 27
//     },
//     {
//         name: 'Тимофей',
//         age: 22
//     },
// ]
// let summa = 0
// for (let index = 0; index < array.length; index++) {
//     console.log(`${1 + index}) ${array[index].name}: ${array[index].age}`);
//     summa += array[index].age
    
// }
// let middle_age = summa / array.length
//  console.log (middle_age)

const videoCards = [
  {
    название: "NVIDIA GeForce RTX 4090",
    цена: 199999,
    память: 24
  },
  {
    название: "NVIDIA GeForce RTX 4080 Super",
    цена: 119999,
    память: 16
  },
  {
    название: "NVIDIA GeForce RTX 4070 Ti Super",
    цена: 94999,
    память: 16
  },
  {
    название: "NVIDIA GeForce RTX 4070",
    цена: 64999,
    память: 12
  },
  {
    название: "AMD Radeon RX 7900 XTX",
    цена: 109999,
    память: 24
  },
  {
    название: "AMD Radeon RX 7900 XT",
    цена: 89999,
    память: 20
  },
  {
    название: "AMD Radeon RX 7800 XT",
    цена: 64999,
    память: 16
  },
  {
    название: "NVIDIA GeForce RTX 4060 Ti",
    цена: 44999,
    память: 8
  },
  {
    название: "NVIDIA GeForce RTX 3060",
    цена: 27999,
    память: 12
  },
  {
    название: "Intel Arc A770",
    цена: 32999,
    память: 16
  }
]

// посчитать среднюю стоимость

// Вывести в консоль следующее:

//  1) "Название": "цена"
// 
//  Средняя стоимость видеокарт: "результат"
// 
//  Видеокарты с памятью 8 гб:
//  ...
// 
// Видеокарты с памятью 12 гб:
// ...
// 
// Видеокарты со стоимостью меньше 70000:
// ...



// Homework 1

// let price = 0
// for (let index = 0; index < videoCards.length; index++) {
//     price += videoCards[index].цена
//     console.log(`${1 + index}) ${videoCards[index].название}: ${videoCards[index].цена}`);
// }
// let middle_price = price / videoCards.length
//  console.log(`Средняя стоимость видеокарт: ${middle_price}`)

// for (let index = 0; index < videoCards.length; index++) {
//   if (videoCards[index].память === 8)
//     console.log (`Карты с памятью 8гб: ${videoCards[index].название}`)
  
// }

// const videoCards12 = []

// for (let index = 0; index < videoCards.length; index++) {
//   if (videoCards[index].память === 12)
//     videoCards12.push(videoCards[index].название)
  
// }
// console.log(`Видеокарты с памятью 12гб: ${videoCards12.join(", ")}`)

// const videoCards_cheap = []
// for (let index = 0; index < videoCards.length; index++) {
//   if (videoCards[index].цена < 70000)
//     videoCards_cheap.push(videoCards[index].название)
// }
// console.log(`Видеокарты стоимостью ниже 70000: ${videoCards_cheap.join(", ")}`)



// Homework 2

const students = [
{ name: 'Анна', grade: 5 },
{ name: 'Борис', grade: 3 },
{ name: 'Виктория', grade: 4 },
{ name: 'Глеб', grade: 2 },
{ name: 'Дарья', grade: 5 },
{ name: 'Евгений', grade: 3 },
{ name: 'Жанна', grade: 4 },
{ name: 'Захар', grade: 2 }
]

// const messange = []

// students.forEach(students => {
//   let text

//   if(students.grade === 5) {
//     text = "Отлично"
//   }
//   else if(students.grade === 4) {
//     text = "Хорошо"
//   }
//   else if(students.grade === 3) {
//     text = "Удовлетворительно"
//   }
//   else if(students.grade === 2) {
//     text = "Плохо"
//   }

//   messange.push(`У ученика ${students.name} оценка за контрольную: ${text}.`)  

// });

// console.log(messange.join(" "))

//Homework3

// let perfect = 0
// let good = 0
// let notbad = 0
// let bad = 0
// let summa = 0

// for(let index = 0; index < students.length; index++){
//   summa += students[index].grade
// }

// let middle_summa = summa / students.length

// students.forEach(students => {
  
//   if(students.grade === 5) {
//     perfect++
//   }
//   else if(students.grade === 4) {
//     good++
//   }
//   else if(students.grade === 3) {
//     notbad++
//   }
//   else if(students.grade === 2) {
//     bad++
//   }
// });

// console.log(`Отлично: ${perfect} ученика. \nХорошо: ${good} ученика. \nУдовлетворительно: ${notbad} ученика. \nПлохо: ${bad} ученика.`)
// console.log(`Средний бал класса: ${middle_summa}.`)

//Homework 4

// const excellentStudents = []
// const badStudents = []

// students.forEach(students => {
//   if(students.grade === 5){
//     excellentStudents.push(students.name)
//   }
//   else if (students.grade === 2){
//     badStudents.push(students.name)
//   }
// });

// console.log(`Отличники: ${excellentStudents.join(", ")}`)
// console.log(`Двоечники: ${badStudents.join(", ")}`)

//Homework 5

// 1. Можно ли было бы решить Задание 1 с помощью обычного цикла for ? Если да, то в чем
// разница между двумя подходами?
// 2. Представьте, что в массиве 1000 учеников. Какой способ ( for или forEach ) вам кажется
// более читаемым и почему?
// 3. Можно ли внутри forEach использовать break , чтобы остановить цикл досрочно? Если нет,
// то что бы вы использовали, если нужно остановиться, найдя первого двоечника?

// 1. Да можно было. 
// 2. Думаю более читаемым будет forEach, потому что он сразу говорит что нужно сделать с каждым элементом, 
// опуская счётчик(index) и условия (index < videoCards.length; index++)
// 3. Нет, нельзя. Я бы использовал функцию Array.prototype.find() / findIndex(): Она останавливаются при нахождении нужного элемента.