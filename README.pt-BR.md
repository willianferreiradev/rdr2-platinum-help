# RDR2 Platinum Help

[English](README.md) · **Português do Brasil**

[Abrir o guia](https://willianferreiradev.github.io/rdr2-platinum-help/)

Guia não oficial de Red Dead Redemption 2 que você pode instalar como aplicativo. Escolha quais missões repetir, acompanhe as **70 medalhas de ouro** do troféu Corrida do Ouro e marque os animais no compêndio.

Acompanhe os requisitos de O Melhor do Oeste, abra as categorias do compêndio e use listas separadas para as plantas do compêndio e do Herbalista 9. Mapas e fotos ajudam a encontrar túmulos e propriedades.

**O backup JSON de progresso inclui apenas medalhas de ouro e registros de animais.** As demais listas e contadores ficam no navegador atual.

## Escolha a próxima missão

1. Busque a missão pelo título em português ou inglês.
2. Confira os requisitos para o ouro e use os filtros para escolher qual missão repetir.
3. Depois de jogar, marque a medalha conquistada.

**Seu progresso fica salvo no navegador.** Antes de limpar os dados do site ou trocar de aparelho, abra **Meu progresso** e escolha **Exportar JSON**. No navegador de destino, use **Importar JSON** para restaurar as marcações.

## Como rodar localmente

Use Node.js 24 e npm. Na pasta do projeto, execute

```sh
npm ci
npm start
```

Abra [localhost:4287](http://localhost:4287/).

| Comando | Função |
| --- | --- |
| `npm test` | Executa os testes uma vez |
| `npm run build:pages` | Prepara o aplicativo Angular para o GitHub Pages em `/rdr2-platinum-help/` |
| `npm run ci` | Verifica a formatação, executa os testes e gera a versão para o Pages |

## Licença e créditos

O código-fonte original está disponível sob a [licença ISC](LICENSE). Bibliotecas, fontes, imagens e materiais do jogo de terceiros mantêm seus respectivos direitos e licenças.

Este projeto de fãs é independente da Rockstar Games e da Take-Two Interactive.
