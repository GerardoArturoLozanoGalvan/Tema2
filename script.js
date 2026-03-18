document.getElementById("btn-action").addEventListener("click", function() 
{
    const mensaje = document.getElementById("mensaje");

    mensaje.innerHTML = "¡Código está funcionando ...!";
    mensaje.style.color = "green";

    console.log("Evento de click al botón");

});