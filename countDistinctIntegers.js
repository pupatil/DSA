
var countDistinctIntegers = function(nums) {
    
let originalArray = nums;
 let reversedArray = [];
        for(let i = 0 ; i <nums.length ; i++){
            let number = nums[i];
            let reverse = 0;

            
            while(number > 0){
            let lastDigit =  Math.floor(number % 10);
            reverse  = (10 * reverse) + lastDigit;
            number = Math.floor(number /10)
            }
            reversedArray.push(reverse)
        }

        console.log("originalArray",originalArray)
        console.log("rever",reversedArray);

        let combinedArray = originalArray.concat(reversedArray)

        let distinctNumbers = new Set(combinedArray);

        return distinctNumbers.size
    };

let numsArray = [1,13,10,12,31]

let DistinctResult= countDistinctIntegers(numsArray);
console.log("DistinctResult",DistinctResult)