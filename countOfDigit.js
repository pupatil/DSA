function counstDigit(num) {
  if (num == 0) return 1; // if the number is is 0 and 0 is also digit then

  num = Math.abs(num); // this method is converting -negative number to positive number
  let count = 0;
  while (num > 0) {
    num = Math.floor(num / 10);
    count++;
  }
  return count;
}

let numCount = counstDigit(680125);
console.log("numCount", numCount);
