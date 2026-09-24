
var findMaxConsecutiveOnes = function(nums) {
    let currantCount = 0;
    let maxCount = 0;

    for (let i = 0; i < nums.length; i++) {

        if (nums[i] == 1) {
            currantCount++;

            if (currantCount > maxCount) {
                maxCount = currantCount;
            }

        } else {
            currantCount = 0;
        }
    }

    return maxCount;
};

let numsA = [1, 0, 1, 1, 0, 1];

console.log(
    "findMaxConsecutiveOnes",
    findMaxConsecutiveOnes(numsA)
);
