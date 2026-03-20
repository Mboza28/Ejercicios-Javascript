
document.querySelector(".test").addEventListener("click", function(event){

    if(document.querySelector(".textoUsuario").value !== ""){
        let nombreUsuario = document.querySelector(".textoUsuario").value;
        alert("Bienvenido a la web " + nombreUsuario);
        document.querySelector(".textoUsuario").value = "";
    }
});


/*

Podemos abreviar todo esto creando variables con los elementos y directamente utilizarlas

let inputNombre = document.querySelector(".textoUsuario");
let boton = document.querySelector(".test");

boton.addEventListener("click", function(event) {
    alert("Hola " + inputNombre.value)
}); 

*/
