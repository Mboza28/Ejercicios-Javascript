document.querySelector(".request").addEventListener("click", event => {
    console.log("Click en el botón - Buscando personaje aleatorio...");
    requestActivity();
});

function requestActivity () {
    
    const url ="https://dattebayo-api.onrender.com/characters/";
    const http = new XMLHttpRequest();

    http.open("GET", url);

    http.onreadystatechange = function () {
        if (this.readyState == 4 && this.status == 200){
            console.log("Peticion realizada con exito");
            insertOutputResponse(this.response);
        }
        
    }
    
    http.send();
}

function insertOutputResponse (response) {
    let decodedResponse = JSON.parse(response);
    let container = document.querySelector(".actividad");

    container.innerHTML = "";

    let nombre = document.createElement("h2");
    nombre.append(decodedResponse.name);
    container.append(nombre);

    let clan = document.createElement("h4");
    clan.append(decodedResponse.personal?.clan || "Sin clan");
    container.append(clan);

    let imagen = document.createElement("img");
    imagen.src = decodedResponse.images[0];

    imagen.alt = `Imagen de ${decodedResponse.name}`;
    container.append(imagen);
}






