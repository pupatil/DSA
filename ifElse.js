

// function EligibleForVote(num){
//     if(num > 18){
//         console.log("Its eligibel for vote")
//     }
//     else{
//         console.log("not eligible for vote")
//     }
// }
// EligibleForVote(19)


function eligibleForVote(age){

    if(age < 0){
        console.log("invalid input")
    }else if(age > 18){
        console.log("Elible for vote")
    }else{
        console.log("Not Elible for vote")
    }

}

eligibleForVote(18)
eligibleForVote(-1)
eligibleForVote(22)
eligibleForVote(13)