const nums = [56, 85, 96, 13, 74, 33]

// wap to do the square of each number of this above array and print it in a different array.

const sqr = nums.map((n) => n * n)
console.log(sqr)

const prices = [340, 580, 100, 7540, 953]

const gst = prices.map((p) => p + (p * 18 / 100))
console.log(gst)

const dis = prices.map((p) => p - (p * 17 / 100))
console.log(dis)

const prices2 = ['₹340.56', '₹580.78', '₹100.53', '₹7540.19', '₹953.38']

const remprice = prices2.map((p) => 
    {
        return parseInt(p.slice(1))
    })
console.log(remprice)

// filter method 

const even = nums.filter((n) => n % 2 == 0)
    console.log(even)

const names = ['Vaibhav', 'Soumya', 'Anmol', 'Prince', 'Vivek', 'Ayushman']

const upper = names.map((n) => n.toUpperCase())
console.log(upper)

const endWithA = names.filter((n) => 
    {
        return n[(n.length)-1] === 'l'
    })
console.log(endWithA)

const fullName = ['Vaibhav Singh', 'Soumya Sharma', 'Anmol Kumar', 'Prince Dubey', 'Vivek Awasthi', 'Ayushman Gupta']

console.log(fullName.includes('Anmol Kumar'))

const firstname = fullName.map((n) => 
    {
        return n.split(' ')[0]
    })
console.log(firstname)

const big500 = prices.filter((p) => 
    {
        return p > 500
    })
console.log(big500)

const length = names.filter((n) => 
    {
        return n.length > 5
    })
console.log(length)

const decimals = [2.3, 3.1, 4.6, 5.2, 6.1, 8.3, 9.4]
//convert it into integer and print even values from the integer values

console.log(decimals.map((n) => parseInt(n)).filter((n) => n % 2 == 0))