
let num= 3147483648 ;

var reverseInt = function(num){
    let nCopy = num //we need create copy here bcause we are playing and or modifying the original num
    let reverse= 0;
    num = Math.abs(num)
    while(num > 0){

    // to reverse the number we have to find last digit of the number

    let lastDigit = Math.floor(num % 10)
    
    reverse = (10 * reverse) + lastDigit // instead of plus the the we nee dto add number next to each other 
    // to remove the last digit and add in the reverse
    num = Math.floor(num/10)

    }

    // if(nCopy < 0  ){
    //     return -reverse
    // }else{
    //    return reverse
    // }
    let limit = Math.pow(reverse)
    // let limit = 2**31 another way of calculating pow
    if(reverse < -limit || reverse > limit ) return 0;
  
    return nCopy < 0 ? -reverse : reverse
}

reverseInt(num);
console.log(reverseInt(num))
