function linearSearch(nums, target) {

    for (let i = 0; i < nums.length; i++) {
        if (nums[i] === target) {
            return i;
        }
    }
    return -1
}


let numsArrayLi = [1, 5, 8, 20, 4, 9]

let searchResult = linearSearch(numsArrayLi, 20)

