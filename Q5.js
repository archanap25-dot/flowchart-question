// Write a program to calculate the sum of the following series where N 
// is input from the user. 1 + 1/2 + 1/3 + 1/4 + 1/5 +…………1/N

// Test Case1:
// Input:
// 4
// Output:
// 2.08

let n = 4;
let sum = 0.0;
for(let i = 1; i <= n; i++){
    sum = sum + 1.0 / i;
}
console.log(sum);