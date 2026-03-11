//Mapeamento dos componentes de tela
const mosca = document.querySelector("#rato");
const tempo = document.querySelector("#tempo");
const acertos = document.querySelector("#acertos");
const root = document.documentElement;

//variaveis de inicio

var qtdacertos = 0, velocidade = 300
var minutos = 2, segundos = 0
var min = 5, max = 95

//Evento de clique na mosca]
rato.addEventListener("click", () => {
    qtdacertos++
    acertos.innerHTML = qtdacertos;
    velocidade-= 50

    clearInterval(movimento)

    root.style.setProperty("--velocidade" ,  velocidade/1000 + "s")
    movimento = setInterval(moveRato, velocidade)
})

function moveRato() {
    let vertical = Math.floor(Math.random() *  (max - min  + 1) ) + min
    let horizontal = Math.floor(Math.random() *  (max - min  + 1) ) + min

    root.style.setProperty("--vertical", vertical + "%")
    root.style.setProperty("--horizontal", horizontal + "%")

    console.log("Y = " + vertical)
    console.log("X = " + horizontal)
    console.log("velocidade = " + velocidade)
}


var movimento = setInterval(moveRato, velocidade)
