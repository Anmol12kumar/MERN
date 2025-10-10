const nums = [5, 8, 6, 9, 3, 1, 0, 7, 4, 2];

// for loop

for (let i = 0; i < nums.length; i++) {
  console.log(nums[i]);
}

console.log("----------------------------");

// for....of loop

for (let i of nums) {
  console.log(i);
}

console.log("----------------------------");

// for each loop

nums.forEach((e, i, a) => {
  console.log(e, i, a);
});

console.log("----------------------------");

// wap to store the square of each element of nums in a new array.

const sqr = [];

nums.forEach((element) => {
  sqr.push(element * element);
});
console.log(sqr);

console.log("----------------------------");

// wap to store all the even numbers from nums array in a new array.

const arr = [];

nums.forEach((i) => {
  if (i % 2 == 0) {
    arr.push(i);
  }
});
console.log(arr);

console.log("----------------------------");

const prices = [340, 580, 100, 7540, 953];

// 1. Store all prices greater than 500 in a new array
// 2. Add 18% GST to all prices and store in a new array
// 3. Apply discount of 17% on all prices and store in a new array
// 4. Find the sum of all prices in the array

const large500 = [];
const Addgst = [];
const discountapplied = [];
let sum = 0;
prices.forEach((price) => {
  if (price > 500) {
    large500.push(price);
  }
  Addgst.push(price + (price * 18) / 100);
  discountapplied.push(price - (price * 17) / 100);
  sum += price;
});
console.log(large500);
console.log(Addgst);
console.log(discountapplied);
console.log(sum);

console.log("-----------------------------------------");

const large = [];

prices.forEach((i) => {
  if (i > 500) {
    large.push(i);
  }
});

console.log(large);

console.log("-----------------------------------------");

gstadded = [];

prices.forEach((i) => {
  gstadded.push(i + (i * 18) / 100);
});

console.log(gstadded);

console.log("-----------------------------------------");

discounted = [];

prices.forEach((i) => {
  discounted.push(i - (i * 17) / 100);
});

console.log(discounted);

console.log("-----------------------------------------");

let total = 0;

prices.forEach((i) => {
  total += i;
});

console.log(total);

console.log("-----------------------------------------");

let avg = 0
let ne = prices.length
// console.log(sum)
let sum1 = 0

prices.forEach((i) => {
    sum1 = sum1 + i
})

avg = sum1 / ne

console.log(avg)