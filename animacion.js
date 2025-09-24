let llanta1 = document.querySelector(".llantadelantera");
let llanta2 = document.querySelector(".llantatrasera");
let luces = document.querySelector(".luz");
let humo = document.querySelector(".humo");
let fondo = document.querySelector(".contenedor");
let play = document.querySelector(".play");
let animado = false

/* const movimientos = () => {
    if (!animado){
        //activar animacion
    llanta1.classList.add("animar-llantas");
    llanta2.classList.add("animar-llantas");
    luces.classList.add("animar-luz");
    humo.classList.add("animar-humo");
    fondo.classList.add("animar-fondo");
    animado = true
    }else{
        //detener animacion
    llanta1.classList.remove("animar-llantas");
    llanta2.classList.remove("animar-llantas");
    luces.classList.remove("animar-luz");
    humo.classList.remove("animar-humo");
    fondo.classList.remove("animar-fondo");
    animado = false}
} */

play.addEventListener("click", () => {
    if (!animado){
        //activar animacion
    llanta1.classList.add("animar-llantas");
    llanta2.classList.add("animar-llantas");
    luces.classList.add("animar-luz");
    humo.classList.add("animar-humo");
    fondo.classList.add("animar-fondo");
    animado = true
    }else{
        //detener animacion
    llanta1.classList.remove("animar-llantas");
    llanta2.classList.remove("animar-llantas");
    luces.classList.remove("animar-luz");
    humo.classList.remove("animar-humo");
    fondo.classList.remove("animar-fondo");
    animado = false
}
});

/* function movimientos(){
    play.classList.add("desaparecer");
    llanta1.classList.add("animar-llantas");
    llanta2.classList.add("animar-llantas");
    luces.classList.add("animar-luz");
    humo.classList.add("animar-humo");
    fondo.classList.add("animar-fondo");
}  */


