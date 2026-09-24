function findLargestNum(arr){

    let largeNum = -Infinity

    for(let i=0 ; i<arr.length; i++){

        largeNum = arr[i]
    }

    return largeNum;
}


let findLargetNumarr= [10 ,30,56,332,43,34,423]


let largeestNum = findLargestNum(findLargetNumarr)


console.log("largeestNum",largeestNum)