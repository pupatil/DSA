

var moveZeroes = function(nums) {
    x = 0 ;
    for(let i = 0 ; i<nums.length; i++){
       if(nums[i] !== 0){
        nums[x] = nums[i]
        x++;
        }
    }
    for(i = x ; i<nums.length;i++){
        nums[i] = 0;
    }

    return nums
};

let numsArr = [0,1,0,3,12]

let zerroArray= moveZeroes(numsArr);

console.log("zerroArray",zerroArray)