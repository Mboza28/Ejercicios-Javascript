let myCar = "Astra";

switch (myCar) {
    case "Ferrari":
    case "Mercedes":
        console.log("Es un deportivo");
        break;
    case "Peugeot":
        console.log("Es un utilitario");
        break;
    case "Astra":
        console.log("Menudo cochazo tienes");
        break;            
}


let car = "Astra";
let availableCars = new Set (["Ferrari", "Mercedes", "Peugeot", "Astra"]);

let isAvailable = (availableCars.has(car)) ? "Esta disponible" : "No está disponible";   // Condicional ternario      condicion ? "true" : "false"

console.log(isAvailable);

let myFavouriteCar = "Porsche";
let myAvailableCars = {ferrari: "deportivo", peugeot: "utilitario", masseratti: "lujo"};

console.log(myFavouriteCar in myAvailableCars);     //Operador in permite saber si alguna variable existe dentro de un objeto

