const user = {
    name: "Anmol",
    age: 22,
    password: "12345"
}

console.log(user)

console.log(user.age)
console.log(user["name"])

user.age = 24
console.log(user)

user.location = "lko"
console.log(user)

console.log(Object.keys(user))
console.log(Object.values(user))

const smartphone = {
    brand: "Samsung",
    model: "Galaxy S25 Ultra",
    price: 125000,
    colors: ["Space Black", "Cosmic Grey", "Cloud White"]
}
console.log(smartphone)
console.log(smartphone.colors)
console.log(smartphone.colors[0])

console.log(smartphone.colors.unshift('Mint Green'))
console.log(smartphone.colors)

smartphone.colors[0] = "Mystic Silver"
console.log(smartphone.colors)

const smartphoneArray = [
    {
        brand: "Samsung",
        model: "S23 Ultra",
        price: 124000,
        color: ["Mettalic Grey","Crystal WHite"]
    },
    {
        brand: "Apple",
        model: "iphone 17",
        price: 89000,
        color: ["Peach","Blue","Green"]
    },
    {
        brand: "OnePlus",
        model: "OnePlus 12",
        price: 56000,
        color: ["Black","Grey"]
    }
]

console.log(smartphoneArray)

// print the third color of the second smartphone

console.log(smartphoneArray[1].color[2])

//replace first two colors of 3rd object with "red" and "green"

smartphoneArray[2].color.splice(0, 2, "Red", "Green")
console.log(smartphoneArray[2].color)

// add new color "yellow" to 2nd object

smartphoneArray[1].color.push("Yellow")
console.log(smartphoneArray[1].color)

// change price of 1st object to 89999

smartphoneArray[0].price = 89999
console.log(smartphoneArray[0].price)