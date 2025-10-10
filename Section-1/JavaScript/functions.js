// 1st Function

function addNums(num1, num2) 
{
    sum = num1 + num2
    // console.log(sum)
}
addNums(5, 10)
addNums(20, 30)

// 2nd Function

const getavg = function(m1, m2, m3)
{
    avg = (m1 + m2 + m3) / 3
    return avg
}
const result = getavg(52 , 75 , 89)
// console.log(result)

// Wap to create a function and find the percentage of marks obtained by a student in 5 subjects

function calculatePercentage(marks) 
{
        let total = 0;
        for (let i = 0; i < marks.length; i++) 
            {
                total += marks[i]
            }

        let percentage = (total / 500) * 100;

        // console.log(`Total Marks: ${total}`)
        // console.log(`Percentage: ${percentage}%`)
}

let studentMarks = [85, 90, 78, 92, 88]
calculatePercentage(studentMarks)

function getPercentage(m1, m2, m3, m4, m5)
    {
        let total = m1 + m2 + m3 + m4 + m5
        let percentage = (total / 500) * 100
        return percentage
    }

    let percent = getPercentage(85, 90, 78, 92, 88)
    // console.log("Percentage:" + percent + "%")

// 3rd Function

// factorial of a number = 5! = 5 * 4 * 3 * 2 * 1 = 120

const factorial = (num) =>
{
    let fact = 1
    for (let i = 1; i <= num; i++)
    {
        fact = fact * i
    }
    return fact
}
let fact = factorial(5)
// console.log("Factorial:" + fact)

// Wap to create a function which calculates the simple interest. Take the principal amount, rate of interest and time as input in yrs.

const calculateSI = (P, R, T) => 
    {
        const SI = (P * R * T) / 100
        return SI
    }
    let P = 20000
    let R = 10          
    let T = 4         

let I = calculateSI(P, R, T)
// console.log("Simple Interest is:" + I)

const calculateSInt = (P, R, T) => 
    {
        const SInt = (P * R * T) / 100
        return SInt
    }

let SInt = calculateSI(20000, 10, 4)
// console.log("Simple Interest is:" + I)

// Wap to create a function which calculates the area of a rectangle. Take the length and breadth as inputs.

// One-liner arrow function with hardcoded values
const area = (l, b) => l * b

// console.log("Area:", area(5, 3))

// Wap to create a function which finds the numbers divisible by 5 and 11 from 65 and 265

const isDivisible = num => num % 5 === 0 && num % 11 === 0

for (let i = 65; i <= 265; i++) 
{
    if (isDivisible(i)) 
        {
            // console.log(i)
        }
}

