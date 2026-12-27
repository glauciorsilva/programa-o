// Bloco 1 (semanas 1-2): Excel — 32 tarefas.
import { BASE, A } from "./base.js";

const V = BASE.vendas;
const dow = (v) => new Date(v.data + "T12:00:00Z").getUTCDay();
const unicosBruto = () => [...new Map(BASE.bruto.map((b) => [b.id_venda, b])).values()];
const valorBruto = (s) => (s ? Number(s.replace("R$ ", "").replace(".", "").replace(",", ".")) : null);
const realizadoMes = () => BASE.metas.map((m) => ({ ...m, real: A.soma(V.filter((v) => v.loja_id === m.loja_id && A.mes(v) === m.mes)) }));

export const EXCEL = {
  id: "excel",
  nome: "Excel",
  icone: "📗",
  cor: "#1d6f42",
  semanas: [1, 2],
  resumo: "A ferramenta que aparece em quase toda vaga de dados. Você vai importar, limpar, calcular, cruzar tabelas e montar um painel com tabela dinâmica.",
  ferramenta: "Microsoft Excel (365, 2021 ou 2019). Sem Excel? O Excel na web é gratuito com uma conta Microsoft, e quase tudo funciona igual.",
  licoes: [
    {
      titulo: "Planilha é tabela: linhas, colunas e tipos",
      html: `<p>Em análise de dados, cada <b>linha</b> é um registro (uma venda) e cada <b>coluna</b> é um campo (data, loja, valor). Uma base boa tem <b>um cabeçalho só</b>, nenhuma linha em branco no meio e <b>um tipo por coluna</b>: data é data, número é número, texto é texto.</p>
<ul>
<li><b>Importar CSV:</b> <i>Dados &gt; Obter Dados &gt; De Texto/CSV</i>. No Excel em português, use o arquivo <b>formato BR</b> (separador <code>;</code> e vírgula decimal). Abrir com dois cliques pode bagunçar datas e decimais.</li>
<li><b>Formatar como Tabela</b> (<kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>T</kbd> ou <kbd>Ctrl</kbd>+<kbd>T</kbd>): a tabela cresce sozinha, ganha nome (ex.: <code>tbVendas</code>) e as fórmulas usam nomes de coluna, como <code>=SOMA(tbVendas[valor_total])</code>.</li>
<li><b>Referência relativa × absoluta:</b> <code>A2</code> anda quando você arrasta; <code>$A$2</code> fica fixa. Use <kbd>F4</kbd> para alternar.</li>
</ul>`
    },
    {
      titulo: "As funções que mais caem no dia a dia",
      html: `<table class="anl-tab"><tr><th>Português</th><th>Inglês</th><th>Para quê</th></tr>
<tr><td>SOMA, MÉDIA, MÁXIMO, MÍNIMO</td><td>SUM, AVERAGE, MAX, MIN</td><td>Resumo rápido de uma coluna</td></tr>
<tr><td>CONT.SE / CONT.SES</td><td>COUNTIF / COUNTIFS</td><td>Contar com uma ou várias condições</td></tr>
<tr><td>SOMASE / SOMASES</td><td>SUMIF / SUMIFS</td><td>Somar com condições (o coração dos relatórios)</td></tr>
<tr><td>SE, SES, E, OU</td><td>IF, IFS, AND, OR</td><td>Regras de negócio e classificações</td></tr>
<tr><td>SEERRO</td><td>IFERROR</td><td>Trocar erro por um valor amigável</td></tr>
<tr><td>ARRED</td><td>ROUND</td><td>Arredondar de verdade (formatar não muda o valor)</td></tr></table>
<p>Vagas e testes técnicos costumam usar os nomes em <b>inglês</b>. Aprenda os dois: o raciocínio é o mesmo.</p>
<p>Exemplo: <code>=SOMASES(tbVendas[valor_total]; tbVendas[loja_id]; 1; tbVendas[data]; "&gt;="&amp;DATA(2025;12;1))</code> soma as vendas da loja 1 a partir de 1º/12/2025.</p>`
    },
    {
      titulo: "Buscar dados de outra tabela: PROCV, PROCX e ÍNDICE+CORRESP",
      html: `<p>A tabela de vendas só tem o <code>produto_id</code>. Para saber a categoria ou o custo, você <b>busca</b> na tabela de produtos.</p>
<ul>
<li><code>=PROCV([@produto_id]; tbProdutos; 3; FALSO)</code> (VLOOKUP): procura na 1ª coluna e devolve a 3ª. Use sempre <b>FALSO</b> (correspondência exata).</li>
<li><code>=PROCX([@produto_id]; tbProdutos[id]; tbProdutos[custo])</code> (XLOOKUP): mais simples, busca para qualquer lado e aceita valor se não encontrar.</li>
<li><code>=ÍNDICE(tbLojas[nome]; CORRESP([@loja_id]; tbLojas[id]; 0))</code> (INDEX/MATCH): funciona em qualquer versão e é pergunta clássica de entrevista.</li>
</ul>
<p>Quando a busca não acha, aparece <code>#N/D</code>. Envolva com <code>SEERRO(...; "Não identificado")</code>.</p>`
    },
    {
      titulo: "Texto e datas",
      html: `<ul>
<li><b>Texto:</b> <code>ARRUMAR</code> (TRIM) tira espaços sobrando; <code>PRI.MAIÚSCULA</code> (PROPER), <code>MAIÚSCULA</code>, <code>MINÚSCULA</code>; <code>SUBSTITUIR</code> (SUBSTITUTE); <code>ESQUERDA</code>/<code>DIREITA</code>; <code>VALOR</code> converte texto em número.</li>
<li><b>Datas:</b> no Excel, data é um número (dias desde 1900). Por isso dá para subtrair datas. Use <code>ANO</code>, <code>MÊS</code>, <code>DIA</code>, <code>DATA(ano;mês;dia)</code>, <code>FIMMÊS</code> e <code>DIA.DA.SEMANA</code> (1 = domingo … 7 = sábado).</li>
<li><code>=TEXTO([@data]; "aaaa-mm")</code> cria a chave do mês, ótima para agrupar.</li>
<li><b>Texto para Colunas</b> e <b>Preenchimento Relâmpago</b> (<kbd>Ctrl</kbd>+<kbd>E</kbd>) resolvem muita limpeza sem fórmula.</li>
</ul>`
    },
    {
      titulo: "Tabela dinâmica, gráficos e painel",
      html: `<p>A <b>tabela dinâmica</b> (<i>Inserir &gt; Tabela Dinâmica</i>) resume milhares de linhas arrastando campos: <b>Linhas</b> (ex.: loja), <b>Colunas</b> (ex.: categoria), <b>Valores</b> (soma de valor_total) e <b>Filtros</b>.</p>
<ul>
<li><i>Mostrar valores como &gt; % do Total Geral</i> dá a participação de cada item.</li>
<li><b>Segmentação de Dados</b> (slicer) cria botões de filtro; conecte a várias tabelas dinâmicas.</li>
<li><b>Gráfico dinâmico</b> acompanha a tabela. Linha para tempo, barras para comparar categorias, evite pizza com muitas fatias.</li>
<li><b>Formatação condicional</b> destaca o que importa (metas não batidas, valores altos).</li>
</ul>`
    },
    {
      titulo: "Power Query: limpar uma vez, atualizar sempre",
      html: `<p>O <b>Power Query</b> (<i>Dados &gt; Obter e Transformar</i>) grava cada passo de limpeza: tirar espaços, trocar tipos, remover duplicatas, mesclar tabelas. Quando chega um arquivo novo, você clica em <b>Atualizar</b> e tudo se repete.</p>
<p>É a mesma ferramenta do Power BI. O que você aprender aqui vale nas semanas 9 e 10.</p>`
    }
  ],
  mercado: `<ul>
<li><b>Nas vagas:</b> "Excel avançado" quase sempre significa PROCV/PROCX, SOMASES, tabela dinâmica, gráficos e, cada vez mais, Power Query.</li>
<li><b>Teste técnico comum:</b> receber uma base e responder perguntas (faturamento por região, top 5, variação mensal) em uma planilha organizada, com uma aba de respostas.</li>
<li><b>Perguntas de entrevista:</b> "Qual a diferença entre PROCV e PROCX?", "Como você trata #N/D?", "Como evitaria erro ao arrastar uma fórmula com taxa fixa?" (referência absoluta).</li>
<li><b>Para o portfólio:</b> o painel da tarefa 32, com um print e um parágrafo explicando 3 conclusões.</li>
</ul>`,
  tarefas: [
    // ===== Semana 1 =====
    { id: "xl01", titulo: "Importar a base e formatar como tabela", arquivos: ["vendas"],
      enunciado: "Importe <code>vendas.csv</code> (formato BR) com <i>Dados &gt; De Texto/CSV</i>, carregue numa aba chamada <b>Vendas</b> e formate como Tabela com o nome <code>tbVendas</code>.",
      passos: "Depois de carregar, clique numa célula da tabela, vá em <i>Design da Tabela</i> e troque o nome. Para contar as linhas use <code>=LINS(tbVendas)</code> (ROWS).",
      pergunta: "Quantas linhas de dados (sem o cabeçalho) a tabela tem?", resposta: { tipo: "inteiro", calc: () => V.length } },
    { id: "xl02", titulo: "Faturamento total", arquivos: ["vendas"],
      enunciado: "Numa aba <b>Respostas</b>, calcule o faturamento total da rede somando <code>valor_total</code>.",
      passos: "<code>=SOMA(tbVendas[valor_total])</code>. Formate como moeda (R$).",
      pergunta: "Qual o faturamento total?", resposta: { tipo: "moeda", calc: () => A.soma(V) } },
    { id: "xl03", titulo: "Itens vendidos", arquivos: ["vendas"],
      enunciado: "Some a coluna <code>quantidade</code> para saber quantos itens saíram das lojas no ano.",
      passos: "<code>=SOMA(tbVendas[quantidade])</code>.",
      pergunta: "Quantos itens foram vendidos?", resposta: { tipo: "inteiro", calc: () => V.reduce((s, v) => s + v.quantidade, 0) } },
    { id: "xl04", titulo: "Ticket médio por venda", arquivos: ["vendas"],
      enunciado: "O <b>ticket médio</b> é o faturamento dividido pelo número de vendas. Nesta base cada linha é um item vendido, então aqui ele é o valor médio por item. Calcule de duas formas e confira que dão o mesmo número: com <code>MÉDIA</code> e com <code>SOMA/CONT.NÚM</code>.",
      passos: "<code>=MÉDIA(tbVendas[valor_total])</code> e <code>=SOMA(tbVendas[valor_total])/CONT.NÚM(tbVendas[valor_total])</code>. Use <code>ARRED(...;2)</code>.",
      pergunta: "Qual o ticket médio (2 casas)?", resposta: { tipo: "moeda", calc: () => A.r2(A.soma(V) / V.length) } },
    { id: "xl05", titulo: "Maior venda do ano", arquivos: ["vendas"],
      enunciado: "Encontre o maior <code>valor_total</code> e, com filtro ou <code>PROCX</code>, descubra a data dessa venda.",
      passos: "<code>=MÁXIMO(tbVendas[valor_total])</code>. Para a data: <code>=PROCX(MÁXIMO(tbVendas[valor_total]); tbVendas[valor_total]; tbVendas[data])</code>.",
      pergunta: "Qual o valor da maior venda?", resposta: { tipo: "moeda", calc: () => Math.max(...V.map((v) => v.valor_total)) } },
    { id: "xl06", titulo: "Quantas vendas no Pix", arquivos: ["vendas"],
      enunciado: "Conte quantas vendas foram pagas com Pix.",
      passos: "<code>=CONT.SE(tbVendas[pagamento]; \"Pix\")</code> (COUNTIF).",
      pergunta: "Quantas vendas no Pix?", resposta: { tipo: "inteiro", calc: () => V.filter((v) => v.pagamento === "Pix").length } },
    { id: "xl07", titulo: "Faturamento do e-commerce", arquivos: ["vendas"],
      enunciado: "Some só as vendas do canal <b>Online</b>.",
      passos: "<code>=SOMASE(tbVendas[canal]; \"Online\"; tbVendas[valor_total])</code> (SUMIF).",
      pergunta: "Quanto o e-commerce faturou?", resposta: { tipo: "moeda", calc: () => A.soma(V.filter((v) => v.canal === "Online")) } },
    { id: "xl08", titulo: "Loja 1 em dezembro", arquivos: ["vendas"],
      enunciado: "Com <code>SOMASES</code>, some o faturamento da loja <code>1</code> (Centro Caxias) só em dezembro de 2025.",
      passos: "Três condições: loja = 1, data &gt;= 01/12/2025 e data &lt;= 31/12/2025. <code>=SOMASES(tbVendas[valor_total]; tbVendas[loja_id]; 1; tbVendas[data]; \"&gt;=\"&amp;DATA(2025;12;1); tbVendas[data]; \"&lt;=\"&amp;DATA(2025;12;31))</code>.",
      pergunta: "Quanto a loja 1 faturou em dez/2025?", resposta: { tipo: "moeda", calc: () => A.soma(V.filter((v) => v.loja_id === 1 && A.mes(v) === "2025-12")) } },
    { id: "xl09", titulo: "Quanto foi dado de desconto", arquivos: ["vendas"],
      enunciado: "Crie a coluna <b>valor_bruto</b> = quantidade × preco_unit. O desconto total concedido é a soma do bruto menos a soma do <code>valor_total</code>.",
      passos: "Na nova coluna: <code>=[@quantidade]*[@preco_unit]</code>. Depois <code>=SOMA(tbVendas[valor_bruto])-SOMA(tbVendas[valor_total])</code>.",
      pergunta: "Quanto de desconto foi concedido no ano?", resposta: { tipo: "moeda", calc: () => A.r2(V.reduce((s, v) => s + v.quantidade * v.preco_unit, 0) - A.soma(V)) } },
    { id: "xl10", titulo: "Referência absoluta: imposto de 6%", arquivos: ["vendas"],
      enunciado: "Na aba Respostas, escreva <b>6%</b> na célula <code>B1</code>. Na tabela, crie a coluna <b>imposto</b> = valor_total × B1, travando a célula com <code>$</code>. Some a coluna.",
      passos: "<code>=[@valor_total]*Respostas!$B$1</code>. Sem o <code>$</code>, a referência andaria ao arrastar (fora de uma tabela).",
      pergunta: "Qual o imposto total estimado?", resposta: { tipo: "moeda", calc: () => A.r2(A.soma(V) * 0.06) } },
    { id: "xl11", titulo: "SE: vendas altas", arquivos: ["vendas"],
      enunciado: "Crie a coluna <b>tipo_venda</b>: \"Alta\" se valor_total for maior ou igual a 200, senão \"Normal\". Conte as vendas altas.",
      passos: "<code>=SE([@valor_total]&gt;=200; \"Alta\"; \"Normal\")</code> e <code>=CONT.SE(tbVendas[tipo_venda]; \"Alta\")</code>.",
      pergunta: "Quantas vendas são \"Alta\"?", resposta: { tipo: "inteiro", calc: () => V.filter((v) => v.valor_total >= 200).length } },
    { id: "xl12", titulo: "Faixas de valor com SES", arquivos: ["vendas"],
      enunciado: "Crie a coluna <b>faixa</b>: até R$ 50 = \"Pequena\"; acima de 50 até 200 = \"Média\"; acima de 200 = \"Grande\".",
      passos: "<code>=SES([@valor_total]&lt;=50; \"Pequena\"; [@valor_total]&lt;=200; \"Média\"; VERDADEIRO; \"Grande\")</code>. Sem SES, use SE dentro de SE.",
      pergunta: "Quantas vendas ficaram na faixa \"Média\"?", resposta: { tipo: "inteiro", calc: () => V.filter((v) => v.valor_total > 50 && v.valor_total <= 200).length } },
    { id: "xl13", titulo: "E / OU: desconto no dinheiro", arquivos: ["vendas"],
      enunciado: "A gerência quer saber quantas vendas tiveram desconto <b>e</b> foram pagas em dinheiro.",
      passos: "<code>=CONT.SES(tbVendas[desconto]; \"&gt;0\"; tbVendas[pagamento]; \"Dinheiro\")</code>, ou uma coluna com <code>=E([@desconto]&gt;0; [@pagamento]=\"Dinheiro\")</code>.",
      pergunta: "Quantas vendas com desconto foram pagas em dinheiro?", resposta: { tipo: "inteiro", calc: () => V.filter((v) => v.desconto > 0 && v.pagamento === "Dinheiro").length } },
    { id: "xl14", titulo: "Coluna de mês e melhor mês", arquivos: ["vendas"],
      enunciado: "Crie a coluna <b>mes</b> com <code>=TEXTO([@data]; \"aaaa-mm\")</code>. Monte uma lista dos 12 meses com <code>SOMASE</code> e descubra o melhor mês.",
      passos: "Liste os meses (ou use <code>=ÚNICO(tbVendas[mes])</code>) e ao lado <code>=SOMASE(tbVendas[mes]; A2; tbVendas[valor_total])</code>.",
      pergunta: "Quanto faturou o melhor mês?", resposta: { tipo: "moeda", calc: () => A.agrupar(V, A.mes)[0].total },
      conferir: ["O melhor mês aparece perto do Natal. Faz sentido para uma loja de utilidades?"] },
    { id: "xl15", titulo: "Vendas de sábado", arquivos: ["vendas"],
      enunciado: "Crie a coluna <b>dia_semana</b> com <code>DIA.DA.SEMANA</code> e some o faturamento dos sábados.",
      passos: "<code>=DIA.DA.SEMANA([@data])</code> devolve 7 para sábado. Depois <code>=SOMASE(tbVendas[dia_semana]; 7; tbVendas[valor_total])</code>. Para ver o nome do dia: <code>=TEXTO([@data]; \"dddd\")</code>.",
      pergunta: "Quanto foi vendido aos sábados?", resposta: { tipo: "moeda", calc: () => A.soma(V.filter((v) => dow(v) === 6)) } },
    { id: "xl16", titulo: "Formatação condicional", arquivos: ["vendas"],
      enunciado: "Destaque em verde as vendas acima de R$ 500 e em laranja as que tiveram 15% de desconto.",
      passos: "<i>Página Inicial &gt; Formatação Condicional &gt; Realçar Regras &gt; É Maior do que</i>. Para o desconto, use <i>Nova Regra &gt; Usar fórmula</i>: <code>=$H2=0,15</code>.",
      pergunta: "Quantas vendas ficaram acima de R$ 500?", resposta: { tipo: "inteiro", calc: () => V.filter((v) => v.valor_total > 500).length } },
    // ===== Semana 2 =====
    { id: "xl17", titulo: "PROCV: trazer a categoria", arquivos: ["vendas", "produtos"],
      enunciado: "Importe <code>produtos.csv</code> como <code>tbProdutos</code>. Na tbVendas, crie a coluna <b>categoria</b> com PROCV.",
      passos: "<code>=PROCV([@produto_id]; tbProdutos; 3; FALSO)</code>. Depois some com <code>SOMASE</code> por categoria.",
      pergunta: "Quanto a categoria Papelaria faturou?", resposta: { tipo: "moeda", calc: () => A.soma(V.filter((v) => A.produto(v.produto_id).categoria === "Papelaria")) } },
    { id: "xl18", titulo: "PROCX: custo de cada venda", arquivos: ["vendas", "produtos"],
      enunciado: "Com PROCX, traga o <b>custo</b> unitário e crie <b>custo_total</b> = quantidade × custo.",
      passos: "<code>=PROCX([@produto_id]; tbProdutos[id]; tbProdutos[custo]) * [@quantidade]</code>.",
      pergunta: "Qual o custo total das mercadorias vendidas?", resposta: { tipo: "moeda", calc: () => A.soma(V, A.custo) } },
    { id: "xl19", titulo: "Lucro bruto", arquivos: ["vendas", "produtos"],
      enunciado: "Crie a coluna <b>lucro</b> = valor_total − custo_total e some.",
      passos: "<code>=[@valor_total]-[@custo_total]</code>.",
      pergunta: "Qual o lucro bruto do ano?", resposta: { tipo: "moeda", calc: () => A.soma(V, A.lucro) } },
    { id: "xl20", titulo: "Margem da rede", arquivos: ["vendas", "produtos"],
      enunciado: "A <b>margem bruta</b> é lucro ÷ faturamento. Calcule para a rede inteira.",
      passos: "<code>=SOMA(tbVendas[lucro])/SOMA(tbVendas[valor_total])</code> formatado em %. Atenção: a média das margens de cada linha dá outro número (e está errada para este uso).",
      pergunta: "Qual a margem bruta da rede (em %)?", resposta: { tipo: "pct", calc: () => (A.soma(V, A.lucro) / A.soma(V)) * 100 } },
    { id: "xl21", titulo: "ÍNDICE + CORRESP: nome da loja", arquivos: ["vendas", "lojas"],
      enunciado: "Importe <code>lojas.csv</code> como <code>tbLojas</code> e traga o <b>nome da loja</b> com ÍNDICE e CORRESP (sem PROCV).",
      passos: "<code>=ÍNDICE(tbLojas[nome]; CORRESP([@loja_id]; tbLojas[id]; 0))</code>. O 0 do CORRESP é correspondência exata.",
      pergunta: "Quanto a loja Niterói faturou?", resposta: { tipo: "moeda", calc: () => A.soma(V.filter((v) => v.loja_id === 5)) } },
    { id: "xl22", titulo: "SEERRO: vendas sem cliente", arquivos: ["vendas", "clientes"],
      enunciado: "Importe <code>clientes.csv</code> e traga o nome do cliente. Onde não há cliente, a busca dá erro: troque por \"Não identificado\".",
      passos: "<code>=SEERRO(PROCX([@cliente_id]; tbClientes[id]; tbClientes[nome]); \"Não identificado\")</code>. Com PROCX dá também: <code>PROCX(...; ...; ...; \"Não identificado\")</code>.",
      pergunta: "Quantas vendas ficaram como \"Não identificado\"?", resposta: { tipo: "inteiro", calc: () => V.filter((v) => v.cliente_id === null).length } },
    { id: "xl23", titulo: "Tabela dinâmica por loja", arquivos: ["vendas", "lojas"],
      enunciado: "Crie uma tabela dinâmica com o nome da loja nas Linhas e a soma de valor_total em Valores. Ordene do maior para o menor.",
      passos: "<i>Inserir &gt; Tabela Dinâmica &gt; Da tabela tbVendas</i>. Clique com o botão direito no valor &gt; <i>Classificar &gt; Do Maior para o Menor</i>.",
      pergunta: "Quanto faturou a loja em 1º lugar?", resposta: { tipo: "moeda", calc: () => A.agrupar(V, (v) => v.loja_id)[0].total } },
    { id: "xl24", titulo: "Dinâmica mês × categoria", arquivos: ["vendas", "produtos"],
      enunciado: "Monte uma tabela dinâmica com o mês nas Linhas, a categoria nas Colunas e o faturamento nos Valores.",
      passos: "Use as colunas <code>mes</code> (xl14) e <code>categoria</code> (xl17).",
      pergunta: "Quanto Eletrônicos faturou em nov/2025?", resposta: { tipo: "moeda", calc: () => A.soma(V.filter((v) => A.mes(v) === "2025-11" && A.produto(v.produto_id).categoria === "Eletrônicos")) } },
    { id: "xl25", titulo: "% do total", arquivos: ["vendas", "produtos"],
      enunciado: "Numa dinâmica por categoria, mostre os valores como <b>% do Total Geral</b>.",
      passos: "Clique com o botão direito no valor &gt; <i>Mostrar Valores Como &gt; % do Total Geral</i>.",
      pergunta: "Qual a participação da categoria Casa (em %)?", resposta: { tipo: "pct", calc: () => (A.soma(V.filter((v) => A.produto(v.produto_id).categoria === "Casa")) / A.soma(V)) * 100 } },
    { id: "xl26", titulo: "Segmentação e gráfico dinâmico", arquivos: ["vendas"],
      enunciado: "Crie um gráfico dinâmico de linhas com o faturamento por mês e uma Segmentação de Dados por <b>canal</b>.",
      passos: "Selecione a dinâmica &gt; <i>Analisar &gt; Gráfico Dinâmico &gt; Linhas</i>. Depois <i>Inserir Segmentação de Dados &gt; canal</i>.",
      conferir: ["O gráfico muda ao clicar em Loja e em Online", "O eixo mostra os meses em ordem", "O gráfico tem título e o eixo vertical em R$"] },
    { id: "xl27", titulo: "Bateu a meta?", arquivos: ["vendas", "metas"],
      enunciado: "Importe <code>metas.csv</code>. Para cada linha (loja + mês), calcule o realizado com <code>SOMASES</code> e marque se bateu a meta.",
      passos: "Na tbMetas: <code>=SOMASES(tbVendas[valor_total]; tbVendas[loja_id]; [@loja_id]; tbVendas[mes]; [@mes])</code> e <code>=SE([@realizado]&gt;=[@meta]; \"Sim\"; \"Não\")</code>.",
      pergunta: "Em quantas combinações loja-mês a meta foi batida?", resposta: { tipo: "inteiro", calc: () => realizadoMes().filter((m) => m.real >= m.meta).length } },
    { id: "xl28", titulo: "Atingimento da rede no ano", arquivos: ["vendas", "metas"],
      enunciado: "Calcule o <b>% de atingimento</b> anual da rede: realizado total ÷ meta total.",
      passos: "<code>=SOMA(tbMetas[realizado])/SOMA(tbMetas[meta])</code> em %.",
      pergunta: "Qual o atingimento anual da rede (em %)?", resposta: { tipo: "pct", calc: () => (A.soma(V) / BASE.metas.reduce((s, m) => s + m.meta, 0)) * 100 } },
    { id: "xl29", titulo: "Limpeza com fórmulas", arquivos: ["vendas_bruto"],
      enunciado: "Abra <code>vendas_bruto.csv</code>. Crie colunas limpas: loja com <code>ARRUMAR</code> + <code>PRI.MAIÚSCULA</code> e valor numérico a partir de \"R$ 39,90\".",
      passos: "Valor: <code>=SEERRO(VALOR(SUBSTITUIR(ARRUMAR(F2); \"R$ \"; \"\")); \"\")</code>. Antes de somar, remova as linhas duplicadas (próxima tarefa) ou some só as linhas únicas.",
      pergunta: "Somando o valor limpo das linhas sem repetição, qual o total?", resposta: { tipo: "moeda", calc: () => A.soma(unicosBruto().filter((b) => b.valor), (b) => valorBruto(b.valor)) } },
    { id: "xl30", titulo: "Remover duplicatas", arquivos: ["vendas_bruto"],
      enunciado: "Use <i>Dados &gt; Remover Duplicatas</i> pela coluna <code>id_venda</code>.",
      passos: "Antes, copie a aba (para não perder o original). O Excel informa quantas linhas removeu.",
      pergunta: "Quantas linhas ficam depois de remover as duplicadas?", resposta: { tipo: "inteiro", calc: () => unicosBruto().length } },
    { id: "xl31", titulo: "Power Query: a limpeza que se repete", arquivos: ["vendas_bruto", "produtos"],
      enunciado: "Refaça a limpeza no Power Query: aparar, colocar em maiúsculas iniciais, trocar o tipo do valor, remover duplicatas, filtrar valores vazios e mesclar com produtos para trazer a categoria.",
      passos: "<i>Dados &gt; De Texto/CSV &gt; Transformar Dados</i>. Use <i>Transformar &gt; Formato &gt; Aparar</i>, <i>Substituir Valores</i> (\"R$ \" por nada), <i>Tipo: Número Decimal</i> com localidade Português (Brasil), <i>Remover Linhas &gt; Remover Duplicatas</i> e <i>Mesclar Consultas</i>.",
      pergunta: "Quantas linhas ficam sem duplicatas e sem valor vazio?", resposta: { tipo: "inteiro", calc: () => unicosBruto().filter((b) => b.valor).length } },
    { id: "xl32", titulo: "Projeto: painel de vendas em 1 página", arquivos: ["vendas", "produtos", "lojas", "metas"], projeto: true,
      enunciado: "Monte uma aba <b>Painel</b> com: 4 indicadores (faturamento, ticket médio, lucro e margem), gráfico mensal, ranking de lojas, atingimento da meta e segmentações por canal e categoria.",
      passos: "Use as dinâmicas das tarefas anteriores, esconda as linhas de grade (<i>Exibir &gt; Linhas de Grade</i>) e alinhe tudo numa grade. Escreva 3 frases com as conclusões no topo.",
      conferir: ["Os 4 indicadores aparecem no topo com R$ e %", "As segmentações filtram todos os gráficos", "Há 3 conclusões escritas (ex.: qual loja lidera, melhor mês, categoria com mais margem)", "Você tirou um print para o portfólio"] }
  ]
};
