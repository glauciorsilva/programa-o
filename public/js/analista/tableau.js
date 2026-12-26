// Bloco 4 (semanas 7-8): Tableau — 37 tarefas.
import { BASE, A } from "./base.js";

const V = BASE.vendas;
const cat = (v) => A.produto(v.produto_id).categoria;
const dow = (v) => new Date(v.data + "T12:00:00Z").getUTCDay();
const porCliente = () => A.agrupar(V.filter((v) => v.cliente_id), (v) => v.cliente_id);
const meses = () => A.agrupar(V, A.mes).sort((a, b) => a.k.localeCompare(b.k));
const abcA = () => {
  const f = A.agrupar(V, (v) => v.produto_id);
  const tot = f.reduce((s, x) => s + x.total, 0);
  let acc = 0;
  return f.filter((x) => (acc += x.total) / tot <= 0.8).length;
};

export const TABLEAU = {
  id: "tableau",
  nome: "Tableau",
  icone: "📊",
  cor: "#e97627",
  semanas: [7, 8],
  resumo: "Visualização de dados de verdade: arrastar campos, criar cálculos, montar dashboards interativos e publicar um portfólio público no Tableau Public.",
  ferramenta: "Tableau Public (gratuito para Windows e Mac) ou o Tableau Public na web (public.tableau.com). Atenção: no Tableau Public tudo o que você publica fica público, então use só dados fictícios como os desta trilha.",
  licoes: [
    {
      titulo: "Conectar e entender os dados",
      html: `<ul>
<li><b>Conectar:</b> <i>Arquivo de texto</i> &gt; <code>vendas.csv</code> (padrão). Depois arraste <code>produtos</code>, <code>lojas</code> e <code>clientes</code> para a tela de fonte de dados: o Tableau cria <b>relacionamentos</b> (a "corda" entre tabelas) pelas chaves (<code>produto_id</code> = <code>id</code>).</li>
<li><b>Dimensões</b> (azul na lista antiga) são o que você usa para dividir: loja, categoria, data. <b>Medidas</b> são números que você agrega: valor_total, quantidade.</li>
<li><b>Discreto</b> (pílula azul) cria cabeçalhos; <b>contínuo</b> (pílula verde) cria eixos. Mês discreto mostra "janeiro, fevereiro…"; mês contínuo desenha uma linha do tempo.</li>
<li>Confira os tipos (Abc, #, calendário) logo no início. Data como texto atrapalha tudo depois.</li></ul>`
    },
    {
      titulo: "Escolher o gráfico certo",
      html: `<table class="anl-tab"><tr><th>Pergunta</th><th>Gráfico</th></tr>
<tr><td>Comparar categorias (qual loja vende mais?)</td><td>Barras ordenadas</td></tr>
<tr><td>Evolução no tempo</td><td>Linha</td></tr>
<tr><td>Parte de um todo, com poucas fatias</td><td>Barras 100% ou rosca; pizza só com 2 ou 3 fatias</td></tr>
<tr><td>Relação entre duas medidas</td><td>Dispersão</td></tr>
<tr><td>Muitos itens dentro de grupos</td><td>Treemap ou barras com hierarquia</td></tr>
<tr><td>Cruzamento de duas dimensões</td><td>Tabela de destaque (mapa de calor)</td></tr>
<tr><td>Onde acontece</td><td>Mapa</td></tr></table>
<p>O painel <b>Mostre-me</b> (Show Me) sugere gráficos, mas a escolha é sua.</p>`
    },
    {
      titulo: "Campos calculados e funções",
      html: `<pre>Lucro      = [valor_total] - [quantidade] * [custo]
Margem %   = SUM([Lucro]) / SUM([valor_total])
Faixa      = IF [valor_total] &lt;= 50 THEN "Pequena"
             ELSEIF [valor_total] &lt;= 200 THEN "Média"
             ELSE "Grande" END
Dia        = DATENAME('weekday', [data])</pre>
<p>Regra de ouro: <b>razão se calcula com somas</b> (<code>SUM(a)/SUM(b)</code>), nunca somando razões linha a linha.</p>
<p><code>COUNTD([cliente_id])</code> conta clientes distintos. <code>ZN()</code> troca nulo por zero.</p>`
    },
    {
      titulo: "Cálculos de tabela e LOD",
      html: `<ul>
<li><b>Cálculo rápido de tabela</b> (clique na pílula &gt; <i>Cálculo rápido de tabela</i>): total acumulado, diferença percentual, percentual do total, classificação. Ele calcula sobre o que está <b>na tela</b>.</li>
<li><b>LOD</b> (nível de detalhe) calcula num nível fixo, independente da tela: <code>{FIXED [cliente_id] : SUM([valor_total])}</code> dá o total de cada cliente em todas as linhas dele.</li>
<li>Use LOD para perguntas como "quantos clientes gastaram mais de R$ 1.000?" ou "qual a data da primeira compra de cada cliente?".</li></ul>`
    },
    {
      titulo: "Parâmetros, filtros e ações",
      html: `<ul>
<li><b>Filtros</b> (contexto, dimensão, medida) e a ordem em que o Tableau os aplica mudam o resultado do Top N.</li>
<li><b>Parâmetro</b> é um valor que o usuário escolhe (ex.: Top N = 5, aumento de preço = 10%) e que entra nos cálculos.</li>
<li><b>Ações de dashboard:</b> clicar num gráfico filtra ou destaca os outros. É isso que deixa o painel "conversando".</li></ul>`
    },
    {
      titulo: "Dashboard, história e Tableau Public",
      html: `<ul>
<li>Monte o <b>dashboard</b> com tamanho fixo (ex.: 1200 × 800), indicadores no topo, gráfico principal no meio e detalhes embaixo.</li>
<li>Uma <b>história</b> (story) conduz o leitor por 3 a 5 pontos, cada um com uma frase de conclusão.</li>
<li>No <b>Tableau Public</b>, o painel ganha um link para colocar no LinkedIn e no currículo. Escreva título, descrição e fonte dos dados.</li></ul>`
    }
  ],
  mercado: `<ul>
<li><b>Nas vagas:</b> Tableau aparece junto com Power BI ("Tableau ou Power BI"). Bancos, varejo e empresas multinacionais costumam usar Tableau.</li>
<li><b>Teste técnico comum:</b> construir um dashboard a partir de uma base e apresentar 3 insights em 10 minutos.</li>
<li><b>Perguntas de entrevista:</b> "Diferença entre dimensão e medida?", "Discreto × contínuo?", "Quando usar LOD em vez de cálculo de tabela?", "Como você escolhe o tipo de gráfico?".</li>
<li><b>Para o portfólio:</b> o perfil no Tableau Public com o dashboard da tarefa 37. Recrutador de dados abre esse link.</li>
<li><b>Certificação:</b> Tableau Desktop Specialist é a de entrada.</li>
</ul>`,
  tarefas: [
    // ===== Semana 7 =====
    { id: "tb01", titulo: "Instalar e criar a conta", arquivos: [],
      enunciado: "Crie sua conta em public.tableau.com e instale o Tableau Public (ou use a versão web).",
      passos: "Baixe pela própria página do Tableau Public. A conta é necessária para salvar, porque o Tableau Public salva na nuvem.",
      conferir: ["Você consegue abrir o Tableau e ver a tela inicial", "Seu perfil público tem nome e foto"] },
    { id: "tb02", titulo: "Conectar a base de vendas", arquivos: ["vendas"],
      enunciado: "Conecte <code>vendas.csv</code> (padrão) e confira os tipos: <code>data</code> como Data, valores como número decimal.",
      passos: "<i>Conectar &gt; Arquivo de texto</i>. Clique no ícone acima de cada coluna para trocar o tipo. Numa planilha, arraste <b>Contagem de vendas</b> (ou <i>vendas (Contagem)</i>) para o texto.",
      pergunta: "Quantas linhas o Tableau contou?", resposta: { tipo: "inteiro", calc: () => V.length } },
    { id: "tb03", titulo: "Relacionar as tabelas", arquivos: ["vendas", "produtos", "lojas", "clientes"],
      enunciado: "Arraste produtos, lojas e clientes para a fonte de dados e confira os relacionamentos.",
      passos: "Em cada \"corda\", ajuste: <code>produto_id = id</code>, <code>loja_id = id</code>, <code>cliente_id = id</code>. Renomeie os campos <code>nome</code> para \"Produto\", \"Loja\" e \"Cliente\".",
      pergunta: "Quantos produtos diferentes aparecem nas vendas?", resposta: { tipo: "inteiro", calc: () => new Set(V.map((v) => v.produto_id)).size } },
    { id: "tb04", titulo: "Barras: faturamento por loja", arquivos: ["vendas", "lojas"],
      enunciado: "Faça um gráfico de barras horizontais com a Loja nas linhas e SUM(valor_total) nas colunas, ordenado do maior para o menor.",
      passos: "Arraste Loja para Linhas e valor_total para Colunas. Use o botão de ordenar na barra de ferramentas.",
      pergunta: "Quanto faturou a loja em 2º lugar?", resposta: { tipo: "moeda", calc: () => A.agrupar(V, (v) => v.loja_id)[1].total } },
    { id: "tb05", titulo: "Rótulos e cores", arquivos: ["vendas", "lojas"],
      enunciado: "No gráfico anterior, mostre os rótulos em R$ e pinte as barras pelo canal (Loja × Online).",
      passos: "Arraste valor_total para <b>Rótulo</b> e canal para <b>Cor</b>. Formate o número: clique na pílula &gt; <i>Formatar &gt; Moeda (personalizada)</i>.",
      conferir: ["Os valores aparecem em R$ no fim das barras", "O e-commerce tem uma cor diferente", "O título do gráfico diz o que ele mostra"] },
    { id: "tb06", titulo: "Linha do tempo mensal", arquivos: ["vendas"],
      enunciado: "Crie um gráfico de linha com MÊS(data) <b>contínuo</b> nas colunas e SUM(valor_total) nas linhas.",
      passos: "Clique com o botão direito na pílula de data &gt; escolha o <b>MÊS</b> da segunda lista (o contínuo, que fica verde).",
      pergunta: "Quanto faturou o pior mês?", resposta: { tipo: "moeda", calc: () => Math.min(...meses().map((m) => m.total)) } },
    { id: "tb07", titulo: "Discreto × contínuo", arquivos: ["vendas"],
      enunciado: "Duplique a planilha e troque a data para MÊS <b>discreto</b>. Compare os dois gráficos.",
      passos: "No discreto, \"MÊS\" junta todos os anos (jan/2026 junto com qualquer outro janeiro). Nesta base só há um ano por mês, mas em bases maiores isso muda tudo.",
      conferir: ["Você sabe explicar a diferença entre pílula azul e verde", "Você sabe quando usar ANO + MÊS em vez de só MÊS"] },
    { id: "tb08", titulo: "Filtro de período", arquivos: ["vendas"],
      enunciado: "Adicione um filtro de data para mostrar só 2026 e exiba o faturamento total do período.",
      passos: "Arraste data para <b>Filtros &gt; Anos &gt; 2026</b>. Clique com o botão direito no filtro &gt; <i>Mostrar filtro</i>.",
      pergunta: "Quanto foi faturado no 1º semestre de 2026?", resposta: { tipo: "moeda", calc: () => A.soma(V.filter((v) => v.data >= "2026-01-01")) } },
    { id: "tb09", titulo: "Tabela de texto loja × categoria", arquivos: ["vendas", "lojas", "produtos"],
      enunciado: "Monte uma tabela com a Loja nas linhas, a Categoria nas colunas e SUM(valor_total) no texto.",
      passos: "Mostre-me &gt; <b>Tabelas de texto</b>. Ligue os totais em <i>Análise &gt; Totais</i>.",
      pergunta: "Quanto Eletrônicos faturou na loja Belford Roxo?", resposta: { tipo: "moeda", calc: () => A.soma(V.filter((v) => v.loja_id === 4 && cat(v) === "Eletrônicos")) } },
    { id: "tb10", titulo: "Mapa de calor mês × dia da semana", arquivos: ["vendas"],
      enunciado: "Transforme uma tabela de MÊS(data) × DIA DA SEMANA(data) numa <b>tabela de destaque</b> com a cor pelo faturamento.",
      passos: "Arraste valor_total para <b>Cor</b> e mude a marca para <b>Quadrado</b>.",
      conferir: ["As células mais escuras mostram os melhores mês/dia", "A legenda de cor está visível", "Você escreveu uma frase sobre o que viu"] },
    { id: "tb11", titulo: "Campo calculado: Lucro", arquivos: ["vendas", "produtos"],
      enunciado: "Crie o campo calculado <b>Lucro</b> = <code>[valor_total] - [quantidade] * [custo]</code>.",
      passos: "<i>Análise &gt; Criar campo calculado</i>. O custo vem de produtos, pelo relacionamento.",
      pergunta: "Qual o lucro total?", resposta: { tipo: "moeda", calc: () => A.soma(V, A.lucro) } },
    { id: "tb12", titulo: "Margem % do jeito certo", arquivos: ["vendas", "produtos"],
      enunciado: "Crie <b>Margem %</b> = <code>SUM([Lucro]) / SUM([valor_total])</code>, formate em % e mostre por categoria.",
      passos: "Por ter SUM dentro, o campo já é agregado (aparece como AGG). Não use AVG de uma margem por linha.",
      pergunta: "Qual a margem de Eletrônicos (em %)?", resposta: { tipo: "pct", calc: () => { const e = V.filter((v) => cat(v) === "Eletrônicos"); return (A.soma(e, A.lucro) / A.soma(e)) * 100; } } },
    { id: "tb13", titulo: "IF: faixas de valor", arquivos: ["vendas"],
      enunciado: "Crie o campo <b>Faixa</b>: até 50 \"Pequena\", acima de 50 até 200 \"Média\", acima de 200 \"Grande\". Conte as vendas por faixa.",
      passos: "Use IF / ELSEIF / ELSE / END (veja a lição de cálculos).",
      pergunta: "Quantas vendas são \"Grande\"?", resposta: { tipo: "inteiro", calc: () => V.filter((v) => v.valor_total > 200).length } },
    { id: "tb14", titulo: "DATENAME: domingo", arquivos: ["vendas"],
      enunciado: "Crie o campo <b>Dia</b> = <code>DATENAME('weekday', [data])</code> e veja o faturamento de cada dia da semana.",
      passos: "Com o Tableau em português, os nomes saem como \"domingo\", \"segunda-feira\"…",
      pergunta: "Quanto foi faturado aos domingos?", resposta: { tipo: "moeda", calc: () => A.soma(V.filter((v) => dow(v) === 0)) } },
    { id: "tb15", titulo: "COUNTD: clientes distintos", arquivos: ["vendas", "lojas"],
      enunciado: "Mostre por loja o número de clientes distintos com <code>COUNTD([cliente_id])</code>.",
      passos: "Clique na pílula de cliente_id &gt; <i>Medida &gt; Contagem (distinta)</i>.",
      pergunta: "Quantos clientes distintos compraram no e-commerce?", resposta: { tipo: "inteiro", calc: () => new Set(V.filter((v) => v.loja_id === 6 && v.cliente_id).map((v) => v.cliente_id)).size } },
    { id: "tb16", titulo: "Ticket médio por loja", arquivos: ["vendas", "lojas"],
      enunciado: "Crie <b>Ticket médio</b> = <code>SUM([valor_total]) / COUNT([id])</code> e mostre por loja.",
      passos: "Formate em R$ com 2 casas.",
      pergunta: "Qual o ticket médio do Centro Caxias?", resposta: { tipo: "moeda", calc: () => { const l = V.filter((v) => v.loja_id === 1); return A.r2(A.soma(l) / l.length); } } },
    { id: "tb17", titulo: "Dispersão: volume × lucro", arquivos: ["vendas", "produtos"],
      enunciado: "Faça um gráfico de dispersão por produto: SUM(quantidade) no eixo X, SUM(Lucro) no Y, categoria na cor e o nome do produto no detalhe.",
      passos: "Adicione uma <b>linha de tendência</b> em <i>Análise</i> e veja os produtos que vendem pouco mas lucram muito.",
      conferir: ["Cada ponto é um produto", "Você achou o produto com maior lucro e o com mais unidades", "A dica de ferramenta (tooltip) mostra o nome do produto"] },
    { id: "tb18", titulo: "Participação das formas de pagamento", arquivos: ["vendas"],
      enunciado: "Mostre a participação de cada forma de pagamento no faturamento: barras com <i>Percentual do total</i>.",
      passos: "Cálculo rápido de tabela &gt; <b>Percentual do total</b>. Compare com uma pizza e pense em qual se lê melhor.",
      pergunta: "Qual o % do Pix no faturamento?", resposta: { tipo: "pct", calc: () => (A.soma(V.filter((v) => v.pagamento === "Pix")) / A.soma(V)) * 100 } },
    { id: "tb19", titulo: "Treemap de produtos", arquivos: ["vendas", "produtos"],
      enunciado: "Faça um treemap com categoria e produto, tamanho pelo faturamento e cor pela categoria.",
      passos: "Mostre-me &gt; <b>Treemaps</b>. Coloque o produto e o valor no rótulo.",
      pergunta: "Quanto faturou o produto campeão?", resposta: { tipo: "moeda", calc: () => A.agrupar(V, (v) => v.produto_id)[0].total } },
    // ===== Semana 8 =====
    { id: "tb20", titulo: "Total acumulado", arquivos: ["vendas"],
      enunciado: "No gráfico mensal, aplique o cálculo rápido <b>Total acumulado</b>.",
      passos: "Clique na pílula SUM(valor_total) &gt; <i>Cálculo rápido de tabela &gt; Total acumulado</i>.",
      pergunta: "Qual o acumulado até mar/2026?", resposta: { tipo: "moeda", calc: () => A.soma(V.filter((v) => v.data <= "2026-03-31")) } },
    { id: "tb21", titulo: "Diferença % do mês anterior", arquivos: ["vendas"],
      enunciado: "Mostre a variação % mês contra mês com o cálculo rápido <b>Diferença percentual</b>.",
      passos: "Formate em % com 1 casa. Barras com cor positiva/negativa ficam mais legíveis que uma linha.",
      pergunta: "Qual a variação de dez/2025 contra nov/2025 (em %)?", resposta: { tipo: "pct", calc: () => { const m = Object.fromEntries(meses().map((x) => [x.k, x.total])); return ((m["2025-12"] - m["2025-11"]) / m["2025-11"]) * 100; } } },
    { id: "tb22", titulo: "LOD: clientes acima de R$ 1.000", arquivos: ["vendas"],
      enunciado: "Crie <code>{FIXED [cliente_id] : SUM([valor_total])}</code> e conte quantos clientes passam de R$ 1.000 no ano.",
      passos: "Filtre o LOD &gt; 1000 e use COUNTD(cliente_id). Exclua o cliente nulo.",
      pergunta: "Quantos clientes gastaram mais de R$ 1.000?", resposta: { tipo: "inteiro", calc: () => porCliente().filter((c) => c.total > 1000).length } },
    { id: "tb23", titulo: "LOD: primeira compra", arquivos: ["vendas"],
      enunciado: "Crie <code>{FIXED [cliente_id] : MIN([data])}</code> e conte quantos clientes fizeram a <b>primeira compra</b> em 2026.",
      passos: "Arraste o ano desse campo para Linhas e COUNTD(cliente_id) para o texto.",
      pergunta: "Quantos clientes compraram pela primeira vez em 2026?", resposta: { tipo: "inteiro", calc: () => { const p = new Map(); for (const v of V) if (v.cliente_id && (!p.has(v.cliente_id) || v.data < p.get(v.cliente_id))) p.set(v.cliente_id, v.data); return [...p.values()].filter((d) => d >= "2026").length; } } },
    { id: "tb24", titulo: "Parâmetro Top N", arquivos: ["vendas", "produtos"],
      enunciado: "Crie um parâmetro <b>Top N</b> (inteiro de 3 a 15) e use num filtro de produto: <i>Superior &gt; Por campo &gt; Top N por SUM(valor_total)</i>.",
      passos: "Clique com o botão direito no parâmetro &gt; <i>Mostrar parâmetro</i>.",
      conferir: ["Mudar o número muda quantos produtos aparecem", "O título usa o parâmetro (ex.: \"Top 5 produtos\")"] },
    { id: "tb25", titulo: "Parâmetro de cenário", arquivos: ["vendas"],
      enunciado: "Crie o parâmetro <b>Aumento de preço</b> (0% a 20%) e o campo <code>SUM([valor_total]) * (1 + [Aumento de preço])</code>.",
      passos: "Formate o parâmetro como %. Esse tipo de simulação (what-if) é comum em reunião de planejamento.",
      pergunta: "Com 10% de aumento, quanto seria o faturamento?", resposta: { tipo: "moeda", calc: () => A.r2(A.soma(V) * 1.1) } },
    { id: "tb26", titulo: "Atingimento de meta por loja", arquivos: ["vendas", "metas"],
      enunciado: "Adicione <code>metas.csv</code>. Como a meta é por loja e mês, crie em vendas o campo <code>STR(YEAR([data])) + \"-\" + RIGHT(\"0\" + STR(MONTH([data])), 2)</code> e relacione por loja_id e mês.",
      passos: "Atingimento = <code>SUM([valor_total]) / SUM([meta])</code>.",
      pergunta: "Qual o atingimento anual da loja Meriti (em %)?", resposta: { tipo: "pct", calc: () => (A.soma(V.filter((v) => v.loja_id === 3)) / BASE.metas.filter((m) => m.loja_id === 3).reduce((s, m) => s + m.meta, 0)) * 100 } },
    { id: "tb27", titulo: "Gráfico de marcadores (bullet)", arquivos: ["vendas", "metas"],
      enunciado: "Monte um gráfico de marcadores por loja: barra do realizado e linha de referência da meta.",
      passos: "Mostre-me &gt; <b>Gráfico de marcadores</b>. Confira se a meta ficou na linha de referência (e não trocada com o realizado).",
      conferir: ["Cada loja tem a barra e o traço da meta", "Dá para ver quais lojas passaram da meta"] },
    { id: "tb28", titulo: "Mapa dos clientes", arquivos: ["vendas", "clientes"],
      enunciado: "Atribua à cidade do cliente o <b>papel geográfico Cidade</b> (país: Brasil, estado: RJ) e faça um mapa de símbolos pelo faturamento.",
      passos: "Se alguma cidade não for reconhecida, clique no aviso \"desconhecidos\" no canto do mapa.",
      pergunta: "Quanto faturaram os clientes de Nova Iguaçu?", resposta: { tipo: "moeda", calc: () => A.soma(V.filter((v) => v.cliente_id && BASE.clientes[v.cliente_id - 1].cidade === "Nova Iguaçu")) } },
    { id: "tb29", titulo: "Conjunto: top 20 clientes", arquivos: ["vendas", "clientes"],
      enunciado: "Crie um <b>conjunto</b> com os 20 clientes de maior faturamento e compare \"no conjunto\" × \"fora\".",
      passos: "Botão direito em cliente_id &gt; <i>Criar &gt; Conjunto &gt; Superior &gt; 20 por SUM(valor_total)</i>.",
      pergunta: "Quanto os top 20 clientes faturaram juntos?", resposta: { tipo: "moeda", calc: () => A.r2(porCliente().slice(0, 20).reduce((s, c) => s + c.total, 0)) } },
    { id: "tb30", titulo: "Hierarquia e drill down", arquivos: ["vendas", "produtos"],
      enunciado: "Crie a hierarquia <b>Categoria &gt; Produto</b> e use o <b>+</b> para abrir os produtos de cada categoria.",
      passos: "Arraste Produto em cima de Categoria na lista de dados para criar a hierarquia.",
      conferir: ["O + e o − abrem e fecham os níveis", "Os totais por categoria batem com a tarefa de treemap"] },
    { id: "tb31", titulo: "Formatação e dicas de ferramenta", arquivos: ["vendas"],
      enunciado: "Padronize: R$ com 2 casas, % com 1 casa, fonte e cores iguais em todas as planilhas, e dicas de ferramenta escritas em frases (ex.: \"<b>Niterói</b> faturou R$ 18.045,01\").",
      passos: "<i>Formatar &gt; Pasta de trabalho</i> muda a fonte de tudo. A dica de ferramenta se edita no cartão Marcas.",
      conferir: ["Todos os números estão formatados", "As tooltips estão em português claro", "Não há legendas desnecessárias"] },
    { id: "tb32", titulo: "Montar o dashboard", arquivos: ["vendas"],
      enunciado: "Crie um dashboard 1200 × 800 com: indicadores (faturamento, lucro, margem, ticket), linha mensal, barras por loja e mapa.",
      passos: "Use contêineres horizontais e verticais para alinhar. Indicadores podem ser planilhas com texto grande.",
      conferir: ["Indicadores no topo", "Tudo alinhado, sem rolagem", "Título claro com o período dos dados"] },
    { id: "tb33", titulo: "Ações de dashboard", arquivos: ["vendas"],
      enunciado: "Faça o gráfico de lojas filtrar os outros ao clicar e o mapa destacar ao passar o mouse.",
      passos: "<i>Dashboard &gt; Ações &gt; Adicionar ação &gt; Filtro</i> (e depois <i>Realçar</i>).",
      conferir: ["Clicar numa loja filtra a linha mensal", "Clicar de novo limpa o filtro", "Há uma instrução para o usuário (ex.: \"clique numa loja\")"] },
    { id: "tb34", titulo: "História com 3 pontos", arquivos: ["vendas"],
      enunciado: "Crie uma <b>história</b> com 3 pontos: (1) visão geral, (2) sazonalidade (Black Friday e Natal), (3) onde está a margem.",
      passos: "<i>História &gt; Nova história</i>. Cada ponto tem um título que já é a conclusão.",
      conferir: ["Cada ponto tem uma frase de conclusão", "A sequência conta uma história do geral para o específico"] },
    { id: "tb35", titulo: "Pareto de produtos", arquivos: ["vendas", "produtos"],
      enunciado: "Monte o gráfico de Pareto: barras de faturamento por produto (ordenadas) + linha de % acumulado em eixo duplo.",
      passos: "Na linha: <i>Cálculo rápido &gt; Total acumulado</i> e depois <i>Editar cálculo de tabela &gt; Cálculo secundário &gt; Percentual do total</i>. Coloque uma linha de referência em 80%.",
      pergunta: "Quantos produtos somam até 80% do faturamento?", resposta: { tipo: "inteiro", calc: abcA } },
    { id: "tb36", titulo: "Publicar no Tableau Public", arquivos: [],
      enunciado: "Publique a pasta de trabalho, escreva título, descrição (o que é, período, fonte fictícia) e copie o link.",
      passos: "<i>Arquivo &gt; Salvar no Tableau Public</i>. No seu perfil, deixe o painel em destaque.",
      conferir: ["O painel abre pelo link sem login", "A descrição diz que os dados são fictícios", "O link está no seu LinkedIn"] },
    { id: "tb37", titulo: "Projeto: dashboard executivo", arquivos: ["vendas", "produtos", "lojas", "clientes", "metas"], projeto: true,
      enunciado: "Junte tudo num dashboard executivo da rede Dado Certo, com meta, Pareto e filtros, mais uma história curta com 3 recomendações para a diretoria.",
      passos: "Pense na pergunta do diretor: \"Onde ganhamos dinheiro e o que devemos fazer no próximo semestre?\".",
      conferir: ["Tem indicadores, tendência, comparação entre lojas e meta", "Os filtros e as ações funcionam", "Há 3 recomendações práticas escritas", "Está publicado no Tableau Public"] }
  ]
};
