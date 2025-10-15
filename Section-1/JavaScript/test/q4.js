// Q4 (Functions) - Create an arrow function called calculateDiscount that takes two parameters: price and discountPercent. It should return the final price after applying the discount. Test it with price = 1000 and discountPercent = 20.

const calculateDiscount = (price, discountPercent) => 
    {
    const discountAmount = (price * discountPercent) / 100
    return price - discountAmount
    }
console.log(calculateDiscount(1000, 20)) 