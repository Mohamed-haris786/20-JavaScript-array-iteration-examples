//1)using for each print each item in list
let fruits = ["apple", "banana", "cherry", "date"];
fruits.forEach(fruit =>{console.log(fruit);});
//2)using for loop print each item in list
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}
//3)using for of loop print each item in list
for (let fruit of fruits) {
    console.log(fruit);
}
//4)using for in loop print each item in list
for (let index in fruits) {
    console.log(fruits[index]);
}
//5)using while loop print each item in list
let index = 0;
while (index < fruits.length) {
    console.log(fruits[index]);
    index++;
}
//6)using do while loop print each item in list
let idx = 0;
do {
    console.log(fruits[idx]);
    idx++;
}while (idx < fruits.length);
//7)using map print each item in list
fruits.map(fruit => console.log(fruit));
//8)using filter print each item in list
fruits.filter(fruit => console.log(fruit));
//9)using reduce print each item in list
fruits.reduce((acc, fruit) => {console.log(fruit); return acc;}, 0);
//10)using forEach with index print each item in list
fruits.forEach((fruit, index) => {console.log(`Index: ${index}, Fruit: ${fruit}`);});
//11)using for loop with index print each item in list
for (let i = 0; i < fruits.length; i++) {
    console.log(`Index: ${i}, Fruit: ${fruits[i]}`);
}
//12)using for each loop with sum of items in list
let numbers = [1, 2, 3, 4, 5];
let sum = 0;
numbers.forEach(n => sum += n);
console.log(sum);
//13)using for each loop to push items in new list
let newFruits = [];
fruits.forEach(fruit => newFruits.push(fruit));
console.log(newFruits);
//14)using for each loop to double items in new list
let doublenumbers = [];
numbers.forEach(n => doublenumbers.push(n * 2));
console.log(doublenumbers);
//15)using for each loop to calculate average of items in list
let avg = 0;
numbers.forEach(n => avg += n);
avg = avg / numbers.length;
console.log(avg);
//16)using for each loop to find max item in list
let max = numbers[0];
numbers.forEach(n => {if(n > max) max = n;});
console.log(max);
//17)using for each loop to find min item in list
let min = numbers[0];
numbers.forEach(n => {if(n < min) min = n;});
console.log(min);
//18)even numbers using for each loop
let evenNumbers = [];
numbers.forEach(n => {if(n % 2 === 0) evenNumbers.push(n);});
console.log(evenNumbers);
//19)odd numbers using for each loop
let oddNumbers = [];
numbers.forEach(n => {if(n % 2 !== 0) oddNumbers.push(n);});
console.log(oddNumbers);
//20)prime numbers using for each loop
let primeNumbers = [];
numbers.forEach(n => {
    let isPrime = true;
    if (n < 2) isPrime = false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            isPrime = false;
            break;
        }
    }
    if (isPrime) primeNumbers.push(n);
});
console.log(primeNumbers);
