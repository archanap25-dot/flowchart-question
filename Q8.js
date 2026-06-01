// Write a program that takes a number from the user and prints 
// the number that is formed by reversing the digits of the number.

// Test Case1:
// Input:
// 123
// Output:
// 321

let n = 123;
let rev = 0;
while(n>0){
    let digit = n % 10;
    rev = rev * 10 + digit;
    n = Math.floor(n/10);
}
console.log(rev);
