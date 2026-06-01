// Write a program to take a number from the user
//  and print the sum of the digits of the given number.

// Test Case1:
// Input:
// 456
// Output:
// 15
// Explanation:
// 4+5+6 = 15

let n = 456;
sum = 0;
while(n>0){
    digits = (n % 10);
    sum = sum + digits;
    n = n / 10;
}
console.log()
