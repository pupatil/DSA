function sum(n) {

    // base condition
    if (n < 0) return 0;

    console.log("value of n", n ," ", "Value of arrayNum",arrayNum[n]);

    return arrayNum[n] + sum(n - 1);
}

let arrayNum = [5, 4, 3, 2, 1];

console.log(sum(arrayNum.length-1));