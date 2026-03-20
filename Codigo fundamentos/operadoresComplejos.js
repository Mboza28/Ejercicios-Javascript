
let numberOne = 18;
let numberTwo = 33;

let result = numberOne + numberTwo;

numberOne += numberTwo;                   //esto simplifica la operacion pero machaca el valor de la primera variable

console.log(result);
console.log(numberOne);

let result2 = numberTwo - numberOne;

console.log(result2);

let result3 = numberOne * numberTwo;

console.log(result3);

let result4 = numberTwo / numberOne;

console.log(result4);

let result5 = numberTwo % numberOne;

console.log(result5);

let resultParImpar = numberOne % 2;

if(resultParImpar == 0){
  console.log("Es par");
} else if (resultParImpar !== 0){
  console.log("Es impar")
}

let count = 0;

console.log(count++);
console.log(count);

count = 0;

console.log(++count);
console.log(count);