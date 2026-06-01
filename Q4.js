// Write a program to take two integers M, and N and print the sum of numbers in the range M to N.
// Test Case1:
// Input:
// 2
// 7
// Output:
// 27
// Explanation:
// Output should be 27 as the sum of numbers (2+3+4+5+6+7=27)

let m = 2;
let n = 7;
let sum = 0;
for(let i = m; i <= n; i++){
    sum = sum +i;
}
console.log(sum);