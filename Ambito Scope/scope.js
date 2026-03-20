let name = "Miguel";

function printName() {    //tenemos acceso a la variable name porque pertenece al ambito global
    console.log(name);
}

printName();


function printApellido() {     //sin embargo al declarar una variable en una funcion, el ambito global no sabe que existe y no podemos utilizarla
    let apellido = "Bolonio";
}

//console.log(apellido);       Esto da error porque apellido no sabe qué es

function printCosa() {

    let cosa = "hola";
    console.log(cosa);

    /*if (cosa === "hola") {
        let mas = "que tal";       aqui tambien tendremos un error porque la funcion no tiene acceso a variables del bloque if
    }
    console.log(mas);*/

}

printCosa();
