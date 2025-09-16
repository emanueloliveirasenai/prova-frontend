function formAvaliativo(){
    let visor = document.getElementById('visor');
    let numVetor = parseInt(document.getElementById('numint').value);
    let armaz = [];
    let i;
    let acumulador = 0;
    let media = 0;

    if(numVetor == ""){
        alert("Preencha o campo Número:");
        document.getElementById('numint').focus();
        return false;
    }

    for(i = 0; i < numVetor ; i++){
        armaz[i] = parseInt(prompt("Insira o " + (i+1) + " número:"));
        acumulador = acumulador + armaz[i];
    }

    media = acumulador / numVetor;

    visor.innerText = 
    "Soma dos números inseridos: " + acumulador + "\n" +
    "Total de números inseridos: " + numVetor + "\n" + 
    "A média dos números inseridos é: " + media;

    let matriz = [];
    let linha = 2;
    let coluna = 2;

    for(i = 0; i < linha; i++){
        matriz[i] = [];
        for(c = 0; c < coluna; c++){

        }
    }


    return false;
}
// Professor, peço perdão pelo site incompleto, mas tem conteúdo que não vi ainda, que não estou adepto a fazer, e pra ajudar a pressão do tempo de prova 
//está prejudicando minha concentração.