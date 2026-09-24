let selectionArray = [7,1,5,4,3,2];

function selectionSort(arr){
    for(let i = 0;i<arr.length-1;i++){
        let minIndex = i;
        for(let j = i+1;j<arr.length;j++){
            if(arr[j] < arr[minIndex]){
                minIndex = j;
            }
        }
        if(minIndex !== i){
            let temp = arr[i];
            arr[i] = arr[minIndex];
            arr[minIndex] = temp;
        }
    }
    return arr;
}


let resultfSelectionSort = selectionSort(selectionArray);  

console.log("selectionArray",resultfSelectionSort);
