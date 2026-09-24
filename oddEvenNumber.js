function oddEvenNumberCheck(numebr){
let rem = numebr % 2;

    if(rem === 0 ){
        console.log("Number is even Number")
    }else{
        console.log("Number is odd Number")
    }
}


oddEvenNumberCheck(22222)


// For loop


// find even numebr from array with the help of loop

let arr = [1,2,3,4,5,6,8,90,67,89]

for(let i=0 ;i<arr.length; i++){
    if(arr[i] % 2 ==0){
        console.log("print the even number",arr[i]);
    }
}