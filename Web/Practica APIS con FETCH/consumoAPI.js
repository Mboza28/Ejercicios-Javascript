document.querySelector(".request").addEventListener("click", event => {
    console.log("Click en el botón - Buscando personaje aleatorio...");
    requestActivity();
});

function requestActivity() {

    const url = "https://dattebayo-api.onrender.com/characters";
    fetch(url)
            .then(respuesta => {
                //Comprobamos que la respuesta del servidor es OK (status 200)
                if (!respuesta.ok) {
                    throw new Error("Error en la petición");
                }
                return respuesta.json(); //Convertimos a JSON automáticamente
            })
            .then(datos => {
                //Extraemos el array de personajes
                let arrayPersonajes = datos.characters;

                //Elegir un número al azar entre 0 y el tamaño del array
                let indiceAleatorio = Math.floor(Math.random() * arrayPersonajes.length);

                //Seleccionamos el personaje de esa posición
                let personajeElegido = arrayPersonajes[indiceAleatorio];

                console.log("Personaje elegido:", personajeElegido.name);

                //Se lo pasamos a tu función para pintarlo
                insertOutputResponse(personajeElegido);
            })
            .catch(error => {
                console.error("Hubo un problema:", error);
            });
}


function insertOutputResponse (personaje) {
    
    let container = document.querySelector(".actividad");

    container.innerHTML = "";

    let nombre = document.createElement("h2");
    nombre.append(personaje.name);
    container.append(nombre);

    let clan = document.createElement("h4");
    clan.append(personaje.personal?.clan || "Sin clan");
    container.append(clan);

    if (personaje.images && personaje.images.length > 0) {
        let imagen = document.createElement("img");
        imagen.src = personaje.images[0];
        imagen.alt = `Imagen de ${personaje.name}`;
        
        imagen.style.maxWidth = "300px"; 
        
        container.append(imagen);
    } else {
        
        let sinFoto = document.createElement("p");
        sinFoto.append("Este personaje no tiene imagen.");
        container.append(sinFoto);
    }
}