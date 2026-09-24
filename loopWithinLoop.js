let n =5;
for(let i=0 ; i<10; i++){
    console.log("i value",i )
}



for(let i=0 ; i<3; i++ ){
    for(let j=0;j<i;j++){
        console.log("value of i=",i, "value of i=",j)
    }
}



for (let i = 0; i < n; i++) {

    let row = "";

    for (let j = 0; j < 8; j++) {
        row = row + "*";
    }

    document.write(row + "<br>");
}


for (let i = 0; i < n; i++) {

    let row = "";

    for (let j = 0; j <=i; j++) {
         row = row + (j+1) 
        // document.write(i, " " ,j)
    }

    document.write(row + "<br>");
}

for (let i = 0; i < n; i++) {

    let row = "";

    for (let j = 0; j <=i; j++) {
         row = row + (i+1) 
        // document.write(i, " " ,j)
    }

    document.write(row + "<br>");
}



for (let i = 0; i < n; i++) {

    let row = "";

    for (let j = 0; j <(n-i); j++) {
         row = row + "*" 
        // document.write(i, " " ,j)
    }

    document.write(row + "<br>");
}




for (let i = 0; i < n; i++) {

    let row = "";

    for (let j = 0; j < n-(i+1); j++) {
         row = row + "--" 
        // document.write(i, " " ,j)
    }
 for (let j = 0; j < i+i; j++) {
         row = row + "*" 
        // document.write(i, " " ,j)
    }
    document.write(row + "<br>");
}
 let toggle = 1
for(let i =0 ; i < n; i++){
    
let row = " " ; 
for(let j=0 ;j< i+1 ;j++){
    row = row + toggle;

    if(toggle ===1){
        toggle =0
    }else {
         toggle =1
    }
}
document.write(row + "<br>");
}