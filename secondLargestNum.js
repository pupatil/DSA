function findSecondLargestNum(arr){

    let firstlarge = -Infinity
    let secondLarge = -Infinity
    for(let i=0 ; i<arr.length; i++){
     if(arr[i] > firstlarge ){
           secondLarge= firstlarge
            firstlarge = arr[i]
        }else if(arr[i] >secondLarge && arr[i] !== firstlarge ){
            secondLarge = arr[i]
        }
    }

    return secondLarge;
}


let findsecondLargetNumarr= [10 ,8,,5,3,9,12,6,12]


let secondLarge = findSecondLargestNum(findsecondLargetNumarr)


console.log("secondLargeNum",secondLarge)