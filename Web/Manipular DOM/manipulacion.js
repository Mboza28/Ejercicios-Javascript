document.querySelector(".test").addEventListener("click", function (event){
    event.stopPropagation();
    alert("Click en el boton");
    console.log("Hemos hecho un click el boton de prueba");
});

document.addEventListener("contextmenu", function(event) {
    event.preventDefault();
    alert("Menu contextual esta intervenido");
});

window.addEventListener("click", function(event) {
  console.log("Hemos hecho un click en la ventana de la web");
})

