// Bloco 3 (semanas 5-6): Google Sheets — 21 tarefas.
import { BASE, A } from "./base.js";

const V = BASE.vendas;
const cat = (v) => A.produto(v.produto_id).categoria;
const unicos = () => [...new Map(BASE.bruto.map((b) => [b.id_venda, b])).values()];
const ano = (s) => (s.includes("/") ? s.split("/")[2] : s.slice(0, 4));

export const SHEETS = {
  id: "sheets",
  nome: "Google Sheets",
  icone: "🟩",
  cor: "#188038",
  semanas: [5, 6],
  resumo: "A planilha na nuvem: colaboração em tempo real, fórmulas que devolvem tabelas inteiras (QUERY, FILTER, UNIQUE) e conexão direta com o Looker Studio.",
  ferramenta: "Google Sheets (gratuito com uma conta Google), em sheets.new.",
  licoes: [
    {
      titulo: "O que muda do Excel para o Sheets",
      html: `<ul>
<li><b>Importar:</b> <i>Arquivo &gt; Importar &gt; Fazer upload</i>. Use o CSV <b>padrão</b> (vírgula) e deixe o Sheets detectar o separador.</li>
<li><b>Localidade:</b> em <i>Arquivo &gt; Configurações</i>, deixe <b>Brasil</b>. Isso define o separador de argumentos (<code>;</code>) e a vírgula decimal.</li>
<li><b>Fórmulas matriciais:</b> uma fórmula pode devolver uma tabela inteira que "transborda" para as células ao lado.</li>
<li><b>Colaboração:</b> vários editando ao mesmo tempo, comentários com @menção e <i>Histórico de versões</i>.</li>
<li>Os nomes das funções seguem o idioma da planilha (SOMASE / SUMIF). <code>QUERY</code>, <code>FILTER</code>, <code>UNIQUE</code>, <code>SORT</code> e <code>ARRAYFORMULA</code> têm o mesmo nome nos dois idiomas.</li>
</ul>`
    },
    {
      titulo: "FILTER, SORT, UNIQUE e ARRAYFORMULA",
      html: `<pre>=FILTER(A2:K; J2:J="Pix"; I2:I&gt;100)       → só as linhas que passam nas condições
=SORT(FILTER(...); 9; FALSO)              → ordena pela 9ª coluna, decrescente
=UNIQUE(C2:C)                             → lista sem repetição
=ARRAYFORMULA(SE(A2:A=""; ""; F2:F*G2:G)) → aplica a conta na coluna inteira</pre>
<p>Com <code>ARRAYFORMULA</code> você escreve a fórmula uma vez, na primeira linha, e ela vale para a coluna toda, inclusive para linhas novas.</p>`
    },
    {
      titulo: "QUERY: SQL dentro da planilha",
      html: `<p>A função <code>QUERY</code> usa uma linguagem parecida com SQL. As colunas são chamadas pela letra:</p>
<pre>=QUERY(Vendas!A1:K; "select J, sum(I) where K = 'Online' group by J order by sum(I) desc label sum(I) 'Faturamento'"; 1)</pre>
<ul><li>O último argumento (<code>1</code>) diz quantas linhas de cabeçalho a base tem.</li>
<li>Datas na QUERY: <code>where B &gt;= date '2025-12-01'</code>.</li>
<li>Não existe JOIN: traga colunas de outra tabela antes, com PROCV ou PROCX.</li></ul>`
    },
    {
      titulo: "Limpeza com REGEX e texto",
      html: `<ul>
<li><code>ARRUMAR</code> (TRIM) e <code>PRI.MAIÚSCULA</code> (PROPER) padronizam nomes.</li>
<li><code>REGEXREPLACE(F2; "[^0-9,]"; "")</code> tira tudo que não é número ou vírgula: "R$ 39,90" vira "39,90".</li>
<li><code>REGEXEXTRACT(E2; "\\d+")</code> pega o número de "2 un".</li>
<li><code>SPLIT(B2; "/")</code> separa "03/07/2025" em dia, mês e ano. Depois, <code>DATE(ano; mês; dia)</code>.</li>
<li><i>Dados &gt; Limpeza de dados &gt; Remover cópias</i> elimina duplicatas.</li></ul>`
    },
    {
      titulo: "Validação, proteção e painéis",
      html: `<ul>
<li><b>Validação de dados</b> cria listas suspensas e impede digitação errada.</li>
<li><b>Proteger intervalo</b> evita que alguém apague as fórmulas do relatório.</li>
<li><b>Gráficos</b> ficam sempre atualizados. <code>SPARKLINE</code> coloca um minigráfico dentro da célula.</li>
<li><b>Looker Studio</b> (gratuito) lê a planilha e vira um painel web compartilhável.</li></ul>`
    }
  ],
  mercado: `<ul>
<li><b>Nas vagas:</b> startups e empresas que usam Google Workspace pedem Sheets com QUERY, PROCX/PROCV, tabela dinâmica e Looker Studio. Muitas vezes o Sheets é a "fonte" dos painéis.</li>
<li><b>Teste técnico comum:</b> receber um link de planilha, limpar a base e responder perguntas numa aba compartilhada com o recrutador.</li>
<li><b>Perguntas de entrevista:</b> "Como você evita que alguém quebre as fórmulas?", "Para que serve a QUERY?", "Como juntaria dados de duas planilhas?" (IMPORTRANGE).</li>
<li><b>Para o portfólio:</b> o painel da tarefa 21 com link de leitura público, junto com a explicação de como os dados foram tratados.</li>
</ul>`,
  tarefas: [
    // ===== Semana 5 =====
    { id: "gs01", titulo: "Importar no Sheets", arquivos: ["vendas"],
      enunciado: "Crie uma planilha nova (sheets.new), importe <code>vendas.csv</code> (padrão) numa aba <b>Vendas</b> e congele a primeira linha.",
      passos: "<i>Arquivo &gt; Importar &gt; Fazer upload &gt; Inserir nova página</i>. Depois <i>Exibir &gt; Congelar &gt; 1 linha</i>. Confira com <code>=CONT.VALORES(A2:A)</code> (COUNTA).",
      pergunta: "Quantas vendas a aba tem?", resposta: { tipo: "inteiro", calc: () => V.length } },
    { id: "gs02", titulo: "Faturamento das lojas físicas", arquivos: ["vendas"],
      enunciado: "Some o faturamento do canal <b>Loja</b>.",
      passos: "<code>=SOMASE(K2:K; \"Loja\"; I2:I)</code>. Se a soma der zero, confira em <i>Formatar &gt; Número</i> se a coluna I está como número.",
      pergunta: "Quanto as lojas físicas faturaram?", resposta: { tipo: "moeda", calc: () => A.soma(V.filter((v) => v.canal === "Loja")) } },
    { id: "gs03", titulo: "UNIQUE: clientes diferentes", arquivos: ["vendas"],
      enunciado: "Com <code>UNIQUE</code>, liste os <code>cliente_id</code> sem repetição e conte quantos são, ignorando as vendas sem cliente.",
      passos: "<code>=CONT.NÚM(UNIQUE(D2:D))</code>. <code>CONT.NÚM</code> (COUNT) conta só números, então as células vazias ficam de fora.",
      pergunta: "Quantos clientes diferentes compraram?", resposta: { tipo: "inteiro", calc: () => new Set(V.filter((v) => v.cliente_id).map((v) => v.cliente_id)).size } },
    { id: "gs04", titulo: "FILTER: compras grandes", arquivos: ["vendas"],
      enunciado: "Numa aba nova, use <code>FILTER</code> para trazer só as vendas com 4 itens ou mais.",
      passos: "<code>=FILTER(Vendas!A2:K; Vendas!F2:F&gt;=4)</code> e conte com <code>=LINS(A2:A)</code> ou <code>=CONT.VALORES</code>.",
      pergunta: "Quantas vendas têm 4 itens ou mais?", resposta: { tipo: "inteiro", calc: () => V.filter((v) => v.quantidade >= 4).length } },
    { id: "gs05", titulo: "SORT + FILTER: maior venda online", arquivos: ["vendas"],
      enunciado: "Combine <code>SORT</code> e <code>FILTER</code> para listar as vendas online da maior para a menor.",
      passos: "<code>=SORT(FILTER(Vendas!A2:K; Vendas!K2:K=\"Online\"); 9; FALSO)</code>. A 1ª linha é a maior.",
      pergunta: "Qual o valor da maior venda online?", resposta: { tipo: "moeda", calc: () => Math.max(...V.filter((v) => v.canal === "Online").map((v) => v.valor_total)) } },
    { id: "gs06", titulo: "ARRAYFORMULA: coluna de mês", arquivos: ["vendas"],
      enunciado: "Na coluna L, crie <b>mes</b> para a coluna inteira com uma única fórmula em L2.",
      passos: "<code>=ARRAYFORMULA(SE(B2:B=\"\"; \"\"; TEXTO(B2:B; \"yyyy-mm\")))</code>. Depois <code>=SOMASE(L2:L; \"2026-01\"; I2:I)</code>.",
      pergunta: "Quanto foi faturado em jan/2026?", resposta: { tipo: "moeda", calc: () => A.soma(V.filter((v) => A.mes(v) === "2026-01")) } },
    { id: "gs07", titulo: "QUERY por pagamento", arquivos: ["vendas"],
      enunciado: "Com <code>QUERY</code>, monte uma tabela com a forma de pagamento e o faturamento, do maior para o menor.",
      passos: "<code>=QUERY(Vendas!A1:K; \"select J, sum(I) group by J order by sum(I) desc\"; 1)</code>.",
      pergunta: "Quanto foi pago no Crédito?", resposta: { tipo: "moeda", calc: () => A.soma(V.filter((v) => v.pagamento === "Crédito")) } },
    { id: "gs08", titulo: "QUERY com where e datas", arquivos: ["vendas"],
      enunciado: "Com <code>QUERY</code>, some o faturamento do e-commerce (loja 6) em novembro de 2025 (Black Friday).",
      passos: "<code>=QUERY(Vendas!A1:K; \"select sum(I) where C = 6 and B &gt;= date '2025-11-01' and B &lt;= date '2025-11-30'\"; 1)</code>.",
      pergunta: "Quanto o e-commerce faturou em nov/2025?", resposta: { tipo: "moeda", calc: () => A.soma(V.filter((v) => v.loja_id === 6 && A.mes(v) === "2025-11")) } },
    { id: "gs09", titulo: "Lista suspensa e resumo dinâmico", arquivos: ["vendas", "lojas"],
      enunciado: "Numa aba <b>Resumo</b>, crie uma lista suspensa com os ids das lojas (1 a 6) e, ao lado, o faturamento da loja escolhida.",
      passos: "<i>Inserir &gt; Menu suspenso</i> (ou <i>Dados &gt; Validação de dados</i>). Fórmula: <code>=SOMASE(Vendas!C2:C; B1; Vendas!I2:I)</code>.",
      conferir: ["Ao trocar a loja na lista, o valor muda", "Não dá para digitar uma loja que não existe", "Trazendo o nome da loja com PROCV, fica mais claro para quem lê"] },
    { id: "gs10", titulo: "Formatação condicional com fórmula", arquivos: ["vendas"],
      enunciado: "Pinte a <b>linha inteira</b> de amarelo quando o desconto for de 15%.",
      passos: "Selecione A2:K, <i>Formatar &gt; Formatação condicional &gt; A fórmula personalizada é</i>: <code>=$H2=0,15</code>. O <code>$</code> trava a coluna H.",
      pergunta: "Quantas linhas ficaram pintadas?", resposta: { tipo: "inteiro", calc: () => V.filter((v) => v.desconto === 0.15).length } },
    { id: "gs11", titulo: "Tabela dinâmica no Sheets", arquivos: ["vendas", "produtos"],
      enunciado: "Traga a categoria (PROCV com produtos) e crie uma tabela dinâmica com categoria nas linhas, canal nas colunas e soma de valor_total.",
      passos: "<i>Inserir &gt; Tabela dinâmica</i>. Para a categoria: <code>=ARRAYFORMULA(SE(E2:E=\"\"; \"\"; PROCV(E2:E; Produtos!A:C; 3; FALSO)))</code>.",
      pergunta: "Quanto a Papelaria faturou no canal Online?", resposta: { tipo: "moeda", calc: () => A.soma(V.filter((v) => v.canal === "Online" && cat(v) === "Papelaria")) } },
    // ===== Semana 6 =====
    { id: "gs12", titulo: "IMPORTRANGE entre planilhas", arquivos: ["produtos"],
      enunciado: "Crie uma segunda planilha só com o catálogo de produtos e traga os dados para a planilha de vendas com <code>IMPORTRANGE</code>.",
      passos: "<code>=IMPORTRANGE(\"link-da-planilha\"; \"Produtos!A1:E21\")</code>. Na primeira vez, clique em <b>Permitir acesso</b>.",
      conferir: ["Mudar um preço na planilha de produtos atualiza a outra", "Você entende que IMPORTRANGE é o jeito de separar a base de cadastro dos relatórios"] },
    { id: "gs13", titulo: "PROCX no Sheets", arquivos: ["vendas", "produtos"],
      enunciado: "Use <code>PROCX</code> (XLOOKUP) para trazer a categoria e some o faturamento de <b>Higiene</b>.",
      passos: "<code>=PROCX(E2; Produtos!A:A; Produtos!C:C)</code>, ou a versão com ARRAYFORMULA da tarefa 11.",
      pergunta: "Quanto Higiene faturou?", resposta: { tipo: "moeda", calc: () => A.soma(V.filter((v) => cat(v) === "Higiene")) } },
    { id: "gs14", titulo: "Unidades de Alimentos", arquivos: ["vendas", "produtos"],
      enunciado: "Com a categoria já na base, use <code>QUERY</code> ou <code>SOMASE</code> para somar a <b>quantidade</b> vendida de Alimentos.",
      passos: "Se a categoria estiver na coluna M: <code>=SOMASE(M2:M; \"Alimentos\"; F2:F)</code>.",
      pergunta: "Quantas unidades de Alimentos foram vendidas?", resposta: { tipo: "inteiro", calc: () => V.filter((v) => cat(v) === "Alimentos").reduce((s, v) => s + v.quantidade, 0) } },
    { id: "gs15", titulo: "Limpeza: valores vazios", arquivos: ["vendas_bruto"],
      enunciado: "Importe <code>vendas_bruto.csv</code>, remova as cópias pela coluna <code>id_venda</code> e conte quantas linhas estão sem valor.",
      passos: "<i>Dados &gt; Limpeza de dados &gt; Remover cópias</i> marcando só a coluna id_venda. Depois <code>=CONTAR.VAZIO(F2:F71)</code>.",
      pergunta: "Quantas linhas sem repetição estão sem valor?", resposta: { tipo: "inteiro", calc: () => unicos().filter((b) => !b.valor).length } },
    { id: "gs16", titulo: "REGEXEXTRACT na quantidade", arquivos: ["vendas_bruto"],
      enunciado: "A coluna quantidade tem coisas como \"2 un\". Extraia só o número e some (sem as linhas repetidas).",
      passos: "<code>=ARRAYFORMULA(SE(E2:E=\"\"; \"\"; VALOR(REGEXEXTRACT(E2:E&amp;\"\"; \"\\d+\"))))</code>. O <code>&amp;\"\"</code> transforma número em texto para o REGEX.",
      pergunta: "Qual a soma das quantidades?", resposta: { tipo: "inteiro", calc: () => unicos().reduce((s, b) => s + parseInt(b.quantidade, 10), 0) } },
    { id: "gs17", titulo: "Datas em formatos misturados", arquivos: ["vendas_bruto"],
      enunciado: "Algumas datas estão como <code>03/07/2025</code> e outras como <code>2025-07-03</code>. Crie uma coluna de data padronizada e conte as vendas de 2026 (sem repetição).",
      passos: "<code>=SE(ÉNÚM(LOCALIZAR(\"/\"; B2)); DATA(ÍNDICE(SPLIT(B2;\"/\");1;3); ÍNDICE(SPLIT(B2;\"/\");1;2); ÍNDICE(SPLIT(B2;\"/\");1;1)); DATEVALUE(B2))</code>. Depois <code>=CONT.SES(H2:H; \"&gt;=\"&amp;DATA(2026;1;1))</code>.",
      pergunta: "Quantas vendas sem repetição são de 2026?", resposta: { tipo: "inteiro", calc: () => unicos().filter((b) => ano(b.data) === "2026").length } },
    { id: "gs18", titulo: "SPARKLINE: tendência por loja", arquivos: ["vendas"],
      enunciado: "Monte uma tabela com as lojas nas linhas, os 12 meses nas colunas (SOMASES) e uma coluna final com <code>SPARKLINE</code>.",
      passos: "<code>=SPARKLINE(B2:M2; {\"charttype\"\\\"line\"})</code>. Na localidade Brasil, o separador dentro das chaves é <code>\\</code>.",
      conferir: ["Cada loja tem um minigráfico de linha", "Dá para ver o pico de novembro e dezembro"] },
    { id: "gs19", titulo: "Gráfico realizado × meta", arquivos: ["vendas", "metas"],
      enunciado: "Monte uma tabela por mês com o realizado da rede e a meta da rede, e faça um gráfico combinado: colunas para o realizado e linha para a meta.",
      passos: "Meta da rede no mês: <code>=SOMASE(Metas!B:B; A2; Metas!C:C)</code>. No editor de gráfico, escolha <b>Gráfico de combinação</b>.",
      pergunta: "Qual a soma das metas da rede no ano?", resposta: { tipo: "moeda", calc: () => A.r2(BASE.metas.reduce((s, m) => s + m.meta, 0)) } },
    { id: "gs20", titulo: "Compartilhar com segurança", arquivos: [],
      enunciado: "Prepare a planilha para outras pessoas: proteja as abas de dados, compartilhe só como <b>leitor</b> e confira o histórico de versões.",
      passos: "<i>Dados &gt; Páginas e intervalos protegidos</i>, botão <b>Compartilhar &gt; Leitor</b> e <i>Arquivo &gt; Histórico de versões</i>.",
      conferir: ["As abas de base estão protegidas", "O link é de leitura", "Você sabe restaurar uma versão anterior"] },
    { id: "gs21", titulo: "Projeto: painel no Sheets ou Looker Studio", arquivos: ["vendas", "produtos", "lojas", "metas"], projeto: true,
      enunciado: "Monte um painel com faturamento, ticket médio, % de atingimento da meta, gráfico mensal, ranking de lojas e um filtro por loja. Pode ser numa aba do Sheets ou no Looker Studio (lookerstudio.google.com) conectado à planilha.",
      passos: "No Looker Studio: <i>Criar &gt; Relatório &gt; Planilhas Google</i>. Use <b>Visão geral</b> (scorecard), série temporal e barras, e um <b>controle de filtro</b> por loja.",
      conferir: ["Os números batem com os das tarefas anteriores", "O filtro por loja muda todos os gráficos", "O painel tem título, data de atualização e fonte dos dados", "Você gerou um link de leitura para o portfólio"] }
  ]
};
