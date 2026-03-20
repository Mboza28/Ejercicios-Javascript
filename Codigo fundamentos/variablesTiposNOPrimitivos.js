
let namedCollection = ["Miguel", "Lucia", "Turras" ,"Nebrija"];    //inicialización de un array

console.log(namedCollection);                 //acceso a todos los elementos del array

console.log(namedCollection[0]);              //acceso a un elemento concreto del array


let enumu = new Set([1, 7, true, "hola"]);    //declaracion de un Set

console.log(enumu);                           //acceso a todos los elementos del Set

console.log(enumu.has(true));                 //comprobar si existe un elemento dentro del Set devuelve true o false
console.log(enumu.has(7));                    //comprobar si existe un elemento dentro del Set devuelve true o false

enumu.add("que tal");                         //Agregar elementos a un Set
console.log(enumu);

let mapeo = new Map([                         //declaracion e inicializacion de un Map
   ["1", "Miguel"],                            //  [ clave,  valor]
   [2, "Lucia"],
   [3, "Turras"]
]);

console.log(mapeo);                           //acceso a todos los elementos de un Map  

mapeo.set(1, "MiguelBol");                    //añade un elemento nuevo o modifica el que tenga esa clave ¡TIENE EN CUENTA EL TIPO DE LA CLAVE!

console.log(mapeo);                           //aqui añade un nuevo elemento porque la clave "1" es diferente de la clave 1

mapeo.set("1", "MiguelBol");                  //aqui modifica el registro con la clave "1"

console.log(mapeo);

console.log(mapeo.get(2));                    //acceso al elemento a través de su clave

let objeto = {                                //declaracion e inicializacion de un Objeto
    name: "Miguel",
    apellido: "Bolonio"
};

console.log(objeto);                          //acceso a todos los atributos del objeto

console.log(objeto.apellido);                 //acceso a un elemento del objeto

let currentDate = new Date();                 //declaracion de un objeto date 
console.log(currentDate);
