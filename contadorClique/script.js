let botao = document.querySelector("button");
let textodecontagem = document.querySelector("p");
const numeroLimite = 10;
let cont = 0;

botao.addEventListener("click", function(){
    if(cont < numeroLimite){
        cont++
        textodecontagem.textContent = cont;
        botao.textContent = "o botão foi clicado"

        if(cont >= 5){
            botao.textContent = "o botão ja foi clicado macaco!"

        }
    } else{
        alert("clicou de mais macaco!")
        window.location.href = "https://www.reddit.com/r/ape/comments/17uzjrs/big_monke_flips_you_off_what_u_do/?tl=pt-pt&utm_source=share&utm_medium=web3x&utm_name=web3xcss&utm_term=1&utm_content=share_button";
        
    }
}
)