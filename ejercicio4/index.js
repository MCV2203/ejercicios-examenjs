const miTexto = document.querySelector(".texto");
const miCopia = document.querySelector(".copia");
const miBoton = document.querySelector(".btn")

miBoton.addEventListener ("click", imagen)

function imagen() {
  miCopia.innerHTML = `<img src="${miTexto.value}">`;
}
