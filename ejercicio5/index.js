const miGorro = document.querySelector(".gorro")

const miCamisa = document.querySelector(".camiseta")

const miPantalon = document.querySelector(".pantalon")

const miRopa1 = document.querySelector(".ropa1")

const miRopa2 = document.querySelector(".ropa2")

const miRopa3 = document.querySelector(".ropa3")

const miGorra = document.querySelector(".gorra")

addEventListener("change", real);

function real() {
  miGorro.innerHTML = miRopa1.value;
  miCamisa.innerHTML = miRopa2.value;
  miPantalon.innerHTML = miRopa3.value;
}