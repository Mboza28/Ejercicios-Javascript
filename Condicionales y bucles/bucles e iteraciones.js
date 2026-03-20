let enumeration = [];

for (let i = 0; i < 9; i++) {
    enumeration[i] = i + 1;
}

console.log(enumeration);

let limit = 3;

do {
    limit--;
} while (limit > 0);

console.log("He acabado el bucle")

let fruits = {a: "orange", b: "lemon", c: "grape"};

for (let elem in fruits) {           //for in recorre soble las claves o indices
    console.log(elem);
}

for (let elem in fruits) {           //for in recorre soble las claves o indices pero si accedemos al valor de ese indice si vemos los valores
    console.log(fruits[elem]);
}

let fruits2 = ["orange", "lemon", "grape"];

for (let elem of fruits2) {          //con un for of podemos recorrer los elementos de un array
    console.log(elem);
}

for (let i = 0; i < fruits2.length; i++) {
    if (fruits2[i] == "lemon"){
        console.log(fruits2[i]);
        break;
    }
}

let fruits3 = new Set(["orange", "lemon", "grape"]);

for (let elem of fruits3) {
    console.log(elem);
}