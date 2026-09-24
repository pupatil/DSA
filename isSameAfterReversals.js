

var isSameAfterReversals = function(num) {
    let nCopy = num
    
    let reverse1 = 0
    while(num > 0){
        lastDigit = Math.floor(num % 10);
        reverse1 = (10 * reverse1) + lastDigit;
        num = Math.floor(num / 10);
    }

    let limit = Math.pow(10 , 6)
    if(num < -limit || num > limit ) return 0

    
    
      let reverse2 = 0

  
    while(reverse1 > 0){
        lastDigit = Math.floor(reverse1 % 10);
        reverse2 = (10 * reverse2) + lastDigit;
        reverse1 = Math.floor(reverse1 / 10);
    }
    
    
    return reverse2 === nCopy ;
    
    
};
console.log(isSameAfterReversals(567));  // true
console.log(isSameAfterReversals(1800)); // false
console.log(isSameAfterReversals(0));    // true