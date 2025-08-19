    var numeroSecreto = Math.floor(Math.random() * 21) + 1;
    var numeroAleatorio;

    function verificarNumero(){
    while(numeroAleatorio != numeroSecreto){
    numeroAleatorio = parseInt(window.prompt("Digite um número entre 1 e 20:"));    
        if(numeroAleatorio < numeroSecreto){
        console.log("O número é menor que o número secreto.");
    } else if(numeroAleatorio > numeroSecreto){
        console.log("O número é maior que o número secreto.");
    } else if(numeroAleatorio === numeroSecreto){
        console.log("Parabéns! Você acertou o número secreto.");
    } else{
        console.log("Número inválido. Tente novamente.");
    }
    }   
    console.log("Fim do jogo! O número secreto era: " + numeroSecreto);
    }
    
    verificarNumero();