// BANCO DE QUESTÕES ATUALIZADO
// Contém mais de 300 questões, incluindo a nova disciplina de Direito Processual Penal.

const bancoDeQuestoes = {
    "Direito Administrativo": [
        {
            id: 1,
            enunciado: "Os atos administrativos gozam de presunção relativa de legitimidade, que pode ser afastada por prova em contrário.",
            respostaCorreta: "Certo",
            justificativa: "Correto. A presunção de legitimidade dos atos administrativos é 'juris tantum', ou seja, relativa, admitindo prova em contrário."
        },
        {
            id: 2,
            enunciado: "A nomeação para cargo em comissão é um exemplo de ato administrativo discricionário.",
            respostaCorreta: "Certo",
            justificativa: "Correto. A nomeação e exoneração de cargos em comissão são atos que dependem da conveniência e oportunidade da administração (mérito administrativo)."
        },
        {
            id: 3,
            enunciado: "A responsabilidade civil do Estado é objetiva na modalidade risco administrativo, não admitindo excludentes de responsabilidade.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A responsabilidade é objetiva na modalidade risco administrativo, mas admite excludentes como culpa exclusiva da vítima, caso fortuito ou força maior."
        },
        {
            id: 4,
            enunciado: "O poder de polícia administrativa pode ser delegado a pessoas jurídicas de direito privado.",
            respostaCorreta: "Errado",
            justificativa: "Errado. O STF entende que o ciclo de polícia (ordem, consentimento, fiscalização e sanção) não pode ser delegado integralmente a particulares, especialmente os atos de sanção."
        },
        {
            id: 101,
            enunciado: "Serviços públicos 'uti singuli' são aqueles prestados à coletividade de forma geral, sem possibilidade de identificar os usuários individualmente.",
            respostaCorreta: "Errado",
            justificativa: "Errado. Esses são os serviços 'uti universi'. Os serviços 'uti singuli' são aqueles com usuários determinados ou determináveis, permitindo a cobrança por meio de taxa."
        },
        {
            id: 102,
            enunciado: "A avocação é o ato pelo qual um superior hierárquico chama para si a competência de um subordinado, sendo permitida em qualquer situação.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A avocação é permitida, mas não em qualquer situação. Por exemplo, não se pode avocar competência exclusiva de um órgão ou autoridade."
        },
        {
            id: 103,
            enunciado: "Bens de uso comum do povo, como rios e praças, podem ser alienados pela administração pública a qualquer momento.",
            respostaCorreta: "Errado",
            justificativa: "Errado. Bens de uso comum do povo são, em regra, inalienáveis enquanto mantiverem essa qualificação. Para serem alienados, precisam ser desafetados."
        },
        {
            id: 104,
            enunciado: "A revogação de um ato administrativo produz efeitos 'ex tunc', ou seja, retroage à data de sua edição.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A revogação produz efeitos 'ex nunc' (prospectivos), pois atinge um ato legal. A anulação é que produz efeitos 'ex tunc' (retroativos) por atingir um ato ilegal."
        },
        {
            id: 105,
            enunciado: "A forma é um elemento vinculado do ato administrativo, sendo essencial para sua validade.",
            respostaCorreta: "Certo",
            justificativa: "Correto. A forma é o modo pelo qual a vontade da Administração é exteriorizada. Em regra, é um requisito vinculado e indispensável."
        },
        {
            id: 106,
            enunciado: "A improbidade administrativa que causa prejuízo ao erário sempre exige a comprovação de dolo do agente público.",
            respostaCorreta: "Errado",
            justificativa: "Errado. Com as alterações da Lei 14.230/2021, todos os atos de improbidade exigem dolo específico para sua configuração."
        },
        {
            id: 107,
            enunciado: "A concessionária de serviço público responde objetivamente pelos danos causados a terceiros, sejam eles usuários ou não usuários do serviço.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O STF pacificou o entendimento de que a responsabilidade das concessionárias é objetiva tanto para usuários quanto para não usuários do serviço."
        },
        {
            id: 108,
            enunciado: "O silêncio administrativo sempre importa em consentimento ou aprovação da pretensão do particular.",
            respostaCorreta: "Errado",
            justificativa: "Errado. O silêncio, em regra, não produz efeitos. Ele só significará concordância se houver uma lei que expressamente preveja essa consequência."
        },
        {
            id: 109,
            enunciado: "A competência administrativa é, em regra, irrenunciável e inderrogável, mas pode ser objeto de delegação e avocação, nos termos da lei.",
            respostaCorreta: "Certo",
            justificativa: "Correto. A irrenunciabilidade é uma característica da competência, mas a própria lei autoriza a delegação e a avocação como formas de flexibilização."
        },
        {
            id: 110,
            enunciado: "O motivo do ato administrativo corresponde à situação de fato e de direito que autoriza ou determina a sua prática.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O motivo é o pressuposto fático e jurídico que leva a Administração a agir. Não se confunde com a motivação, que é a exposição escrita dos motivos."
        },
        {
            id: 111,
            enunciado: "O desvio de finalidade ocorre quando o agente público pratica o ato visando a um fim diverso daquele previsto em lei, mesmo que seja para alcançar um interesse público.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O desvio de finalidade, ou desvio de poder, vicia o ato administrativo por não atender ao fim específico para o qual a competência foi atribuída."
        },
        {
            id: 112,
            enunciado: "O atributo da autoexecutoriedade permite que a Administração Pública execute suas decisões por meios próprios, independentemente de prévia autorização judicial, em todos os casos.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A autoexecutoriedade não está presente em todos os atos administrativos. Por exemplo, a cobrança de uma multa de trânsito não é autoexecutória; depende de um processo de execução fiscal."
        },
        {
            id: 113,
            enunciado: "A licitação na modalidade pregão pode ser utilizada para a contratação de obras de engenharia complexas.",
            respostaCorreta: "Errado",
            justificativa: "Errado. O pregão destina-se à aquisição de bens e serviços comuns, que são aqueles cujos padrões de desempenho e qualidade possam ser objetivamente definidos pelo edital. Obras complexas exigem outras modalidades, como a concorrência."
        },
        {
            id: 114,
            enunciado: "A teoria do órgão ou da imputação volitiva sustenta que o agente público é um representante do Estado, e os atos por ele praticados são atribuídos à sua pessoa física.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A teoria do órgão sustenta que a vontade do agente público, quando atuando nessa qualidade, é imputada diretamente ao órgão ou entidade estatal a que pertence, e não à sua pessoa física."
        },
        {
            id: 115,
            enunciado: "O direito de greve é assegurado aos servidores públicos civis, nos termos e nos limites definidos em lei específica, sendo vedado aos policiais.",
            respostaCorreta: "Certo",
            justificativa: "Correto. A Constituição Federal assegura o direito de greve, mas o STF já decidiu que esse direito não se estende aos servidores públicos que atuam diretamente na área de segurança pública, como os policiais."
        },
        {
            id: 116,
            enunciado: "A acumulação remunerada de cargos públicos é permitida, desde que haja compatibilidade de horários, para dois cargos de professor.",
            respostaCorreta: "Certo",
            justificativa: "Correto. A Constituição Federal, em seu Art. 37, XVI, prevê expressamente essa exceção à regra da inacumulabilidade de cargos."
        },
        {
            id: 117,
            enunciado: "Agente de fato é aquele cuja investidura no cargo, emprego ou função não se deu de forma regular, mas sua atuação é considerada válida em relação a terceiros de boa-fé.",
            respostaCorreta: "Certo",
            justificativa: "Correto. É o caso, por exemplo, de um servidor cuja nomeação foi posteriormente anulada, mas os atos que praticou enquanto exercia a função são mantidos para proteger o cidadão."
        },
        {
            id: 118,
            enunciado: "A Lei nº 14.133/2021 (Nova Lei de Licitações) extinguiu as modalidades de licitação de tomada de preços e convite.",
            respostaCorreta: "Certo",
            justificativa: "Correto. A nova lei extinguiu essas duas modalidades, mantendo concorrência, concurso, leilão, pregão e criando o diálogo competitivo."
        },
        {
            id: 119,
            enunciado: "A caducidade é uma forma de extinção do contrato administrativo que ocorre por inadimplência da Administração Pública.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A caducidade ocorre por inadimplência grave do contratado. A extinção por inadimplência da Administração é chamada de rescisão judicial ou por culpa da administração."
        },
        {
            id: 120,
            enunciado: "O princípio da impessoalidade veda que a Administração Pública promova agentes públicos em seus atos, publicidade e obras.",
            respostaCorreta: "Certo",
            justificativa: "Correto. A publicidade dos atos governamentais deve ter caráter educativo, informativo ou de orientação social, não podendo constar nomes, símbolos ou imagens que caracterizem promoção pessoal."
        },
        {
            id: 121,
            enunciado: "A convalidação é o ato administrativo pelo qual é suprido um vício sanável de um ato ilegal, com efeitos retroativos (ex tunc).",
            respostaCorreta: "Certo",
            justificativa: "Correto. A convalidação corrige defeitos de competência (desde que não exclusiva) e de forma, 'salvando' o ato desde a sua origem."
        },
        {
            id: 122,
            enunciado: "A sanção de suspensão dos direitos políticos por improbidade administrativa só pode ser aplicada após o trânsito em julgado da sentença condenatória.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O Art. 20 da Lei de Improbidade Administrativa, em conformidade com a Constituição, estabelece essa exigência, protegendo a presunção de inocência."
        },
        {
            id: 123,
            enunciado: "O trespasse de um estabelecimento comercial não depende de autorização dos credores para ser eficaz.",
            respostaCorreta: "Errado",
            justificativa: "Errado. O Código Civil exige que, para a eficácia do trespasse, o alienante pague todos os credores ou obtenha o consentimento destes, de modo expresso ou tácito."
        },
        {
            id: 124,
            enunciado: "A Empresa Brasileira de Correios e Telégrafos (ECT) goza de imunidade tributária recíproca, não devendo pagar impostos sobre seu patrimônio, renda e serviços.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O STF entende que, por prestar serviço público de caráter essencial e exclusivo, a ECT se beneficia da imunidade tributária recíproca prevista na Constituição."
        },
        {
            id: 125,
            enunciado: "O tombamento de um bem particular pelo poder público gera para o proprietário, em todos os casos, o direito à indenização.",
            respostaCorreta: "Errado",
            justificativa: "Errado. O tombamento é uma limitação administrativa e, em regra, não gera direito à indenização, a menos que se comprove um prejuízo efetivo e a impossibilidade de uso econômico do bem."
        }
    ],
    "Língua Portuguesa": [
        {
            id: 5,
            enunciado: "Na frase 'O policial, que é um agente público, agiu corretamente', a oração 'que é um agente público' tem natureza restritiva.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A oração está entre vírgulas, caracterizando-a como explicativa, e não restritiva."
        },
        {
            id: 6,
            enunciado: "O vocábulo 'trânsito' é acentuado por ser uma paroxítona terminada em 'o'.",
            respostaCorreta: "Errado",
            justificativa: "Errado. 'Trânsito' é uma proparoxítona, e todas as proparoxítonas são acentuadas."
        },
        {
            id: 7,
            enunciado: "A concordância verbal está correta na frase: 'Fazem cinco anos que estudo para concursos.'",
            respostaCorreta: "Errado",
            justificativa: "Errado. O verbo 'fazer' no sentido de tempo decorrido é impessoal, devendo ficar no singular: 'Faz cinco anos...'"
        },
        {
            id: 8,
            enunciado: "A expressão 'a fim de' equivale a 'com o propósito de', enquanto 'afim' é um adjetivo que significa 'semelhante'.",
            respostaCorreta: "Certo",
            justificativa: "Correto. 'Estudo a fim de passar' (finalidade). 'Temos ideias afins' (semelhantes)."
        },
        {
            id: 201,
            enunciado: "A palavra 'porque', na frase 'Não sei o porquê de tanta confusão', está empregada corretamente como um substantivo.",
            respostaCorreta: "Certo",
            justificativa: "Correto. 'O porquê' é substantivado pelo artigo 'o', funcionando como sinônimo de 'o motivo', 'a razão'."
        },
        {
            id: 202,
            enunciado: "Em 'Entregou o documento a diretora', o uso do acento grave indicativo da crase é facultativo.",
            respostaCorreta: "Errado",
            justificativa: "Errado. O verbo 'entregar' é transitivo direto e indireto. A fusão do 'a' preposição com o 'a' artigo torna a crase obrigatória: 'à diretora'."
        },
        {
            id: 203,
            enunciado: "A vírgula está empregada para isolar um adjunto adverbial deslocado em: 'No ano passado, o edital foi publicado.'",
            respostaCorreta: "Certo",
            justificativa: "Correto. 'No ano passado' é um adjunto adverbial de tempo de longa extensão deslocado para o início da frase, por isso o uso da vírgula é obrigatório."
        },
        {
            id: 204,
            enunciado: "A regência do verbo 'assistir', no sentido de 'ver', exige a preposição 'a'. Portanto, a forma correta é 'Eu assisti o jogo'.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A regência está correta (exige preposição 'a'), mas o exemplo está errado. O correto seria 'Eu assisti AO jogo'."
        },
        {
            id: 205,
            enunciado: "A palavra 'meio' pode atuar como advérbio ou numeral. Na frase 'Ela ficou meio preocupada', a concordância está correta.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Como advérbio, 'meio' significa 'um pouco' e é invariável. Se fosse numeral, deveria concordar ('meia-noite')."
        },
        {
            id: 206,
            enunciado: "O sujeito da oração 'Precisa-se de novos policiais' é indeterminado.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O verbo 'precisar' é transitivo indireto. Quando acompanhado da partícula 'se', o sujeito é indeterminado."
        },
        {
            id: 207,
            enunciado: "A concordância nominal está correta na frase 'É proibido entrada de civis'.",
            respostaCorreta: "Certo",
            justificativa: "Correto. A expressão 'É proibido' só varia para o feminino ('proibida') se o sujeito estiver determinado por um artigo ou pronome ('É proibida A entrada')."
        },
        {
            id: 208,
            enunciado: "O pronome relativo 'cujo' concorda com o termo antecedente e não admite o uso de artigo após ele.",
            respostaCorreta: "Certo",
            justificativa: "Correto. 'Cujo' estabelece uma relação de posse e concorda com a coisa possuída. Por exemplo: 'O livro CUJAS páginas...'. É incorreto dizer 'cujo o'."
        },
        {
            id: 209,
            enunciado: "Na frase 'Ele chegou há cerca de duas horas', a expressão 'há cerca de' está usada corretamente para indicar tempo futuro.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A expressão 'há cerca de' (com 'há' do verbo haver) indica tempo passado. Para tempo futuro, usa-se 'a cerca de'."
        },
        {
            id: 210,
            enunciado: "O uso da vírgula antes do 'e' é obrigatório na frase 'Ele estudou muito, e não passou no concurso'.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Usa-se vírgula antes do 'e' quando as orações coordenadas têm sujeitos diferentes ou quando o 'e' tem valor adversativo (equivalente a 'mas')."
        },
        {
            id: 211,
            enunciado: "A forma verbal 'interviu' é a conjugação correta do verbo 'intervir' na terceira pessoa do singular do pretérito perfeito.",
            respostaCorreta: "Errado",
            justificativa: "Errado. O verbo 'intervir' é derivado de 'vir'. Assim como se conjuga 'ele veio', o correto é 'ele interveio'."
        },
        {
            id: 212,
            enunciado: "Em 'Os Estados Unidos são uma potência mundial', o verbo 'ser' concorda com o sujeito, mesmo sendo um nome próprio no plural.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Nomes próprios de lugar que só se usam no plural levam o verbo para o plural, especialmente quando acompanhados de artigo."
        },
        {
            id: 213,
            enunciado: "A palavra 'rubrica' tem o acento tônico na primeira sílaba (rú-bri-ca).",
            respostaCorreta: "Errado",
            justificativa: "Errado. A pronúncia correta é paroxítona, com a sílaba tônica no 'bri' (ru-bri-ca), portanto, não leva acento gráfico."
        },
        {
            id: 214,
            enunciado: "O termo 'onde', como pronome relativo, pode ser usado para se referir a qualquer lugar, físico ou não, como em 'a reunião onde discutimos o plano'.",
            respostaCorreta: "Errado",
            justificativa: "Errado. 'Onde' deve ser usado apenas para indicar lugar físico. Para situações não físicas, deve-se usar 'em que', 'na qual', etc. O correto seria 'a reunião na qual discutimos o plano'."
        },
        {
            id: 215,
            enunciado: "A concordância está correta na frase: 'Anexo, seguem as fotos solicitadas.'",
            respostaCorreta: "Errado",
            justificativa: "Errado. A palavra 'anexo' é um adjetivo e deve concordar com o substantivo a que se refere. O correto é: 'Anexas, seguem as fotos solicitadas' ou 'Seguem, em anexo, as fotos...'"
        },
        {
            id: 216,
            enunciado: "O verbo 'implicar', no sentido de 'acarretar' ou 'resultar em', é transitivo direto, não exigindo a preposição 'em'.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O uso correto é 'Isso implica uma mudança', e não 'Isso implica em uma mudança'."
        },
        {
            id: 217,
            enunciado: "Na frase 'Vende-se casas', a concordância verbal está correta.",
            respostaCorreta: "Errado",
            justificativa: "Errado. O 'se' é uma partícula apassivadora. A frase na voz passiva analítica seria 'Casas são vendidas'. Portanto, o verbo deve concordar com o sujeito 'casas': 'Vendem-se casas'."
        },
        {
            id: 218,
            enunciado: "A palavra 'subsídio' é corretamente pronunciada com o som de /z/ na letra 's'.",
            respostaCorreta: "Errado",
            justificativa: "Errado. Apesar da grafia, a pronúncia correta do 's' em 'subsídio' é de /s/ mesmo, como em 'subsolo'."
        },
        {
            id: 219,
            enunciado: "O uso da crase é obrigatório em 'refiro-me àquela aluna'.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Quem se refere, refere-se 'a'. O pronome 'aquela' começa com 'a'. A fusão 'a' + 'a' torna a crase obrigatória."
        },
        {
            id: 220,
            enunciado: "A colocação pronominal está correta na frase 'Me empresta o livro?'.",
            respostaCorreta: "Errado",
            justificativa: "Errado. Não se deve iniciar orações com pronomes oblíquos átonos. O correto, na norma culta, é 'Empresta-me o livro?'."
        },
        {
            id: 221,
            enunciado: "A frase 'Ele é um dos que mais estuda' apresenta concordância verbal correta.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Em expressões como 'um dos que', o verbo pode concordar tanto com 'um' (singular) quanto com 'que', retomando 'os' (plural). Ambas as formas, 'estuda' e 'estudam', são aceitas pela gramática normativa."
        },
        {
            id: 222,
            enunciado: "O ponto e vírgula na frase 'O objetivo era um só; a aprovação.' foi bem empregado para indicar uma explicação ou esclarecimento.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O ponto e vírgula pode ser usado para separar orações coordenadas que se equilibram ou se opõem em sentido, ou quando a segunda oração explica a anterior, como no exemplo."
        },
        {
            id: 223,
            enunciado: "A palavra ' gratuito' é uma proparoxítona, devendo ser pronunciada com ênfase no 'a'.",
            respostaCorreta: "Errado",
            justificativa: "Errado. 'Gratuito' é uma paroxítona. A pronúncia correta forma um ditongo: 'gra-tui-to', com ênfase no 'ui'."
        },
        {
            id: 224,
            enunciado: "A regência do verbo 'esquecer' está correta em 'Eu esqueci o documento', mas incorreta em 'Eu esqueci do documento'.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O verbo 'esquecer' é transitivo direto (esquecer algo). A forma pronominal 'esquecer-se' é que exige a preposição 'de' (esquecer-se de algo). Portanto, 'Eu me esqueci do documento' estaria correto."
        },
        {
            id: 225,
            enunciado: "A palavra 'item' e seus plurais 'itens' não são acentuados.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Ambas são paroxítonas terminadas em 'm' e 'ns', respectivamente, e segundo as regras de acentuação, não recebem acento gráfico."
        }
    ],
    "Raciocínio Lógico-Matemático": [
        {
            id: 9,
            enunciado: "A negação da proposição 'Todo policial é honesto' é 'Nenhum policial é honesto'.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A negação de 'Todo A é B' é 'Algum A não é B'. Portanto, a negação correta é 'Existe pelo menos um policial que não é honesto'."
        },
        {
            id: 10,
            enunciado: "A proposição 'Se o crime é perfeito, então o criminoso não é punido' é logicamente equivalente a 'Se o criminoso é punido, então o crime não é perfeito'.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Trata-se da contrapositiva. A condicional (Se P, então Q) é equivalente à sua contrapositiva (Se não Q, então não P)."
        },
        {
            id: 11,
            enunciado: "Dadas as proposições P: 'João é PRF' e Q: 'Maria é feliz', a proposição 'P e Q' é verdadeira se, e somente se, ambas P e Q forem verdadeiras.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Essa é a definição da tabela-verdade da conjunção (conectivo 'e')."
        },
        {
            id: 12,
            enunciado: "A proposição '(P ou Q) e (~P e ~Q)' é uma tautologia.",
            respostaCorreta: "Errado",
            justificativa: "Errado. Isso é uma contradição. A segunda parte '(~P e ~Q)' é a negação da primeira '(P ou Q)' pelas Leis de De Morgan."
        },
        {
            id: 301,
            enunciado: "Se a proposição 'Chove ou faz sol' é falsa, então é correto concluir que não chove e não faz sol.",
            respostaCorreta: "Certo",
            justificativa: "Correto. A disjunção (ou) só é falsa se ambas as proposições componentes forem falsas."
        },
        {
            id: 302,
            enunciado: "A quantidade de anagramas da palavra 'POLICIAL' é 8! (fatorial de 8).",
            respostaCorreta: "Certo",
            justificativa: "Correto. Como a palavra 'POLICIAL' tem 8 letras distintas, a quantidade de permutações (anagramas) é P8 = 8!."
        },
        {
            id: 303,
            enunciado: "Em um grupo de 3 PRFs e 4 Agentes Administrativos, a quantidade de comissões com 2 PRFs e 2 Agentes é dada por C(3,2) * C(4,2).",
            respostaCorreta: "Certo",
            justificativa: "Correto. Usa-se o princípio multiplicativo e a combinação, pois a ordem dos membros na comissão não importa."
        },
        {
            id: 304,
            enunciado: "Se todo PRF é brasileiro e João é brasileiro, então João é PRF.",
            respostaCorreta: "Errado",
            justificativa: "Errado. Este é um erro lógico conhecido como falácia da afirmação do consequente. Nem todo brasileiro é PRF."
        },
        {
            id: 305,
            enunciado: "A proposição 'p → q' é falsa apenas quando p é verdadeiro e q é falso.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Essa é a única linha da tabela-verdade da condicional que resulta em um valor lógico falso."
        },
        {
            id: 306,
            enunciado: "A negação de 'Eu estudo e passo no concurso' é 'Eu não estudo e não passo no concurso'.",
            respostaCorreta: "Errado",
            justificativa: "Errado. Pela Lei de De Morgan, a negação de (P e Q) é (~P ou ~Q). A negação correta é 'Eu não estudo OU não passo no concurso'."
        },
        {
            id: 307,
            enunciado: "A proposição 'A PRF fiscaliza as rodovias ou 2+2=5' é uma proposição verdadeira.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Na disjunção (ou), basta que uma das proposições seja verdadeira para que toda a expressão seja verdadeira."
        },
        {
            id: 308,
            enunciado: "A proposição 'Se a Terra é plana, então a Lua é feita de queijo' é uma proposição verdadeira.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Em uma condicional (Se P, então Q), se o antecedente (P) é falso, a proposição é sempre verdadeira."
        },
        {
            id: 309,
            enunciado: "O número de maneiras de organizar 5 suspeitos em uma fila de reconhecimento é 120.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Trata-se de uma permutação simples de 5 elementos: P5 = 5! = 5 x 4 x 3 x 2 x 1 = 120."
        },
        {
            id: 310,
            enunciado: "A proposição 'x é par se, e somente se, x+1 é ímpar' é uma equivalência lógica válida para qualquer número inteiro x.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Esta é uma propriedade fundamental dos números inteiros, tornando a bicondicional sempre verdadeira."
        },
        {
            id: 311,
            enunciado: "Todo argumento que possui premissas verdadeiras e uma conclusão verdadeira é considerado um argumento válido.",
            respostaCorreta: "Errado",
            justificativa: "Errado. Um argumento é válido se a conclusão é uma consequência necessária das premissas. É possível ter premissas e conclusão verdadeiras por coincidência, sem que o argumento seja válido."
        },
        {
            id: 312,
            enunciado: "A proposição 'Se 3 é par, então 5 é ímpar' é uma proposição verdadeira.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Numa condicional (Se P, então Q), se o antecedente (P) é falso, a proposição como um todo é sempre verdadeira, independentemente do valor lógico do consequente (Q)."
        },
        {
            id: 313,
            enunciado: "O número de subconjuntos de um conjunto com 5 elementos é 32.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O número de subconjuntos (ou conjunto das partes) de um conjunto com 'n' elementos é dado por 2^n. Portanto, 2^5 = 32."
        },
        {
            id: 314,
            enunciado: "A proposição 'Existem números primos que são pares' é verdadeira.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O número 2 é o único número primo que é par."
        },
        {
            id: 315,
            enunciado: "Se A é um subconjunto de B, então a interseção de A e B é o conjunto B.",
            respostaCorreta: "Errado",
            justificativa: "Errado. Se A é um subconjunto de B (A ⊂ B), então todos os elementos de A também estão em B. A interseção (A ∩ B) resultará no próprio conjunto A."
        },
        {
            id: 316,
            enunciado: "A equivalência 'p ↔ q' é logicamente equivalente a '(p → q) ∧ (q → p)'.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Esta é a definição da bicondicional. Dizer que 'p se, e somente se, q' é o mesmo que dizer que 'se p então q' E 'se q então p'."
        },
        {
            id: 317,
            enunciado: "A negação de 'João é médico ou Maria é dentista' é 'João não é médico e Maria não é dentista'.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Pela Lei de De Morgan, a negação de (P ou Q) é (~P e ~Q)."
        },
        {
            id: 318,
            enunciado: "A proposição 'Se um número é divisível por 2, então ele é par' é uma bicondicional.",
            respostaCorreta: "Errado",
            justificativa: "Errado. É uma condicional (implicação). Para ser bicondicional, a volta também teria que ser explicitada ('...se, e somente se...'), embora neste caso a volta seja verdadeira."
        },
        {
            id: 319,
            enunciado: "Em um baralho de 52 cartas, a probabilidade de se retirar um ás é de 4/52.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Existem 4 ases em um baralho de 52 cartas. A probabilidade é o número de eventos favoráveis sobre o número total de eventos."
        },
        {
            id: 320,
            enunciado: "O argumento: 'Todos os homens são mortais. Sócrates é homem. Logo, Sócrates é mortal.' é um exemplo de silogismo válido.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Este é o exemplo clássico de um silogismo categórico válido, onde a conclusão decorre logicamente das premissas."
        },
        {
            id: 321,
            enunciado: "A proposição 'p ∨ (~p)' (p ou não p) é uma contradição.",
            respostaCorreta: "Errado",
            justificativa: "Errado. É uma tautologia, conhecida como Princípio do Terceiro Excluído. Uma proposição ou é verdadeira ou é falsa, não havendo terceira opção."
        },
        {
            id: 322,
            enunciado: "A negação de 'Algum político não é honesto' é 'Nenhum político é honesto'.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A negação de 'Algum A não é B' é 'Todo A é B'. A negação correta é 'Todos os políticos são honestos'."
        },
        {
            id: 323,
            enunciado: "O número de permutações da palavra 'CASA' é 12.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Trata-se de uma permutação com repetição. A fórmula é n! / k!, onde n é o total de letras e k é o número de repetições. Logo, 4! / 2! = 24 / 2 = 12."
        },
        {
            id: 324,
            enunciado: "Se P é verdadeiro e Q é falso, a disjunção exclusiva 'P ou Q, mas não ambos' (P ⊻ Q) é verdadeira.",
            respostaCorreta: "Certo",
            justificativa: "Correto. A disjunção exclusiva (ou...ou...) só é verdadeira quando as proposições têm valores lógicos diferentes."
        },
        {
            id: 325,
            enunciado: "Se um time tem 11 jogadores e o técnico precisa escolher 2 para a cobrança de pênaltis, a ordem da escolha não importa. Portanto, é um problema de arranjo.",
            respostaCorreta: "Errado",
            justificativa: "Errado. Se a ordem da escolha não importa, trata-se de um problema de combinação (C(11,2)). Se a ordem importasse (1º cobrador, 2º cobrador), seria um arranjo."
        }
    ],
    "Legislação de Trânsito": [
        {
            id: 13,
            enunciado: "A CNH é um documento de porte obrigatório, e sua apresentação pode ser dispensada caso a fiscalização consiga, por meios eletrônicos, verificar que o condutor é habilitado.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Conforme o Art. 159, § 1º-A do CTB, o porte do documento será dispensado quando for possível ter acesso ao sistema informatizado para verificar a habilitação."
        },
        {
            id: 14,
            enunciado: "A competência para aplicar a penalidade de suspensão do direito de dirigir é exclusiva da autoridade de trânsito do município de registro do veículo.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A competência é da autoridade de trânsito do órgão executivo estadual (DETRAN) do registro da habilitação do condutor."
        },
        {
            id: 15,
            enunciado: "A penalidade de advertência por escrito poderá ser aplicada à infração de natureza leve ou média, desde que o infrator não seja reincidente na mesma infração nos últimos doze meses.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O Art. 267 do CTB previa essa conversão, mas foi revogado. A regra atual é que a penalidade de advertência por escrito será imposta à infração de natureza leve ou média, passível de ser punida com multa, caso o infrator não tenha cometido nenhuma outra infração nos últimos 12 meses."
        },
        {
            id: 16,
            enunciado: "Conduzir motocicleta com a utilização de capacete de segurança sem viseira ou óculos de proteção é infração gravíssima.",
            respostaCorreta: "Errado",
            justificativa: "Errado. Essa conduta específica é uma infração de natureza média, conforme o Art. 244, X do CTB."
        },
        {
            id: 401,
            enunciado: "O veículo que transita em fluxo de veículos em sentido oposto ao seu, em via com dupla linha contínua amarela, comete infração gravíssima, com multa multiplicada por 5.",
            respostaCorreta: "Certo",
            justificativa: "Correto. De acordo com o Art. 203, V do CTB, esta é a penalidade para a ultrapassagem em local proibido com essas características."
        },
        {
            id: 402,
            enunciado: "O pedestre que permanecer ou andar nas pistas de rolamento não está sujeito a nenhuma penalidade.",
            respostaCorreta: "Errado",
            justificativa: "Errado. O Art. 254 do CTB prevê infração leve para o pedestre, com multa de 50% do valor da infração de natureza leve, embora sua aplicação seja rara."
        },
        {
            id: 403,
            enunciado: "As placas de sinalização de trânsito são classificadas em regulamentação, advertência e indicação.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Essa é a classificação básica da sinalização vertical de trânsito, conforme o Anexo II do CTB."
        },
        {
            id: 404,
            enunciado: "A velocidade mínima permitida em uma via não sinalizada não pode ser inferior à metade da velocidade máxima estabelecida para a mesma via.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Conforme o Art. 62 do CTB, a velocidade mínima não poderá ser inferior à metade da velocidade máxima."
        },
        {
            id: 405,
            enunciado: "Estacionar o veículo em desacordo com as condições regulamentadas pela sinalização (placa - Estacionamento Regulamentado) é infração grave.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O Art. 181, XVII do CTB classifica esta conduta como infração grave, sujeita a multa e remoção do veículo."
        },
        {
            id: 406,
            enunciado: "O uso do cinto de segurança é obrigatório para condutor e passageiros em todas as vias do território nacional.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O Art. 65 do CTB estabelece a obrigatoriedade do cinto de segurança, com raras exceções."
        },
        {
            id: 407,
            enunciado: "O condutor que se recusar a ser submetido a teste de alcoolemia cometerá infração gravíssima, com as mesmas penalidades daquele que é flagrado dirigindo sob efeito de álcool.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O Art. 165-A do CTB prevê que a recusa tem as mesmas consequências administrativas da embriaguez ao volante."
        },
        {
            id: 408,
            enunciado: "Os veículos de emergência podem avançar sinais vermelhos mesmo sem estarem com os dispositivos de alarme sonoro e iluminação intermitente acionados.",
            respostaCorreta: "Errado",
            justificativa: "Errado. O Art. 29, VII do CTB, exige que os dispositivos estejam acionados e em efetiva prestação de serviço de urgência."
        },
        {
            id: 409,
            enunciado: "O Certificado de Registro e Licenciamento de Veículo (CRLV) em meio digital (CRLV-e) substitui a versão impressa para todos os fins.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O CRLV-e, acessível por meio de aplicativo oficial, tem a mesma validade jurídica do documento físico."
        },
        {
            id: 410,
            enunciado: "A PRF é um órgão executivo de trânsito da União, com circunscrição sobre as rodovias e estradas federais.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O Art. 20 do CTB define as competências da Polícia Rodoviária Federal no âmbito do Sistema Nacional de Trânsito."
        },
        {
            id: 411,
            enunciado: "Um condutor habilitado na categoria B pode conduzir veículos de transporte de passageiros com mais de oito lugares, excluído o motorista.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A categoria B permite a condução de veículos com até oito lugares, além do condutor. Para mais, é necessária a categoria D."
        },
        {
            id: 412,
            enunciado: "Deixar de dar preferência de passagem a pedestre que se encontre na faixa a ele destinada é uma infração de natureza gravíssima.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O Art. 214, I, do CTB classifica essa conduta como infração gravíssima."
        },
        {
            id: 413,
            enunciado: "O Sistema Nacional de Trânsito (SNT) é composto exclusivamente por órgãos e entidades da União.",
            respostaCorreta: "Errado",
            justificativa: "Errado. O SNT é composto por órgãos e entidades da União, dos Estados, do Distrito Federal e dos Municípios."
        },
        {
            id: 414,
            enunciado: "A JARI (Junta Administrativa de Recursos de Infrações) é o órgão responsável por julgar os recursos interpostos contra penalidades aplicadas pelos órgãos de trânsito em primeira instância.",
            respostaCorreta: "Certo",
            justificativa: "Correto. A JARI é a primeira instância para recursos contra multas e outras penalidades de trânsito."
        },
        {
            id: 415,
            enunciado: "A Resolução do CONTRAN nº 996/2023 (nova resolução do insulfilm) permite o uso de películas com qualquer nível de transmitância luminosa no para-brisa.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A resolução estabelece um limite mínimo de 70% de transmitância luminosa para o para-brisa e vidros laterais dianteiros."
        },
        {
            id: 416,
            enunciado: "Bicicletas são consideradas veículos e, portanto, têm direito de circulação nas vias urbanas, com preferência sobre os veículos automotores.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O CTB, em seu Art. 58, estabelece que as bicicletas devem circular nas ciclovias, ciclofaixas ou, na falta destas, nos bordos da pista de rolamento, no mesmo sentido de circulação da via, com preferência sobre os veículos automotores."
        },
        {
            id: 417,
            enunciado: "A pontuação máxima que um condutor pode atingir em sua CNH, no período de 12 meses, antes de ter o direito de dirigir suspenso, é sempre de 20 pontos.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A regra foi alterada. O limite é de 40 pontos para quem não tem infração gravíssima, 30 para quem tem uma, e 20 para quem tem duas ou mais."
        },
        {
            id: 418,
            enunciado: "Utilizar o veículo para arremessar água ou detritos sobre os pedestres é uma infração de natureza média.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Conforme o Art. 171 do CTB, essa é uma infração média, punível com multa."
        },
        {
            id: 419,
            enunciado: "O exame toxicológico é obrigatório para todos os condutores habilitados nas categorias C, D e E.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O Art. 148-A do CTB exige a realização de exame toxicológico periódico para condutores dessas categorias."
        },
        {
            id: 420,
            enunciado: "A placa de sinalização R-1 (Parada Obrigatória) é a única de formato octogonal no sistema de trânsito brasileiro.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Seu formato único visa garantir a rápida identificação pelos condutores, mesmo em condições de baixa visibilidade."
        },
        {
            id: 421,
            enunciado: "Conduzir veículo com a cor ou característica alterada, sem a devida autorização, é infração grave.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O Art. 230, VII do CTB tipifica essa conduta como grave, com penalidade de multa e retenção do veículo para regularização."
        },
        {
            id: 422,
            enunciado: "O órgão máximo executivo de trânsito da União é o DENATRAN, atualmente chamado de SENATRAN.",
            respostaCorreta: "Certo",
            justificativa: "Correto. A Secretaria Nacional de Trânsito (SENATRAN) substituiu o antigo DENATRAN, mantendo suas atribuições como órgão executivo máximo."
        },
        {
            id: 423,
            enunciado: "A luz de rodagem diurna (DRL) tornou-se item obrigatório nos veículos novos, mas seu uso em rodovias durante o dia dispensa o acendimento do farol baixo.",
            respostaCorreta: "Errado",
            justificativa: "Errado. Em rodovias de pista simples fora dos perímetros urbanos, o farol baixo continua sendo obrigatório durante o dia para veículos que não dispõem de DRL."
        },
        {
            id: 424,
            enunciado: "A autoridade de trânsito pode aplicar a penalidade de cassação da CNH se o condutor suspenso for flagrado dirigindo.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Dirigir com a habilitação suspensa é uma das infrações que leva à cassação do documento, conforme o Art. 263 do CTB."
        },
        {
            id: 425,
            enunciado: "O capacete de segurança para motociclistas pode ter qualquer cor, inclusive fosca, sem a necessidade de adesivos refletivos.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A regulamentação do CONTRAN exige que o capacete possua dispositivos retrorrefletivos de segurança nas partes laterais e traseira."
        }
    ],
    "Física": [
        {
            id: 17,
            enunciado: "Em uma colisão perfeitamente inelástica entre dois veículos, a energia cinética do sistema se conserva.",
            respostaCorreta: "Errado",
            justificativa: "Errado. Em uma colisão inelástica, a quantidade de movimento se conserva, mas há a máxima dissipação de energia cinética."
        },
        {
            id: 18,
            enunciado: "Um veículo que faz uma curva em uma estrada plana com velocidade constante está sob a ação de uma força resultante centrípeta.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Mesmo com velocidade escalar constante, a direção do movimento muda, o que implica uma aceleração (centrípeta). A força resultante é a força centrípeta."
        },
        {
            id: 19,
            enunciado: "A primeira lei de Newton (Lei da Inércia) afirma que um corpo tende a permanecer em seu estado de movimento, a menos que uma força resultante não nula atue sobre ele.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Essa é a definição precisa da Primeira Lei de Newton."
        },
        {
            id: 20,
            enunciado: "O efeito Doppler é o fenômeno pelo qual a frequência das ondas percebida por um observador é a mesma, independentemente do movimento relativo.",
            respostaCorreta: "Errado",
            justificativa: "Errado. O efeito Doppler é justamente a variação na frequência percebida devido ao movimento relativo entre fonte e observador."
        },
        {
            id: 501,
            enunciado: "Dois carros, A e B, de massas iguais, viajam a 80 km/h e 100 km/h. A energia cinética do carro B é maior que a do carro A.",
            respostaCorreta: "Certo",
            justificativa: "Correto. A energia cinética é dada por Ec = (1/2)mv². Como a velocidade (v) está ao quadrado, o carro B terá uma energia cinética maior."
        },
        {
            id: 502,
            enunciado: "O trabalho realizado pela força peso de um objeto que desce uma rampa não depende da inclinação da rampa, apenas da variação da altura vertical.",
            respostaCorreta: "Certo",
            justificativa: "Correto. A força peso é uma força conservativa. O trabalho realizado por ela depende apenas da diferença de altura (h) entre os pontos inicial e final."
        },
        {
            id: 503,
            enunciado: "De acordo com o princípio de Arquimedes, o empuxo sobre um objeto submerso em um fluido é igual ao peso do objeto.",
            respostaCorreta: "Errado",
            justificativa: "Errado. O empuxo é igual ao peso do *fluido deslocado* pelo objeto, não ao peso do objeto em si."
        },
        {
            id: 504,
            enunciado: "A pressão atmosférica ao nível do mar é maior do que no topo de uma montanha.",
            respostaCorreta: "Certo",
            justificativa: "Correto. A pressão atmosférica é causada pelo peso da coluna de ar acima de um ponto. Em altitudes maiores, a coluna de ar é menor, resultando em menor pressão."
        },
        {
            id: 505,
            enunciado: "Em um Movimento Retilíneo Uniformemente Variado (MRUV), a aceleração é nula.",
            respostaCorreta: "Errado",
            justificativa: "Errado. No MRUV, a aceleração é constante e diferente de zero. A velocidade é que varia linearmente com o tempo."
        },
        {
            id: 506,
            enunciado: "O calor sempre flui espontaneamente de um corpo de maior temperatura para um corpo de menor temperatura.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Esta é uma das formas de enunciar a Segunda Lei da Termodinâmica."
        },
        {
            id: 507,
            enunciado: "A força de atrito estático que atua sobre um corpo em repouso é sempre igual ao seu valor máximo.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A força de atrito estático é uma força de reação e tem valor variável, sendo igual e contrária à força que tenta mover o objeto, até atingir seu valor máximo."
        },
        {
            id: 508,
            enunciado: "Quando a luz muda de um meio para outro, sua frequência de onda permanece constante.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Na refração, a frequência da onda luminosa não se altera. O que muda são a velocidade e o comprimento de onda."
        },
        {
            id: 509,
            enunciado: "A unidade de potência no Sistema Internacional é o Joule (J).",
            respostaCorreta: "Errado",
            justificativa: "Errado. Joule (J) é a unidade de energia. A unidade de potência (energia por tempo) é o Watt (W)."
        },
        {
            id: 510,
            enunciado: "A distância de frenagem de um veículo é diretamente proporcional ao quadrado da sua velocidade inicial.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Pela equação de Torricelli (v² = v₀² + 2aΔs), a distância de frenagem (Δs) é proporcional ao quadrado da velocidade inicial (v₀²)."
        },
        {
            id: 511,
            enunciado: "A força elástica de uma mola, segundo a Lei de Hooke, é diretamente proporcional à sua deformação.",
            respostaCorreta: "Certo",
            justificativa: "Correto. A Lei de Hooke (F = kx) estabelece que a força elástica (F) é o produto da constante elástica da mola (k) pela deformação (x)."
        },
        {
            id: 512,
            enunciado: "Em um espelho convexo, a imagem formada de um objeto real é sempre virtual, direita e menor que o objeto.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Essa é a característica fundamental das imagens formadas por espelhos convexos, muito utilizados em retrovisores de veículos."
        },
        {
            id: 513,
            enunciado: "A corrente elétrica em um circuito em série é a mesma para todos os resistores, mas a tensão se divide entre eles.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Esta é uma das leis básicas para análise de circuitos em série."
        },
        {
            id: 514,
            enunciado: "Um objeto em queda livre, desprezando a resistência do ar, experimenta um aumento constante em sua velocidade.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O objeto está sob a ação da aceleração da gravidade (g), que é constante, resultando em um movimento uniformemente variado."
        },
        {
            id: 515,
            enunciado: "A unidade de medida da carga elétrica no Sistema Internacional é o Ampère (A).",
            respostaCorreta: "Errado",
            justificativa: "Errado. Ampère (A) é a unidade de corrente elétrica. A unidade de carga elétrica é o Coulomb (C)."
        },
        {
            id: 516,
            enunciado: "A Terceira Lei de Newton (Ação e Reação) afirma que as forças de ação e reação atuam no mesmo corpo.",
            respostaCorreta: "Errado",
            justificativa: "Errado. As forças de ação e reação atuam em corpos diferentes. Por isso, elas nunca se anulam."
        },
        {
            id: 517,
            enunciado: "A quantidade de movimento de um sistema isolado de partículas é sempre conservada.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Este é o Princípio da Conservação da Quantidade de Movimento, fundamental para analisar colisões."
        },
        {
            id: 518,
            enunciado: "A força de atrito cinético, que atua sobre um corpo em movimento, depende da velocidade do corpo.",
            respostaCorreta: "Errado",
            justificativa: "Errado. Em uma primeira aproximação, a força de atrito cinético é considerada constante e independente da velocidade, dependendo apenas do coeficiente de atrito e da força normal."
        },
        {
            id: 519,
            enunciado: "O som é uma onda mecânica e, por isso, não pode se propagar no vácuo.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Ondas mecânicas, como o som, precisam de um meio material (sólido, líquido ou gasoso) para se propagarem."
        },
        {
            id: 520,
            enunciado: "Um condutor em equilíbrio eletrostático possui campo elétrico nulo em seu interior.",
            respostaCorreta: "Certo",
            justificativa: "Correto. As cargas elétricas se redistribuem na superfície do condutor de forma a anular o campo elétrico em qualquer ponto interno."
        },
        {
            id: 521,
            enunciado: "A força centrípeta é uma força fundamental da natureza, como a força gravitacional.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A força centrípeta é uma força resultante, não uma força fundamental. Ela é o resultado da soma de outras forças (como atrito, tração, etc.) que apontam para o centro da trajetória circular."
        },
        {
            id: 522,
            enunciado: "A refração da luz ocorre quando a luz passa de um meio para outro, alterando sua velocidade, mas mantendo sua direção original.",
            respostaCorreta: "Errado",
            justificativa: "Errado. Na refração, a velocidade da luz se altera, e, como consequência, a sua direção de propagação também é desviada (exceto em incidência normal)."
        },
        {
            id: 523,
            enunciado: "O empuxo sobre um navio é igual ao peso total do navio, incluindo sua carga.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Para que o navio flutue em equilíbrio, a força de empuxo (peso da água deslocada) deve ser igual à força peso total do navio (casco + carga)."
        },
        {
            id: 524,
            enunciado: "A energia potencial gravitacional de um objeto depende da sua massa, da aceleração da gravidade e da sua altura em relação a um referencial.",
            respostaCorreta: "Certo",
            justificativa: "Correto. A fórmula Epg = mgh demonstra a dependência direta dessas três grandezas."
        },
        {
            id: 525,
            enunciado: "Um gerador elétrico ideal converte 100% da energia mecânica em energia elétrica.",
            respostaCorreta: "Errado",
            justificativa: "Errado. Geradores reais sempre têm perdas de energia, principalmente por efeito Joule (aquecimento) e atrito, o que impede um rendimento de 100%. O conceito de gerador ideal é uma abstração."
        }
    ],
    "Direito Penal": [
        {
            id: 601,
            enunciado: "O crime de peculato, previsto no Código Penal, só pode ser cometido por funcionário público.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O peculato é um crime próprio, exigindo a qualidade especial de ser funcionário público."
        },
        {
            id: 602,
            enunciado: "A pena da tentativa é a mesma do crime consumado.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A pena da tentativa é reduzida de um a dois terços em relação à pena do crime consumado."
        },
        {
            id: 603,
            enunciado: "O estado de necessidade é uma excludente de ilicitude.",
            respostaCorreta: "Certo",
            justificativa: "Correto. É uma das causas que excluem a antijuridicidade (ilicitude) da conduta."
        },
        {
            id: 604,
            enunciado: "No crime de concussão, o funcionário público solicita vantagem indevida, enquanto na corrupção passiva, ele exige.",
            respostaCorreta: "Errado",
            justificativa: "Errado. É o contrário. Na concussão, o verbo é 'exigir'. Na corrupção passiva, os verbos são 'solicitar', 'receber' ou 'aceitar promessa'."
        },
        {
            id: 605,
            enunciado: "Considera-se em legítima defesa quem repele injusta agressão, atual ou iminente, a direito seu ou de outrem.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Artigo 25 do Código Penal. A legítima defesa é uma causa excludente de ilicitude."
        },
        {
            id: 606,
            enunciado: "O crime de desacato exige a presença física do funcionário para a configuração do delito.",
            respostaCorreta: "Certo",
            justificativa: "Correto. A jurisprudência majoritária entende que o desacato é um crime que exige a presença do funcionário, pois a ofensa deve ser feita 'na cara'."
        },
        {
            id: 607,
            enunciado: "No dolo eventual, o agente assume o risco de produzir o resultado, enquanto na culpa consciente, ele acredita que o resultado não ocorrerá.",
            respostaCorreta: "Certo",
            justificativa: "Correto. A diferença crucial está em assumir o risco (dolo eventual) versus acreditar que pode evitar o resultado (culpa consciente)."
        },
        {
            id: 608,
            enunciado: "O princípio da insignificância é uma causa excludente da tipicidade do fato.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O princípio da insignificância afasta a tipicidade material do delito, tornando o fato atípico."
        },
        {
            id: 609,
            enunciado: "O arrependimento posterior é uma causa de extinção da punibilidade.",
            respostaCorreta: "Errado",
            justificativa: "Errado. O arrependimento posterior é uma causa de redução de pena de um a dois terços, mas não extingue a punibilidade."
        },
        {
            id: 610,
            enunciado: "A coação moral irresistível exclui a culpabilidade do agente.",
            respostaCorreta: "Certo",
            justificativa: "Correto. A coação moral irresistível afasta a exigibilidade de conduta diversa, um dos elementos da culpabilidade."
        },
        {
            id: 611,
            enunciado: "O crime impossível ocorre quando é impossível consumar-se o crime, por ineficácia absoluta do meio ou por impropriedade absoluta do objeto.",
            respostaCorreta: "Certo",
            justificativa: "Correto. É o que dispõe o Art. 17 do Código Penal."
        },
        {
            id: 612,
            enunciado: "A lei penal mais benéfica retroage para alcançar fatos praticados antes de sua vigência.",
            respostaCorreta: "Certo",
            justificativa: "Correto. É o princípio da retroatividade da lei penal benéfica, previsto na Constituição Federal."
        },
        {
            id: 613,
            enunciado: "No crime de resistência, o agente se opõe à execução de ato legal, mediante violência ou ameaça a funcionário competente.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Esta é a descrição típica do crime de resistência, previsto no Art. 329 do Código Penal."
        },
        {
            id: 614,
            enunciado: "A embriaguez voluntária ou culposa exclui a imputabilidade penal.",
            respostaCorreta: "Errado",
            justificativa: "Errado. O Código Penal adota a teoria da 'actio libera in causa'. A embriaguez voluntária não exclui a imputabilidade."
        },
        {
            id: 615,
            enunciado: "O concurso de pessoas exige pluralidade de agentes, relevância causal, vínculo subjetivo e identidade de infração penal.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Estes são os requisitos essenciais para a configuração do concurso de agentes."
        },
        {
            id: 616,
            enunciado: "O crime de prevaricação consiste em retardar ou deixar de praticar, indevidamente, ato de ofício, ou praticá-lo contra disposição expressa de lei, para satisfazer interesse ou sentimento pessoal.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Esta é a definição exata do crime de prevaricação, previsto no Art. 319 do Código Penal."
        },
        {
            id: 617,
            enunciado: "A prescrição da pretensão punitiva do Estado é interrompida pelo recebimento da denúncia ou queixa.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O recebimento da peça acusatória pelo juiz é um dos marcos interruptivos da prescrição, zerando a contagem do prazo."
        },
        {
            id: 618,
            enunciado: "O crime de homicídio é sempre considerado crime hediondo.",
            respostaCorreta: "Errado",
            justificativa: "Errado. Apenas o homicídio qualificado e o homicídio praticado em atividade típica de grupo de extermínio são considerados hediondos. O homicídio simples não é."
        },
        {
            id: 619,
            enunciado: "Para a configuração do crime de furto, é indispensável que o agente tenha a posse tranquila da coisa subtraída, mesmo que por pouco tempo.",
            respostaCorreta: "Errado",
            justificativa: "Errado. O STF e o STJ adotam a teoria da 'apprehensio' ou 'amotio', segundo a qual o crime de furto se consuma no momento em que a coisa é retirada da esfera de vigilância da vítima, não sendo necessária a posse mansa e pacífica."
        },
        {
            id: 620,
            enunciado: "O princípio da anterioridade penal, expresso pela máxima 'nullum crimen, nulla poena sine praevia lege', significa que não há crime sem lei que o defina, nem pena sem prévia cominação legal.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Trata-se de um dos pilares do Direito Penal, garantindo que ninguém será punido por um fato que não era considerado crime à época em que foi praticado."
        },
        {
            id: 621,
            enunciado: "No concurso formal de crimes, o agente, mediante uma só ação ou omissão, pratica dois ou mais crimes, idênticos ou não.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Essa é a definição do concurso formal. Aplica-se a pena do crime mais grave, aumentada de um sexto até metade."
        },
        {
            id: 622,
            enunciado: "A tentativa branca, ou incruenta, é aquela em que o objeto material do crime não é atingido.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Por exemplo, em uma tentativa de homicídio, se a vítima não é atingida por nenhum disparo."
        },
        {
            id: 623,
            enunciado: "O crime de estelionato admite a modalidade culposa.",
            respostaCorreta: "Errado",
            justificativa: "Errado. O estelionato, por sua natureza (obter vantagem ilícita, induzindo alguém a erro), exige dolo. Não há previsão de estelionato culposo."
        },
        {
            id: 624,
            enunciado: "A idade da vítima é irrelevante para a configuração do crime de estupro de vulnerável.",
            respostaCorreta: "Errado",
            justificativa: "Errado. O crime de estupro de vulnerável (Art. 217-A) se configura, entre outras hipóteses, quando a vítima é menor de 14 anos, sendo a idade um elemento essencial do tipo."
        },
        {
            id: 625,
            enunciado: "Funcionário público que exige tributo que sabe ser indevido comete o crime de excesso de exação.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Este é o crime previsto no Art. 316, § 1º, do Código Penal."
        }
    ],
    "Direitos Humanos": [
        {
            id: 701,
            enunciado: "A Declaração Universal dos Direitos Humanos (DUDH) tem força de tratado internacional vinculante.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A DUDH foi adotada como uma resolução e, originalmente, não tinha força vinculante. Ela tem o status de uma declaração de princípios."
        },
        {
            id: 702,
            enunciado: "Os direitos de primeira geração exigem uma abstenção do Estado, sendo chamados de liberdades negativas.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Os direitos de primeira geração (direitos civis e políticos) impõem ao Estado um dever de não fazer, de não interferir na liberdade do indivíduo."
        },
        {
            id: 703,
            enunciado: "No Brasil, tratados de direitos humanos aprovados com quórum de emenda constitucional são equivalentes às próprias emendas.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Esta é a regra do § 3º do Art. 5º da Constituição Federal (aprovação em dois turnos, por três quintos dos votos)."
        },
        {
            id: 704,
            enunciado: "A tortura é permitida em situações excepcionais, como em caso de guerra declarada.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A proibição da tortura é um direito absoluto, inderrogável. Não se admite exceção em nenhuma circunstância."
        },
        {
            id: 705,
            enunciado: "O princípio da indivisibilidade dos direitos humanos significa que os direitos civis e políticos são mais importantes que os sociais.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A indivisibilidade significa que todos os direitos humanos são igualmente importantes e inter-relacionados. Não há hierarquia entre eles."
        },
        {
            id: 706,
            enunciado: "O Programa Nacional de Direitos Humanos (PNDH-3) tem força de lei.",
            respostaCorreta: "Errado",
            justificativa: "Errado. O PNDH é um decreto do Poder Executivo que serve como um guia para as políticas públicas, mas não tem status de lei ordinária."
        },
        {
            id: 707,
            enunciado: "A responsabilidade primária pela proteção dos direitos humanos é das ONGs.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A responsabilidade primária é dos Estados. As ONGs desempenham um papel fundamental, mas a obrigação principal recai sobre o poder público."
        },
        {
            id: 708,
            enunciado: "Os direitos sociais, como saúde e educação, são de segunda dimensão e exigem uma atuação positiva do Estado.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Diferentemente dos de primeira dimensão, os direitos de segunda exigem que o Estado atue e preste serviços."
        },
        {
            id: 709,
            enunciado: "As decisões da Corte Interamericana de Direitos Humanos são vinculantes para o Brasil.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O Brasil reconhece a jurisdição da Corte, e suas sentenças devem ser cumpridas pelo Estado brasileiro."
        },
        {
            id: 710,
            enunciado: "O direito à autodeterminação dos povos é um exemplo de direito de terceira dimensão.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Os direitos de terceira dimensão são direitos de solidariedade, que pertencem a toda a coletividade."
        },
        {
            id: 711,
            enunciado: "Qualquer pessoa pode acionar diretamente a Corte Interamericana de Direitos Humanos.",
            respostaCorreta: "Errado",
            justificativa: "Errado. Apenas a Comissão Interamericana de Direitos Humanos e os Estados-partes podem submeter um caso à Corte. Indivíduos devem primeiro peticionar à Comissão."
        },
        {
            id: 712,
            enunciado: "O princípio do 'não retrocesso social' veda que o legislador suprima ou restrinja direitos sociais já concretizados.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Esse princípio protege as conquistas sociais, impedindo que políticas públicas que efetivam direitos sociais sejam arbitrariamente eliminadas."
        },
        {
            id: 713,
            enunciado: "A universalidade dos direitos humanos pode ser relativizada por costumes culturais locais.",
            respostaCorreta: "Certo",
            justificativa: "Correto. A visão predominante é de um universalismo mitigado, que reconhece a universalidade, mas admite que sua implementação pode dialogar com as especificidades culturais."
        },
        {
            id: 714,
            enunciado: "O 'habeas corpus' e o mandado de segurança são 'remédios constitucionais' para proteger direitos fundamentais.",
            respostaCorreta: "Certo",
            justificativa: "Correto. São instrumentos jurídicos previstos na Constituição para garantir a proteção de direitos específicos."
        },
        {
            id: 715,
            enunciado: "A idade mínima para responsabilidade penal no Brasil (18 anos) pode ser alterada por emenda constitucional.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A inimputabilidade penal dos menores de dezoito anos é considerada um direito fundamental e, portanto, está protegida como cláusula pétrea."
        },
        {
            id: 716,
            enunciado: "O Pacto de San José da Costa Rica tem status de norma supralegal no ordenamento jurídico brasileiro, estando abaixo da Constituição e acima das leis ordinárias.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Conforme entendimento do STF, os tratados de direitos humanos não aprovados com o quórum de emenda constitucional possuem status supralegal."
        },
        {
            id: 717,
            enunciado: "A pena de morte é absolutamente vedada pela Constituição Federal de 1988.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A Constituição veda a pena de morte como regra, mas a admite como exceção em caso de guerra declarada, nos termos do art. 84, XIX."
        },
        {
            id: 718,
            enunciado: "O direito à vida, previsto na Constituição e em tratados de direitos humanos, protege apenas a vida extrauterina.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A proteção ao direito à vida se inicia desde a concepção, garantindo também a vida intrauterina, embora o tema do aborto seja objeto de intenso debate jurídico."
        },
        {
            id: 719,
            enunciado: "O direito à liberdade de expressão é absoluto e não pode ser limitado.",
            respostaCorreta: "Errado",
            justificativa: "Errado. Nenhum direito fundamental é absoluto. A liberdade de expressão pode ser limitada quando colide com outros direitos, como o direito à honra, à imagem ou em casos de discurso de ódio."
        },
        {
            id: 720,
            enunciado: "O Sistema Global de proteção dos Direitos Humanos é também conhecido como sistema da ONU.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O Sistema Global é o conjunto de normas e órgãos criados no âmbito da Organização das Nações Unidas (ONU) para a promoção e proteção dos direitos humanos em todo o mundo."
        },
        {
            id: 721,
            enunciado: "O Incidente de Deslocamento de Competência (IDC) permite que crimes graves contra os direitos humanos sejam julgados pela Justiça Federal, se houver inércia das autoridades estaduais.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Previsto no § 5º do Art. 109 da CF, o IDC é um instrumento para assegurar o cumprimento de obrigações internacionais de direitos humanos."
        },
        {
            id: 722,
            enunciado: "A teoria do 'mínimo existencial' refere-se ao conjunto de direitos sociais indispensáveis a uma vida digna, que devem ser garantidos pelo Estado.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Essa teoria defende que existe um núcleo de direitos fundamentais, como saúde e educação básica, que não pode ser negado sob a alegação de 'reserva do possível'."
        },
        {
            id: 723,
            enunciado: "O direito ao esquecimento é um direito absoluto, permitindo que qualquer pessoa exija a exclusão de informações sobre seu passado.",
            respostaCorreta: "Errado",
            justificativa: "Errado. O STF decidiu que o direito ao esquecimento não é absoluto e não pode se sobrepor à liberdade de expressão e ao direito à informação, devendo ser analisado caso a caso."
        },
        {
            id: 724,
            enunciado: "O direito de propriedade é um direito humano de primeira dimensão.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O direito de propriedade é um direito civil clássico, portanto, de primeira dimensão, embora deva atender à sua função social."
        },
        {
            id: 725,
            enunciado: "O trabalho escravo contemporâneo se caracteriza apenas pela restrição da liberdade de locomoção do trabalhador.",
            respostaCorreta: "Errado",
            justificativa: "Errado. O Código Penal brasileiro define trabalho análogo à escravidão de forma mais ampla, incluindo a submissão a trabalhos forçados, jornada exaustiva, condições degradantes de trabalho ou restrição de locomoção em razão de dívida."
        }
    ],
    "Ética no Serviço Público": [
        {
            id: 801,
            enunciado: "A moralidade na Administração Pública se limita à distinção entre o bem e o mal, não abrangendo a ideia de honestidade.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A moralidade administrativa, segundo o Decreto 1.171/94, abrange não apenas a distinção entre bem/mal, mas também a adequação entre a conduta e a finalidade pública, exigindo honestidade e boa-fé."
        },
        {
            id: 802,
            enunciado: "O servidor público deve ter a consciência de que seu trabalho é regido por princípios éticos que se sobrepõem à sua vida particular.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O Código de Ética estabelece que o trabalho do servidor está integrado à sua vida particular, e os fatos e atos de sua vida privada podem acrescer ou diminuir seu bom conceito na vida funcional."
        },
        {
            id: 803,
            enunciado: "O uso do cargo para obter qualquer tipo de favoritismo, para si ou para outrem, constitui uma das principais vedações ao servidor público.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Utilizar o cargo para lograr proveito pessoal ou de terceiro em detrimento da dignidade da função pública é expressamente vedado."
        },
        {
            id: 804,
            enunciado: "A ausência injustificada do servidor de seu local de trabalho é uma conduta que afeta apenas a eficiência do serviço, não tendo relevância ética.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A ausência injustificada é uma atitude antiética, pois causa desordem nas relações humanas e prejudica o desempenho da Administração e a prestação de serviços ao cidadão."
        },
        {
            id: 805,
            enunciado: "A cortesia e a boa vontade são deveres do servidor público, devendo ele atender a todos com presteza e urbanidade.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O Código de Ética elenca a cortesia, a boa vontade e o cuidado com o público como deveres fundamentais do servidor."
        },
        {
            id: 806,
            enunciado: "A Comissão de Ética pode aplicar a penalidade de demissão ao servidor que violar as normas éticas.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A única penalidade que a Comissão de Ética pode aplicar é a de censura. Outras possíveis sanções, como a demissão, devem ser apuradas em processo administrativo disciplinar."
        },
        {
            id: 807,
            enunciado: "O servidor público pode deixar de utilizar os avanços técnicos e científicos ao seu alcance para o exercício de sua função.",
            respostaCorreta: "Errado",
            justificativa: "Errado. É vedado ao servidor deixar de utilizar os avanços técnicos, pois isso representa um descaso com o serviço público e com o cidadão."
        },
        {
            id: 808,
            enunciado: "A função pública é considerada um exercício profissional e se integra à vida particular do servidor público.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Os atos e fatos da vida privada do servidor podem impactar seu conceito funcional, conforme o Código de Ética."
        },
        {
            id: 809,
            enunciado: "O servidor que apresentar um atestado médico falso para justificar uma falta está cometendo apenas uma infração administrativa, sem repercussão ética.",
            respostaCorreta: "Errado",
            justificativa: "Errado. O ato de usar de artifícios para procrastinar ou dificultar o exercício regular de direito por qualquer pessoa é uma conduta vedada e antiética."
        },
        {
            id: 810,
            enunciado: "É dever do servidor público ser probo, reto, leal e justo, demonstrando toda a integridade do seu caráter.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Essas qualidades são listadas como deveres fundamentais, escolhendo sempre, quando estiver diante de duas opções, a melhor e mais vantajosa para o bem comum."
        },
        {
            id: 811,
            enunciado: "Atrasos habituais no cumprimento de suas tarefas são considerados uma forma de desleixo e desrespeito ao serviço público.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O dever de pontualidade e assiduidade é fundamental, e a sua violação é uma atitude antiética."
        },
        {
            id: 812,
            enunciado: "O servidor pode se omitir diante de uma irregularidade ocorrida em seu setor, desde que não tenha participado diretamente dela.",
            respostaCorreta: "Errado",
            justificativa: "Errado. É vedado ao servidor ser conivente com erro ou infração a este Código de Ética ou ao Código de sua profissão."
        },
        {
            id: 813,
            enunciado: "A publicidade de qualquer ato administrativo constitui requisito de eficácia e moralidade.",
            respostaCorreta: "Certo",
            justificativa: "Correto. A transparência é um pilar da administração pública e um princípio ético essencial para o controle social."
        },
        {
            id: 814,
            enunciado: "Permitir que perseguições, simpatias ou interesses de ordem pessoal interfiram no trato com o público é uma conduta aceitável.",
            respostaCorreta: "Errado",
            justificativa: "Errado. É vedado ao servidor público permitir que simpatias, antipatias, caprichos ou interesses pessoais interfiram em suas decisões e no trato com o público."
        },
        {
            id: 815,
            enunciado: "A finalidade do Código de Ética é, exclusivamente, punir os servidores que cometem desvios de conduta.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A finalidade principal é orientar e conscientizar o servidor sobre a conduta ética, visando a excelência no serviço público. A sanção é uma consequência, mas não o único fim."
        },
        {
            id: 816,
            enunciado: "O decoro e o zelo são elementos essenciais da conduta ética do servidor público.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O Decreto nº 1.171/94 estabelece que o servidor deve agir com zelo, diligência e observar as normas legais e regulamentares, preservando o decoro da função pública."
        },
        {
            id: 817,
            enunciado: "É permitido ao servidor público receber presentes de qualquer valor, desde que não influenciem suas decisões.",
            respostaCorreta: "Errado",
            justificativa: "Errado. É vedado receber presentes, comissões ou vantagens de qualquer espécie em razão de suas atribuições. A lei prevê exceções para brindes de baixo valor econômico."
        },
        {
            id: 818,
            enunciado: "A verdade é um princípio ético fundamental, e o servidor não deve alterá-la ou falseá-la, mesmo que contrarie os interesses da própria Administração Pública.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O servidor deve pautar sua conduta pela verdade, não admitindo a omissão ou a falsidade, pois a verdade é um requisito para a moralidade e a eficácia do serviço público."
        },
        {
            id: 819,
            enunciado: "O sigilo sobre assuntos da repartição é um dever que pode ser quebrado para beneficiar amigos ou parentes.",
            respostaCorreta: "Errado",
            justificativa: "Errado. O dever de sigilo é fundamental para proteger informações restritas. Quebrá-lo para fins pessoais constitui grave falta ética e, a depender do caso, crime."
        },
        {
            id: 820,
            enunciado: "A resistência a todas as pressões de superiores hierárquicos que visem obter vantagens indevidas é uma atitude eticamente exigida do servidor.",
            respostaCorreta: "Certo",
            justificativa: "Correto. É um dever do servidor resistir a pressões que busquem o descumprimento da lei ou que atentem contra o interesse público e a ética."
        },
        {
            id: 821,
            enunciado: "O servidor pode exercer atividade profissional fora do seu cargo público, mesmo que gere conflito de interesses.",
            respostaCorreta: "Errado",
            justificativa: "Errado. É vedado ao servidor o exercício de atividades que sejam incompatíveis com o horário e as atribuições do cargo ou que gerem conflito de interesses com a função pública."
        },
        {
            id: 822,
            enunciado: "A participação em movimentos e estudos que se relacionem com a melhoria do exercício de suas funções é um dever do servidor.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O servidor deve buscar o aperfeiçoamento contínuo, mantendo-se atualizado com as instruções, normas e missões de seu órgão."
        },
        {
            id: 823,
            enunciado: "O servidor pode apresentar-se embriagado no serviço, desde que seja fora do horário de atendimento ao público.",
            respostaCorreta: "Errado",
            justificativa: "Errado. É vedado apresentar-se embriagado no serviço ou fora dele habitualmente. Tal conduta compromete a imagem e a dignidade da função pública."
        },
        {
            id: 824,
            enunciado: "O assédio moral no ambiente de trabalho é uma conduta antiética que atenta contra a dignidade do servidor e o bom andamento do serviço.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O assédio moral, caracterizado por condutas abusivas e humilhantes, é uma grave violação da ética no serviço público."
        },
        {
            id: 825,
            enunciado: "A criação de uma comissão de ética é obrigatória em todos os órgãos e entidades da Administração Pública Federal.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O Decreto 1.171/94 determina que todos os órgãos e entidades do Poder Executivo Federal devem criar uma Comissão de Ética para orientar e fiscalizar a conduta dos servidores."
        }
    ],
    "Geopolítica Brasileira": [
        {
            id: 901,
            enunciado: "O Brasil faz fronteira com todos os países da América do Sul, exceto Chile e Equador.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O Brasil possui uma vasta fronteira terrestre, mas não tem limites com o Chile e o Equador."
        },
        {
            id: 902,
            enunciado: "O MERCOSUL, do qual o Brasil é membro fundador, é um bloco econômico que já atingiu o estágio de mercado comum.",
            respostaCorreta: "Errado",
            justificativa: "Errado. O MERCOSUL é classificado como uma união aduaneira imperfeita. Ainda não alcançou o estágio de mercado comum, que pressupõe a livre circulação de pessoas, bens, serviços e capitais."
        },
        {
            id: 903,
            enunciado: "A Amazônia Azul é o nome dado à área da floresta amazônica onde se concentram os maiores recursos hídricos do país.",
            respostaCorreta: "Errado",
            justificativa: "Errado. Amazônia Azul é a denominação dada à Zona Econômica Exclusiva (ZEE) do Brasil, uma imensa área oceânica rica em recursos naturais."
        },
        {
            id: 904,
            enunciado: "O Pré-Sal é uma importante reserva de petróleo e gás localizada na plataforma continental brasileira, sendo um ativo estratégico para o país.",
            respostaCorreta: "Certo",
            justificativa: "Correto. As reservas do Pré-Sal representam uma das maiores descobertas de petróleo do mundo nas últimas décadas, conferindo ao Brasil uma posição de destaque no cenário energético global."
        },
        {
            id: 905,
            enunciado: "O BRICS é uma aliança militar formada por Brasil, Rússia, Índia, China e África do Sul.",
            respostaCorreta: "Errado",
            justificativa: "Errado. O BRICS é um agrupamento de cooperação econômica, política e financeira, não uma aliança militar como a OTAN."
        },
        {
            id: 906,
            enunciado: "A Faixa de Fronteira no Brasil é uma área de 150 km de largura ao longo da fronteira terrestre, considerada fundamental para a defesa nacional.",
            respostaCorreta: "Certo",
            justificativa: "Correto. A legislação brasileira define essa faixa como uma área estratégica onde certas atividades, como a aquisição de terras por estrangeiros, são reguladas."
        },
        {
            id: 907,
            enunciado: "O Aquífero Guarani, um dos maiores reservatórios de água doce subterrânea do mundo, está localizado inteiramente dentro do território brasileiro.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A maior parte do Aquífero Guarani está no Brasil, mas ele também se estende por territórios do Uruguai, Argentina e Paraguai."
        },
        {
            id: 908,
            enunciado: "A transposição do Rio São Francisco é um projeto geopolítico que visa garantir a segurança hídrica para a região Nordeste do Brasil.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O projeto tem como objetivo levar água do rio para áreas do semiárido nordestino, mitigando os efeitos da seca e promovendo o desenvolvimento regional."
        },
        {
            id: 909,
            enunciado: "O Brasil pleiteia um assento permanente no Conselho de Segurança da ONU, argumentando a favor de uma maior representatividade de países em desenvolvimento.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Essa é uma das principais bandeiras da política externa brasileira, defendendo uma reforma na estrutura de governança global para refletir o cenário geopolítico atual."
        },
        {
            id: 910,
            enunciado: "A integração da infraestrutura sul-americana, com projetos como estradas bioceânicas, é de pouco interesse para a geopolítica brasileira.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A integração logística é de altíssimo interesse, pois facilita o escoamento da produção brasileira para os mercados do Pacífico, reduzindo custos e dependência dos portos do Atlântico."
        },
        {
            id: 911,
            enunciado: "O Brasil é o maior produtor e exportador mundial de café, soja e minério de ferro.",
            respostaCorreta: "Errado",
            justificativa: "Errado. Embora seja um líder global, a afirmação contém imprecisões. O Brasil lidera na produção e exportação de soja e café, mas não na de minério de ferro (a Austrália é a maior exportadora)."
        },
        {
            id: 912,
            enunciado: "A UNASUL (União de Nações Sul-Americanas) é um projeto de integração regional que foi descontinuado com a saída de importantes membros, incluindo o Brasil.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O bloco enfrentou uma crise política nos últimos anos, levando à suspensão ou saída da maioria de seus membros, enfraquecendo o projeto de integração."
        },
        {
            id: 913,
            enunciado: "A posição geográfica do Brasil, distante dos principais focos de tensão geopolítica mundial, confere ao país uma vantagem estratégica de segurança.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Estar localizado em uma 'zona de paz', sem conflitos fronteiriços graves e longe das principais disputas de poder globais, é considerado um importante ativo geopolítico."
        },
        {
            id: 914,
            enunciado: "O programa espacial brasileiro, apesar dos desafios, é relevante para a soberania nacional, especialmente na área de sensoriamento remoto e comunicação.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O desenvolvimento de satélites e veículos lançadores próprios é estratégico para a autonomia do país em áreas como monitoramento ambiental (Amazônia) e comunicações seguras."
        },
        {
            id: 915,
            enunciado: "A Tríplice Fronteira entre Brasil, Argentina e Paraguai é uma área de intensa cooperação e sem a presença de atividades ilícitas.",
            respostaCorreta: "Errado",
            justificativa: "Errado. Embora haja cooperação, a Tríplice Fronteira é também conhecida por ser uma área vulnerável a atividades ilícitas como contrabando, descaminho e tráfico, exigindo forte atuação das forças de segurança."
        },
        {
            id: 916,
            enunciado: "O 'Arco do Desmatamento' é uma expressão que se refere a uma área que se estende do oeste do Maranhão ao leste do Acre, onde se concentram os maiores índices de desflorestação da Amazônia.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Essa região é o epicentro da expansão da fronteira agrícola sobre a floresta, sendo uma área de grande preocupação ambiental e geopolítica."
        },
        {
            id: 917,
            enunciado: "O Brasil não possui armas nucleares devido à sua adesão ao Tratado de Não Proliferação de Armas Nucleares (TNP).",
            respostaCorreta: "Certo",
            justificativa: "Correto. A Constituição Brasileira também veda o uso da energia nuclear para fins não pacíficos. A adesão ao TNP e o acordo com a Argentina (ABACC) reforçam esse compromisso."
        },
        {
            id: 918,
            enunciado: "A Zona Franca de Manaus foi criada com o objetivo geopolítico de ocupar e desenvolver a região amazônica.",
            respostaCorreta: "Certo",
            justificativa: "Correto. A criação da ZFM na década de 1960 foi uma estratégia dos governos militares para integrar a Amazônia ao restante do país, atraindo indústrias e população para uma área considerada um 'vazio demográfico'."
        },
        {
            id: 919,
            enunciado: "O Brasil é autossuficiente na produção de petróleo.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Com a exploração do Pré-Sal, o Brasil alcançou a autossuficiência na produção de petróleo, embora ainda importe tipos específicos de óleo e exporte outros, por questões de logística e qualidade."
        },
        {
            id: 920,
            enunciado: "A presença de grandes corporações internacionais na exploração de minérios na Amazônia não gera conflitos socioambientais.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A mineração em larga escala na Amazônia é frequentemente associada a graves conflitos socioambientais, envolvendo disputas por terras com comunidades indígenas e quilombolas, poluição de rios e desmatamento."
        },
        {
            id: 921,
            enunciado: "O Conselho de Defesa Sul-Americano (CDS) é um órgão da OTAN para monitoramento da América do Sul.",
            respostaCorreta: "Errado",
            justificativa: "Errado. O CDS era um órgão da UNASUL, concebido como um mecanismo de consulta, cooperação e coordenação em matéria de defesa entre os países sul-americanos, sem caráter de aliança militar tradicional."
        },
        {
            id: 922,
            enunciado: "O Cerrado é considerado o 'berço das águas' no Brasil, pois nele nascem rios que formam importantes bacias hidrográficas do país.",
            respostaCorreta: "Certo",
            justificativa: "Correto. No Cerrado estão as nascentes de rios que formam bacias como a Amazônica, a do Paraná e a do São Francisco, o que lhe confere uma importância hídrica estratégica."
        },
        {
            id: 923,
            enunciado: "A matriz energética brasileira é predominantemente baseada em fontes não renováveis, como o petróleo e o carvão.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A matriz energética do Brasil é uma das mais limpas do mundo, com alta participação de fontes renováveis, especialmente a hídrica, além de eólica, solar e biomassa."
        },
        {
            id: 924,
            enunciado: "O Tratado de Cooperação Amazônica (TCA) é um acordo entre os países amazônicos que visa promover o desenvolvimento sustentável e a soberania sobre a região.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Assinado em 1978, o tratado é a base da Organização do Tratado de Cooperação Amazônica (OTCA), que busca a cooperação entre os países membros para o desenvolvimento harmônico da Amazônia."
        },
        {
            id: 925,
            enunciado: "A questão dos refugiados e migrantes venezuelanos no Brasil concentra-se exclusivamente no estado de Roraima.",
            respostaCorreta: "Errado",
            justificativa: "Errado. Embora Roraima seja a principal porta de entrada, o governo brasileiro, por meio da Operação Acolhida, tem promovido a interiorização dos migrantes e refugiados, distribuindo-os por diversos estados do país."
        }
    ],
    "Direito Processual Penal": [
        {
            id: 1001,
            enunciado: "O inquérito policial é indispensável para o oferecimento da denúncia pelo Ministério Público.",
            respostaCorreta: "Errado",
            justificativa: "Errado. O inquérito policial é um procedimento administrativo dispensável. Se o Ministério Público já possuir elementos de informação suficientes, pode oferecer a denúncia diretamente."
        },
        {
            id: 1002,
            enunciado: "A autoridade policial pode arquivar autos de inquérito policial se verificar que o fato investigado não constitui crime.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A autoridade policial não pode arquivar o inquérito. Uma vez iniciado, ela deve relatá-lo e encaminhá-lo ao Poder Judiciário, cabendo ao Ministério Público promover o arquivamento, que será homologado pelo juiz."
        },
        {
            id: 1003,
            enunciado: "O ofendido ou seu representante legal poderá requerer a instauração de inquérito policial.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Nos crimes de ação penal pública, o ofendido pode requerer a instauração do inquérito, e nos de ação privada, ele pode apresentar a queixa-crime."
        },
        {
            id: 1004,
            enunciado: "A prisão em flagrante deve ser comunicada imediatamente ao juiz competente, ao Ministério Público e à família do preso ou à pessoa por ele indicada.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Trata-se de uma garantia constitucional (Art. 5º, LXII, da CF) e uma previsão do Código de Processo Penal."
        },
        {
            id: 1005,
            enunciado: "A confissão do acusado, por si só, é suficiente para a sua condenação.",
            respostaCorreta: "Errado",
            justificativa: "Errado. No sistema processual penal brasileiro, vigora o princípio do livre convencimento motivado. A confissão é um meio de prova, mas deve ser corroborada por outros elementos probatórios."
        },
        {
            id: 1006,
            enunciado: "A busca domiciliar pode ser realizada durante a noite, desde que haja autorização judicial.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A Constituição Federal estabelece que 'a casa é asilo inviolável', só podendo nela penetrar, sem consentimento do morador, durante o dia, por determinação judicial (além das exceções de flagrante delito, desastre, ou para prestar socorro)."
        },
        {
            id: 1007,
            enunciado: "O assistente de acusação pode recorrer da sentença absolutória.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O Código de Processo Penal e a jurisprudência do STF (Súmula 210) garantem ao assistente de acusação o direito de recorrer, inclusive da sentença que absolve o réu."
        },
        {
            id: 1008,
            enunciado: "A prisão preventiva pode ser decretada em qualquer fase da investigação policial ou do processo penal, mas não pode ser decretada de ofício pelo juiz.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Com as alterações promovidas pelo Pacote Anticrime (Lei 13.964/2019), o juiz não pode mais decretar a prisão preventiva sem que haja requerimento do Ministério Público, do querelante ou representação da autoridade policial."
        },
        {
            id: 1009,
            enunciado: "As provas obtidas por meios ilícitos são inadmissíveis no processo e devem ser desentranhadas dos autos.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Esta é a regra da inadmissibilidade das provas ilícitas, prevista na Constituição Federal, que também contamina as provas delas derivadas (teoria dos frutos da árvore envenenada)."
        },
        {
            id: 1010,
            enunciado: "No procedimento do júri, a decisão de pronúncia exige prova inequívoca da autoria do crime.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A decisão de pronúncia é um juízo de admissibilidade da acusação. Para pronunciar o réu, o juiz precisa se convencer da materialidade do fato e da existência de indícios suficientes de autoria, não sendo necessária prova cabal."
        },
        {
            id: 1011,
            enunciado: "O habeas corpus é a ação cabível sempre que alguém sofrer ou se achar ameaçado de sofrer violência ou coação em sua liberdade de locomoção, por ilegalidade ou abuso de poder.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Essa é a definição constitucional do habeas corpus, um dos mais importantes remédios constitucionais para a proteção da liberdade individual."
        },
        {
            id: 1012,
            enunciado: "A ação penal nos crimes contra a honra (calúnia, difamação e injúria) é, em regra, pública incondicionada.",
            respostaCorreta: "Errado",
            justificativa: "Errado. Em regra, a ação penal nos crimes contra a honra é de iniciativa privada, ou seja, depende de queixa-crime do ofendido."
        },
        {
            id: 1013,
            enunciado: "O exame de corpo de delito é indispensável nas infrações que deixam vestígios, não podendo ser suprido nem mesmo pela confissão do acusado.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O Art. 158 do CPP estabelece essa regra. Apenas se os vestígios tiverem desaparecido é que a prova testemunhal poderá suprir-lhe a falta."
        },
        {
            id: 1014,
            enunciado: "O acordo de não persecução penal (ANPP) pode ser proposto pelo Ministério Público em crimes com pena mínima inferior a 4 anos, cometidos sem violência ou grave ameaça.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O ANPP, introduzido pelo Pacote Anticrime, é um negócio jurídico pré-processual que visa evitar o início do processo penal, mediante o cumprimento de certas condições pelo investigado."
        },
        {
            id: 1015,
            enunciado: "A audiência de custódia deve ser realizada em até 48 horas após a prisão em flagrante.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A legislação e as decisões dos tribunais superiores estabelecem o prazo de 24 horas para que a pessoa presa seja apresentada a uma autoridade judicial."
        },
        {
            id: 1016,
            enunciado: "A competência para julgar crimes dolosos contra a vida é do Tribunal do Júri.",
            respostaCorreta: "Certo",
            justificativa: "Correto. A Constituição Federal estabelece a competência do Tribunal do Júri para o julgamento dos crimes dolosos contra a vida, consumados ou tentados."
        },
        {
            id: 1017,
            enunciado: "O princípio do 'in dubio pro reo' (na dúvida, a favor do réu) aplica-se apenas na fase de sentença.",
            respostaCorreta: "Errado",
            justificativa: "Errado. Embora seja mais forte na sentença, o princípio se aplica em todo o processo penal. Na fase de pronúncia, por exemplo, vigora o 'in dubio pro societate' (na dúvida, a favor da sociedade), mas essa é uma exceção."
        },
        {
            id: 1018,
            enunciado: "O reconhecimento de pessoas deve observar formalidades legais, como a colocação do suspeito ao lado de outras pessoas com características semelhantes.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O Art. 226 do CPP estabelece um procedimento para o reconhecimento de pessoas, e a jurisprudência recente do STJ tem reforçado a necessidade de sua observância para a validade da prova."
        },
        {
            id: 1019,
            enunciado: "A interceptação telefônica só pode ser decretada pelo juiz, de ofício ou a requerimento da autoridade policial ou do Ministério Público, para investigação de crimes punidos com detenção.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A Lei 9.296/96 exige que o crime investigado seja punido com pena de reclusão. Além disso, o juiz não pode decretá-la de ofício."
        },
        {
            id: 1020,
            enunciado: "O réu pode ser interrogado por videoconferência, desde que a decisão seja fundamentada e vise atender a uma das finalidades previstas em lei, como a segurança ou a ordem pública.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O interrogatório por videoconferência é uma medida excepcional, mas permitida pelo CPP, garantida a participação do defensor."
        },
        {
            id: 1021,
            enunciado: "A transação penal, prevista na Lei dos Juizados Especiais Criminais, é um acordo que resulta na extinção da punibilidade, mas não impede a reincidência.",
            respostaCorreta: "Certo",
            justificativa: "Correto. A aceitação da transação penal não gera reincidência, mas fica registrada para impedir que o mesmo benefício seja concedido ao autor do fato no período de 5 anos."
        },
        {
            id: 1022,
            enunciado: "A quebra da cadeia de custódia da prova torna a prova inadmissível.",
            respostaCorreta: "Errado",
            justificativa: "Errado. A quebra da cadeia de custódia não torna a prova automaticamente ilícita ou inadmissível. Cabe ao juiz avaliar, no caso concreto, se a alteração foi capaz de comprometer a confiabilidade e a integridade do vestígio."
        },
        {
            id: 1023,
            enunciado: "A delação premiada (colaboração premiada) é um meio de obtenção de prova e um negócio jurídico processual.",
            respostaCorreta: "Certo",
            justificativa: "Correto. A colaboração premiada serve para obter provas contra outros membros de uma organização criminosa e, ao mesmo tempo, é um acordo celebrado entre o Ministério Público (ou a polícia) e o colaborador, que será homologado pelo juiz."
        },
        {
            id: 1024,
            enunciado: "O recurso em sentido estrito (RESE) é cabível contra a decisão que rejeita a denúncia ou queixa.",
            respostaCorreta: "Certo",
            justificativa: "Correto. O Art. 581, I, do Código de Processo Penal, prevê expressamente o cabimento do RESE nessa hipótese."
        },
        {
            id: 1025,
            enunciado: "O Juiz das Garantias, figura introduzida pelo Pacote Anticrime, é responsável pelo controle da legalidade da investigação criminal e pela salvaguarda dos direitos individuais.",
            respostaCorreta: "Certo",
            justificativa: "Correto. Essa foi uma das principais inovações do Pacote Anticrime, visando separar o juiz da fase de investigação do juiz da fase de instrução e julgamento, embora sua implementação esteja suspensa por decisão do STF."
        }
    ]
};

// Exporta o banco de questões para que o servidor.js possa usá-lo
module.exports = bancoDeQuestoes;

