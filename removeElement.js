var removeElement = function(nums, val) {

    let x = 0 ;

    for(i=0; i<nums.length;i++){
        if(nums[i] != val){
            nums[x] = nums[i]
            x = x + 1;
        }
    }
    return x
};

nums = [3,2,1,5,3,4,8,3]
val = 3;
let removeNums= removeElement(nums,val);

console.log("r",removeNums)


