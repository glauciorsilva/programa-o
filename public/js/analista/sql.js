// Bloco 2 (semanas 3-4): SQL — 45 tarefas com correção automática no sandbox.
export const SQL = {
  id: "sql",
  nome: "SQL",
  icone: "🗄️",
  cor: "#0e7490",
  semanas: [3, 4],
  resumo: "A linguagem para tirar respostas direto do banco de dados. Todas as 45 tarefas rodam aqui no navegador, num banco com as mesmas tabelas da rede Dado Certo, e são corrigidas na hora.",
  ferramenta: "Nada para instalar: o banco roda no navegador (SQLite). As consultas são as mesmas do MySQL, PostgreSQL e SQL Server, com pequenas diferenças de datas que aparecem nas dicas.",
  licoes: [
    {
      titulo: "As tabelas da rede e o SELECT",
      html: `<p>O banco tem 5 tabelas: <code>vendas</code> (a tabela <b>fato</b>, uma linha por item vendido), <code>produtos</code>, <code>lojas</code>, <code>clientes</code> e <code>metas</code> (tabelas de <b>dimensão</b>).</p>
<pre>SELECT nome, preco          -- quais colunas
FROM produtos               -- de qual tabela
WHERE categoria = 'Casa'    -- quais linhas
ORDER BY preco DESC         -- em que ordem
LIMIT 5;                    -- quantas linhas</pre>
<ul><li>Texto vai entre aspas simples: <code>'Pix'</code>. Datas também: <code>'2025-12-01'</code>.</li>
<li><code>AND</code>, <code>OR</code>, <code>IN ('A','B')</code>, <code>BETWEEN x AND y</code>, <code>LIKE 'Ana%'</code>, <code>IS NULL</code>.</li>
<li>Nunca compare com <code>= NULL</code>: use <code>IS NULL</code>.</li></ul>`
    },
    {
      titulo: "Agregar: COUNT, SUM, AVG e GROUP BY",
      html: `<pre>SELECT pagamento, COUNT(*) AS vendas, ROUND(SUM(valor_total), 2) AS faturamento
FROM vendas
GROUP BY pagamento
HAVING COUNT(*) &gt; 100
ORDER BY faturamento DESC;</pre>
<ul><li>Toda coluna no SELECT que não está dentro de uma função de agregação precisa estar no <code>GROUP BY</code>.</li>
<li><code>WHERE</code> filtra <b>linhas antes</b> de agrupar; <code>HAVING</code> filtra <b>grupos depois</b>.</li>
<li><code>COUNT(*)</code> conta linhas; <code>COUNT(coluna)</code> ignora NULL; <code>COUNT(DISTINCT coluna)</code> conta valores diferentes.</li>
<li><code>CASE WHEN ... THEN ... ELSE ... END</code> cria categorias dentro da consulta.</li></ul>`
    },
    {
      titulo: "Datas no SQL",
      html: `<p>As datas estão no formato <code>AAAA-MM-DD</code>. Para pegar o mês:</p>
<table class="anl-tab"><tr><th>Banco</th><th>Mês (AAAA-MM)</th><th>Dia da semana</th></tr>
<tr><td>Aqui (SQLite)</td><td><code>strftime('%Y-%m', data)</code> ou <code>substr(data, 1, 7)</code></td><td><code>strftime('%w', data)</code> (0 = domingo)</td></tr>
<tr><td>MySQL</td><td><code>DATE_FORMAT(data, '%Y-%m')</code></td><td><code>DAYOFWEEK(data)</code> (1 = domingo)</td></tr>
<tr><td>PostgreSQL</td><td><code>to_char(data, 'YYYY-MM')</code></td><td><code>extract(dow from data)</code></td></tr>
<tr><td>SQL Server</td><td><code>FORMAT(data, 'yyyy-MM')</code></td><td><code>DATEPART(weekday, data)</code></td></tr></table>
<p>Aqui também funcionam <code>YEAR(data)</code>, <code>MONTH(data)</code> e <code>DATE_FORMAT</code>, como no MySQL.</p>`
    },
    {
      titulo: "JOIN: juntar tabelas",
      html: `<pre>SELECT l.nome, ROUND(SUM(v.valor_total), 2) AS faturamento
FROM vendas v
JOIN lojas l ON l.id = v.loja_id
GROUP BY l.nome;</pre>
<ul><li><b>INNER JOIN</b> (ou só JOIN): só as linhas que têm par nas duas tabelas.</li>
<li><b>LEFT JOIN</b>: todas as linhas da esquerda, com NULL quando não há par. Ótimo para achar "quem nunca comprou".</li>
<li>Apelidos (<code>v</code>, <code>l</code>) deixam a consulta curta e evitam ambiguidade.</li>
<li>Cuidado com JOIN que <b>multiplica</b> linhas: confira o total antes e depois.</li></ul>`
    },
    {
      titulo: "Subconsultas e CTEs (WITH)",
      html: `<pre>WITH por_cliente AS (
  SELECT cliente_id, SUM(valor_total) AS total
  FROM vendas
  WHERE cliente_id IS NOT NULL
  GROUP BY cliente_id
)
SELECT COUNT(*) FROM por_cliente WHERE total &gt; 1000;</pre>
<p>A <b>CTE</b> é uma "tabela temporária com nome" que deixa consultas longas legíveis, passo a passo. Subconsultas também funcionam no <code>WHERE</code> (<code>valor_total &gt; (SELECT AVG(valor_total) FROM vendas)</code>) e no <code>FROM</code>.</p>`
    },
    {
      titulo: "Funções de janela (as queridinhas da entrevista)",
      html: `<pre>SELECT mes, faturamento,
  SUM(faturamento) OVER (ORDER BY mes) AS acumulado,
  LAG(faturamento) OVER (ORDER BY mes) AS mes_anterior,
  RANK() OVER (ORDER BY faturamento DESC) AS posicao
FROM resumo_mensal;</pre>
<ul><li>Diferente do GROUP BY, a janela <b>não junta</b> as linhas: cada linha continua lá, com um cálculo a mais.</li>
<li><code>PARTITION BY</code> recomeça o cálculo por grupo: <code>ROW_NUMBER() OVER (PARTITION BY loja_id ORDER BY total DESC)</code> dá o top 1 de cada loja.</li>
<li><code>RANK</code> pula posições em empate; <code>DENSE_RANK</code> não; <code>ROW_NUMBER</code> nunca empata.</li></ul>`
    }
  ],
  mercado: `<ul>
<li><b>Nas vagas:</b> SQL é o requisito nº 1 de analista de dados. Pedem SELECT com JOIN, GROUP BY, subconsultas e, nas vagas pleno, funções de janela e CTE.</li>
<li><b>Teste técnico comum:</b> 5 a 10 perguntas de negócio sobre um banco de vendas, como este (top produtos, receita por mês, clientes recorrentes, variação mês a mês).</li>
<li><b>Perguntas de entrevista:</b> "Diferença entre WHERE e HAVING?", "INNER × LEFT JOIN?", "Como achar o segundo maior valor?", "RANK × DENSE_RANK × ROW_NUMBER?", "O que é uma CTE?".</li>
<li><b>Para o portfólio:</b> um repositório no GitHub com as consultas das tarefas 36 a 45 comentadas, explicando a pergunta de negócio de cada uma.</li>
</ul>`,
  tarefas: [
    // ===== Semana 3 =====
    { id: "sq01", titulo: "Conhecer as lojas", enunciado: "Mostre todas as colunas e linhas da tabela <code>lojas</code>.", dica: "<code>SELECT * FROM ...</code>", solucao: "SELECT * FROM lojas;" },
    { id: "sq02", titulo: "Catálogo por preço", enunciado: "Liste <code>nome</code>, <code>categoria</code> e <code>preco</code> dos produtos, do mais caro para o mais barato.", dica: "<code>ORDER BY preco DESC</code>", solucao: "SELECT nome, categoria, preco FROM produtos ORDER BY preco DESC;" },
    { id: "sq03", titulo: "Os 5 mais baratos", enunciado: "Mostre <code>nome</code> e <code>preco</code> dos 5 produtos mais baratos.", dica: "Ordene crescente e use <code>LIMIT 5</code>.", solucao: "SELECT nome, preco FROM produtos ORDER BY preco LIMIT 5;", ordem: true },
    { id: "sq04", titulo: "Pix no e-commerce", enunciado: "Liste <code>id</code>, <code>data</code> e <code>valor_total</code> das vendas do canal <code>'Online'</code> pagas com <code>'Pix'</code>.", dica: "Duas condições com <code>AND</code>.", solucao: "SELECT id, data, valor_total FROM vendas WHERE canal = 'Online' AND pagamento = 'Pix';" },
    { id: "sq05", titulo: "Vendas de dezembro", enunciado: "Liste <code>id</code>, <code>data</code> e <code>valor_total</code> das vendas de dezembro de 2025.", dica: "<code>WHERE data BETWEEN '2025-12-01' AND '2025-12-31'</code>", solucao: "SELECT id, data, valor_total FROM vendas WHERE data BETWEEN '2025-12-01' AND '2025-12-31';" },
    { id: "sq06", titulo: "Baratinhos de Casa e Eletrônicos", enunciado: "Liste <code>nome</code>, <code>categoria</code> e <code>preco</code> dos produtos das categorias <b>Casa</b> ou <b>Eletrônicos</b> que custam menos de R$ 60.", dica: "<code>categoria IN ('Casa', 'Eletrônicos') AND preco &lt; 60</code>", solucao: "SELECT nome, categoria, preco FROM produtos WHERE categoria IN ('Casa', 'Eletrônicos') AND preco < 60;" },
    { id: "sq07", titulo: "Clientes chamados Ana", enunciado: "Liste <code>id</code> e <code>nome</code> dos clientes cujo nome começa com <b>Ana</b>.", dica: "<code>LIKE 'Ana%'</code>. O <code>%</code> significa \"qualquer coisa depois\".", solucao: "SELECT id, nome FROM clientes WHERE nome LIKE 'Ana%';" },
    { id: "sq08", titulo: "Vendas sem cliente", enunciado: "Liste <code>id</code>, <code>data</code> e <code>valor_total</code> das vendas sem cliente identificado.", dica: "<code>cliente_id IS NULL</code> (e não <code>= NULL</code>).", solucao: "SELECT id, data, valor_total FROM vendas WHERE cliente_id IS NULL;" },
    { id: "sq09", titulo: "Cidades dos clientes", enunciado: "Liste as cidades dos clientes <b>sem repetir</b>, em ordem alfabética.", dica: "<code>SELECT DISTINCT cidade ...</code>", solucao: "SELECT DISTINCT cidade FROM clientes ORDER BY cidade;", ordem: true },
    { id: "sq10", titulo: "Margem de cada produto", enunciado: "Mostre <code>nome</code>, a margem em reais (<code>preco - custo</code>) e a margem em % (<code>(preco - custo) / preco * 100</code>, arredondada a 1 casa), da maior para a menor margem %.", dica: "Dê nomes às colunas com <code>AS</code> e use <code>ROUND(..., 1)</code>.", solucao: "SELECT nome, preco - custo AS margem, ROUND((preco - custo) / preco * 100, 1) AS margem_pct FROM produtos ORDER BY margem_pct DESC;" },
    { id: "sq11", titulo: "Quantas vendas", enunciado: "Quantas linhas tem a tabela <code>vendas</code>? Mostre numa coluna <code>total_vendas</code>.", dica: "<code>COUNT(*)</code>", solucao: "SELECT COUNT(*) AS total_vendas FROM vendas;" },
    { id: "sq12", titulo: "Faturamento e ticket médio", enunciado: "Numa única linha, mostre o faturamento total e o ticket médio (média de <code>valor_total</code>), ambos com 2 casas.", dica: "<code>ROUND(SUM(...), 2)</code> e <code>ROUND(AVG(...), 2)</code>", solucao: "SELECT ROUND(SUM(valor_total), 2) AS faturamento, ROUND(AVG(valor_total), 2) AS ticket_medio FROM vendas;" },
    { id: "sq13", titulo: "Período da base", enunciado: "Mostre a primeira e a última data de venda.", dica: "<code>MIN(data)</code> e <code>MAX(data)</code>.", solucao: "SELECT MIN(data) AS primeira, MAX(data) AS ultima FROM vendas;" },
    { id: "sq14", titulo: "Faixa de preço com CASE", enunciado: "Liste <code>nome</code> e uma coluna <code>faixa</code>: <b>'Até R$ 30'</b> (preço até 30), <b>'R$ 30 a 100'</b> (acima de 30 até 100) e <b>'Acima de R$ 100'</b>.", dica: "<code>CASE WHEN preco &lt;= 30 THEN ... WHEN preco &lt;= 100 THEN ... ELSE ... END</code>", solucao: "SELECT nome, CASE WHEN preco <= 30 THEN 'Até R$ 30' WHEN preco <= 100 THEN 'R$ 30 a 100' ELSE 'Acima de R$ 100' END AS faixa FROM produtos;" },
    { id: "sq15", titulo: "Faturamento por forma de pagamento", enunciado: "Mostre <code>pagamento</code> e o faturamento (2 casas), do maior para o menor.", dica: "<code>GROUP BY pagamento</code>", solucao: "SELECT pagamento, ROUND(SUM(valor_total), 2) AS faturamento FROM vendas GROUP BY pagamento ORDER BY faturamento DESC;", ordem: true },
    { id: "sq16", titulo: "Resumo por loja", enunciado: "Para cada <code>loja_id</code>, mostre a quantidade de vendas e o faturamento (2 casas), em ordem de loja_id.", dica: "Duas agregações no mesmo GROUP BY.", solucao: "SELECT loja_id, COUNT(*) AS vendas, ROUND(SUM(valor_total), 2) AS faturamento FROM vendas GROUP BY loja_id ORDER BY loja_id;", ordem: true },
    { id: "sq17", titulo: "Produtos que mais giram (HAVING)", enunciado: "Mostre <code>produto_id</code> e as unidades vendidas (soma de <code>quantidade</code>) só dos produtos com <b>mais de 80 unidades</b>.", dica: "Filtro de grupo é no <code>HAVING SUM(quantidade) &gt; 80</code>.", solucao: "SELECT produto_id, SUM(quantidade) AS unidades FROM vendas GROUP BY produto_id HAVING SUM(quantidade) > 80;" },
    { id: "sq18", titulo: "Faturamento mês a mês", enunciado: "Mostre o mês (<code>AAAA-MM</code>) e o faturamento (2 casas), em ordem cronológica.", dica: "<code>strftime('%Y-%m', data) AS mes</code> (no MySQL seria <code>DATE_FORMAT</code>).", solucao: "SELECT strftime('%Y-%m', data) AS mes, ROUND(SUM(valor_total), 2) AS faturamento FROM vendas GROUP BY mes ORDER BY mes;", ordem: true },
    { id: "sq19", titulo: "Efeito do desconto", enunciado: "Para cada valor de <code>desconto</code>, mostre o número de vendas e o faturamento (2 casas), em ordem crescente de desconto.", dica: "Agrupe por <code>desconto</code>.", solucao: "SELECT desconto, COUNT(*) AS vendas, ROUND(SUM(valor_total), 2) AS faturamento FROM vendas GROUP BY desconto ORDER BY desconto;", ordem: true },
    { id: "sq20", titulo: "Clientes diferentes", enunciado: "Quantos clientes <b>diferentes</b> compraram no ano?", dica: "<code>COUNT(DISTINCT cliente_id)</code> já ignora os NULL.", solucao: "SELECT COUNT(DISTINCT cliente_id) AS clientes FROM vendas;" },
    { id: "sq21", titulo: "Itens por venda em cada canal", enunciado: "Mostre <code>canal</code> e a média de <code>quantidade</code> por venda (2 casas).", dica: "<code>ROUND(AVG(quantidade), 2)</code>", solucao: "SELECT canal, ROUND(AVG(quantidade), 2) AS itens_medios FROM vendas GROUP BY canal;" },
    { id: "sq22", titulo: "Acima da média", enunciado: "Quantas vendas têm <code>valor_total</code> acima do ticket médio da base?", dica: "Subconsulta: <code>WHERE valor_total &gt; (SELECT AVG(valor_total) FROM vendas)</code>.", solucao: "SELECT COUNT(*) AS vendas FROM vendas WHERE valor_total > (SELECT AVG(valor_total) FROM vendas);" },
    { id: "sq23", titulo: "Os 3 melhores dias", enunciado: "Mostre <code>data</code> e o faturamento (2 casas) dos 3 dias que mais venderam.", dica: "Agrupe por data, ordene pelo faturamento e use LIMIT.", solucao: "SELECT data, ROUND(SUM(valor_total), 2) AS faturamento FROM vendas GROUP BY data ORDER BY faturamento DESC LIMIT 3;", ordem: true },
    // ===== Semana 4 =====
    { id: "sq24", titulo: "Primeiro JOIN", enunciado: "Liste <code>id</code> da venda, nome da loja e <code>valor_total</code> das vendas de <b>30/06/2026</b>.", dica: "<code>FROM vendas v JOIN lojas l ON l.id = v.loja_id</code>", solucao: "SELECT v.id, l.nome, v.valor_total FROM vendas v JOIN lojas l ON l.id = v.loja_id WHERE v.data = '2026-06-30';" },
    { id: "sq25", titulo: "Faturamento por categoria", enunciado: "Mostre a categoria e o faturamento (2 casas), da maior para a menor.", dica: "JOIN com <code>produtos</code> e agrupe por <code>p.categoria</code>.", solucao: "SELECT p.categoria, ROUND(SUM(v.valor_total), 2) AS faturamento FROM vendas v JOIN produtos p ON p.id = v.produto_id GROUP BY p.categoria ORDER BY faturamento DESC;", ordem: true },
    { id: "sq26", titulo: "Loja × categoria", enunciado: "Mostre o nome da loja, a categoria e o faturamento (2 casas) de cada combinação.", dica: "Dois JOINs e GROUP BY com as duas colunas.", solucao: "SELECT l.nome, p.categoria, ROUND(SUM(v.valor_total), 2) AS faturamento FROM vendas v JOIN lojas l ON l.id = v.loja_id JOIN produtos p ON p.id = v.produto_id GROUP BY l.nome, p.categoria;" },
    { id: "sq27", titulo: "Clientes que nunca compraram", enunciado: "Liste <code>id</code> e <code>nome</code> dos clientes cadastrados que <b>não têm nenhuma venda</b>.", dica: "<code>LEFT JOIN vendas</code> e <code>WHERE v.id IS NULL</code>.", solucao: "SELECT c.id, c.nome FROM clientes c LEFT JOIN vendas v ON v.cliente_id = c.id WHERE v.id IS NULL;" },
    { id: "sq28", titulo: "Lucro por produto", enunciado: "Mostre o nome do produto e o lucro (<code>valor_total - quantidade * custo</code>, 2 casas), do maior para o menor.", dica: "<code>SUM(v.valor_total - v.quantidade * p.custo)</code>", solucao: "SELECT p.nome, ROUND(SUM(v.valor_total - v.quantidade * p.custo), 2) AS lucro FROM vendas v JOIN produtos p ON p.id = v.produto_id GROUP BY p.nome ORDER BY lucro DESC;", ordem: true },
    { id: "sq29", titulo: "Margem por categoria", enunciado: "Mostre a categoria e a margem em % (lucro ÷ faturamento × 100, 1 casa), da maior para a menor.", dica: "Divida as somas, não some as divisões.", solucao: "SELECT p.categoria, ROUND(SUM(v.valor_total - v.quantidade * p.custo) / SUM(v.valor_total) * 100, 1) AS margem_pct FROM vendas v JOIN produtos p ON p.id = v.produto_id GROUP BY p.categoria ORDER BY margem_pct DESC;", ordem: true },
    { id: "sq30", titulo: "De onde vêm os clientes", enunciado: "Mostre a cidade do cliente e o faturamento (2 casas) das vendas com cliente identificado, da maior para a menor.", dica: "Um JOIN (INNER) já deixa de fora as vendas sem cliente.", solucao: "SELECT c.cidade, ROUND(SUM(v.valor_total), 2) AS faturamento FROM vendas v JOIN clientes c ON c.id = v.cliente_id GROUP BY c.cidade ORDER BY faturamento DESC;", ordem: true },
    { id: "sq31", titulo: "Canal de aquisição", enunciado: "Para cada <code>origem</code> do cliente, mostre quantos clientes diferentes compraram e o faturamento (2 casas).", dica: "<code>COUNT(DISTINCT c.id)</code>", solucao: "SELECT c.origem, COUNT(DISTINCT c.id) AS clientes, ROUND(SUM(v.valor_total), 2) AS faturamento FROM vendas v JOIN clientes c ON c.id = v.cliente_id GROUP BY c.origem;" },
    { id: "sq32", titulo: "Realizado × meta em dezembro", enunciado: "Para dez/2025, mostre o nome da loja, o realizado (2 casas) e a meta.", dica: "Junte <code>metas</code> por loja e mês: <code>m.loja_id = v.loja_id AND m.mes = strftime('%Y-%m', v.data)</code>.", solucao: "SELECT l.nome, ROUND(SUM(v.valor_total), 2) AS realizado, m.meta FROM vendas v JOIN lojas l ON l.id = v.loja_id JOIN metas m ON m.loja_id = v.loja_id AND m.mes = strftime('%Y-%m', v.data) WHERE m.mes = '2025-12' GROUP BY l.nome, m.meta;" },
    { id: "sq33", titulo: "Quantas metas foram batidas", enunciado: "Conte em quantas combinações loja-mês o realizado foi <b>maior ou igual</b> à meta.", dica: "Faça uma CTE com o realizado por loja e mês e junte com <code>metas</code>.", solucao: "WITH real AS (SELECT loja_id, strftime('%Y-%m', data) AS mes, SUM(valor_total) AS realizado FROM vendas GROUP BY loja_id, mes) SELECT COUNT(*) AS batidas FROM real r JOIN metas m ON m.loja_id = r.loja_id AND m.mes = r.mes WHERE r.realizado >= m.meta;" },
    { id: "sq34", titulo: "Top 10 clientes", enunciado: "Mostre nome, número de compras e faturamento (2 casas) dos 10 clientes que mais gastaram.", dica: "Há clientes com o mesmo nome (são pessoas diferentes): agrupe por <code>c.id, c.nome</code>, nunca só pelo nome.", solucao: "SELECT c.nome, COUNT(*) AS compras, ROUND(SUM(v.valor_total), 2) AS total FROM vendas v JOIN clientes c ON c.id = v.cliente_id GROUP BY c.id, c.nome ORDER BY total DESC LIMIT 10;", ordem: true },
    { id: "sq35", titulo: "Compram nos dois canais", enunciado: "Liste <code>id</code> e <code>nome</code> dos clientes que compraram <b>na loja física e também online</b>.", dica: "Agrupe por cliente e use <code>HAVING COUNT(DISTINCT canal) = 2</code>.", solucao: "SELECT c.id, c.nome FROM vendas v JOIN clientes c ON c.id = v.cliente_id GROUP BY c.id, c.nome HAVING COUNT(DISTINCT v.canal) = 2;" },
    { id: "sq36", titulo: "Ranking de lojas (RANK)", enunciado: "Mostre o nome da loja, o faturamento (2 casas) e a posição no ranking com <code>RANK()</code>.", dica: "<code>RANK() OVER (ORDER BY SUM(v.valor_total) DESC)</code>", solucao: "SELECT l.nome, ROUND(SUM(v.valor_total), 2) AS faturamento, RANK() OVER (ORDER BY SUM(v.valor_total) DESC) AS posicao FROM vendas v JOIN lojas l ON l.id = v.loja_id GROUP BY l.nome;" },
    { id: "sq37", titulo: "Participação % de cada categoria", enunciado: "Mostre a categoria e a participação no faturamento total em % (1 casa).", dica: "<code>SUM(v.valor_total) * 100.0 / SUM(SUM(v.valor_total)) OVER ()</code>", solucao: "SELECT p.categoria, ROUND(SUM(v.valor_total) * 100.0 / SUM(SUM(v.valor_total)) OVER (), 1) AS participacao FROM vendas v JOIN produtos p ON p.id = v.produto_id GROUP BY p.categoria;" },
    { id: "sq38", titulo: "Faturamento acumulado", enunciado: "Mostre mês, faturamento do mês e faturamento acumulado (2 casas), em ordem cronológica.", dica: "Faça a CTE mensal e use <code>SUM(fat) OVER (ORDER BY mes)</code>.", solucao: "WITH m AS (SELECT strftime('%Y-%m', data) AS mes, SUM(valor_total) AS fat FROM vendas GROUP BY mes) SELECT mes, ROUND(fat, 2) AS faturamento, ROUND(SUM(fat) OVER (ORDER BY mes), 2) AS acumulado FROM m ORDER BY mes;", ordem: true },
    { id: "sq39", titulo: "Variação mês contra mês (LAG)", enunciado: "Mostre mês, faturamento (2 casas) e a variação % em relação ao mês anterior (1 casa; o primeiro mês fica NULL).", dica: "<code>(fat - LAG(fat) OVER (ORDER BY mes)) * 100.0 / LAG(fat) OVER (ORDER BY mes)</code>", solucao: "WITH m AS (SELECT strftime('%Y-%m', data) AS mes, SUM(valor_total) AS fat FROM vendas GROUP BY mes) SELECT mes, ROUND(fat, 2) AS faturamento, ROUND((fat - LAG(fat) OVER (ORDER BY mes)) * 100.0 / LAG(fat) OVER (ORDER BY mes), 1) AS variacao_pct FROM m ORDER BY mes;", ordem: true },
    { id: "sq40", titulo: "Campeão de cada loja", enunciado: "Para cada loja, mostre o nome da loja, o produto que mais faturou ali e esse faturamento (2 casas).", dica: "CTE com faturamento por loja e produto + <code>ROW_NUMBER() OVER (PARTITION BY loja ORDER BY fat DESC)</code>, depois filtre a posição 1.", solucao: "WITH lp AS (SELECT l.nome AS loja, p.nome AS produto, SUM(v.valor_total) AS fat, ROW_NUMBER() OVER (PARTITION BY l.nome ORDER BY SUM(v.valor_total) DESC) AS pos FROM vendas v JOIN lojas l ON l.id = v.loja_id JOIN produtos p ON p.id = v.produto_id GROUP BY l.nome, p.nome) SELECT loja, produto, ROUND(fat, 2) AS faturamento FROM lp WHERE pos = 1;" },
    { id: "sq41", titulo: "Dia da semana", enunciado: "Mostre o nome do dia da semana (<b>Domingo</b>, <b>Segunda</b>, <b>Terça</b>, <b>Quarta</b>, <b>Quinta</b>, <b>Sexta</b>, <b>Sábado</b>) e o faturamento (2 casas).", dica: "<code>CASE strftime('%w', data) WHEN '0' THEN 'Domingo' ... END</code>", solucao: "SELECT CASE strftime('%w', data) WHEN '0' THEN 'Domingo' WHEN '1' THEN 'Segunda' WHEN '2' THEN 'Terça' WHEN '3' THEN 'Quarta' WHEN '4' THEN 'Quinta' WHEN '5' THEN 'Sexta' ELSE 'Sábado' END AS dia, ROUND(SUM(valor_total), 2) AS faturamento FROM vendas GROUP BY dia;" },
    { id: "sq42", titulo: "Novos clientes por mês", enunciado: "Considere o mês da <b>primeira compra</b> de cada cliente. Mostre esse mês e quantos clientes começaram nele, em ordem cronológica.", dica: "CTE: <code>SELECT cliente_id, MIN(strftime('%Y-%m', data)) AS mes FROM vendas WHERE cliente_id IS NOT NULL GROUP BY cliente_id</code>.", solucao: "WITH p AS (SELECT cliente_id, MIN(strftime('%Y-%m', data)) AS mes FROM vendas WHERE cliente_id IS NOT NULL GROUP BY cliente_id) SELECT mes, COUNT(*) AS novos FROM p GROUP BY mes ORDER BY mes;", ordem: true },
    { id: "sq43", titulo: "Clientes recorrentes", enunciado: "Quantos clientes compraram em <b>4 meses diferentes ou mais</b>?", dica: "CTE com <code>COUNT(DISTINCT strftime('%Y-%m', data))</code> por cliente.", solucao: "WITH c AS (SELECT cliente_id, COUNT(DISTINCT strftime('%Y-%m', data)) AS meses FROM vendas WHERE cliente_id IS NOT NULL GROUP BY cliente_id) SELECT COUNT(*) AS recorrentes FROM c WHERE meses >= 4;" },
    { id: "sq44", titulo: "Curva ABC de produtos", enunciado: "Ordene os produtos por faturamento e calcule o % acumulado. Classe <b>A</b> até 80% acumulado, <b>B</b> até 95%, <b>C</b> o resto. Mostre nome e classe.", dica: "CTE por produto, depois <code>SUM(fat) OVER (ORDER BY fat DESC) * 100.0 / SUM(fat) OVER ()</code> e um CASE.", solucao: "WITH f AS (SELECT p.nome, SUM(v.valor_total) AS fat FROM vendas v JOIN produtos p ON p.id = v.produto_id GROUP BY p.nome), a AS (SELECT nome, SUM(fat) OVER (ORDER BY fat DESC) * 100.0 / SUM(fat) OVER () AS acum FROM f) SELECT nome, CASE WHEN acum <= 80 THEN 'A' WHEN acum <= 95 THEN 'B' ELSE 'C' END AS classe FROM a;" },
    { id: "sq45", titulo: "Projeto: relatório trimestral", projeto: true, enunciado: "Monte o relatório executivo por trimestre (<code>2025-T3</code>, <code>2025-T4</code>, <code>2026-T1</code>, <code>2026-T2</code>): faturamento, lucro, margem % (1 casa) e ticket médio (todos com 2 casas, menos a margem), em ordem.", dica: "Trimestre: <code>strftime('%Y', data) || '-T' || ((CAST(strftime('%m', data) AS INTEGER) + 2) / 3)</code>.", solucao: "SELECT strftime('%Y', v.data) || '-T' || ((CAST(strftime('%m', v.data) AS INTEGER) + 2) / 3) AS trimestre, ROUND(SUM(v.valor_total), 2) AS faturamento, ROUND(SUM(v.valor_total - v.quantidade * p.custo), 2) AS lucro, ROUND(SUM(v.valor_total - v.quantidade * p.custo) / SUM(v.valor_total) * 100, 1) AS margem_pct, ROUND(AVG(v.valor_total), 2) AS ticket FROM vendas v JOIN produtos p ON p.id = v.produto_id GROUP BY trimestre ORDER BY trimestre;", ordem: true }
  ]
};
