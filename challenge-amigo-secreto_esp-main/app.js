// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

/*Agregar nombres: Los usuarios escribirán el nombre de un amigo
en un campo de texto y lo agregarán a una lista visible al hacer
clic en "Adicionar".

Validar entrada: Si el campo de texto está vacío, el programa mostrará
una alerta pidiendo un nombre válido.

Visualizar la lista: Los nombres ingresados aparecerán en una lista
debajo del campo de entrada.

Sorteo aleatorio: Al hacer clic en el botón "Sortear Amigo",
se seleccionará aleatoriamente un nombre de la lista y
se mostrará en la página.*/

let amigos =[];
let lista
let sorteado
function agregarAmigo() {
    let nombreAmigo = document.getElementById("amigo").value;
    if (nombreAmigo === "") {
        alert("Por favor, inserte un nombre.");
    } else {
        amigos.push(nombreAmigo);
        document.getElementById("amigo").value = "";
        let lista = document.getElementById("listaAmigos");
        lista.innerHTML = "";
        for (let i=0; i< amigos.length; i++) {
        lista.innerHTML += "<li>" + amigos[i] + "</li>";
        
    }}
    return;   
} 

function sortearAmigo() {
    if (amigos.length > 0) {
        let amigoGenerado = Math.floor(Math.random()*amigos.length);
        let amigoSorteado = amigos[amigoGenerado];
        let sorteado = document.getElementById("resultado");
        sorteado.innerHTML =`El amigo secreto sorteado es: ${amigoSorteado}`;
    } else {
        alert("Por favor, inserte un nombre.");
    }
    return;
}

agregarAmigo();
sortearAmigo();

