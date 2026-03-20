let adress = "Avenida de dos carriles, 23";

let booleanAdress = Boolean(adress);   //pasar un string a boolean si la cadena esta vacia da false si tiene algo da true

let numberAdress = Number(adress);     //pasar un string a number que tenga letras arroja un NaN

let price = 2.33;

let active = false;

let sample;

let sampleNull = null;

console.log(typeof adress);
console.log(typeof price);
console.log(typeof active);
console.log(typeof sample);
console.log(typeof sampleNull);


console.log(booleanAdress);
console.log(numberAdress);

let adressNumber = "987";

let numAdress = Number(adressNumber);  //pasar un string con solo numeros a number si que castea el contenido

console.log(numAdress);

let randomNumber = 567;

let booleanRandom = Boolean(randomNumber);    //pasar un numero a booleano dara false solo con el 0 con el resto da true

console.log(booleanRandom);

let booleanoNum = true;

let booleanNumber = Number(booleanoNum);   //pasar un booleano a numero dara 1 con el true y 0 con el false

console.log(booleanNumber);