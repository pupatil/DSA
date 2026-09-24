function searchElement(arr,x){
    
    for(let i=0 ;i<arr.length; i++){
    if(arr[i] == x){
        return i
    }
    }
    return -1
    }


let array = [10,30,4,7,89,0]

let searchEle= searchElement(array,89)

console.log(searchEle)