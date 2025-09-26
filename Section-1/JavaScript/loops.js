for (let i = 0; i <= 50; i++)
{
    if(i % 2 == 0)
    {
        // console.log(i)
    }
}

//Wap to print numbers that are divisible by 11 and not by 3 between 1 to 100.

for (let j = 1; j <= 100; j++)
{
    if (j % 11 == 0 && j % 3 != 0)
    {
        // console.log(j)
    }
}

//Wap to print all the numbers which are divisible by 3 and 5 and are also odd between 186 to 1523

for (let num = 186; num <= 1523; num++) 
{
  if (num % 3 == 0 && num % 5 == 0 && num % 2 != 0) 
    {
        // console.log(num);
    }
}

// while loop

let z = 10;

while (z <= 20)
{
    // console.log(z)
    z++
    // console.log("------------------")
}

correct_pass = 123

pass = 1234

while (pass == correct_pass)
{
    // console.log("Correct Password")
    break
}


let i = 0

while (i <= 5)
{
    i++
    if (i == 5)
    {
        continue
    }
    // console.log(i)
}

// do while loop

let b = 15

do
{
    b++
    // console.log(b)
}
while (b <= 15)
{
    // console.log("Hello")
}

// Wap to print numbers from 1 to 1000 which are divisible by 7 and 11

for (let n = 1; n <= 1000; n++)
{
    if (n % 7 == 0 && n % 11 == 0)
    {
        // console.log(n)
    }
}