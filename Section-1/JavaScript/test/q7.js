const products = [
    { name: 'Laptop', price: 45000, category: 'Electronics', inStock: true },
    { name: 'Phone', price: 25000, category: 'Electronics', inStock: false },
    { name: 'Shirt', price: 800, category: 'Clothing', inStock: true },
    { name: 'Shoes', price: 2500, category: 'Clothing', inStock: true },
    { name: 'Watch', price: 5000, category: 'Accessories', inStock: false }
];


// Q7 (Map & Filter) - Using the products array above:
	// a) Use map() to create a new array with prices increased by 10%
	// b) Use filter() to get only products that are in stock
	// c) Chain map and filter to get names of only Electronics products

const increasedPrices = products.map(product => 
    {
        return {
            productsprice: (product.price * 10) / 100 + product.price
        };
    });
console.log(increasedPrices)

// b

const inStockProducts = products.filter(product => product.inStock)
console.log(inStockProducts)

// c

const electronicnames = products
    .filter(product => product.category == 'Electronics')
    .map(product => product.name)

console.log(electronicnames)