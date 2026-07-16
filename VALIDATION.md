# Relatório de validação — primeira versão

- [x] Todos os arquivos locais referenciados existem.
- [x] JavaScript validado com `node --check`.
- [x] HTML analisado: um único H1 e estrutura semântica confirmada.
- [x] Renderização testada em Chromium headless com os assets locais incorporados.
- [x] Sem erros de console ou JavaScript no carregamento.
- [x] Layout capturado em desktop 1440 px e mobile 390 px.
- [x] Menu mobile abre, fecha e libera a rolagem.
- [x] Formulário impede envio incompleto.
- [x] Formulário gera URL de WhatsApp com os dados preenchidos.
- [x] Links telefônicos, e-mail, mapa e WhatsApp configurados.
- [x] Respeito a `prefers-reduced-motion`.

## Observação do ambiente de teste

A política do navegador deste ambiente bloqueia navegação direta para `localhost` e `file://`. Por isso, a validação visual foi executada em Chromium com o HTML, CSS, JavaScript e SVGs locais incorporados em memória. As referências relativas também foram verificadas separadamente e nenhuma está ausente.
