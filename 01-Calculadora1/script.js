// 1. Variável para guardar a operação escolhida
let operacaoSelecionada = ''; 

const botoesOp = document.querySelectorAll('.btn-op');
const btnCalcular = document.querySelector('.btn-primary');
const num1 = document.querySelector('#num1');
const num2 = document.querySelector('#num2');
const resultadoTexto = document.querySelector('#result');

// 2. Evento para selecionar a operação
botoesOp.forEach(botao => {
    botao.addEventListener('click', (event) => {
        // Guarda o ID do botão clicado (ex: 'soma', 'subtrai')
        operacaoSelecionada = event.target.id;
        
        // Dica: Você pode usar o CSS que conversamos para destacar o botão
        console.log("Operação guardada:", operacaoSelecionada);
    });
});

btnCalcular.addEventListener('click', () => {

    let n1 = parseFloat(num1.value)
    let n2 = parseFloat(num2.value)

    if (operacaoSelecionada === 'soma'){
        document.getElementById('result').innerHTML = n1 + n2
    }else if (operacaoSelecionada === 'menos'){
        document.getElementById('result').innerHTML = n1 - n2
    }else if (operacaoSelecionada === 'dividi'){
        document.getElementById('result').innerHTML = (n1 / n2)
    }else if(operacaoSelecionada === 'multi'){
        document.getElementById('result').innerHTML = (n1 * n2)
    }else {
        alert("Por favor, selecione uma operação primeiro!");
        return;
    }

})

