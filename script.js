// esse comando garante que o script so seja execultato depois q o html for carregado
document.addEventListener('DOMContentLoaded', () => {
    const valorInput = document.getElementById('valor');
    const moedaOrigem = document.getElementById('MoedaOrigem');
    const moedaDestino = document.getElementById('MoedaDestino');
    const botaoConverter = document.querySelector('.btn-converter');
    const resultadoDiv = document.getElementById('resultado');
    const resultadoFinal = document.getElementById('conversao');
    const taxaSpan = document.querySelector('.taxa-span');

    // adiciona um 'ouvinte de evento' ao botao
    botaoConverter.addEventListener('click', Converter);

    async function Converter() {
        const valor = parseFloat(valorInput.value);
        // normaliza para maiúsculas para corresponder às chaves retornadas pela API
        const origem = moedaOrigem.value.toUpperCase();
        const destino = moedaDestino.value.toUpperCase();

        if (isNaN(valor) || valor <= 0) {
            resultadoDiv.value = 'Por favor, insira um valor maior que zero!!';
            return;
        }

        if (origem === destino) {
            resultadoDiv.value = 'Por favor, selecione moedas diferentes!!';
            return;
        }

        // URL da API de conversão de moedas
        const url = `https://economia.awesomeapi.com.br/last/${origem}-${destino}`;

        try {
            const resposta = await fetch(url);

            if (!resposta.ok) {
                // mensagens mais específicas para status comuns
                if (resposta.status === 404) {
                    resultadoDiv.value = 'Par de moedas não encontrado (404).';
                } else if (resposta.status >= 500) {
                    resultadoDiv.value = 'Erro no servidor. Tente novamente mais tarde.';
                } else {
                    resultadoDiv.value = `Erro na requisição: ${resposta.status} ${resposta.statusText}`;
                }
                return;
            }

            const dados = await resposta.json();
            const tipoDaMoeda = `${origem}${destino}`.toUpperCase();

            // checa se a resposta contém o par esperado
            if (!dados || !dados[tipoDaMoeda]) {
                resultadoDiv.value = 'Par de moedas não encontrado na resposta da API.';
                return;
            }

            const taxa = parseFloat(dados[tipoDaMoeda].bid);
            if (isNaN(taxa)) {
                resultadoDiv.value = 'Taxa inválida recebida da API.';
                return;
            }

            // calcula o valor convertido
            const valorConvertido = valor * taxa;

            resultadoDiv.value = `${valor.toFixed(2)} ${origem} = ${valorConvertido.toFixed(2)} ${destino}`;
            taxaSpan.textContent = `Taxa: 1 ${origem} = ${taxa.toFixed(4)} ${destino}`;
           
        }
        catch (error) {
            resultadoDiv.value = 'Erro ao buscar a taxa de câmbio. Tente novamente mais tarde.';
            console.error('Erro:', error);
        }
    }
});