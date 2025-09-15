function jogar(){
const jogador= document.getElementById("jogador").value;

const numero= Math.floor(Math.random()* 61);

let computador;

if(numero <=20){
    computador="pedra";
}else if(numero <=40){
    computador="papel";
}else{
    computador="tesoura";
}
let resultado= "";
if ((jogador === "pedra" && computador === "papel")||
    (jogador === "papel" && computador === "tesoura")||
    (jogador === "tesoura" && computador=== "pedra")){
        resultado= "computador Venceu!";
    }else if (jogador === computador){
        resultado= "Empate!";
    }else{
        resultado= "Você Venceu";
    }

    console.log(computador);
    document.getElementById("resultado").innerHTML= `Computador Escolheu: ${computador} <br> <br>${resultado}`;
}
function sair(){
    sessionStorage.clear;
    localStorage.clear;

    window.history.back;
}
