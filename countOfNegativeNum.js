
function countOfNegativeNum(arr){

let count = 0;

for(let i =0 ;i<arr.length; i++){
    if(arr[i] <  0){
        count= count+1
        
    }
}
return count;
}


let mixNumArr= [10,-2,34,-2,-10,20,-9]

let countOfNegative = countOfNegativeNum(mixNumArr);

console.log("countOfNegative",countOfNegative)