

function checkNumPalindromeOrNot(number){
let orginalNum = number;
let reverse = 0;
if (orginalNum < 0) return false

    while(number > 0){
        let remainder = Math.floor(number % 10 )  // to find liast digit from number
        reverse = (10 * reverse) + remainder;
        number = Math.floor(number /10);  // and to remove last digit from number

    }

    // if ( reverse === orginalNum){
    //     console.log(true)
    // }
    // else{
    //     console.log(false)
    // }
   

    return reverse === orginalNum ? true :false;
}



let number = 2552;
let palindrome= checkNumPalindromeOrNot(number)
console.log("palindrome",palindrome)

