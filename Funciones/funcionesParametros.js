function getCopyright(name, year){
  let copyright = name + " - " + year;
  return copyright;
}

let result = getCopyright("Miguel", 2026);

console.log(result);

let funcionAnonima = function(name, year){    //funcion anonima que se ejecuta directamente en una variable y se puede utilizar usando esta misma
  let copy = name + " - " + year;
  return copy;
}

console.log(funcionAnonima("miguel", 2024));


let funcionCallback = function(name, year, formatter){    //funcion con otra funcion como parametro, en este caso formatter
  let copy = formatter(name, year);
  return copy;
}

let formatter = function(name, year){
  return name + " | " + year;
}

console.log(funcionCallback("Miguel", 2024, formatter));  

(function(name,year){      //funcion auto-invocada
  console.log(name,year)
})("Miguel", 2025);