console.log("Hola");

const miNombre = document.querySelector(".name");

const miContraseña = document.querySelector(".psw");

const miBoton = document.querySelector(".btn");

const miDiv = document.querySelector(".contenedor");

miBoton.addEventListener("click", boton);

function boton() {
  console.log(miNombre.value);
  console.log(miContraseña.value);

  alert("Hola " + miNombre.value + ", tu contraseña es " + miContraseña.value);

  miDiv.innerHTML = "Hola " + miNombre.value + " tu contrseña es " + miContraseña.value;
}
