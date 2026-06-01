// Write a program to take value N from the user and 
// print the following pattern based on the user input.
// 1) N=5
// * 
// * * 
// * * * 
// * * * * 
// * * * * * 

let n = 5;
let line = 0;
for(let i = 1; i <= n; i++) {
    line = " ";
    for( let j = 1; j <= i; j++){
        line += "*";
    }
    console.log(line);
}