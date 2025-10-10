const arr = ['abc', 45, true, undefined, null]

// console.log(arr)
// console.log(typeof arr)
// console.log(arr.length)

// Check if arr is an array
// console.log(Array.isArray(arr))

const movies = ['Demon Slayer', 'Chainsawman', 'Baaghi 4', 'Thunderbolts', 'Saiyaara']
// console.log(movies.length)

// Indexing
// positioning starts from 1
// indexing starts from 0

// console.log(movies[3])
// console.log(movies[movies.length - 1])
// console.log(movies.indexOf('Saiyaara'))
// console.log(movies.indexOf('Baaghi 5')) // -1 means not found
// console.log(movies.at(-1));
// console.log(movies)

// Replacing an element 

movies[2] = 'Kantara'
// console.log(movies)

// Adding an element
movies[5] = 'Jawan'
// console.log(movies)

// movies.push('Pathaan') // adds at the end
// console.log(movies.push('Pathaan'))

movies.unshift('Avatar') // adds at the beginning
// console.log(movies)

// Removing an element
movies.pop() // removes from the end
// console.log(movies)

movies.shift()
// console.log(movies) // removes from the beginning

// Slicing

// console.log(movies.slice(1, 3))
// console.log(movies.slice(2))
// console.log(movies.slice(2, 100))
// console.log(movies.slice(-1))
// console.log(movies.slice(-4, -1))

// Splicing an array

movies.splice(2, 1)
// console.log(movies) // removes 1 element at index 2

movies.splice(1, 2, 'Avengers', 'Spiderman')
// console.log(movies)

movies.splice(1, 2, 'Interstellar', 'Inception', 'Dune')
// console.log(movies)



const fruits = ['Apple', 'Banana', 'Cherry', 'Date', 'Berry', 'Mango', 'Orange']
console.log(fruits)

// 1 - Add 'Grapes' to the end of the array.
// 2 - Remove 'Banana' from the array.
// 3 - Replace 'Cherry' with 'Pineapple' using splice.
// 4 - Add 'Fig' and 'Kiwi' after 'Date' using splice.
// 5 - Slice the array to get the three fruits after 'Banana'.
// 6 - Remove elements from the array starting from index 2 to 5.
// 7 - Add 'Watermelon' at index 0.
// 8 - Slice the array to only contain the fruit at index 3 and fruit at position 5.
// 9 - Log the element at index -5.
// 10 - Log the index of 'Mango' in the array.
// 11 - Log the fruit at the last index. (W/O using at() method or indexOf() method).
// 12 - Remove the 2nd,3rd, and 4th elements from the array using splice.
// 13 - Log the length of the array.
// 14 - Log index and position of 'Date', 'Banana', 'Orange' in the array.

// fruits.push('Grapes') //1
// console.log(fruits)  

// fruits.splice(1, 1) //2
// console.log(fruits) 

// fruits.splice(2, 1, 'Pineapple') //3
// console.log(fruits)

// fruits.splice(4, 0, 'Fig', 'Kiwi') //4
// console.log(fruits)

// console.log(fruits.slice(2, 5)) //5

// fruits.splice(2, 4) //6
// console.log(fruits)

// fruits.unshift('watermelon') //7
// console.log(fruits)
 
// console.log(fruits.slice(3, 5)) //8

// console.log(fruits.at(-5)) //9

// console.log(fruits.indexOf('Mango')) //10

// console.log(fruits[fruits.length - 1]) //11

// fruits.splice(1, 3) //12
// console.log(fruits)

// console.log(fruits.length) //13

// console.log(fruits.indexOf('Date'), (fruits.indexOf('Date') + 1))  //14
// console.log(fruits.indexOf('Banana'), (fruits.indexOf('Banana') + 1))
// console.log(fruits.indexOf('Orange'), (fruits.indexOf('Orange') + 1))