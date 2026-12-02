let casas = document.querySelectorAll(".casa");
let mensagem = document.querySelector("#mensagem")
let btnReiniciar = document.querySelector("#reiniciar")
let resultado = document.querySelector("#resultado")
let btnNovojogo = document.querySelector("#novoJogo")
let vitoria = document.querySelector(".vitoria")
let btnDoisJogadores = document.querySelector("#btnDoisJogadores")
let btnMaquina = document.querySelector("#btnMaquina")
let modoJogo = null;
let menuJogo = document.querySelector("#menuJogo")
let tabuleiroElemento = document.querySelector("#tabuleiro")
let Jogador1 = document.querySelector(".Jogador1")
let Jogador2 = document.querySelector(".Jogador2")


let jogadorAtual = "X";
let tabuleiro = ["", "", "", "", "", "", "", "", ""];
let jogoAtivo = true;

function escolherModo() {
    btnDoisJogadores.addEventListener("click", () => {
        modoJogo = "doisJogadores";
        menuJogo.style.display = "none";
        areaJogo.style.display = "block";
        Jogador1.textContent = "X - Jogador 1";
        Jogador2.textContent = "O - Jogador 2";
    })

    btnMaquina.addEventListener("click", () => {
        modoJogo = "maquina";
        menuJogo.style.display = "none";
        areaJogo.style.display = "block";
        Jogador1.textContent = `${jogadorAtual} - Você`;
        Jogador2.textContent = "O - Máquina";
    })
}
escolherModo();

casas.forEach((casa, indice) => {
    casa.addEventListener("click", () => {

        if (!jogoAtivo) {
                return;
            }

        if (casa.textContent === "") {
            casa.textContent = jogadorAtual;

            tabuleiro[indice] = jogadorAtual; 
            verificarResultado();

            if (!jogoAtivo) {
                return;
            }

            if (modoJogo === "maquina") {
                jogadorAtual = "O";
                console.log("Modo:", modoJogo);
                jogadaMaquina();
            }else {
                if (jogadorAtual === "X") {
                    jogadorAtual = "O";
                } else {
                    jogadorAtual = "X";
                }
            }

        }
    });
}); 

function verificarResultado() {
    //Verifica a primeira linha (horizontais)
    if (tabuleiro[0] === tabuleiro[1] && tabuleiro[1] === tabuleiro[2] && tabuleiro[0] !== ""){
        jogoAtivo = false;
        resultado.textContent = `Jogador ${jogadorAtual} venceu!`;
        vitoria.style.display = "flex";
        cairConfetes();
    }
    //Verifica a segunda linha (horizontais)
    if (tabuleiro[3] === tabuleiro[4] && tabuleiro[3] === tabuleiro[5] && tabuleiro[3] !== ""){
        jogoAtivo = false;
        resultado.textContent = `Jogador ${jogadorAtual} venceu!`;
        vitoria.style.display = "flex";
        cairConfetes();
    }
    //Verifica a terceira linha (horizontais)
    if (tabuleiro[6] === tabuleiro[7] && tabuleiro[6] === tabuleiro[8] && tabuleiro[6] !== ""){
        jogoAtivo = false;
        resultado.textContent = `Jogador ${jogadorAtual} venceu!`;
        vitoria.style.display = "flex";
        cairConfetes();
    }

    //Verifica a primeira coluna (vertical)
    if (tabuleiro[0] === tabuleiro[3] && tabuleiro[0] === tabuleiro[6] && tabuleiro[0] !== ""){
        jogoAtivo = false;
        resultado.textContent = `Jogador ${jogadorAtual} venceu!`;
        vitoria.style.display = "flex";
        cairConfetes();
    }
    //Verifica a segunda coluna (vertical)
    if (tabuleiro[1] === tabuleiro[4] && tabuleiro[1] === tabuleiro[7] && tabuleiro[1] !== ""){
        jogoAtivo = false;
        resultado.textContent = `Jogador ${jogadorAtual} venceu!`;
        vitoria.style.display = "flex";
        cairConfetes();
    }
    //Verifica a terceira coluna (vertical)
    if (tabuleiro[2] === tabuleiro[5] && tabuleiro[2] === tabuleiro[8] && tabuleiro[2] !== ""){
        jogoAtivo = false;
        resultado.textContent = `Jogador ${jogadorAtual} venceu!`;
        vitoria.style.display = "flex";
        cairConfetes();
    }

    //Verifica a primeira Diagonal
    if (tabuleiro[0] === tabuleiro[4] && tabuleiro[0] === tabuleiro[8] && tabuleiro[0] !== ""){
        jogoAtivo = false;
        resultado.textContent = `Jogador ${jogadorAtual} venceu!`;
        vitoria.style.display = "flex";
        cairConfetes();
    }
    //Verifica a segunda Diagonal
    if (tabuleiro[2] === tabuleiro[4] && tabuleiro[2] === tabuleiro[6] && tabuleiro[2] !== ""){
        jogoAtivo = false;
        resultado.textContent = `Jogador ${jogadorAtual} venceu!`;
        vitoria.style.display = "flex";
        cairConfetes();
    }


    if(!jogoAtivo) {
        return;
    }

    //Verifica se deu empate
    if(tabuleiro.every((casa) => casa !== "")) {
        jogoAtivo = false;
        resultado.textContent = `Deu empate`;
        vitoria.style.display = "flex";
        cairConfetes();
    }
}


btnReiniciar.addEventListener("click", () => {
    reiniciarJogo();
});

btnNovojogo.addEventListener("click", () => {
    reiniciarJogo();
})

function reiniciarJogo() {
    jogoAtivo = true;
    tabuleiro = ["", "", "", "", "", "", "", "", ""];
    casas.forEach((casa) => {
        casa.textContent = "";
    })
    jogadorAtual = "X";
    mensagem.textContent = `Vez do jogador ${jogadorAtual}`;
    vitoria.style.display = "none";
}

function cairConfetes() {
    let areaConfetes = document.querySelector("#confetes");
    let cores = ["#9B8AFB", "#C8BFFF", "#78E6BD", "#D9AA00", "#F5F4FA"];

    for(let i = 0; i < 100; i++) {
        let confete = document.createElement("div")
        confete.classList.add("confete");
        confete.style.left = Math.random() * 100 + "%";
        confete.style.top = Math.random() * 100 + "%";
        confete.style.backgroundColor = cores[Math.floor(Math.random() *5)];
        areaConfetes.appendChild(confete);

        confete.addEventListener("animationend", () => {
            confete.remove();
        })
    }
}


function jogadaMaquina () {
    let casasVazias = Array.from(casas).filter((casa) => {
        return casa.textContent === "";
    })

    let indiceAleatorio = Math.floor(Math.random() * casasVazias.length);
    let casaEscolhida = casasVazias[indiceAleatorio];
    casaEscolhida.textContent = "O";


    let indiceCasa = Array.from(casas).indexOf(casaEscolhida);
    tabuleiro[indiceCasa] = "O";
    verificarResultado();
    if (!jogoAtivo) {
        return;
    }
    jogadorAtual = "X";
    mensagem.textContent = "Sua vez de jogar!";
}
