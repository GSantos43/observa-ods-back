# ObservaODS — contexto e regras de negócio

> Documento não técnico para orientar pessoas e inteligências artificiais sobre o funcionamento do ObservaODS.
>
> Revisão de referência: 15 de agosto de 2026.

## 1. Como usar este documento

Este documento descreve o significado das informações, as responsabilidades dos participantes, o fluxo editorial e as restrições que devem ser preservadas ao interpretar, operar ou evoluir o ObservaODS.

Ele foi produzido a partir da documentação institucional, do fluxo de trabalho descrito para o comitê e do comportamento atualmente existente no sistema. Quando uma intenção descrita na documentação ainda não é garantida pelo sistema, a diferença é indicada na seção **Limites e divergências conhecidas**.

Para uma IA, as regras deste documento devem ser tratadas como contexto de domínio, e não como autorização para inventar dados, alterar critérios públicos ou tomar decisões editoriais no lugar do comitê.

## 2. O ObservaODS em uma frase

O ObservaODS é o observatório municipal que organiza e publica informações sobre o desenvolvimento sustentável de Vitória da Conquista, conectando objetivos, metas locais, indicadores, valores históricos, fontes verificáveis e ações municipais.

## 3. Problema que o sistema resolve

As informações sobre o município podem estar dispersas entre secretarias, planilhas, relatórios, bases públicas, portais e notícias. Essa fragmentação dificulta:

- compreender a situação do município de forma integrada;
- comparar resultados ao longo do tempo;
- relacionar prioridades, ações públicas e indicadores;
- identificar lacunas de informação;
- verificar a origem de cada número;
- prestar contas e apoiar a participação social.

O ObservaODS cria uma referência comum para organizar esses materiais e apresentá-los sob a perspectiva dos Objetivos de Desenvolvimento Sustentável.

## 4. Escopo do observatório

O sistema acompanha 18 objetivos:

- os 17 Objetivos de Desenvolvimento Sustentável da Agenda 2030 da ONU;
- um 18º objetivo complementar, definido localmente pelo ObservaODS para representar identidade e prioridades municipais, atualmente voltado à igualdade étnico-racial.

Os ODS oferecem a estrutura temática, mas a leitura deve ser municipal. Diagnósticos, objetivos municipais, metas, indicadores e ações devem explicar a realidade de Vitória da Conquista, e não apenas reproduzir textos globais.

O ObservaODS é:

- um organizador de dados e evidências;
- um instrumento de monitoramento e transparência;
- uma memória das séries históricas municipais;
- um apoio à priorização, ao planejamento e ao controle social;
- um fluxo permanente de governança de dados.

O ObservaODS não é:

- uma prova automática de que uma ação causou determinado resultado;
- um substituto para a análise técnica das secretarias e do comitê;
- uma autorização para divulgar dados pessoais, sensíveis ou sigilosos;
- um repositório em que números podem ser publicados sem fonte, período e território;
- um mecanismo de aprovação externa pelas secretarias.

## 5. Participantes e responsabilidades

### 5.1 Comitê de acompanhamento

O comitê é o responsável operacional e editorial pelo observatório. Cabe a seus integrantes autorizados:

- receber dados e evidências das secretarias;
- conferir se os materiais estão completos e compreensíveis;
- localizar ou criar os cadastros necessários;
- relacionar cada informação ao ODS, à meta, ao indicador, à fonte e à secretaria adequados;
- manter registros incompletos como rascunho ou em revisão;
- publicar conteúdos aptos para divulgação;
- conferir o resultado no portal público;
- registrar pendências e solicitar complementações;
- sincronizar e interpretar o semáforo dos ODS;
- analisar notícias e decidir se representam ações municipais relevantes;
- preservar clareza, rastreabilidade e proteção de dados.

No fluxo atual, não há uma etapa separada de aprovação por outro órgão. A revisão é uma conferência interna realizada pelo próprio comitê.

### 5.2 Secretarias municipais

As secretarias são responsáveis pelas políticas e pela produção ou fornecimento das informações de suas áreas. Elas devem entregar ao comitê, conforme o caso:

- valores e períodos de referência;
- unidade de medida;
- metodologia;
- fonte ou base de origem;
- documentos, planilhas, links, relatórios, ofícios e outras evidências;
- explicações e complementações solicitadas.

As secretarias não acessam o painel para cadastrar ou publicar no fluxo operacional descrito. Quando uma secretaria aparece como responsável, isso identifica a área responsável pela política, pela meta, pelo indicador ou pela execução da ação. Esse vínculo não transforma a secretaria em usuária do painel.

### 5.3 Administrador

O administrador é um integrante autorizado com responsabilidade adicional pela gestão de contas. Além das atividades editoriais, ele pode listar e criar usuários do painel.

### 5.4 Editor

O editor autenticado pode trabalhar nos cadastros e fluxos administrativos do observatório. Atualmente, a diferença prática entre administrador e editor está concentrada na gestão de usuários.

### 5.5 Sociedade

Cidadãos, conselhos, universidades, organizações e gestores consultam o conteúdo publicado para acompanhar a realidade municipal, verificar fontes, identificar prioridades e qualificar a participação social. A área pública é de consulta, não de edição.

## 6. Mapa conceitual das informações

O raciocínio central do ObservaODS é:

```text
ODS
├── Meta local: resultado que o município pretende alcançar
├── Indicador: definição do que será medido
│   └── Lançamentos: valores observados por período, território e fonte
├── Ação municipal: iniciativa que pretende influenciar resultados
│   └── Indicadores influenciados e efeito esperado
└── Pontuação do semáforo: leitura sintética para priorização

Secretaria: área responsável pela política, meta, indicador ou ação
Fonte: origem verificável de cada lançamento
Notícia: evidência que pode ser analisada e, quando pertinente, originar uma ação
```

Esses conceitos não são intercambiáveis:

- meta é resultado desejado, não valor medido;
- indicador define a medida, mas não contém sozinho um “valor atual”;
- lançamento é o valor efetivamente observado;
- ação é uma intervenção, não uma medição;
- notícia é evidência de origem, não substitui uma ação formal nem um dado técnico;
- pontuação do semáforo é uma síntese, não substitui a análise da série histórica.

## 7. Regras dos Objetivos ODS

Cada ODS possui número, título, descrição, foco local, identidade visual e, quando disponível, diagnóstico, objetivo municipal e pontuação.

Regras principais:

- o número do objetivo deve estar entre 1 e 18;
- cada meta, indicador e ação precisa estar associado a um ODS principal;
- somente objetivos ativos aparecem normalmente na listagem pública;
- desativar um ODS o retira da listagem comum, mas preserva seu registro;
- o diagnóstico e o objetivo municipal devem refletir problemas e prioridades locais;
- os ODS 1 a 17 podem receber pontuação externa do IDSC;
- o ODS 18 é mantido pelo próprio ObservaODS e não é atualizado pela integração do IDSC.

Uma IA não deve criar um 19º objetivo, renumerar os objetivos ou transformar o ODS 18 em resultado do IDSC sem uma decisão institucional explícita.

## 8. Regras das secretarias e áreas responsáveis

Uma secretaria ou área municipal pode ser vinculada a metas, indicadores e ações.

Regras principais:

- o nome da área deve ser único;
- a sigla, quando utilizada, também deve ser única;
- apenas áreas ativas aparecem nas opções normais de cadastro;
- uma ação sempre exige uma secretaria responsável;
- metas e indicadores podem existir sem secretaria vinculada, embora o vínculo seja recomendado quando a responsabilidade estiver definida;
- remover ou inativar uma área não deve apagar a memória de ações já atribuídas a ela;
- responsabilidade institucional não equivale a permissão de acesso ao painel.

## 9. Regras das metas locais

Uma meta local traduz a Agenda 2030 em um resultado municipal desejado e verificável.

Cada meta deve possuir:

- código único, como `1.2 VC`;
- título curto e objetivo;
- descrição do resultado esperado;
- prazo;
- prioridade;
- exatamente um ODS;
- secretaria responsável, quando definida.

As prioridades possíveis são:

- **Alta:** demanda prioridade explícita;
- **Média:** possui importância relevante no planejamento;
- **Contínua:** deve ser acompanhada de forma permanente.

Regras de interpretação:

- a meta descreve o que se deseja alcançar, não o valor observado;
- a redação deve permitir verificação, por exemplo “ampliar a cobertura até 2030” em vez de “melhorar o atendimento”;
- indicadores e ações devem apoiar uma prioridade municipal concreta;
- excluir uma meta não apaga os indicadores; eles apenas deixam de estar associados a ela;
- metas não possuem fluxo editorial próprio no sistema atual. Por isso, um cadastro ou uma alteração pode aparecer na composição pública do ODS imediatamente.

## 10. Regras dos indicadores

Um indicador define o que será medido para acompanhar um tema ou uma meta.

Cada indicador deve informar:

- nome;
- descrição metodológica;
- unidade de medida;
- periodicidade esperada;
- polaridade, isto é, como interpretar sua variação;
- exatamente um ODS;
- meta local e secretaria, quando aplicáveis.

O nome precisa ser único dentro do mesmo ODS. O mesmo nome pode existir em outro ODS, desde que isso faça sentido e não gere ambiguidade.

### 10.1 Periodicidades aceitas

- mensal;
- bimestral;
- trimestral;
- quadrimestral;
- semestral;
- anual;
- contínua.

A periodicidade deve refletir a frequência real ou esperada de atualização do dado.

### 10.2 Polaridade

A polaridade informa qual movimento tende a representar melhora:

- **Quanto maior, melhor:** o aumento tende a representar progresso;
- **Quanto menor, melhor:** a redução tende a representar progresso;
- **Contextual:** aumentar ou diminuir não pode ser classificado como melhora sem análise adicional.

A polaridade ajuda a interpretar a série, mas não comprova causas. Para indicadores contextuais, uma IA nunca deve classificar automaticamente a variação como positiva ou negativa.

### 10.3 Valor atual do indicador

O indicador não guarda um valor atual isolado. Seu valor atual é obtido a partir do lançamento publicado mais recente de sua série histórica.

Consequências:

- alterar um indicador não atualiza seus valores históricos;
- iniciar um novo período exige um novo lançamento;
- corrigir o mesmo registro exige atualizar o lançamento existente;
- não se deve copiar para a série histórica um valor apenas previsto por uma ação.

### 10.4 Alterações metodológicas

Evite mudar a metodologia de um indicador que já possui série histórica. Quando a mudança for inevitável:

- registre a justificativa;
- explique a quebra de comparabilidade;
- avalie a criação de um novo indicador;
- não apresente períodos metodologicamente incompatíveis como se formassem uma única série homogênea.

### 10.5 Publicação e exclusão

Somente indicadores publicados aparecem no detalhe público dos ODS. Rascunhos, itens em revisão e itens arquivados permanecem fora dessa leitura.

No formulário administrativo atual, um indicador novo é criado diretamente como publicado. A criação de um indicador e de seu primeiro valor ocorre em duas etapas separadas; se o valor falhar, o indicador continua criado.

Excluir um indicador também remove seus lançamentos e seus vínculos com ações. Por isso, exclusão deve ser excepcional e precedida de verificação de impacto.

## 11. Regras das fontes de dados

Uma fonte identifica a origem verificável de um valor. Exemplos incluem bases oficiais, pesquisas, sistemas, relatórios, documentos ou portais municipais.

Cada fonte deve informar:

- nome oficial da base ou documento;
- referência ou endereço para localização, quando disponível;
- periodicidade de atualização;
- responsável técnico pela produção ou manutenção;
- descrição, quando necessária;
- condição de consulta e reutilização pública;
- situação editorial.

Regras principais:

- o nome da fonte é único;
- a periodicidade da fonte descreve a frequência da origem, não a frequência das reuniões do comitê;
- o responsável técnico pela fonte não precisa ser usuário do ObservaODS;
- marcar uma fonte como pública e reutilizável exige que não existam restrições incompatíveis;
- toda observação exige uma fonte;
- uma mesma fonte pode sustentar vários indicadores, territórios e períodos;
- uma fonte já ligada a lançamentos não pode ser removida de forma que destrua a rastreabilidade;
- o painel atual permite cadastrar fontes, mas não oferece edição ou exclusão pela interface;
- novas fontes cadastradas pela interface atual entram como publicadas.

A planilha enviada por uma secretaria pode ser a evidência, mas o nome cadastrado deve identificar claramente a base, o relatório ou o documento que produziu o valor.

## 12. Regras dos lançamentos e séries históricas

Um lançamento é um valor efetivamente observado para um indicador. É ele que alimenta os números atuais e os gráficos públicos.

Cada lançamento exige:

- indicador;
- valor numérico;
- período de referência;
- território;
- fonte;
- situação editorial.

Também pode possuir:

- forma amigável de exibição do valor;
- observação técnica;
- tendência informada.

### 12.1 Período

O período representa a competência do dado, e não a data em que o comitê digitou o registro.

Como o sistema atual trata o período como texto, cada série deve adotar um padrão consistente, como `2026`, `2026.1` ou `Ago/2026`. Misturar formatos pode fazer o sistema escolher ou ordenar incorretamente o valor mais recente.

### 12.2 Território

O território informa a área geográfica representada pelo valor. Quando não informado, o sistema assume Vitória da Conquista.

Recortes específicos devem ser descritos de forma clara. Valores de territórios diferentes não devem ser comparados como se representassem a mesma população ou área.

### 12.3 Unidade e valor

O valor deve respeitar a unidade definida no indicador. O sistema preserva um número normalizado e pode guardar também uma versão amigável para exibição.

A forma amigável não deve alterar o significado do número. Por exemplo, sinal de percentual, separadores e casas decimais devem ser consistentes com o valor numérico real.

### 12.4 Unicidade e duplicidade

Não pode existir mais de um lançamento com a mesma combinação de:

- indicador;
- fonte;
- período;
- território.

Um novo período deve criar um novo ponto. Uma correção da mesma combinação deve atualizar o ponto já existente.

O sistema permite, contudo, que fontes diferentes registrem valores para o mesmo indicador, período e território. O comitê deve evitar séries ambíguas e definir qual fonte é apropriada para cada leitura.

### 12.5 Situação editorial

- **Rascunho:** preenchimento incompleto ou aguardando complementação;
- **Em revisão:** conferência interna do próprio comitê;
- **Publicado:** apto para exibição pública;
- **Arquivado:** preservado, mas fora do uso corrente e da exibição pública.

Somente lançamentos publicados alimentam a leitura e os gráficos públicos.

“Enviar para validação” significa enviar para revisão interna. Não significa encaminhar à secretaria nem obter aprovação de outro órgão.

### 12.6 Tendência

As tendências possíveis são melhora, atenção, estabilidade, planejado e piora.

No sistema atual, a tendência armazenada não é recalculada automaticamente a partir da série e da polaridade. Se não for informada, o registro tende a assumir estabilidade. Portanto, uma IA não deve apresentar essa classificação como resultado de um cálculo automático sem verificá-la.

### 12.7 Exclusão

Excluir um lançamento remove um ponto da série histórica, mas não remove o indicador nem a fonte. Antes de excluir, prefira corrigir o registro quando a intenção for apenas ajustar um valor, uma nota ou uma classificação.

## 13. Regras das ações municipais

Uma ação é uma iniciativa municipal que pretende contribuir para um ou mais indicadores.

Cada ação exige:

- nome;
- descrição;
- secretaria executora ou coordenadora;
- ODS principal;
- relevância de 1 a 5;
- situação editorial.

A ação pode:

- estar relacionada a até três ODS, contando o principal;
- influenciar até dez indicadores;
- indicar, para cada indicador, a direção esperada: aumentar, reduzir ou manter;
- registrar um valor associado ou esperado quando a direção for aumentar ou reduzir;
- ter origem em uma notícia.

Cada indicador vinculado deve pertencer a um dos ODS selecionados na ação. Vínculos repetidos com o mesmo indicador são consolidados.

### 13.1 Publicação de ações

Uma ação publicada precisa influenciar pelo menos um indicador. Uma ação incompleta pode permanecer como rascunho.

Na experiência atual do painel, publicar uma ação com efeito de aumento ou redução também exige um novo valor válido. Rascunhos podem manter esse valor pendente. Quando o efeito escolhido é manter, qualquer novo valor associado é descartado.

Somente ações publicadas aparecem no detalhe público do ODS.

### 13.2 Relevância da contribuição

| Valor | Nome | Interpretação |
|---:|---|---|
| 1 | Complementar | Contribuição pequena ou indireta. |
| 2 | Apoio | Ajuda o indicador, mas possui alcance limitado. |
| 3 | Relevante | Contribuição perceptível e com alcance municipal. |
| 4 | Estruturante | Ação importante, contínua ou de grande abrangência. |
| 5 | Prioritária | Uma das principais ações para produzir o resultado esperado. |

A relevância não mede conclusão, qualidade, sucesso, execução ou variação do indicador. Ela não participa atualmente de fórmulas ou pontuações.

### 13.3 Valor esperado de uma ação

O valor associado a uma ação representa uma expectativa ou referência no contexto daquela iniciativa. Ele:

- pode aparecer junto à ação na página pública;
- não é um valor oficial observado;
- não cria um ponto da série histórica;
- não atualiza o gráfico;
- não substitui um lançamento com fonte, período e território.

### 13.4 Causalidade

A associação entre uma ação e um indicador expressa intenção de influência. Mesmo que a ação e uma melhora ocorram no mesmo período, isso não comprova que a ação causou o resultado. Uma IA deve usar expressões como “pretende contribuir”, “está associada” ou “pode influenciar”, salvo quando existir avaliação causal específica e documentada.

## 14. Regras das notícias e da triagem editorial

Notícias municipais podem ajudar a identificar iniciativas públicas com possível relação com os ODS.

### 14.1 Importação

A importação automatizada usa a URL como identidade da notícia:

- uma URL nova cria uma notícia;
- a mesma URL atualiza o registro existente, sem criar duplicidade;
- uma nova importação reativa a notícia;
- título, imagem, categoria, resumo, data, fonte e sugestões de ODS podem ser atualizados;
- a notícia entra inicialmente como pendente de triagem.

A notícia importada pode trazer um ODS principal e sugestões adicionais. O fluxo atual de importação preserva até quatro sugestões únicas; ao transformar a notícia em ação, o comitê deve selecionar no máximo três ODS para a ação.

### 14.2 Situações da triagem

- **Pendente:** aguarda análise do comitê;
- **Convertida:** originou uma ação municipal;
- **Não aplicável:** foi analisada e não deve originar ação.

### 14.3 Decisão do comitê

Durante a triagem, o comitê deve:

- abrir e conferir a notícia original;
- verificar se existe iniciativa municipal concreta;
- avaliar se a contribuição para os ODS é pertinente e mensurável;
- ajustar os ODS sugeridos;
- indicar secretaria, indicadores, efeitos esperados, valores associados e relevância;
- salvar como rascunho, publicar a ação ou marcar a notícia como não aplicável.

A classificação automatizada é apenas sugestão. A decisão editorial permanece com o comitê.

### 14.4 Conversão em ação

Uma notícia pode originar no máximo uma ação. A conversão cria a ação e marca a notícia como convertida no mesmo processo. Depois disso, a notícia não pode voltar para pendente nem ser marcada como não aplicável.

A notícia serve como evidência de origem. O texto da ação deve descrever a iniciativa pública, não apenas repetir o fato jornalístico.

### 14.5 Exibição pública de notícias

No comportamento atual, a exibição pública depende de a notícia estar ativa; a situação da triagem não controla sua visibilidade. Assim, uma notícia pendente ou não aplicável ainda pode aparecer publicamente se continuar ativa. A triagem controla principalmente sua conversão em ação.

## 15. Regras do Semáforo ODS

O semáforo resume pontuações em uma escala de 0 a 100:

- **Verde — tranquilo:** pontuação maior ou igual a 60;
- **Amarelo — atenção:** pontuação entre 50 e 59,99;
- **Vermelho — alerta:** pontuação abaixo de 50.

Regras principais:

- os ODS 1 a 17 são sincronizados com a fonte externa IDSC;
- a sincronização só é aceita quando existem resultados válidos para os 17 objetivos;
- cada sincronização atualiza a pontuação atual e preserva um retrato por data;
- repetir a sincronização no mesmo dia atualiza o retrato daquele dia, em vez de duplicá-lo;
- o ODS 18 permanece com fonte e manutenção locais;
- a cor orienta prioridade, mas não substitui indicadores, séries, cobertura, contexto territorial e qualidade das fontes;
- o comitê não deve alterar uma pontuação apenas para obter uma cor desejada.

O sistema também possui um estado gerencial associado ao cadastro do ODS. Esse estado e a cor calculada pela pontuação não devem ser tratados como sinônimos sem verificação, pois são informações mantidas separadamente.

## 16. O que aparece na área pública

A área pública apresenta o propósito do observatório, os objetivos ativos, notícias ativas e os detalhes de cada ODS.

No detalhe de um ODS, a leitura pode reunir:

- diagnóstico e objetivo municipal;
- metas locais;
- indicadores publicados;
- valor, período e fonte mais recentes;
- lançamentos publicados da série histórica;
- gráficos para indicadores com dados suficientes;
- ações publicadas e seus vínculos com indicadores;
- secretaria responsável, prazo e prioridade, quando aplicáveis.

Regras de exibição:

- rascunhos, itens em revisão e itens arquivados de indicadores, lançamentos e ações não entram na composição pública principal;
- o gráfico usa apenas lançamentos publicados;
- o gráfico nunca usa o valor esperado de uma ação;
- a variação exibida compara valores observados e considera a polaridade;
- indicadores contextuais exigem leitura humana adicional;
- a relação temporal entre ações e resultados não deve ser apresentada como causalidade.

## 17. O que aparece no painel administrativo

O painel reúne visão geral, triagem de notícias, semáforo, objetivos, indicadores, metas, ações, fontes e lançamentos.

### 17.1 Visão geral

A visão geral ajuda o comitê a iniciar o trabalho e localizar itens recentes ou incompletos.

Entretanto, a métrica de “pendências” fornecida pela base atual conta somente indicadores em rascunho ou revisão. Ela não representa a soma de lançamentos, ações, notícias e demais tarefas pendentes.

As “últimas entradas” correspondem aos cinco lançamentos criados mais recentemente e podem incluir diferentes situações editoriais.

### 17.2 Checklist de qualidade

O checklist mostrado no formulário de lançamentos orienta a revisão, mas atualmente é apenas visual: ele não é guardado e não bloqueia tecnicamente a publicação.

Por isso, marcar ou não marcar os itens na tela não substitui a responsabilidade do comitê pela conferência.

### 17.3 Diferença entre possibilidade e disponibilidade

Algumas operações são possíveis no sistema de base, mas ainda não aparecem na interface. Por exemplo, a interface atual não oferece todas as opções de edição e exclusão para ações, fontes, secretarias e objetivos. Uma IA não deve concluir que uma regra de negócio não existe apenas porque não há botão visível.

### 17.4 Tela de reprodução

O sistema possui uma tela autenticada preparada para exibição em TV ou painel. Ela combina métricas, notícias, clima e destaques em rotação automática.

Parte desse conteúdo vem da base e de serviços externos, mas parte ainda é demonstrativa. Falhas externas podem manter conteúdo local ou ocultar uma seção. Por isso, essa tela é um recurso de comunicação e acompanhamento, não uma fonte canônica para extrair totais oficiais.

## 18. Fluxo completo de trabalho

### Etapa 1 — Receber o material

A secretaria envia dado, período, unidade, fonte, metodologia e evidências. Se algo estiver ausente, o comitê solicita complementação antes da publicação.

### Etapa 2 — Conferir o contexto

O comitê identifica o ODS, a meta local e a secretaria relacionados. Antes de criar algo, procura cadastros existentes para evitar duplicidade.

### Etapa 3 — Preparar a estrutura

Se necessário, o comitê cadastra ou corrige:

- a meta local;
- o indicador;
- a fonte;
- os vínculos institucionais.

### Etapa 4 — Registrar o valor

O comitê cria o lançamento com indicador, fonte, território, período, valor e observações técnicas.

### Etapa 5 — Tratar pendências

Se o material estiver incompleto ou duvidoso, o registro permanece como rascunho ou em revisão. A secretaria esclarece o material, mas não altera o registro diretamente.

### Etapa 6 — Conferir

Antes de publicar, o comitê verifica:

- vínculo com ODS e meta;
- definição, unidade e periodicidade do indicador;
- período e território;
- valor e casas decimais;
- fonte e evidência;
- duplicidade;
- clareza do texto;
- compatibilidade com o material recebido;
- ausência de dados pessoais, sensíveis ou sigilosos.

### Etapa 7 — Publicar

O próprio comitê muda a situação para publicada quando a informação estiver apta. Não existe aprovação externa implícita nessa mudança.

### Etapa 8 — Conferir o portal

Após publicar, o comitê abre a área pública e revisa textos, cards, metas, ações, gráficos, responsáveis, prazos e fontes. Erros devem ser corrigidos na seção administrativa correspondente e novamente conferidos no portal.

### Etapa 9 — Registrar a rotina

O comitê registra em ata o que recebeu, cadastrou, publicou, corrigiu ou deixou pendente, incluindo responsáveis internos e prazos.

## 19. Frequência recomendada de governança

| Frequência | Atividade recomendada |
|---|---|
| Mensal | Verificar novos lançamentos, links de fontes e pendências. |
| Trimestral | Reunir secretarias, revisar indicadores e acompanhar ações. |
| Semestral | Avaliar metas locais, cobertura dos dados e prioridades. |
| Anual | Consolidar séries históricas, revisar metodologias e publicar balanço. |

## 20. Regras de acesso e sessão

- o portal público pode ser consultado sem conta;
- o painel administrativo exige autenticação;
- contas inativas não podem entrar e deixam de ser aceitas mesmo que possuam uma sessão anterior;
- e-mails de usuários são únicos e tratados sem distinção entre maiúsculas e minúsculas;
- senhas devem possuir pelo menos oito caracteres;
- apenas administradores gerenciam usuários;
- cada integrante deve utilizar sua própria conta;
- senhas e credenciais não devem ser compartilhadas em mensagens, documentos ou chamados;
- o usuário deve sair da conta ao terminar, especialmente em computador compartilhado.

## 21. Regras de interpretação que uma IA deve preservar

1. **Não inventar valores.** Ausência de dado deve continuar sendo ausência de dado.
2. **Não confundir meta com indicador.** A meta diz onde se quer chegar; o indicador diz como acompanhar.
3. **Não confundir indicador com lançamento.** O indicador define a medida; o lançamento registra o valor.
4. **Não confundir ação com resultado.** A existência ou quantidade de ações não prova melhora.
5. **Não usar valor esperado como valor observado.** Uma expectativa de ação nunca entra automaticamente no gráfico.
6. **Não afirmar causalidade sem evidência própria.** Vínculo entre ação e indicador significa contribuição pretendida.
7. **Respeitar a polaridade.** Redução pode ser melhora, e indicadores contextuais exigem análise.
8. **Preservar fonte, período e território.** Sem esses elementos, não existe lançamento publicável e rastreável.
9. **Preservar o histórico.** Novo período cria novo ponto; correção do mesmo ponto atualiza o registro existente.
10. **Não tratar revisão como aprovação externa.** É uma etapa interna do comitê.
11. **Não atribuir postagem às secretarias.** Elas fornecem e esclarecem; o comitê cadastra e publica.
12. **Não interpretar relevância como desempenho.** Peso de ação não calcula sucesso nem pontuação.
13. **Não usar o semáforo isoladamente.** A cor precisa ser lida junto às evidências municipais.
14. **Não atribuir o ODS 18 ao IDSC.** Sua referência é local.
15. **Não publicar dados pessoais ou sigilosos.** Transparência exige proteção de direitos.
16. **Não usar totais estáticos como números oficiais atuais.** Sempre consultar a base vigente.

## 22. Conteúdo demonstrativo e números dinâmicos

O sistema contém dados de demonstração usados para homologação, incluindo séries históricas, pontuações, indicadores, ações, textos de apoio e números exibidos em algumas páginas.

Regras para uso responsável:

- um registro demonstrativo não deve ser apresentado como dado oficial;
- observações marcadas como série demonstrativa devem ser substituídas por dados oficiais validados;
- números de indicadores, fontes, metas, ações e lançamentos são dinâmicos e devem ser consultados na base atual;
- algumas métricas da página inicial, da página “Quem somos”, do painel e da tela de reprodução são estáticas ou parcialmente simuladas;
- a página de detalhe de ODS pode exibir conteúdo local de demonstração quando a consulta principal falha;
- a tela do semáforo também pode recorrer a valores locais de demonstração quando a sincronização externa falha;
- uma IA deve distinguir “dado retornado pela base” de “conteúdo de contingência da interface” antes de produzir análises, relatórios ou afirmações públicas.

## 23. Limites e divergências conhecidas

Estas diferenças entre intenção, documentação e comportamento atual não devem ser resolvidas por suposição:

### 23.1 Proteção da importação de notícias

A regra declarada é que somente a automação autorizada, identificada por uma chave exclusiva, pode importar notícias. A proteção observada na implementação atual não efetua essa verificação. Isso deve ser tratado como divergência de segurança a corrigir, e não como decisão de tornar a importação pública.

### 23.2 Indicadores criados já publicados

O domínio prevê rascunho, revisão, publicação e arquivamento para indicadores. Entretanto, o formulário atual cria o indicador diretamente como publicado. Uma futura mudança desse comportamento exige decisão sobre o fluxo editorial desejado.

### 23.3 Metas sem situação editorial

Metas locais não possuem rascunho ou revisão no modelo atual. Elas podem aparecer publicamente assim que cadastradas. O comitê deve revisar o texto antes de salvar.

### 23.4 Checklist não obrigatório no sistema

O checklist é uma obrigação operacional, mas ainda não é uma trava de publicação nem um registro auditável.

### 23.5 Novo valor de ações

A interface exige novo valor para publicar efeitos de aumento ou redução, mas a camada de dados ainda aceita registros antigos ou incompletos sem esse valor. Não interprete essa tolerância como dispensa editorial.

### 23.6 Tendência não calculada

A tendência guardada no lançamento e a variação calculada visualmente são mecanismos diferentes. Não assuma que um atualiza o outro.

### 23.7 Métricas do painel

Parte da visão geral é demonstrativa. A métrica técnica de pendências conta apenas indicadores em rascunho ou revisão. Não a descreva como total geral de trabalho pendente.

### 23.8 Atualização automática do semáforo

Ao abrir a seção de semáforo pela primeira vez, a interface atual tenta sincronizar os dados externos automaticamente. Isso pode alterar a pontuação vigente sem que o usuário pressione explicitamente um botão de atualização.

### 23.9 Notícias públicas e triagem

Atividade e triagem são controles separados. Marcar uma notícia como não aplicável à criação de ação não a retira automaticamente da listagem pública.

### 23.10 Ordenação de períodos

Períodos são textos. Formatos inconsistentes podem alterar a ordem da série e a identificação do valor mais recente.

### 23.11 Múltiplas fontes no mesmo período

A regra de unicidade inclui a fonte. Portanto, duas fontes podem produzir dois pontos para o mesmo indicador, território e período. Sem uma decisão editorial clara, isso pode gerar gráfico ou “valor atual” ambíguo.

### 23.12 Acesso direto a ODS inativo

Desativar um ODS o remove da listagem pública comum, mas a consulta direta pelo número ainda pode retornar seu detalhe no comportamento atual. Não trate a desativação como garantia de indisponibilidade completa sem corrigir ou confirmar essa regra.

## 24. Critério de decisão em caso de dúvida

Quando houver dúvida ou conflito, uma IA deve seguir esta ordem:

1. preservar a rastreabilidade e a proteção de dados;
2. não publicar nem inventar informação incompleta;
3. manter o registro como rascunho ou em revisão;
4. consultar a evidência e o comportamento vigente do sistema;
5. solicitar decisão do comitê quando a escolha for editorial, metodológica ou institucional;
6. registrar a decisão e atualizar a documentação quando a regra mudar.

## 25. Resumo canônico para fornecer a outra IA

O ObservaODS organiza a leitura municipal dos 18 ODS de Vitória da Conquista. Os ODS 1 a 17 seguem a Agenda 2030 e recebem pontuações do IDSC; o ODS 18 é complementar e mantido localmente. Secretarias fornecem dados, metodologias e evidências, mas o comitê autorizado é quem cadastra, confere e publica. Uma meta descreve um resultado desejado. Um indicador define o que medir, com unidade, periodicidade e polaridade. O valor do indicador vem de lançamentos, e todo lançamento precisa de valor, período, território e fonte. Somente indicadores, lançamentos e ações publicados aparecem na leitura pública principal. Uma ação representa uma iniciativa que pretende influenciar indicadores; seu peso de 1 a 5 expressa relevância, não desempenho. Valores esperados associados a ações não são medições e não alimentam os gráficos. Notícias podem ser analisadas e convertidas uma única vez em ação, mas classificação automatizada é apenas sugestão. O semáforo usa verde para pontuações a partir de 60, amarelo entre 50 e 59,99 e vermelho abaixo de 50, sempre como apoio e nunca como análise isolada. Revisão é interna ao comitê, não aprovação externa. Dados demonstrativos, métricas estáticas e fallbacks da interface nunca devem ser tratados automaticamente como dados oficiais atuais.
