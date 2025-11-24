# Conversor de Moedas

Um conversor de moedas simples e intuitivo que utiliza a API de câmbio em tempo real para conversão de valores entre diferentes moedas.

## Funcionalidades

- Conversão em tempo real entre diferentes moedas
- Interface simples e fácil de usar
- Exibição da taxa de câmbio atual
- Validação de entrada (valores maiores que zero, moedas diferentes)
- Tratamento robusto de erros

## Requisitos

- Navegador moderno com suporte a JavaScript ES6+
- Conexão com a internet (para consultar as taxas de câmbio)

## Como usar

1. Abra o arquivo `index.html` no seu navegador.
2. Insira o valor que deseja converter no campo de entrada.
3. Selecione a moeda de origem e a moeda de destino.
4. Clique no botão "Converter".
5. O resultado será exibido junto com a taxa de câmbio utilizada.

## API Utilizada

Este projeto utiliza a [Awesome API](https://awesome-api.com.br) para obter as taxas de câmbio em tempo real.

- Endpoint: `https://economia.awesomeapi.com.br/last/{origem}-{destino}`
- Sem necessidade de autenticação
- Requisições ilimitadas (com limite de taxa para uso comercial)

## Exemplos de Uso

- Converter USD para BRL
- Converter EUR para USD
- Converter GBP para BRL

## Melhorias Futuras

- [ ] Adicionar mais moedas
- [ ] Salvar conversões no histórico
- [ ] Modo escuro
- [ ] Suporte a mobile

## Licença

Este projeto está disponível sob a licença MIT.

## 👨‍💻 Autor
  Daniel parnaiba ferreira
  Danielpf30

---

**Nota:** As taxas de câmbio são atualizadas em tempo real. Os valores podem variar dependendo da disponibilidade da API.
