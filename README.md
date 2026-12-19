# Meu Craque — v1.31

## Compartilhamento do fim de carreira
- Novo botão para gerar um card PNG da carreira encerrada.
- O card inclui jogos, gols, assistências, títulos, estatísticas da seleção e trajetória pelos principais clubes.
- Usa compartilhamento nativo de arquivos quando o navegador oferece suporte; caso contrário, baixa o PNG para compartilhamento manual.

## Mercado e contratos
- Valor de mercado considera overall, idade, potencial, força/reputação do clube, forma e duração restante do contrato.
- Salários mensais consideram qualidade do jogador, idade, potencial, desempenho e capacidade econômica aproximada do clube.
- Salários e valores variam entre clubes pequenos, médios e grandes, evitando uma fórmula única baseada apenas no overall.
- Valores são estimativas internas do simulador em reais, não cotações reais ou dados oficiais de transferências.

## Compatibilidade
- Mantém a estrutura de save em localStorage.
- Atualize os arquivos no mesmo endereço para preservar a carreira existente.
- `rulesVersion` atualizado para 31.

## Validação
- JavaScript validado com `node --check`.
- Compartilhamento por imagem depende do suporte do navegador; em navegadores sem Web Share de arquivos, o PNG é baixado.
- Não foi realizado teste completo de gameplay em navegador.
