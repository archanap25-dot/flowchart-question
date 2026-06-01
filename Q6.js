// Write a program to take a number from the user and print
//  the number of digits in the given number. 
//  (can you do it without  loop O(1) )
// Test Case1:
// Input:
// 456
// Output:
// 3

let n = 456;
let digits = Math.floor(Math.log10(n))+1;
    console.log(digits);
