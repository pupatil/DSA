

function removeuplictes(arr){

    let x = 0 ;

    for(let i=0 ; i< arr.length; i++){
        if(arr[i] > arr[x]){
            x = x + 1;
            arr[x] = arr[i];
        }
    }
    return x+1;
    // return arr
}


let nonDecreasingArray = [1,1,2]

console.log("nonDecreasingArray",nonDecreasingArray)

let removedDupicateArray = removeuplictes(nonDecreasingArray)

console.log("removedDupicateArray",removedDupicateArray)

// var removeDuplicates = function(nums) {
//     let x = 0;

//     for(let i= 0 ; i < nums.length ; i++){
//        if(nums[i] > nums[x]){
//         x = x + 1;
//         nums[x] = nums[i]
//        }
//     }
//     return nums;
// };

// nums =[1,1,2]


// let reuslt = removeDuplicates(nums)

// console.log("reuslt",reuslt)