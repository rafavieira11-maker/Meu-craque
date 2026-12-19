# Meu Craque — v1.34

## Botão de aposentadoria
- Adicionado botão **Aposentar-se** logo abaixo da informação de validade do contrato, no painel Clube atual.
- O botão utiliza a função de aposentadoria já existente.
- A regra atual foi preservada: aposentadoria voluntária disponível a partir dos 35 anos; antes disso, o jogo informa o requisito.
- Mantém os dados e a estrutura do save em localStorage.

## Validação
- JavaScript validado com `node --check`.
- Alteração visual ainda precisa ser conferida no navegador.
\n\nVersão 1.34: ajusta a geração de propostas para preservar pelo menos uma opção de clube do país de nacionalidade do jogador, quando houver clube compatível com seu overall. As demais vagas continuam abertas a clubes estrangeiros.\n\nVersão 1.35: classificação visual do overall por faixas: Bronze 56–65, Prata 66–74, Ouro 75–92 e Especial 93–99. A classificação aparece no cartão principal e em registros da carreira. Overalls abaixo de 56 permanecem sem uma faixa EA FC definida.\n
Versão 1.36: imagem compartilhável da carreira agora destaca o maior overall registrado (incluindo o pico salvo no jogador e os overalls do histórico) e lista os prêmios individuais conquistados, separados dos títulos coletivos. A imagem foi ampliada para acomodar essas informações.\n
Versão 1.37: eventos da área Treino agora oferecem duas possibilidades visuais (Positivo e Negativo) e um sorteio animado que alterna o destaque entre elas. Resultado positivo concede +3 a +5 OVR; negativo reduz de 1 a 3 OVR. A probabilidade é de 50% para cada resultado.\n
Versão 1.38: decisões de evolução concentradas no início da temporada, com duas escolhas de vida (treino, família, empresário, finanças e vida fora dos campos), cada uma resolvida por sorteio 50/50. Resultado positivo concede +1 a +3 OVR; negativo reduz de 1 a 3 OVR. Durante a temporada, eventos fora de campo deixam de disparar decisões de overall. Lances de jogo passam a oferecer apenas duas alternativas e sorteio visual 50/50 verde/vermelho; o resultado afeta nota, desempenho, moral e confiança, não o overall diretamente. Limite de lances interativos ampliado de 5 para 8 por temporada.


## Atualizações da v1.44
- Limite de até 4 lances interativos por temporada.
- Banco ampliado de 20 para 50 tipos de lances.
- Um lance não pode se repetir em temporadas consecutivas; também não se repete dentro da mesma temporada.
- Mantido o sorteio 50/50 entre resultado positivo e negativo.


## Atualizações da v1.44
- O resultado do sorteio dos lances fica pausado na tela até o jogador clicar em “Continuar para o próximo lance”.
- Corrigido o avanço automático da simulação antes da leitura do resultado; a simulação só retoma após a confirmação do jogador.


## Atualizações da v1.44
- Probabilidade positiva por categoria de overall: Bronze 50%, Prata 60%, Ouro 70%, Especial 80%.
- A partir dos 33 anos, todas as categorias usam 40% de chance positiva e 60% negativa até a aposentadoria.
- A probabilidade é calculada internamente e não é exibida na interface.
- A mesma regra se aplica às decisões de evolução no início da temporada e aos lances durante as partidas.


## Atualizações da v1.44
- Evolução no início da temporada passou a usar regras por idade:
  - 16–22 anos: 60% positivo (+3 OVR); 40% negativo (0 ou -1 OVR).
  - 23–32 anos: 50% positivo (+2 OVR); 50% negativo (-1 ou -2 OVR).
  - 33 anos até a aposentadoria: 40% positivo (+1 OVR); 60% negativo (-3 OVR).
- Lances durante as partidas mantêm as probabilidades anteriores por categoria de overall até 32 anos (Bronze 50%, Prata 60%, Ouro 70%, Especial 80%) e 40% positivo para todas as categorias a partir dos 33 anos.
- Probabilidades permanecem ocultas na interface.


## Atualizações da v1.44
- Removidas da interface as porcentagens de probabilidade que ainda apareciam nas escolhas de temporada e na animação dos lances.
- Ocultadas também as porcentagens de eventos legados de decisões fora de campo, caso apareçam em saves antigos.
- As probabilidades continuam sendo usadas internamente no cálculo.


## Atualizações da v1.44
- Calendário brasileiro inicia pelo Campeonato Estadual; o Brasileirão começa depois, e Copa do Brasil/competições continentais são distribuídas em janelas que se sobrepõem por data.
- Jogos brasileiros recebem datas próprias no calendário e são ordenados cronologicamente, sem embaralhamento aleatório.
- Libertadores passa a ser limitada a no máximo oito clubes brasileiros, escolhidos entre os clubes da Série A por prestígio/força cadastrados.
- Adversários brasileiros da Libertadores também são filtrados para esse grupo; clubes de divisões inferiores, como ASA quando cadastrado na Série D, não entram na competição.
- Para países estrangeiros, os adversários continentais são filtrados para clubes de primeira divisão conforme a liga cadastrada.
- Não foi criada Copa Estadual.

\n## Atualizações da v1.45 — Loja e investimentos de carreira
- Adicionada loja de investimentos no início de cada temporada, após a decisão de planejamento.
- São apresentadas duas oportunidades aleatórias por temporada; o jogador pode comprar no máximo uma ou optar por não comprar.
- Cada compra desconta imediatamente o valor do saldo fictício, impede saldo negativo e concede o benefício indicado.
- Catálogo com 40 investimentos: academia e equipamentos, preparação física, treinadores especializados, tecnologia esportiva, cursos, recuperação, projetos sociais e doações.
- Os benefícios incluem aumentos permanentes de atributos e bônus diretos de overall.
- Um item comprado é bloqueado para o restante da carreira; itens não comprados podem voltar em temporadas futuras.
- O histórico de compras registra temporada, item, preço e benefício.
- Compatibilidade com saves anteriores: os campos novos são inicializados sem apagar o dinheiro ou o progresso já salvo.
- O saldo continua recebendo salário anual, bônus por jogos/gols e luvas conforme as regras anteriores.
\n## Validação
- JavaScript validado com `node --check`.
- A interface ainda precisa de conferência visual e de fluxo no navegador.


## Correção v1.45 — bônus de overall por compras
- Todas as compras concedem bônus diretamente no OVR; não há mais bônus isolados de atributo.
- O sistema distribui automaticamente o ganho entre os atributos ponderados pela posição, de modo que o aumento fique refletido nos atributos e no cálculo do overall.
- O OVR não depende de um modificador oculto para representar compras: o ganho fica registrado nos atributos do jogador.


## Atualizações da v1.46 — painel da temporada
- Removida a seção de últimas partidas do painel da temporada.
- Removido o botão de jogar partida individualmente (Jogar próxima partida).
- Mantida a simulação da temporada completa, o progresso do calendário e o encerramento da temporada.

\n## v1.48 — correção de inicialização e painel/PWA
- Reconstruída a versão usando a estrutura HTML original da v1.46, preservando os componentes e IDs esperados pelo JavaScript da carreira.
- Painéis de temporada, atributos, histórico e mercado permanecem visíveis juntos via CSS, sem reestruturar o DOM funcional nem alterar o fluxo de criação da carreira.
- Layout responsivo clean e recursos PWA mantidos.
- Cache do service worker atualizado para v1.48.
- Requer publicação em HTTPS para instalação PWA.

\n## v1.49 — correção do erro ao iniciar carreira
- Corrigida a exceção em `render()` que tentava acessar `playBtn`, elemento removido do HTML desde a retirada do modo jogo a jogo.
- Removida também a atualização do painel `matchList`, que não existe mais desde a retirada de Últimas partidas.
- Incluída a meta tag `mobile-web-app-capable` solicitada pelos navegadores Chromium.
- Cache do service worker atualizado para v1.49 para evitar servir arquivos antigos após a publicação.
- O aviso de instalação adiada do Chrome é esperado quando o evento é interceptado para exibir um botão de instalação próprio; a solicitação é feita ao tocar nesse botão.


## Atualização v1.55 — preços dos investimentos
- Investimentos de +1 a +2 OVR custam 50% do patrimônio disponível do atleta.
- Investimentos de +3 a +5 OVR custam 80% do patrimônio disponível do atleta.
- O preço é calculado ao abrir a loja e descontado do saldo ao comprar; o histórico registra o valor efetivamente pago e a proporção aplicada.


## Atualização v1.56 — tabela progressiva de investimentos

Os investimentos custam uma porcentagem progressiva do patrimônio, conforme o ganho de OVR: +1 = 30%, +2 = 42,5%, +3 = 55%, +4 = 67,5% e +5 = 80%. A tabela é exibida na janela de investimentos.


## v1.58 — custos da carreira
- Extrato financeiro ao encerrar cada temporada, com receitas salariais, despesas anuais e saldo líquido.
- Despesas calculadas sobre o salário: 25% em clubes da América do Sul e 20% nos demais continentes.
- Distribuição do orçamento de despesas: moradia (30%), alimentação (15%), transporte (15%), saúde/preparação física (10%), assessoria/contador (10%), família (10%), segurança (5%) e lazer/viagens (5%).
- O saldo líquido da temporada é lançado no patrimônio do jogador.
- Sem clube: não há salário; as despesas mensais usam o último salário como referência, com taxa de 15% nos três primeiros meses e 10% a partir do quarto mês.
- Os registros financeiros ficam salvos no mesmo progresso do navegador (localStorage).


## Imagens de taças e prêmios (v1.63)

As miniaturas fotográficas são carregadas de Wikimedia Commons e exibem link individual para a página de origem/licença no próprio app. Fontes: Libertadores (Alexandre M. B. Berwanger, CC0), Brasileirão (Phill ad, CC BY 4.0), Copa do Brasil (Lucs1994, CC BY-SA 4.0), Recopa Sul-Americana (Alexandre M. B. Berwanger, CC0), Champions League (David Flores, CC BY 2.0), Copa América (Hazaña17, CC BY-SA 3.0 para a fotografia; a taça histórica é domínio público), Euro (Presidência da República/Quirinale, com atribuição), Copa Ouro (SanMarinoNT, CC BY-SA 4.0), Copa do Mundo (Djuradj Vujcic, CC BY 2.0), Bola de Ouro ilustrada (Pierdisilvestre7, CC0) e Prêmio Puskás (Tkotw12, CC BY-SA 4.0).

Competições sem imagem específica verificada mantêm a miniatura neutra; não são rotuladas com uma taça de outra competição.
