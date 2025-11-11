// 1. Create a function that prints "Hello Javascript".

/* function greet(){
    console.log("Hello Javascript");
}

greet() */

// 2. Create a function that takes two numbers
//  as parameters and returns their sum.

/* function add(a, b){
    return a+b;
}

let sum = add(1,2);
console.log(sum); */

// 3. Make a function with a default parameter that
//  prints "Hi" followed by the name passed to it. 
//  If no name is passed, it should print "Hi Guest".

/* function greet(guest = "Guest") {
    console.log(`Hi ${guest}`)
}

greet("Abhijeet"); // Hi Abhijeet
greet(); // Hi Guest */

// 4. Use rest parameters to make a function 
//  that adds unlimited numbers.

/* function add(...rest) {
    let sum = 0;
    rest.forEach(function(val) {
        sum = sum + val;
    })

    console.log(sum);
}

add(1,2,3,4,5); */

// 5. Create an IIFE that prints "I run instantly!".

/* (function() {
    console.log("I run immediately!")
})(); */

// 6. Make a nested function where the inner 
// one prints a variable from the outer one.

/* function fan(){
    let a =20;

    function table() {
        console.log(a);
    }
    table();
}

fan(); */

// 7. Create an array of 5 fruits. Add a fruit
//  to the end and another to the beginning.

/* let arr = ["apple", "Mango", "banana", "pineapple", "kiwi"];

arr.push("Orange");
arr.unshift("Guawha");

console.log(arr); */

// 8. Use a for loop to print all elements of an array.

/* let arr = ["apple", "Mango", "banana", "pineapple", "kiwi"];

for(let i = 0; i<arr.length; i++) {
    console.log(arr[i]);
} */

// 9. Create an object person with keys name,
//  age and city and print each key's value.

/* let obj = {
    name: "Abhijeet",
    age: 22,
    city: "patna"
}

for (let key in obj) {
    console.log(key);
} */

// 10. Use setTimeout to log "Time's up!" after 2 seconds.

/* setTimeout(function() {
    console.log("Delay by 3 Sec");
}, 3000); */

/* function greet(name) {
    console.log(`Hello ${name}`);
}

setTimeout(greet("Abhijeet"), 3000);
 */














