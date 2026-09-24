

var removeDuplicates = function(nums) {
    x = 0

    for(i=0 ;i<nums.length;i++){
        
        if(x < 2 || nums[i] > nums[x - 2]){ 
            nums[x] = nums[i];
            x = x + 1;
          
        }
    }
    return nums;
};

let dupArray = [1,1,1,2,2,3];

let resultsofArray = removeDuplicates(dupArray)
console.log("resultofArray",resultsofArray);