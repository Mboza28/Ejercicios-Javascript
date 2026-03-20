function getCopyright(name = "Miguel", year = 2026){    //cuando inicializamos dentro del parentesis se llaman parametros
  let copyright = name + " - " + year;
  return copyright;
}

let resultado = getCopyright();      //al invocar la funcion no hara falta pasarle los parametros porque ya los tiene previamente
console.log(resultado);

let resultado2 = getCopyright("Lucia", 2025);   //podemos cambiar los argumentos en cada invocacion 
console.log(resultado2);

function getCopy(nombre, año){     //podemos simplemente declarar que habra unos parametros sin inicializarlos
  let copy = nombre + " - " + año;
  return copy;
}

let resultado3 = getCopy("Turras", 2024);
console.log(resultado3);