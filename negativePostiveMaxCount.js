var maximumCount = function(nums) {
    
    let negativeMax = 0;
    let pastiveMax = 0;

    for(let i =0 ;i<nums.length;i++){
        if(nums[i] < 0){
            negativeMax = negativeMax+1
        }else if(nums[i] > 0){
            pastiveMax = pastiveMax+1
        }
    }
    if(negativeMax > pastiveMax ||negativeMax === pastiveMax){
        return negativeMax;   
    }else{
          return pastiveMax;
    }
};

let postNegArray = [-3,-2,-1,0,0,1,2]
let countOfPos = maximumCount(postNegArray);

console.log("countOfPos", countOfPos)