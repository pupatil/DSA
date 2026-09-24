

let bubbleArray = [5,4,3,2,1];

function bubbleSort(arr){
    for(let i = 0;i<arr.length-1;i++){

        let wasSwapped = false;
          for(let j = 0;j<arr.length-1-i;j++){
            if(arr[j] > arr[j+1]){
              let temp = arr[j];
              arr[j]= arr[j+1];
              arr[j+1] = temp;
            }
            wasSwapped = true;
          }
          if(!wasSwapped){
            break;
          }

    }
    return arr;
}



let sortedArray = bubbleSort(bubbleArray);

console.log("sortedArray",sortedArray);

