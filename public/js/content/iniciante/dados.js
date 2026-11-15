// Nível Iniciante da trilha de Ciência de Dados: passos curtos com prática no meio da explicação.
// Também traz as "paradas para praticar" (checkpoints) dos tópicos dos outros níveis.
import { m, vf, l } from "../extras/q.js";
const c = String.raw;

export default {
  objetivo: "entender o que faz quem trabalha com dados, organizar informações em tabela, fazer as primeiras contas (total, média, maior e menor) e desenhar seu primeiro gráfico.",
  topicos: [
    {
      titulo: "O que é Ciência de Dados? Pergunta → dados → resposta",
      crianca: `Ciência de Dados é usar <b>informações anotadas</b> para responder perguntas. A dona da padaria anota quantos pães vende por dia. Olhando as anotações, ela descobre que sábado vende o dobro e passa a assar mais pães no sábado. Isso já é Ciência de Dados: <b>pergunta → dados → análise → decisão</b>.`,
      passos: [
        {
          titulo: "Tudo começa com uma pergunta",
          html: `<p>Antes de abrir qualquer planilha, escreva a <b>pergunta</b>. Uma boa pergunta é específica e dá para responder com dados: “em que dia da semana vendemos mais pão?” é melhor que “como vão as vendas?”.</p>`,
          pratica: [
            m("Qual destas é a pergunta mais fácil de responder com dados?", ["Em qual mês vendemos mais sorvete no ano passado?", "O sorvete é bom?", "Como melhorar tudo?", "O que o cliente sente?"], 0, "Ela é específica: diz o que medir (vendas), quando (ano passado) e como comparar (por mês).")
          ]
        },
        {
          titulo: "Dados são anotações",
          html: `<p><b>Dados</b> são registros do que aconteceu: uma venda, uma temperatura, uma nota de prova. Podem ser <b>números</b> (preço, idade) ou <b>categorias</b> (cidade, cor, sim/não).</p>`,
          codigo: c`# Dados da padaria: pães vendidos de segunda a sábado
paes = [120, 110, 115, 130, 160, 240]
print("Vendas da semana:", paes)`,
          pratica: [
            m("“Cidade do cliente” é um dado do tipo…", ["categoria", "número", "data", "fórmula"], 0, "Cidade é um rótulo (categoria), não uma quantidade."),
            vf("“Preço do pão” é um dado numérico.", true, "É uma quantidade com a qual dá para fazer contas.")
          ]
        },
        {
          titulo: "Analisar é resumir",
          html: `<p>Ninguém lê mil números um por um. Analisar é <b>resumir</b>: o total, a média, o maior, o menor, uma contagem. O Python faz isso em uma linha.</p>`,
          codigo: c`paes = [120, 110, 115, 130, 160, 240]
print("Total:", sum(paes))
print("Maior venda:", max(paes))`,
          pratica: [
            l("Complete para somar a lista:", c`total = ____(paes)`, ["sum"], "`sum()` soma todos os itens da lista.")
          ]
        },
        {
          titulo: "Decidir e comunicar",
          html: `<p>A análise só vale se virar <b>decisão</b>. Comunique a resposta de forma simples: “No sábado vendemos 240 pães, o dobro da segunda. Vamos assar mais no sábado.” Um número e uma ação.</p>`,
          pratica: [
            m("Qual é o melhor jeito de comunicar o resultado ao dono da padaria?", ["Uma frase com o número e a ação sugerida", "Mandar a planilha inteira sem comentário", "Explicar o código Python linha por linha", "Não comunicar"], 0, "Quem decide precisa da conclusão, não do caminho todo.")
          ]
        }
      ],
      codigo: c`# Pergunta: em que dia a padaria vende mais pão?
dias = ["seg", "ter", "qua", "qui", "sex", "sáb"]
paes = [120, 110, 115, 130, 160, 240]

maior = max(paes)
dia = dias[paes.index(maior)]
print("Total da semana:", sum(paes))
print("Dia com mais vendas:", dia, "com", maior, "pães")`,
      partes: [
        ["dias = [...]", "Lista com os rótulos (categorias): os dias da semana."],
        ["paes = [...]", "Lista com os números: quantos pães saíram em cada dia, na mesma ordem dos dias."],
        ["maior = max(paes)", "O maior valor da lista (240)."],
        ["paes.index(maior)", "A posição em que o maior valor aparece (5)."],
        ["dias[...]", "Usa a posição para descobrir o dia (sáb)."]
      ],
      nota: "Onde praticar: use o botão <b>▶ Testar no sandbox</b> desta página (o Python roda no navegador, sem instalar nada). Fora daqui, comece pelo <b>Google Colab</b> (notebooks no navegador) e, quando quiser, instale o Python e o VS Code no seu computador.",
      trabalho: `Uma rede de farmácias quer saber em que horário colocar mais atendentes. A pergunta é clara (“em que hora do dia entram mais clientes?”), os dados vêm das catracas e a resposta vira uma escala de trabalho nova. É o ciclo pergunta → dados → análise → decisão.`,
      entrevista: { pergunta: "O que faz um profissional de dados no dia a dia?", resposta: `Transforma perguntas do negócio em análises: entende o problema, busca e limpa os dados, calcula indicadores, faz gráficos e comunica a conclusão com recomendações. Boa parte do tempo vai para <b>entender e limpar</b> os dados.` },
      busca: ["o que é ciência de dados", "analista de dados o que faz", "pergunta de negócio análise de dados"]
    },
    {
      titulo: "Tabelas: linhas, colunas e arquivos CSV",
      crianca: `Pense numa <b>caderneta de fiado</b>: cada linha é uma compra e cada coluna é uma informação (data, cliente, valor). Toda planilha funciona assim. Um arquivo <b>CSV</b> é essa mesma tabela salva como texto, com as colunas separadas por vírgula.`,
      passos: [
        {
          titulo: "Linha = um registro; coluna = uma informação",
          html: `<p>Numa tabela de vendas, cada <b>linha</b> é uma venda e cada <b>coluna</b> é um tipo de informação. A primeira linha costuma ter os <b>nomes das colunas</b> (o cabeçalho).</p>
<table class="sqlp-tabela-teoria"><thead><tr><th>data</th><th>cliente</th><th>valor</th></tr></thead><tbody><tr><td>2026-09-01</td><td>Ana</td><td>150.00</td></tr><tr><td>2026-09-02</td><td>Bruno</td><td>320.50</td></tr></tbody></table>`,
          pratica: [
            m("Na tabela acima, quantas vendas (linhas de dados) há?", ["2", "3", "6", "1"], 0, "O cabeçalho não é uma venda: são 2 linhas de dados.")
          ]
        },
        {
          titulo: "CSV: a tabela em forma de texto",
          html: `<p>Um arquivo <code>.csv</code> (<i>comma-separated values</i>, valores separados por vírgula) é texto puro: cada linha da tabela é uma linha do arquivo, e as colunas são separadas por vírgula. Abre no Excel, no Google Planilhas e no Python.</p>`,
          codigo: c`data,cliente,valor
2026-09-01,Ana,150.00
2026-09-02,Bruno,320.50`,
          pratica: [
            m("No CSV acima, o que separa as colunas?", ["A vírgula", "O ponto", "O espaço", "A quebra de linha"], 0, "A quebra de linha separa os registros; a vírgula separa as colunas.")
          ]
        },
        {
          titulo: "Uma tabela dentro do Python",
          html: `<p>No Python, uma forma simples de guardar uma tabela é uma <b>lista de dicionários</b>: cada dicionário é uma linha, e as chaves são os nomes das colunas.</p>`,
          codigo: c`vendas = [
    {"cliente": "Ana", "cidade": "Recife", "valor": 150.0},
    {"cliente": "Bruno", "cidade": "São Paulo", "valor": 320.5},
]
print(len(vendas), "vendas")
print(vendas[0]["cliente"])`,
          pratica: [
            l("Complete para pegar a cidade da segunda venda:", c`vendas[1][____]`, ['"cidade"', "'cidade'"], "A segunda linha tem índice 1; a coluna é a chave \"cidade\"."),
            vf("`len(vendas)` diz quantas linhas a tabela tem.", true, "Cada dicionário da lista é uma linha.")
          ]
        },
        {
          titulo: "Percorrer a tabela linha por linha",
          html: `<p>Com um <code>for</code> você visita cada linha e faz alguma coisa com ela: mostrar, contar, somar.</p>`,
          codigo: c`vendas = [
    {"cliente": "Ana", "cidade": "Recife", "valor": 150.0},
    {"cliente": "Bruno", "cidade": "São Paulo", "valor": 320.5},
    {"cliente": "Carla", "cidade": "Recife", "valor": 89.9},
]
for v in vendas:
    print(v["cliente"], "-", v["cidade"])`,
          pratica: [
            m("Quantas vezes o `for` acima repete?", ["3", "2", "1", "6"], 0, "Uma vez para cada venda da lista.")
          ]
        }
      ],
      codigo: c`vendas = [
    {"cliente": "Ana", "cidade": "Recife", "valor": 150.0},
    {"cliente": "Bruno", "cidade": "São Paulo", "valor": 320.5},
    {"cliente": "Carla", "cidade": "Recife", "valor": 89.9},
]

de_recife = 0
for v in vendas:
    if v["cidade"] == "Recife":
        de_recife += 1

print("Vendas em Recife:", de_recife)`,
      partes: [
        ["vendas = [ {...}, {...} ]", "A tabela: uma lista em que cada dicionário é uma linha."],
        ["de_recife = 0", "Contador que começa em zero."],
        ["for v in vendas:", "Visita cada linha; `v` é a linha da vez."],
        ["if v[\"cidade\"] == \"Recife\":", "Testa a coluna cidade dessa linha."],
        ["de_recife += 1", "Soma 1 no contador quando a cidade é Recife."]
      ],
      trabalho: `Toda empresa exporta relatórios em CSV: o sistema de vendas, o banco, o RH. Saber que “linha = registro e coluna = informação” e abrir o arquivo para conferir o cabeçalho já evita metade dos erros de análise.`,
      entrevista: { pergunta: "O que é um arquivo CSV?", resposta: `É uma tabela salva como texto: cada linha é um registro e as colunas são separadas por um delimitador (vírgula ou ponto e vírgula). A primeira linha costuma ter os nomes das colunas. É o formato mais simples para trocar dados entre sistemas.` },
      busca: ["o que é arquivo csv", "python lista de dicionários", "tabela linhas e colunas"]
    },
    {
      titulo: "Primeiras contas: total, média, maior, menor e contagem",
      crianca: `É o que você faz de cabeça no fim do mês: <b>quanto gastei no total?</b> Qual foi a <b>maior</b> compra? Em <b>média</b>, quanto gasto por dia? O Python faz essas contas para listas de qualquer tamanho, sem errar.`,
      passos: [
        {
          titulo: "Total e quantidade",
          html: `<p><code>sum(lista)</code> soma tudo e <code>len(lista)</code> conta quantos itens há.</p>`,
          codigo: c`gastos = [35.0, 12.5, 80.0, 22.5]
print("Total:", sum(gastos))
print("Quantidade:", len(gastos))`,
          pratica: [
            m("Quanto vale `len([10, 20, 30])`?", ["3", "60", "30", "10"], 0, "`len` conta os itens; `sum` é que somaria (60).")
          ]
        },
        {
          titulo: "Média = total ÷ quantidade",
          html: `<p>A <b>média</b> divide o total pela quantidade. Ela diz o “valor típico” quando não há números muito fora do padrão.</p>`,
          codigo: c`gastos = [35.0, 12.5, 80.0, 22.5]
media = sum(gastos) / len(gastos)
print("Média:", media)`,
          pratica: [
            l("Complete a fórmula da média:", c`media = sum(notas) / ____(notas)`, ["len"], "Divida o total pela quantidade de itens."),
            m("Qual é a média de 4, 6 e 8?", ["6", "18", "8", "4"], 0, "(4 + 6 + 8) ÷ 3 = 6.")
          ]
        },
        {
          titulo: "Maior, menor e arredondar",
          html: `<p><code>max()</code> e <code>min()</code> encontram o maior e o menor valor. <code>round(x, 2)</code> arredonda com 2 casas, bom para dinheiro.</p>`,
          codigo: c`gastos = [35.0, 12.5, 80.0, 22.5]
print(max(gastos), min(gastos))
print(round(150 / 7, 2))`,
          pratica: [
            m("O que `round(3.14159, 2)` devolve?", ["3.14", "3.1", "3", "3.142"], 0, "2 casas decimais.")
          ]
        },
        {
          titulo: "Contar com uma condição",
          html: `<p>Para contar só alguns itens (ex.: gastos acima de 30), percorra a lista com <code>for</code> e um <code>if</code>, ou use uma compreensão: <code>len([g for g in gastos if g &gt; 30])</code>.</p>`,
          codigo: c`gastos = [35.0, 12.5, 80.0, 22.5]
caros = [g for g in gastos if g > 30]
print("Gastos acima de 30:", len(caros))`,
          pratica: [
            m("Com `gastos = [35.0, 12.5, 80.0, 22.5]`, quantos são maiores que 30?", ["2", "1", "3", "4"], 0, "35.0 e 80.0.")
          ]
        }
      ],
      codigo: c`gastos = [35.0, 12.5, 80.0, 22.5, 50.0]

total = sum(gastos)
media = total / len(gastos)

print("Total:", total)
print("Média:", round(media, 2))
print("Maior:", max(gastos), "| Menor:", min(gastos))
print("Acima da média:", [g for g in gastos if g > media])`,
      partes: [
        ["total = sum(gastos)", "Soma todos os gastos (200.0)."],
        ["media = total / len(gastos)", "Divide o total pela quantidade (5): média 40.0."],
        ["round(media, 2)", "Mostra a média com até 2 casas."],
        ["max(gastos), min(gastos)", "O maior (80.0) e o menor (12.5) gasto."],
        ["[g for g in gastos if g > media]", "Lista só com os gastos acima da média."]
      ],
      trabalho: `O primeiro relatório de quase todo analista é um <b>resumo</b>: total vendido, ticket médio (média por venda), maior venda e quantos pedidos passaram de um valor. São exatamente essas contas, só que com milhares de linhas.`,
      entrevista: { pergunta: "O que é ticket médio?", resposta: `É o valor médio por venda: o faturamento total dividido pelo número de vendas. Ele mostra quanto, em média, cada cliente gasta por compra.` },
      busca: ["python sum len média", "ticket médio como calcular", "python max min round"]
    },
    {
      titulo: "Seu primeiro gráfico",
      crianca: `Um gráfico é um <b>desenho dos números</b>. Em vez de comparar 120, 110, 160, 240 de cabeça, você vê barras de tamanhos diferentes e percebe na hora qual é a maior. O <b>Matplotlib</b> é a “caixa de lápis” do Python para desenhar gráficos.`,
      passos: [
        {
          titulo: "Importar a caixa de lápis",
          html: `<p>O Matplotlib é uma <b>biblioteca</b> (um pacote de ferramentas prontas). Importamos a parte de gráficos com o apelido <code>plt</code>.</p>`,
          codigo: c`import matplotlib.pyplot as plt`,
          pratica: [
            l("Complete o apelido usado por todo mundo:", c`import matplotlib.pyplot as ____`, ["plt"], "`plt` é a convenção.")
          ]
        },
        {
          titulo: "Barras para comparar",
          html: `<p><code>plt.bar(rótulos, valores)</code> desenha uma barra para cada rótulo. Ótimo para comparar categorias (dias, cidades, produtos).</p>`,
          codigo: c`import matplotlib.pyplot as plt
dias = ["seg", "ter", "qua", "qui", "sex", "sáb"]
paes = [120, 110, 115, 130, 160, 240]
plt.bar(dias, paes)
plt.show()`,
          pratica: [
            m("Para comparar as vendas de 5 cidades, o gráfico mais indicado é…", ["barras", "pizza com 50 fatias", "nenhum", "uma tabela gigante"], 0, "Barras comparam categorias com clareza.")
          ]
        },
        {
          titulo: "Título e nomes dos eixos",
          html: `<p>Um gráfico sem título é um enigma. Use <code>plt.title()</code>, <code>plt.xlabel()</code> e <code>plt.ylabel()</code> para dizer o que é cada coisa (e a unidade).</p>`,
          codigo: c`import matplotlib.pyplot as plt
plt.bar(["seg", "sáb"], [120, 240])
plt.title("Pães vendidos por dia")
plt.ylabel("pães")
plt.show()`,
          pratica: [
            vf("Colocar a unidade no eixo (ex.: “pães”, “R$”) ajuda a entender o gráfico.", true, "Sem unidade, ninguém sabe se 240 é pão, real ou cliente.")
          ]
        },
        {
          titulo: "Linha para mostrar o tempo passando",
          html: `<p><code>plt.plot(x, y)</code> desenha uma <b>linha</b>. Use quando o eixo X é tempo (dias, meses) e você quer ver se algo sobe ou desce.</p>`,
          codigo: c`import matplotlib.pyplot as plt
meses = ["jan", "fev", "mar", "abr"]
clientes = [50, 65, 80, 110]
plt.plot(meses, clientes, marker="o")
plt.title("Clientes por mês")
plt.show()`,
          pratica: [
            m("Para mostrar se o número de clientes está crescendo mês a mês, use…", ["linha (`plt.plot`)", "pizza", "barras horizontais embaralhadas", "texto"], 0, "A linha mostra a tendência no tempo.")
          ]
        }
      ],
      codigo: c`import matplotlib.pyplot as plt

dias = ["seg", "ter", "qua", "qui", "sex", "sáb"]
paes = [120, 110, 115, 130, 160, 240]

plt.bar(dias, paes, color="#0f766e")
plt.title("Pães vendidos por dia da semana")
plt.xlabel("dia")
plt.ylabel("pães")
plt.show()`,
      partes: [
        ["import matplotlib.pyplot as plt", "Importa a parte de gráficos com o apelido `plt`."],
        ["plt.bar(dias, paes, color=...)", "Uma barra por dia, com altura igual às vendas, na cor escolhida."],
        ["plt.title(...)", "Título do gráfico."],
        ["plt.xlabel(...) / plt.ylabel(...)", "Nomes dos eixos (com unidade)."],
        ["plt.show()", "Mostra o gráfico (aqui no navegador ele aparece embaixo da saída)."]
      ],
      trabalho: `No relatório semanal, um gráfico de barras “vendas por loja” substitui uma tabela com 30 números. O gestor vê em 3 segundos qual loja está abaixo e pergunta o porquê, que é exatamente a conversa que a análise deve provocar.`,
      entrevista: { pergunta: "Como você escolhe o tipo de gráfico?", resposta: `Pela pergunta: comparar categorias → barras; evolução no tempo → linha; distribuição de valores → histograma; relação entre duas variáveis → dispersão. E sempre com título, eixos com unidade e o mínimo de enfeites.` },
      busca: ["matplotlib bar exemplo", "matplotlib plot linha", "como escolher tipo de gráfico"]
    }
  ],
  fixacao: [
    m("Qual é a ordem do trabalho com dados?", ["pergunta → dados → análise → decisão", "gráfico → pergunta → dados", "dados → decisão → pergunta", "análise → pergunta → dados"], 0, "Tudo começa com uma pergunta clara."),
    m("Numa tabela de vendas, cada linha representa…", ["uma venda (um registro)", "uma coluna", "o total", "o cabeçalho"], 0, "Linha = registro; coluna = informação."),
    m("O que separa as colunas num arquivo CSV comum?", ["vírgula", "ponto", "barra", "traço"], 0, "CSV = valores separados por vírgula."),
    vf("“Cor favorita” é um dado numérico.", false, "É uma categoria."),
    l("Complete para contar quantos itens a lista tem:", c`quantidade = ____(vendas)`, ["len"], "`len()` devolve o tamanho."),
    m("Qual é a média de 10, 20 e 30?", ["20", "60", "30", "10"], 0, "60 ÷ 3 = 20."),
    l("Complete para achar o maior valor:", c`maior = ____(precos)`, ["max"], "`max()` devolve o maior item."),
    m("O que `round(7.456, 1)` devolve?", ["7.5", "7.4", "7", "7.46"], 0, "1 casa decimal, arredondando para cima o 5."),
    m("Numa lista de dicionários, `vendas[0][\"valor\"]` é…", ["o valor da primeira venda", "o valor da última venda", "a soma dos valores", "um erro sempre"], 0, "Índice 0 = primeira linha; \"valor\" = coluna."),
    m("Qual biblioteca desenha gráficos em Python?", ["Matplotlib", "Requests", "SQLite", "JSON"], 0, "`import matplotlib.pyplot as plt`."),
    m("Qual gráfico mostra melhor a evolução das vendas ao longo dos meses?", ["linha", "pizza", "nenhum", "barras de 3D"], 0, "Linha = tendência no tempo."),
    vf("Um bom gráfico tem título e eixos com unidade.", true, "Assim qualquer pessoa entende o que está vendo.")
  ],
  checkpoints: {
    b1: [
      m("O que `np.array([2, 4, 6]).mean()` devolve?", ["4.0", "12", "6", "2"], 0, "(2 + 4 + 6) ÷ 3 = 4."),
      m("O que `x[x > 10]` faz num array NumPy?", ["Mantém só os valores maiores que 10", "Soma 10 a todos", "Conta quantos são maiores que 10", "Dá erro"], 0, "A comparação vira uma máscara de True/False usada como filtro.")
    ],
    b2: [
      m("Qual comando mostra as 5 primeiras linhas de um DataFrame?", ["`df.head()`", "`df.first()`", "`df.top()`", "`df.show(5)`"], 0, "`head()` mostra as primeiras linhas (5 por padrão)."),
      l("Complete para selecionar só a coluna `valor`:", c`df[____]`, ['"valor"', "'valor'"], "O nome da coluna vai entre aspas dentro dos colchetes.")
    ],
    b3: [
      m("O que `df.isna().sum()` mostra?", ["Quantos valores vazios há em cada coluna", "A soma de cada coluna", "Quantas linhas há", "As colunas numéricas"], 0, "`isna()` marca os vazios; `sum()` conta os True."),
      vf("O texto \"320,50\" (com vírgula) é convertido corretamente em número sem nenhum tratamento.", false, "É preciso trocar a vírgula por ponto antes de converter.")
    ],
    i1: [
      m("O que `df.groupby(\"cidade\").size()` devolve?", ["Quantas linhas há em cada cidade", "O tamanho do DataFrame", "As cidades ordenadas", "A soma das vendas"], 0, "`size()` conta as linhas de cada grupo."),
      m("O `merge` do Pandas é parecido com qual comando SQL?", ["JOIN", "WHERE", "ORDER BY", "LIMIT"], 0, "Ambos juntam tabelas por uma coluna em comum.")
    ],
    i2: [
      m("Qual gráfico usar para comparar a receita de 4 lojas?", ["barras", "linha", "histograma", "dispersão"], 0, "Barras comparam categorias."),
      vf("Um gráfico de barras deve, em geral, começar no zero.", true, "Cortar o eixo exagera diferenças pequenas.")
    ],
    i3: [
      m("O que `pd.json_normalize` faz?", ["Transforma JSON aninhado em tabela", "Baixa dados da internet", "Cria um banco SQL", "Desenha um gráfico"], 0, "Ele achata os campos aninhados em colunas."),
      m("O que `response.raise_for_status()` faz numa requisição?", ["Dá erro se a resposta não for de sucesso", "Aumenta a velocidade", "Converte em JSON", "Salva num arquivo"], 0, "Assim você não segue com uma resposta de erro.")
    ],
    a1: [
      m("Qual é a mediana de [1, 3, 100]?", ["3", "34.67", "100", "1"], 0, "O valor do meio, com os dados ordenados."),
      vf("Correlação alta prova que uma variável causa a outra.", false, "Correlação não é causalidade.")
    ],
    a2: [
      m("O conjunto de teste deve ser usado…", ["só para medir o modelo no final", "para treinar o modelo", "para escolher as colunas", "nunca"], 0, "Usar o teste no treino causa vazamento e resultados otimistas demais."),
      m("Se o modelo erra igual ao baseline, o que isso indica?", ["Que ele não está agregando valor", "Que ele é ótimo", "Que o baseline está errado", "Que precisa de mais gráficos"], 0, "Um modelo precisa superar uma referência simples.")
    ],
    a3: [
      m("Qual etapa deve vir logo depois de coletar os dados?", ["validar", "publicar o gráfico", "treinar o modelo", "apagar os dados"], 0, "Validar primeiro evita análises sobre dados quebrados."),
      m("Qual arquivo lista as bibliotecas e versões de um projeto Python?", ["`requirements.txt`", "`README.md`", "`dados.csv`", "`.gitignore`"], 0, "`pip install -r requirements.txt` recria o ambiente.")
    ]
  }
};
