// printN.js

function printN(n) {
    if (n < 1) {
        return
    }
    console.log(n);
    n = n - 1;
    printN(n) // you can also do printN(--n) its one and same thing 

}

let numbers = 9;
printN(numbers);