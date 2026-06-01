
let n = 4;
let num = 1;
let line = 0;

for (let i = 1; i <= n; i++) {
  line ="";
  for(let j = 1; j <= i; j++){
    line += num;
    num++;
  }
  console.log(line);
} 