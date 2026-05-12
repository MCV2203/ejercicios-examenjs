console.log("Hola")

const infor = document.querySelector("#info")
const imagen = document.querySelector("#imagen")
const caracter = document.querySelector("#caract")
const selector = document.querySelector("#miSelector");

let miDiv = document.querySelector("#miDiv")

infor.addEventListener ("click", informacion)
imagen.addEventListener ("click", img)
caracter.addEventListener ("click", caracteristicas)

let info = [
    {
        informa: "Silver Chariot es uno de los Stands ...",

        image: '<img src="https://static.jojowiki.com/images/thumb/9/96/latest/20260411224921/Silver_Chariot_VA_Infobox_Anime.png/400px-Silver_Chariot_VA_Infobox_Anime.png">',

        caracter: "Velocidad y Precisión: Su mayor fuerte es la rapidez. Es capaz de lanzar estocadas tan veloces que el ojo humano no puede seguirlas, permitiéndole incluso interceptar balas o crear ilusiones"
},
{
        informa: "The World es uno de los Stands ...",

        image: '<img src="https://static.wikia.nocookie.net/jojo/images/3/35/The_World.png/revision/latest?cb=20160622195424&path-prefix=es">',
        
        caracter: "Velocidad y Precisión: Su mayor fuerte es la rapidez. Es capaz de lanzar estocadas tan veloces que el ojo humano no puede seguirlas, permitiéndole incluso interceptar balas o crear ilusiones"
},
{
        informa: "Purple Haze es uno de los Stands ...",

        image: '<img src="https://static.wikia.nocookie.net/jjba/images/7/78/Purple_Haze_Anime.png/revision/latest?cb=20181205015311">',
        
        caracter: "Velocidad y Precisión: Su mayor fuerte es la rapidez. Es capaz de lanzar estocadas tan veloces que el ojo humano no puede seguirlas, permitiéndole incluso interceptar balas o crear ilusiones"
},
{
        informa: "Moddie Jazz es uno de los Stands ...",

        image: '<img src="https://static.jojowiki.com/images/thumb/9/91/latest/20220916205647/Moody_Blues_Infobox_Anime.png/400px-Moody_Blues_Infobox_Anime.png">',
        
        caracter: "Velocidad y Precisión: Su mayor fuerte es la rapidez. Es capaz de lanzar estocadas tan veloces que el ojo humano no puede seguirlas, permitiéndole incluso interceptar balas o crear ilusiones"
}
]

function img() {
    let indice = selector.value;
    miDiv.innerHTML = info[indice].image;
}

function caracteristicas() {
    let indice = selector.value;
    miDiv.innerHTML = info[indice].caracter;
}

function informacion() {
    let indice = selector.value; 
    miDiv.innerHTML = info[indice].informa; 
}