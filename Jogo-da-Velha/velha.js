let casas = document.querySelectorAll(".casa");
let mensagem = document.querySelector("#mensagem")
let btnReiniciar = document.querySelector("#reiniciar")

let jogadorAtual = "X";
let tabuleiro = ["", "", "", "", "", "", "", "", ""];
let jogoAtivo = true;

casas.forEach((casa, indice) => {
    casa.addEventListener("click", () => {

        if (!jogoAtivo) {
            return;
        }

        if (casa.textContent === "") {
            casa.textContent = jogadorAtual;

            tabuleiro[indice] = jogadorAtual; 

            //Verifica a primeira linha (horizontais)
            if (tabuleiro[0] === tabuleiro[1] && tabuleiro[1] === tabuleiro[2] && tabuleiro[0] !== ""){
                jogoAtivo = false;
                alert(`Jogador ${jogadorAtual} venceu!`);
            }
            //Verifica a segunda linha (horizontais)
            if (tabuleiro[3] === tabuleiro[4] && tabuleiro[3] === tabuleiro[5] && tabuleiro[3] !== ""){
                jogoAtivo = false;
                alert(`Jogador ${jogadorAtual} venceu!`);
            }
            //Verifica a terceira linha (horizontais)
            if (tabuleiro[6] === tabuleiro[7] && tabuleiro[6] === tabuleiro[8] && tabuleiro[6] !== ""){
                jogoAtivo = false;
                alert(`Jogador ${jogadorAtual} venceu!`);
            }

            //Verifica a primeira coluna (vertical)
            if (tabuleiro[0] === tabuleiro[3] && tabuleiro[0] === tabuleiro[6] && tabuleiro[0] !== ""){
                jogoAtivo = false;
                alert(`Jogador ${jogadorAtual} venceu!`);
            }
            //Verifica a segunda coluna (vertical)
            if (tabuleiro[1] === tabuleiro[4] && tabuleiro[1] === tabuleiro[7] && tabuleiro[1] !== ""){
                jogoAtivo = false;
                alert(`Jogador ${jogadorAtual} venceu!`);
            }
            //Verifica a terceira coluna (vertical)
            if (tabuleiro[2] === tabuleiro[5] && tabuleiro[2] === tabuleiro[8] && tabuleiro[2] !== ""){
                jogoAtivo = false;
                alert(`Jogador ${jogadorAtual} venceu!`);
            }

            //Verifica a primeira Diagonal
            if (tabuleiro[0] === tabuleiro[4] && tabuleiro[0] === tabuleiro[8] && tabuleiro[0] !== ""){
                jogoAtivo = false;
                alert(`Jogador ${jogadorAtual} venceu!`);
            }
            //Verifica a segunda Diagonal
            if (tabuleiro[2] === tabuleiro[4] && tabuleiro[2] === tabuleiro[6] && tabuleiro[2] !== ""){
                jogoAtivo = false;
                alert(`Jogador ${jogadorAtual} venceu!`);
            }


            if(!jogoAtivo) {
                return;
            }

            //Verifica se deu empate
            if(tabuleiro.every((casa) => casa !== "")) {
                jogoAtivo = false;
                alert("Empate!");
            }

            if (!jogoAtivo) {
                return
            }

            if (jogadorAtual === "X") {
                jogadorAtual = "O";
            } else {
                jogadorAtual = "X";
            }

            mensagem.textContent = `Vez do jogador ${jogadorAtual}`;
        }
    });
}); 


btnReiniciar.addEventListener("click", () => {
    jogoAtivo = true;
    tabuleiro = ["", "", "", "", "", "", "", "", ""];
    casas.forEach((casa) => {
        casa.textContent = "";
    })
    jogadorAtual = "X";
    mensagem.textContent = `Vez do jogador ${jogadorAtual}`;
});

