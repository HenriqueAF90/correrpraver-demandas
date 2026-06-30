# Especificacoes do Site de Abertura de Demandas

## 1. Objetivo
Criar um site estatico para abertura de demandas de caminhada ou corrida, com foco total em acessibilidade, simplicidade de uso e suporte a usuarios com baixa visao e cegos.

O site deve permitir que a pessoa usuaria acesse e preencha o formulario tanto em computador quanto em celular, sem depender de interacoes complexas ou elementos visualmente confusos.
As especificacoes abaixo representam o escopo definido para iniciar o desenvolvimento do projeto.

## 2. Publico-alvo
- Pessoas que precisam abrir demandas de caminhada.
- Pessoas que precisam abrir demandas de corrida.
- Usuarios com baixa visao.
- Usuarios cegos que utilizam leitores de tela.
- Usuarios que acessam pelo celular ou pelo computador.

## 3. Principios do projeto
- Acessibilidade como prioridade maxima.
- Interface simples, limpa e direta.
- Navegacao previsivel.
- Texto claro e objetivo.
- Boa usabilidade em tela pequena e grande.
- Reducao de barreiras para uso com teclado e leitor de tela.

## 4. Requisitos de acessibilidade
O site deve ser construindo para funcionar bem com leitores de tela e com uso apenas do teclado.

### 4.1 Leitores de tela
- Todos os campos, botoes e regioes importantes devem ter labels claros.
- A ordem de leitura deve seguir uma sequencia logica.
- Mensagens de erro e confirmacao devem ser anunciaveis por leitor de tela.
- Elementos decorativos nao devem poluir a leitura.
- Titulo da pagina e titulos internos devem descrever bem a tela atual.

### 4.2 Teclado
- Toda a interface deve ser navegavel por teclado.
- O foco visivel deve ser evidente.
- A ordem de tabulacao deve ser natural.
- Nenhuma acao essencial deve depender apenas do mouse.

### 4.3 Contraste e legibilidade
- As cores devem ter contraste adequado.
- O texto deve permanecer legivel em todos os modos visuais.
- Nao usar informacao transmitida apenas por cor.

### 4.4 Estrutura semantica
- Usar elementos HTML semanticos sempre que possivel.
- Formularios devem ter rotulos associados corretamente.
- Titulos devem seguir hierarquia consistente.

## 5. Funcionalidades essenciais
O site tera apenas uma pagina, o que deve simplificar a navegacao e reduzir a friccao para quem usa leitor de tela, teclado ou celular.

Nesta fase, a pagina unica deve contemplar:
- Formulario de abertura de demanda.
- Mensagens de orientacao para preenchimento.
- Validacao basica dos campos.
- Exibicao de erros de forma clara e acessivel.
- Opcao de modo escuro.
- Opcao de aumento de fonte.
- Layout adaptavel para computador e celular.

### 5.1 Campos do formulario
- Nome do guiado.
- Modalidade.
- Distancia.
- Ritmo (pace).
- Data.
- Local.
- Marcacao de demanda fixa, para liberar os campos condicionais.
- Frequencia, caso seja demanda fixa.
- Disponibilidade, caso seja demanda fixa.

### 5.2 Campo de resumo gerado
A pagina tambem deve ter uma area onde a pessoa possa ler o texto final gerado a partir dos campos preenchidos.

Exemplo de formato:
- Nome do guiado: Joao
- Modalidade: Corrida
- Distancia: 5km
- Ritmo (pace): 5
- Data: 16/08/2026
- Local: Parque Municipal
- Frequencia, caso seja demanda fixa: Sabados
- Disponibilidade, caso seja demanda fixa: Manha

Esse resumo deve ser apresentado de forma clara e acessivel para que a pessoa confirme o conteudo antes de copiar ou enviar.

### 5.3 Acoes do resumo
- Botao para copiar todo o texto gerado.
- Botao com desenho de seta para enviar o texto para o WhatsApp.

O comportamento esperado do botao de WhatsApp e:
- Ao clicar, o WhatsApp deve abrir com a mensagem ja preparada para envio.
- A mensagem deve ser montada a partir do texto gerado no formulario.
- O fluxo deve ser o mais fluido possivel, reduzindo passos intermediarios.
- O botao deve deixar claro que ele abre o WhatsApp com a mensagem pronta, nao que faz o envio automatico.

## 6. Personalizacoes de visual
### 6.1 Modo escuro
- O usuario deve poder alternar entre modo claro e modo escuro.
- A escolha deve preservar boa leitura e contraste.
- O site nao deve ficar dependente apenas de um tema.

### 6.2 Aumento de fonte
- O usuario deve poder aumentar o tamanho da fonte.
- O aumento deve afetar texto principal, labels, instrucoes e mensagens.
- A interface nao deve quebrar quando a fonte aumentar.

## 7. Requisitos responsivos
- O site deve funcionar bem em telas pequenas, medias e grandes.
- Elementos devem se reorganizar de forma adequada no celular.
- Botões e campos devem ter area de toque confortavel.
- Nao deve haver necessidade de zoom manual para usar o formulario.

## 8. Diretrizes de usabilidade
- Linguagem simples e direta.
- Poucos passos para concluir a abertura da demanda.
- Campos organizados por ordem natural de preenchimento.
- Feedback imediato quando algo estiver incorreto.
- Nomes de botoes e instrucoes devem deixar claro o proximo passo.

## 9. Requisitos tecnicos esperados
- Site estatico.
- Estrutura preparada para evoluir.
- Codigo organizado para facilitar manutencao.
- Componentes e estilos consistentes.
- Base pronta para incluir os campos do formulario e as regras futuras.

## 10. Escopo desta fase
Nesta primeira etapa, o que foi entendido e registrado e:
- Definir o objetivo do site.
- Definir o publico-alvo.
- Estabelecer requisitos de acessibilidade.
- Estabelecer suporte a modo escuro.
- Estabelecer suporte a aumento de fonte.
- Garantir responsividade para desktop e celular.
- Preparar a base para os campos e funcionalidades do formulario.

## 11. Fora do escopo por enquanto
Ainda nao estao definidos nesta etapa:
- Como sera o fluxo completo de envio.
- Se havera integracao com banco de dados ou API.
- Se havera autenticao, login ou perfil de usuario.
- Regras especificas de negocio para caminhadas e corridas.

## 12. Diretriz de evolucao futura
O escopo atual esta considerado fechado para o inicio do desenvolvimento.

Se surgirem novas possibilidades de melhoria, elas poderao ser adicionadas depois por voce diretamente nesta especificacao, sem alterar a base ja acordada neste momento.

## 13. Proximidade com o desenvolvimento
Com as decisoes acima consolidadas, o projeto esta pronto para seguir para a implementacao da interface, dos campos do formulario e das funcionalidades definidas.

## 14. Observacao final
Este documento registra a especificacao atual do projeto e servira como referencia durante o desenvolvimento.
