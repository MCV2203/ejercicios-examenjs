const miTexto = document.querySelector(".texto");
const miCopia = document.querySelector(".copia");

addEventListener("input", real);

function real() {
  miCopia.innerHTML = miTexto.value;
}
