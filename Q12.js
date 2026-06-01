let n = 27;
for (let i = 2; i <= n; i++){
    for (j = 2; j < i; j++){
        if ( i % j == 0){
            j = i + 1;  
        }
    }

    if (j == i) {
        console.log(i);
    }
}
