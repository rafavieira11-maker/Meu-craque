# Meu Craque — v1.29

## Correções do calendário e dos adversários

- Jogos de liga nacional passam a buscar adversários da mesma divisão do clube.
- No Brasileirão, a divisão é identificada pela Série A, B, C ou D.
- Copas nacionais podem cruzar clubes de divisões diferentes do mesmo país.
- Competições continentais buscam adversários da mesma confederação.
- Campeonatos estaduais brasileiros priorizam clubes do mesmo estado.
- Os adversários são embaralhados e percorridos antes de repetir.
- Se uma competição não tiver adversários cadastrados, o jogo registra aviso no console em vez de criar um confronto inválido.

## Limitação desta versão

Esta versão corrige a lógica de seleção dos adversários usando os clubes que já existem no banco. Ela ainda não representa um cadastro completo e oficialmente conferido de todos os participantes de todas as divisões europeias. A expansão integral dos elencos por temporada precisa ser feita como uma etapa de dados separada, para evitar incluir clubes incorretos ou duplicados.

## Publicação

Envie `index.html`, `script.js` e `style.css` para a raiz do repositório do GitHub Pages. Para preservar o save, publique no mesmo endereço e use o mesmo navegador.
