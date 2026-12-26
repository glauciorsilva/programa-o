// Bloco 5 (semanas 9-10): Power BI — 26 tarefas.
import { BASE, A } from "./base.js";

const V = BASE.vendas;
const cat = (v) => A.produto(v.produto_id).categoria;
const unicos = () => [...new Map(BASE.bruto.map((b) => [b.id_venda, b])).values()];
const valorBruto = (s) => Number(s.replace("R$ ", "").replace(".", "").replace(",", "."));
const fatMes = (m) => A.soma(V.filter((v) => A.mes(v) === m));

export const POWERBI = {
  id: "powerbi",
  nome: "Power BI",
  icone: "📈",
  cor: "#c9a400",
  semanas: [9, 10],
  resumo: "A ferramenta de BI mais pedida no Brasil: Power Query para tratar, modelo estrela para organizar, DAX para calcular e relatórios interativos para decidir.",
  ferramenta: "Power BI Desktop, gratuito para Windows (Microsoft Store). No Mac, use uma máquina virtual com Windows ou um computador da escola/trabalho.",
  licoes: [
    {
      titulo: "O fluxo do Power BI",
      html: `<ol>
<li><b>Obter dados</b> (CSV, Excel, banco de dados, web).</li>
<li><b>Transformar</b> no Power Query: tipos, limpeza, colunas novas, mesclar.</li>
<li><b>Modelar</b>: relacionamentos entre tabelas e uma tabela calendário.</li>
<li><b>Calcular</b> com DAX: medidas como Faturamento, Margem %, Atingimento.</li>
<li><b>Visualizar</b>: páginas do relatório, filtros e interações.</li>
<li><b>Publicar</b> no Power BI Service e compartilhar.</li></ol>
<p>Ao importar CSV, em <i>Obter dados &gt; Texto/CSV</i>, use o arquivo <b>padrão</b> e confira a <b>localidade</b> dos tipos (Inglês para ponto decimal).</p>`
    },
    {
      titulo: "Modelo estrela",
      html: `<p>A tabela <b>fato</b> (<code>vendas</code>) fica no centro, com os números e as chaves. As <b>dimensões</b> (<code>produtos</code>, <code>lojas</code>, <code>clientes</code>, <code>Calendario</code>) ficam em volta, ligadas por relacionamentos <b>1:* (um para muitos)</b>.</p>
<ul><li>Um produto aparece <b>uma</b> vez em produtos e <b>muitas</b> vezes em vendas.</li>
<li>Filtros "descem" da dimensão para a fato (direção única é o padrão seguro).</li>
<li>A tabela <code>metas</code> está em outra granularidade (loja + mês). Ligue-a à dimensão de lojas e a uma coluna de mês do calendário, ou crie uma chave <code>loja_id &amp; "-" &amp; mes</code>.</li></ul>`
    },
    {
      titulo: "DAX: medidas, CALCULATE e contexto",
      html: `<pre>Faturamento = SUM(vendas[valor_total])
Qtd Vendas  = COUNTROWS(vendas)
Ticket Médio = DIVIDE([Faturamento], [Qtd Vendas])
Custo       = SUMX(vendas, vendas[quantidade] * RELATED(produtos[custo]))
Lucro       = [Faturamento] - [Custo]
Margem %    = DIVIDE([Lucro], [Faturamento])
Fat. Online = CALCULATE([Faturamento], lojas[canal] = "Online")
% do Total  = DIVIDE([Faturamento], CALCULATE([Faturamento], ALL(lojas)))</pre>
<ul><li><b>Medida</b> é calculada na hora, conforme os filtros do visual (contexto de filtro). <b>Coluna calculada</b> é gravada linha a linha. Prefira medidas para valores somados.</li>
<li><code>CALCULATE</code> muda o contexto de filtro: é a função mais importante do DAX.</li>
<li><code>DIVIDE</code> evita erro de divisão por zero.</li>
<li>No Power BI em português, o separador de argumentos pode ser <code>;</code>.</li></ul>`
    },
    {
      titulo: "Inteligência de tempo",
      html: `<p>Com uma tabela calendário marcada como <i>tabela de datas</i>, o DAX ganha funções de tempo:</p>
<pre>Calendario = CALENDAR(DATE(2025,7,1), DATE(2026,6,30))
Fat. Acumulado Ano = TOTALYTD([Faturamento], Calendario[Date])
Fat. Mês Anterior  = CALCULATE([Faturamento], DATEADD(Calendario[Date], -1, MONTH))
Variação %         = DIVIDE([Faturamento] - [Fat. Mês Anterior], [Fat. Mês Anterior])</pre>
<p>Com mais anos de dados, <code>SAMEPERIODLASTYEAR</code> compara com o ano anterior.</p>`
    },
    {
      titulo: "Relatório que as pessoas usam",
      html: `<ul>
<li>Página 1 <b>executiva</b> (indicadores e tendência), página 2 de <b>análise</b>, página 3 de <b>detalhe</b> (drill-through).</li>
<li>Segmentações (slicers) no topo ou à esquerda, sempre no mesmo lugar.</li>
<li>Use <b>indicadores com comparação</b> (meta, mês anterior) e formatação condicional para chamar atenção.</li>
<li>Indicadores-chave em cartões, tendência em linha, comparação em barras, detalhe em matriz.</li>
<li>Indicadores de desempenho: tamanho de fonte, contraste, texto alternativo para acessibilidade.</li></ul>`
    }
  ],
  mercado: `<ul>
<li><b>Nas vagas:</b> Power BI é a ferramenta de BI mais pedida em vagas de analista de dados no Brasil, quase sempre junto com SQL e Excel. Pedem DAX, Power Query e modelagem.</li>
<li><b>Teste técnico comum:</b> receber CSVs, montar o modelo, criar medidas (faturamento, margem, variação) e entregar o .pbix com 2 ou 3 páginas.</li>
<li><b>Perguntas de entrevista:</b> "Medida × coluna calculada?", "O que faz o CALCULATE?", "Por que usar tabela calendário?", "O que é modelo estrela?", "Relacionamento 1:* × *:*?".</li>
<li><b>Para o portfólio:</b> o .pbix da tarefa 26 no GitHub, com prints das páginas e o README explicando as medidas.</li>
<li><b>Certificação:</b> PL-300 (Microsoft Power BI Data Analyst) é a mais reconhecida.</li>
</ul>`,
  tarefas: [
    // ===== Semana 9 =====
    { id: "pb01", titulo: "Instalar e carregar as tabelas", arquivos: ["vendas", "produtos", "lojas", "clientes", "metas"],
      enunciado: "Instale o Power BI Desktop e carregue os 5 CSVs (vendas, produtos, lojas, clientes e metas).",
      passos: "<i>Página Inicial &gt; Obter dados &gt; Texto/CSV</i>, um de cada vez, clicando em <b>Transformar dados</b> para conferir os tipos antes de carregar.",
      pergunta: "Quantas linhas a tabela vendas carregou?", resposta: { tipo: "inteiro", calc: () => V.length } },
    { id: "pb02", titulo: "Power Query: limpar a base antiga", arquivos: ["vendas_bruto"],
      enunciado: "Carregue <code>vendas_bruto.csv</code> e, no Power Query: apare e coloque em maiúsculas iniciais a loja e o pagamento, troque \"R$ \" por nada, mude o valor para número (localidade Português Brasil), remova duplicatas por id_venda e filtre os valores vazios.",
      passos: "Para o tipo com vírgula decimal: botão direito na coluna &gt; <i>Alterar tipo &gt; Usando localidade &gt; Número decimal / Português (Brasil)</i>. Veja os passos em <b>Etapas aplicadas</b>.",
      pergunta: "Qual o total da coluna valor depois da limpeza?", resposta: { tipo: "moeda", calc: () => A.soma(unicos().filter((b) => b.valor), (b) => valorBruto(b.valor)) } },
    { id: "pb03", titulo: "Modelo estrela", arquivos: ["vendas", "produtos", "lojas", "clientes"],
      enunciado: "Na exibição de <b>Modelo</b>, crie os relacionamentos 1:* de produtos, lojas e clientes para vendas.",
      passos: "Arraste <code>produtos[id]</code> até <code>vendas[produto_id]</code>, e assim por diante. Confira cardinalidade <b>Um para muitos</b> e direção <b>Única</b>.",
      conferir: ["As dimensões ficam do lado \"1\" e vendas do lado \"*\"", "Um gráfico por categoria soma o mesmo total da base", "Não há relacionamento muitos para muitos"] },
    { id: "pb04", titulo: "Tabela calendário", arquivos: [],
      enunciado: "Crie a tabela <code>Calendario</code> com DAX e as colunas Ano, Mês, Nome do mês e AnoMês. Marque como tabela de datas e relacione com <code>vendas[data]</code>.",
      passos: "<i>Modelagem &gt; Nova tabela</i>: <code>Calendario = CALENDAR(DATE(2025,7,1), DATE(2026,6,30))</code>. Colunas: <code>Ano = YEAR([Date])</code>, <code>AnoMes = FORMAT([Date], \"yyyy-mm\")</code>. Ordene o nome do mês pelo número do mês.",
      pergunta: "Quantos dias (linhas) tem a tabela Calendario?", resposta: { tipo: "inteiro", calc: () => 365 } },
    { id: "pb05", titulo: "Medida Faturamento", arquivos: ["vendas"],
      enunciado: "Crie uma tabela vazia <code>_Medidas</code> para organizar e a medida <code>Faturamento = SUM(vendas[valor_total])</code>. Mostre num cartão.",
      passos: "<i>Página Inicial &gt; Inserir dados</i> cria uma tabela vazia. Formate a medida como Moeda (R$).",
      pergunta: "Quanto o cartão mostra?", resposta: { tipo: "moeda", calc: () => A.soma(V) } },
    { id: "pb06", titulo: "Ticket Médio com DIVIDE", arquivos: ["vendas"],
      enunciado: "Crie <code>Qtd Vendas = COUNTROWS(vendas)</code> e <code>Ticket Médio = DIVIDE([Faturamento], [Qtd Vendas])</code>.",
      passos: "Reaproveite medidas dentro de medidas: fica mais fácil de manter.",
      pergunta: "Qual o ticket médio?", resposta: { tipo: "moeda", calc: () => A.r2(A.soma(V) / V.length) } },
    { id: "pb07", titulo: "Custo com SUMX e RELATED", arquivos: ["vendas", "produtos"],
      enunciado: "Crie <code>Custo = SUMX(vendas, vendas[quantidade] * RELATED(produtos[custo]))</code>.",
      passos: "<code>SUMX</code> percorre a tabela linha a linha; <code>RELATED</code> busca o valor na dimensão pelo relacionamento.",
      pergunta: "Qual o custo total?", resposta: { tipo: "moeda", calc: () => A.soma(V, A.custo) } },
    { id: "pb08", titulo: "Lucro e Margem %", arquivos: ["vendas", "produtos"],
      enunciado: "Crie <code>Lucro = [Faturamento] - [Custo]</code> e <code>Margem % = DIVIDE([Lucro], [Faturamento])</code>. Mostre por categoria.",
      passos: "Formate Margem % como Porcentagem com 1 casa.",
      pergunta: "Qual a margem de Papelaria (em %)?", resposta: { tipo: "pct", calc: () => { const p = V.filter((v) => cat(v) === "Papelaria"); return (A.soma(p, A.lucro) / A.soma(p)) * 100; } } },
    { id: "pb09", titulo: "CALCULATE: vendas com desconto", arquivos: ["vendas"],
      enunciado: "Crie <code>Fat. com Desconto = CALCULATE([Faturamento], vendas[desconto] &gt; 0)</code>.",
      passos: "O CALCULATE aplica o filtro extra por cima dos filtros do visual.",
      pergunta: "Quanto foi faturado em vendas com desconto?", resposta: { tipo: "moeda", calc: () => A.soma(V.filter((v) => v.desconto > 0)) } },
    { id: "pb10", titulo: "% do total com ALL", arquivos: ["vendas", "lojas"],
      enunciado: "Crie <code>% Loja = DIVIDE([Faturamento], CALCULATE([Faturamento], ALL(lojas)))</code> e mostre numa tabela por loja.",
      passos: "<code>ALL(lojas)</code> tira o filtro da loja só no denominador.",
      pergunta: "Qual a participação da loja Nova Iguaçu (em %)?", resposta: { tipo: "pct", calc: () => (A.soma(V.filter((v) => v.loja_id === 2)) / A.soma(V)) * 100 } },
    { id: "pb11", titulo: "Primeiros visuais", arquivos: ["vendas"],
      enunciado: "Monte: gráfico de colunas por <code>Calendario[AnoMes]</code>, barras por loja e cartões com Faturamento, Lucro, Margem % e Ticket Médio.",
      passos: "Use os campos do Calendario no eixo, não a data da tabela vendas.",
      conferir: ["Os meses aparecem em ordem", "Os cartões estão formatados", "Os títulos dos visuais dizem o que mostram"] },
    { id: "pb12", titulo: "Segmentações e interações", arquivos: ["vendas"],
      enunciado: "Adicione segmentações por canal, categoria e mês. Em <i>Formatar &gt; Editar interações</i>, faça o gráfico mensal não ser filtrado pela segmentação de mês.",
      passos: "As interações definem quem filtra quem. Teste clicando nas barras.",
      conferir: ["As segmentações filtram os cartões", "O gráfico mensal ignora a segmentação de mês", "Clicar numa barra destaca os outros visuais"] },
    { id: "pb13", titulo: "Matriz categoria × trimestre", arquivos: ["vendas", "produtos"],
      enunciado: "Crie a coluna <code>Trimestre = \"T\" &amp; QUARTER([Date])</code> no Calendario e uma matriz com categoria nas linhas e Ano + Trimestre nas colunas.",
      passos: "Ligue os subtotais e use <i>Formatação condicional &gt; Escalas de cores</i> nos valores.",
      pergunta: "Quanto Casa faturou no 4º trimestre de 2025?", resposta: { tipo: "moeda", calc: () => A.soma(V.filter((v) => cat(v) === "Casa" && A.trimestre(v) === "2025-T4")) } },
    // ===== Semana 10 =====
    { id: "pb14", titulo: "Acumulado do ano (TOTALYTD)", arquivos: ["vendas"],
      enunciado: "Crie <code>Fat. YTD = TOTALYTD([Faturamento], Calendario[Date])</code> e mostre por mês.",
      passos: "O acumulado zera em janeiro (ano civil). Para ano fiscal de julho a junho: <code>TOTALYTD([Faturamento], Calendario[Date], \"06-30\")</code>.",
      pergunta: "Qual o acumulado do ano em dez/2025 (ano civil)?", resposta: { tipo: "moeda", calc: () => A.soma(V.filter((v) => v.data <= "2025-12-31")) } },
    { id: "pb15", titulo: "Mês anterior e variação %", arquivos: ["vendas"],
      enunciado: "Crie <code>Fat. Mês Anterior</code> com DATEADD e <code>Variação %</code> com DIVIDE.",
      passos: "Veja a lição de inteligência de tempo. Mostre as duas medidas numa tabela por AnoMes.",
      pergunta: "Qual a variação de jan/2026 contra dez/2025 (em %)?", resposta: { tipo: "pct", calc: () => ((fatMes("2026-01") - fatMes("2025-12")) / fatMes("2025-12")) * 100 } },
    { id: "pb16", titulo: "Meta e Atingimento %", arquivos: ["vendas", "metas"],
      enunciado: "Ligue <code>metas</code> ao modelo e crie <code>Meta = SUM(metas[meta])</code> e <code>Atingimento % = DIVIDE([Faturamento], [Meta])</code>.",
      passos: "Uma forma simples: relacione metas com lojas (loja_id) e crie no Calendario uma tabela de meses (<code>Meses = DISTINCT(Calendario[AnoMes])</code>) ligada a metas[mes] e ao Calendario.",
      pergunta: "Qual o atingimento da rede em dez/2025 (em %)?", resposta: { tipo: "pct", calc: () => (fatMes("2025-12") / BASE.metas.filter((m) => m.mes === "2025-12").reduce((s, m) => s + m.meta, 0)) * 100 } },
    { id: "pb17", titulo: "Ícones de atingimento", arquivos: ["vendas", "metas"],
      enunciado: "Numa matriz loja × mês com Atingimento %, aplique <i>Formatação condicional &gt; Ícones</i>: verde a partir de 100%, amarelo de 90% a 99%, vermelho abaixo de 90%.",
      passos: "Use <b>Regras</b> com valores em número (1 = 100%).",
      conferir: ["Os ícones aparecem em cada célula", "Dá para ver de longe quem não bateu a meta"] },
    { id: "pb18", titulo: "RANKX de produtos", arquivos: ["vendas", "produtos"],
      enunciado: "Crie <code>Ranking Produto = RANKX(ALL(produtos[nome]), [Faturamento])</code> e mostre numa tabela.",
      passos: "Sem o <code>ALL</code>, todos ficariam em 1º (cada linha só enxerga o próprio produto).",
      pergunta: "Em que posição ficou a Mochila Escolar?", resposta: { tipo: "inteiro", calc: () => A.agrupar(V, (v) => v.produto_id).findIndex((x) => x.k === 12) + 1 } },
    { id: "pb19", titulo: "Filtro Top N", arquivos: ["vendas", "clientes"],
      enunciado: "Num gráfico de barras por cliente, use o filtro do visual <b>N superior = 5</b> por Faturamento.",
      passos: "Painel Filtros &gt; campo nome do cliente &gt; <i>Tipo de filtro: N superior</i>. Atenção: clientes com o mesmo nome são pessoas diferentes, use o id na dica de ferramenta.",
      pergunta: "Quanto os 5 maiores clientes faturaram juntos?", resposta: { tipo: "moeda", calc: () => A.r2(A.agrupar(V.filter((v) => v.cliente_id), (v) => v.cliente_id).slice(0, 5).reduce((s, c) => s + c.total, 0)) } },
    { id: "pb20", titulo: "Clientes ativos", arquivos: ["vendas"],
      enunciado: "Crie <code>Clientes Ativos = DISTINCTCOUNT(vendas[cliente_id])</code> e filtre o ano 2026.",
      passos: "DISTINCTCOUNT conta o vazio como um valor. Para não contar: <code>CALCULATE(DISTINCTCOUNT(vendas[cliente_id]), NOT ISBLANK(vendas[cliente_id]))</code>.",
      pergunta: "Quantos clientes (identificados) compraram em 2026?", resposta: { tipo: "inteiro", calc: () => new Set(V.filter((v) => v.cliente_id && v.data >= "2026").map((v) => v.cliente_id)).size } },
    { id: "pb21", titulo: "Parâmetro what-if", arquivos: ["vendas"],
      enunciado: "Crie um parâmetro numérico <b>Reajuste</b> de 0 a 0,20 e a medida <code>Fat. Simulado = [Faturamento] * (1 + [Valor Reajuste])</code>.",
      passos: "<i>Modelagem &gt; Novo parâmetro &gt; Intervalo numérico</i>. O Power BI cria a segmentação sozinho.",
      pergunta: "Com 5% de reajuste, quanto seria o faturamento?", resposta: { tipo: "moeda", calc: () => A.r2(A.soma(V) * 1.05) } },
    { id: "pb22", titulo: "Drill-through da loja", arquivos: ["vendas", "lojas"],
      enunciado: "Crie a página <b>Detalhe da Loja</b> com o campo loja em <i>Detalhamento</i> e visuais de produtos, meses e pagamentos.",
      passos: "Na página principal, clique com o botão direito numa loja &gt; <i>Detalhamento &gt; Detalhe da Loja</i>.",
      conferir: ["A página de detalhe abre filtrada pela loja escolhida", "Há um botão de voltar"] },
    { id: "pb23", titulo: "Dica de ferramenta e indicadores", arquivos: ["vendas"],
      enunciado: "Crie uma página de <b>dica de ferramenta</b> (tooltip) com minigráfico mensal e use no gráfico de lojas. Crie dois <b>indicadores</b> (bookmarks): \"Visão Loja\" e \"Visão Online\".",
      passos: "Página &gt; Formatar &gt; <i>Informações da página &gt; Permitir uso como dica</i>. Indicadores em <i>Exibir &gt; Indicadores</i>.",
      conferir: ["Passar o mouse numa loja mostra a tendência dela", "Os botões trocam a visão com um clique"] },
    { id: "pb24", titulo: "Design e acessibilidade", arquivos: [],
      enunciado: "Aplique um tema com as cores da sua marca, alinhe os visuais numa grade e preencha o <b>texto alternativo</b> de cada visual.",
      passos: "<i>Exibir &gt; Temas &gt; Personalizar tema</i>. Texto alternativo fica em <i>Formatar &gt; Geral &gt; Texto alternativo</i>.",
      conferir: ["As cores seguem um padrão", "Os visuais estão alinhados", "Todo visual tem texto alternativo"] },
    { id: "pb25", titulo: "Publicar e compartilhar", arquivos: [],
      enunciado: "Salve o .pbix e exporte um PDF do relatório. Se tiver conta corporativa ou de estudante, publique no Power BI Service e crie um painel.",
      passos: "<i>Arquivo &gt; Exportar &gt; Exportar para PDF</i>. \"Publicar na Web\" deixa o relatório público na internet: use só com dados fictícios.",
      conferir: ["O PDF está legível", "O .pbix e os prints estão no seu GitHub", "Você sabe explicar a diferença entre relatório e painel no Service"] },
    { id: "pb26", titulo: "Projeto: relatório em 3 páginas", arquivos: ["vendas", "produtos", "lojas", "clientes", "metas"], projeto: true,
      enunciado: "Entregue o relatório completo da rede: (1) visão executiva com meta e variação, (2) análise de produtos e clientes com Top N e ranking, (3) detalhe da loja. Escreva um README com as medidas DAX usadas.",
      passos: "Organize as medidas em pastas de exibição. Teste com alguém de fora: a pessoa entende o relatório sem você explicar?",
      conferir: ["3 páginas com navegação por botões", "Medidas organizadas e formatadas", "Meta, variação e ranking funcionando", "README com prints no GitHub"] }
  ]
};
