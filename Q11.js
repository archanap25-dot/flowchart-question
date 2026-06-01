// Write a program to take value N from the user and
//  print the following pattern based on the user input.
// 2) N=5
//            * 
//         * * 
//      * * * 
//   * * * * 
// * * * * * 



let n = 5;
let line = 0;
for (let i = 1; i <= n; i++) {
    let line = "";
    for (let j = 1; j <= n - i; j++) {
        line += " ";
    }
    for (let k = 1; k <= i; k++) {
        line += "* ";
    }
    console.log(line);
}