let a = 55

if (a % 2 == 0)
{
    let msg = "Even hi hai...!"
    const b = 20
    var c = "This is a var"
    console.log("Even Number")
}
else
{
    console.log("Odd Number")
}
console.log(c)  

// Wap to check whether a user can vote or not.
let age = 21

if (age >= 18)
{
    console.log("You can vote")
}
else
{
    console.log("You cannot vote")
}

//Wap to print whether a number is divisible by 3 and 12.

let number1 = 48

if (number1 % 3 == 0 && number1 % 12 == 0)
{
    console.log("Divisible")
}
else
{
    console.log("Not divisible")
}

//Wap to print whether a number is divisible by 3 or 12.

number1 = 15

if (number1 % 3 == 0 || number1 % 11 == 0)
{
    console.log("Divisible")
}   
else if(number1 % 3 == 0)
{
    console.log("Divisible by 3 only")
}
else if(number1 % 11 == 0)
{
    console.log("Divisible by 11 only")
}
else
{
    console.log("Not divisible")
}

//Wap to check if a number is a perfect square

let num = 49

const root = num ** 0.5
console.log(root)

if (Number.isInteger(root))
{
    console.log("Perfect sqr - " + root)
}
else
{
    console.log("Not perfect sqr")
}








