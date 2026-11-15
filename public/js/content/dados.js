// Trilha de Ciência de Dados: do primeiro cálculo com dados a um projeto reproduzível.
// Mesmo formato das trilhas de linguagens (Iniciante em ./iniciante/dados.js,
// detalhes e fixação em ./extras/dados.js, exercícios de código em ./codigo/dados.js).
const c = String.raw;

export default {
  id: "dados",
  nome: "Ciência de Dados",
  icone: "🔬",
  cor: "#0f766e",
  dificuldade: 3,
  resumo: "Coletar, limpar, analisar e visualizar dados para responder perguntas reais, com Python, NumPy, Pandas, Matplotlib, estatística e uma introdução a machine learning.",
  mercado: "Vagas de analista de dados, analista de BI, cientista de dados júnior e engenharia de dados. Pandas e SQL aparecem em quase todo processo seletivo da área.",
  docs: [
    { nome: "Pandas — documentação (Getting started)", url: "https://pandas.pydata.org/docs/getting_started/index.html", desc: "tutoriais oficiais de 10 minutos" },
    { nome: "NumPy — guia para iniciantes", url: "https://numpy.org/doc/stable/user/absolute_beginners.html" },
    { nome: "Matplotlib — tutoriais", url: "https://matplotlib.org/stable/tutorials/index.html" },
    { nome: "scikit-learn — guia do usuário", url: "https://scikit-learn.org/stable/user_guide.html", desc: "machine learning em Python" },
    { nome: "Kaggle Learn", url: "https://www.kaggle.com/learn", desc: "cursos curtos e gratuitos com dados reais" },
    { nome: "IBGE — API de dados", url: "https://servicodados.ibge.gov.br/api/docs", desc: "dados públicos do Brasil" },
    { nome: "Google Colab", url: "https://colab.research.google.com/", desc: "notebooks Python no navegador, sem instalar nada" }
  ],
  niveis: {
    basico: {
      objetivo: "usar NumPy e Pandas para ler uma tabela, inspecionar, filtrar e limpar os dados antes de qualquer análise.",
      topicos: [
        {
          titulo: "NumPy: arrays e cálculos em bloco",
          crianca: `Imagine uma <b>caixa de ovos</b>: todos os espaços têm o mesmo tipo de coisa, um ao lado do outro. Um <b>array</b> do NumPy é assim: uma fileira de números do mesmo tipo. A mágica é que você faz uma conta <b>uma vez só</b> e ela vale para a fileira inteira, como carimbar todos os ovos de uma vez, em vez de um por um.`,
          codigo: c`
import numpy as np

minutos = np.array([30, 45, 20, 60, 40])   # tempo de estudo por dia

print(minutos.mean())          # média: 39.0
print(minutos.sum(), minutos.max())

horas = minutos / 60           # a conta vale para todos os itens
print(horas.round(2))

acima = minutos[minutos > minutos.mean()]   # máscara: só os dias acima da média
print(acima)`,
          nota: "No computador: <code>pip install numpy</code>. Aqui no navegador, o NumPy é carregado sozinho quando você faz <code>import numpy as np</code>.",
          trabalho: `Um analista recebe o tempo de entrega (em minutos) de 10 mil pedidos e precisa da média, do maior atraso e da porcentagem de pedidos acima de 60 minutos. Com NumPy, cada resposta é uma linha: <code>t.mean()</code>, <code>t.max()</code>, <code>(t &gt; 60).mean()</code>, sem escrever laços.`,
          entrevista: {
            pergunta: "Por que usar um array NumPy em vez de uma lista Python para cálculos?",
            resposta: `O array guarda números do mesmo tipo em memória contínua e as operações são <b>vetorizadas</b> (feitas em código C otimizado sobre o bloco todo). Por isso é muito mais rápido e o código fica mais curto: <code>arr * 2</code> dobra todos os itens, enquanto numa lista seria preciso um laço ou uma compreensão.`
          },
          busca: ["numpy array tutorial português", "numpy máscara booleana", "vetorização numpy"]
        },
        {
          titulo: "Pandas: ler, inspecionar, selecionar e filtrar",
          crianca: `O Pandas transforma o Python numa <b>planilha com superpoderes</b>. Uma tabela inteira vira um <b>DataFrame</b>: linhas são os registros (cada venda) e colunas são as informações (cliente, cidade, valor). Em vez de clicar e arrastar, você escreve o que quer: “me mostre só as vendas de Recife”.`,
          codigo: c`
import pandas as pd

df = pd.DataFrame({
    "cliente": ["Ana", "Bruno", "Carla", "Diego", "Eva"],
    "cidade": ["Recife", "São Paulo", "Recife", "Curitiba", "São Paulo"],
    "valor": [150.0, 320.5, 89.9, 1200.0, 450.0],
})

print(df.head())        # primeiras linhas
print(df.shape)         # (linhas, colunas)
df.info()               # tipos e valores ausentes

print(df["valor"].describe())          # resumo estatístico de uma coluna
recife = df[df["cidade"] == "Recife"]  # filtro (como o WHERE do SQL)
print(recife[["cliente", "valor"]])

print(df.sort_values("valor", ascending=False).head(3))  # top 3`,
          nota: "Para ler um arquivo: <code>pd.read_csv(\"vendas.csv\")</code>. No sandbox Python já existem os arquivos <code>vendas.csv</code> e <code>clientes.csv</code> para você testar.",
          trabalho: `No primeiro dia num emprego de dados você recebe uma planilha exportada do sistema. Antes de qualquer gráfico, o roteiro é sempre: <code>df.shape</code> (tamanho), <code>df.info()</code> (tipos e vazios), <code>df.head()</code> (como os dados são de verdade) e <code>df.describe()</code> (valores estranhos). Isso evita conclusões erradas logo no começo.`,
          entrevista: {
            pergunta: "Qual a diferença entre df[\"coluna\"], df[[\"coluna\"]] e df.loc[...]?",
            resposta: `<code>df["coluna"]</code> devolve uma <b>Series</b> (uma coluna). <code>df[["coluna"]]</code> devolve um <b>DataFrame</b> com uma coluna (a lista permite várias). <code>df.loc[linhas, colunas]</code> seleciona por <b>rótulo/condição</b> as linhas e colunas ao mesmo tempo, ex.: <code>df.loc[df["valor"] &gt; 100, ["cliente", "valor"]]</code>; <code>iloc</code> faz o mesmo por <b>posição</b>.`
          },
          busca: ["pandas dataframe tutorial", "pandas filtrar linhas condição", "pandas loc iloc diferença"]
        },
        {
          titulo: "Qualidade de dados: vazios, duplicados e tipos",
          crianca: `Dados do mundo real chegam <b>bagunçados</b>, como uma gaveta de documentos: tem folha repetida, folha em branco, número escrito com vírgula, data em formatos diferentes. Antes de fazer contas, é preciso <b>arrumar a gaveta</b>; senão, a soma sai errada e ninguém percebe.`,
          codigo: c`
import pandas as pd

df = pd.DataFrame({
    "id": [1, 2, 2, 3, 4],
    "cidade": [" recife", "São Paulo", "São Paulo", "Curitiba", None],
    "valor": ["150.00", "320,50", "320,50", "abc", "89.90"],
})

print(df.isna().sum())                  # vazios por coluna
print(df.duplicated(subset="id").sum()) # ids repetidos

limpo = df.drop_duplicates(subset="id").copy()
limpo["cidade"] = limpo["cidade"].str.strip().str.title()
limpo["valor"] = pd.to_numeric(limpo["valor"].str.replace(",", "."), errors="coerce")
limpo = limpo.dropna(subset=["valor"])   # "abc" virou NaN e sai da conta

print(limpo)
print("Total:", limpo["valor"].sum())`,
          nota: "Regra de ouro: <b>documente</b> cada limpeza (quantas linhas saíram e por quê). Nunca troque um valor desconhecido por zero sem pensar: isso muda médias e totais.",
          trabalho: `Num relatório de vendas, o mesmo pedido apareceu duas vezes (exportação repetida) e alguns valores vieram com vírgula. A soma do mês estava 18% maior que a real. A correção: remover duplicados pela chave do pedido, converter os valores com <code>pd.to_numeric</code> e mostrar ao gestor quantas linhas foram descartadas.`,
          entrevista: {
            pergunta: "Como você trata valores ausentes num conjunto de dados?",
            resposta: `Primeiro <b>entendo o porquê</b> (erro de coleta? campo opcional?) e meço o tamanho do problema (<code>isna().sum()</code>). Depois escolho: <b>remover</b> as linhas (se forem poucas e aleatórias), <b>preencher</b> com um valor justificável (mediana, “não informado”) ou <b>manter</b> e tratar à parte. E documento a decisão, porque ela muda o resultado.`
          },
          busca: ["pandas dropna fillna", "pandas drop_duplicates", "pandas to_numeric errors coerce"]
        }
      ]
    },
    intermediario: {
      objetivo: "resumir dados por grupos, juntar tabelas, escolher o gráfico certo e coletar dados de APIs e bancos SQL.",
      topicos: [
        {
          titulo: "Agrupar e juntar: groupby, agg e merge",
          crianca: `Agrupar é como <b>separar as notas fiscais em pilhas</b> (uma pilha por cidade) e somar cada pilha. Juntar (merge) é <b>grampear</b> duas folhas que falam da mesma pessoa: a folha de pedidos e a folha de cadastro, usando o código do cliente como “cola”.`,
          codigo: c`
import pandas as pd

pedidos = pd.DataFrame({
    "pedido": [1, 2, 3, 4, 5],
    "cliente_id": [1, 1, 2, 3, 3],
    "valor": [60.0, 90.0, 120.0, 40.0, 80.0],
})
clientes = pd.DataFrame({
    "cliente_id": [1, 2, 3],
    "nome": ["Ana", "Bia", "Caio"],
    "uf": ["PE", "SP", "PE"],
})

base = pedidos.merge(clientes, on="cliente_id", how="left", validate="many_to_one")

por_uf = base.groupby("uf")["valor"].agg(["count", "sum", "mean"])
print(por_uf)

ranking = base.groupby("nome", as_index=False)["valor"].sum().sort_values("valor", ascending=False)
print(ranking)`,
          nota: "<code>validate=\"many_to_one\"</code> faz o Pandas dar erro se a tabela de clientes tiver id repetido, o que evita “inflar” os totais sem perceber.",
          trabalho: `O financeiro quer o faturamento por estado. Os pedidos têm só o <code>cliente_id</code>; o estado está no cadastro. Você faz o <code>merge</code> (como um JOIN do SQL), confere se o número de linhas continuou o mesmo e só então agrupa por estado.`,
          entrevista: {
            pergunta: "Qual a diferença entre um merge com how=\"inner\" e how=\"left\"?",
            resposta: `<code>inner</code> mantém só as linhas que têm par nas duas tabelas. <code>left</code> mantém <b>todas</b> as linhas da tabela da esquerda; onde não há par, as colunas da direita ficam vazias (NaN). Equivalem ao <code>INNER JOIN</code> e ao <code>LEFT JOIN</code> do SQL.`
          },
          busca: ["pandas groupby agg", "pandas merge how left inner", "pandas pivot_table"]
        },
        {
          titulo: "Visualização e análise exploratória (EDA)",
          crianca: `Um gráfico é um <b>resumo para os olhos</b>: em vez de ler 500 números, você vê na hora qual barra é maior ou se a linha está subindo. Mas cada pergunta pede um tipo de desenho: comparar coisas pede barras; mostrar o tempo passando pede linha.`,
          codigo: c`
import pandas as pd
import matplotlib.pyplot as plt

vendas = pd.DataFrame({
    "mes": ["jan", "fev", "mar", "abr", "mai", "jun"],
    "receita": [12.5, 14.0, 13.2, 17.8, 19.1, 21.4],
})
categorias = pd.Series({"Bebidas": 42, "Doces": 25, "Grãos": 33})

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(9, 3.5))
ax1.plot(vendas["mes"], vendas["receita"], marker="o")
ax1.set_title("Receita por mês (mil R$)")

categorias.sort_values().plot.barh(ax=ax2, color="#0f766e")
ax2.set_title("Vendas por categoria (%)")

fig.tight_layout()
plt.show()`,
          nota: "Roteiro de EDA: 1) tamanho e tipos; 2) vazios e duplicados; 3) resumo (<code>describe</code>); 4) distribuições (histograma); 5) relações (dispersão, correlação); 6) anote as descobertas e as limitações.",
          trabalho: `Na reunião de resultados, o gestor tem 2 minutos. Você mostra <b>um</b> gráfico de linha com a receita mensal e uma frase: “a receita cresceu 71% no semestre, puxada por abril”. Título claro, eixos com unidade e sem enfeites: é isso que faz o gráfico ser entendido.`,
          entrevista: {
            pergunta: "Que gráfico você usaria para mostrar a distribuição de idades dos clientes? E a relação entre idade e gasto?",
            resposta: `Para a distribuição de uma variável numérica, um <b>histograma</b> (ou boxplot, para comparar grupos e ver outliers). Para a relação entre duas variáveis numéricas, um <b>gráfico de dispersão</b> (scatter), eventualmente com a correlação calculada. Barras são para comparar categorias e linhas para séries no tempo.`
          },
          busca: ["matplotlib tutorial português", "pandas plot", "análise exploratória de dados roteiro"]
        },
        {
          titulo: "Coleta de dados: APIs (JSON) e SQL",
          crianca: `Nem sempre os dados vêm numa planilha. Às vezes você precisa <b>pedir</b> a um sistema, como fazer um pedido no balcão: você manda o pedido (requisição para uma <b>API</b>) e recebe a resposta num formato padrão, o <b>JSON</b>. Outras vezes os dados moram num <b>banco de dados</b>, e você pergunta em SQL.`,
          codigo: c`
import json
import sqlite3
import pandas as pd

# 1) Resposta de uma API (aqui, um texto JSON de exemplo)
resposta = '[{"sigla": "PE", "nome": "Pernambuco", "regiao": {"nome": "Nordeste"}}, {"sigla": "SP", "nome": "São Paulo", "regiao": {"nome": "Sudeste"}}]'
estados = pd.json_normalize(json.loads(resposta))
print(estados[["sigla", "regiao.nome"]])

# 2) Banco SQL lido direto para um DataFrame
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE vendas (uf TEXT, valor REAL)")
con.executemany("INSERT INTO vendas VALUES (?, ?)", [("PE", 100), ("SP", 250), ("PE", 50)])
df = pd.read_sql("SELECT uf, SUM(valor) AS total FROM vendas GROUP BY uf", con)
print(df)`,
          nota: `Com internet, no Colab ou no seu computador: <code>requests.get(url, timeout=30).json()</code>. Aqui no navegador, use <code>from pyodide.http import pyfetch</code> (veja o laboratório “API · IBGE” no fim desta página).`,
          trabalho: `Um painel precisa da lista atualizada de estados e regiões do Brasil todo dia. Em vez de copiar à mão, o script chama a API do IBGE (<code>servicodados.ibge.gov.br/api/v1/localidades/estados</code>), confere se a resposta veio completa (27 UFs, sem siglas repetidas) e grava num banco para o painel ler.`,
          entrevista: {
            pergunta: "O que você valida depois de coletar dados de uma API?",
            resposta: `O <b>status</b> da resposta (<code>raise_for_status()</code>), se o JSON tem os campos esperados, se a quantidade de registros faz sentido, se não há chaves repetidas e se os tipos estão certos. Também registro <b>data e fonte</b> da coleta e trato erros de rede com <code>timeout</code> e novas tentativas.`
          },
          busca: ["pandas json_normalize", "python requests api json", "pandas read_sql sqlite"]
        }
      ]
    },
    avancado: {
      objetivo: "tirar conclusões com estatística, treinar e avaliar um modelo simples de machine learning e entregar uma análise reproduzível para o portfólio.",
      topicos: [
        {
          titulo: "Estatística para decisões: centro, dispersão, correlação e testes A/B",
          crianca: `Estatística é a arte de <b>não se enganar com números</b>. Se você provar uma colherada da panela, consegue saber se a sopa está salgada sem tomar a panela inteira: isso é uma <b>amostra</b>. Mas, se a colher pegar só o fundo, a conclusão sai errada. A estatística ensina a provar do jeito certo.`,
          codigo: c`
import numpy as np

salarios = np.array([2500, 2800, 3000, 3200, 3100, 2900, 45000])
print("Média:", salarios.mean())          # puxada pelo valor extremo
print("Mediana:", np.median(salarios))    # representa melhor o “típico”
print("Desvio padrão:", salarios.std().round(1))

horas = np.array([2, 4, 5, 7, 9])
notas = np.array([5.0, 6.1, 6.8, 8.0, 9.2])
print("Correlação:", np.corrcoef(horas, notas)[0, 1].round(3))

# Teste A/B: taxa de conversão de duas versões da página
a = np.array([0] * 900 + [1] * 100)   # 10% compraram
b = np.array([0] * 880 + [1] * 120)   # 12% compraram
print("Diferença:", b.mean() - a.mean())`,
          nota: "Correlação <b>não</b> é causa: sorvete e afogamentos sobem juntos no verão, mas um não causa o outro (o calor causa os dois).",
          trabalho: `O marketing testou dois botões de compra (teste A/B) com mil visitantes cada: A converteu 10% e B, 12%. Antes de trocar o botão, o analista verifica se a diferença é maior do que o acaso explicaria (teste de hipótese / intervalo de confiança) e se os grupos foram sorteados de forma justa.`,
          entrevista: {
            pergunta: "Quando usar a mediana em vez da média?",
            resposta: `Quando há <b>valores extremos</b> (outliers) ou a distribuição é assimétrica, como renda, preços de imóveis e tempo de resposta. A média é puxada pelos extremos; a mediana (o valor do meio) representa melhor o caso típico.`
          },
          busca: ["média mediana desvio padrão", "correlação não implica causalidade", "teste a/b estatística"]
        },
        {
          titulo: "Machine learning com avaliação honesta",
          crianca: `Treinar um modelo é como ensinar alguém a reconhecer frutas mostrando exemplos com o nome escrito. A prova de verdade é mostrar frutas <b>que a pessoa nunca viu</b>. Se você só perguntar sobre as frutas que já mostrou, ela pode ter <b>decorado</b> em vez de aprendido.`,
          codigo: c`
import numpy as np

# área (m²) → preço (mil R$) de 10 imóveis
area = np.array([40, 50, 55, 60, 70, 75, 80, 90, 100, 120])
preco = np.array([200, 245, 260, 290, 330, 345, 370, 410, 460, 540])

# 1) separar treino (80%) e teste (20%) ANTES de treinar
treino, teste = slice(0, 8), slice(8, 10)

# 2) baseline: prever sempre a média do treino
base = np.full(2, preco[treino].mean())

# 3) modelo: reta ajustada só com o treino
a, b = np.polyfit(area[treino], preco[treino], 1)
prev = a * area[teste] + b

erro = lambda p: np.abs(p - preco[teste]).mean()   # erro médio absoluto (MAE)
print("MAE baseline:", erro(base).round(1))
print("MAE modelo:", erro(prev).round(1))`,
          nota: "Na prática usa-se o <b>scikit-learn</b>: <code>train_test_split</code>, <code>LinearRegression().fit(X, y)</code>, <code>mean_absolute_error</code>. A lógica é a mesma do exemplo.",
          trabalho: `Uma imobiliária quer estimar preços. Antes de comemorar um modelo, o cientista compara com um <b>baseline</b> simples (a média). Se o modelo não erra bem menos que o baseline nos dados de <b>teste</b>, ele não vale a complexidade. E cuida do <b>vazamento</b>: nenhuma informação do teste pode ser usada no treino.`,
          entrevista: {
            pergunta: "O que é overfitting e como você detecta?",
            resposta: `É quando o modelo “decora” os dados de treino (inclusive o ruído) e vai mal em dados novos. Detecto comparando o erro no <b>treino</b> com o erro no <b>teste/validação</b>: se o de treino é muito menor, há overfitting. Combato com modelos mais simples, mais dados, regularização e validação cruzada.`
          },
          busca: ["train test split explicação", "baseline machine learning", "overfitting o que é"]
        },
        {
          titulo: "Entrega reproduzível e portfólio: projeto com dados do IBGE",
          crianca: `Uma boa análise é como uma <b>receita de bolo bem escrita</b>: qualquer pessoa, seguindo os passos, chega ao mesmo bolo. Para isso, o código é organizado em etapas (coletar, validar, limpar, analisar, mostrar), cada uma numa função, com a fonte dos dados e as decisões anotadas.`,
          codigo: c`
import pandas as pd

def coletar():
    # No projeto real: requests.get(URL_IBGE, timeout=30).json()
    return [
        {"sigla": "PE", "regiao": {"nome": "Nordeste"}},
        {"sigla": "BA", "regiao": {"nome": "Nordeste"}},
        {"sigla": "SP", "regiao": {"nome": "Sudeste"}},
        {"sigla": "RJ", "regiao": {"nome": "Sudeste"}},
        {"sigla": "PR", "regiao": {"nome": "Sul"}},
    ]

def validar(registros):
    df = pd.json_normalize(registros)
    if df.empty or df["sigla"].duplicated().any():
        raise ValueError("Resposta vazia ou com UFs repetidas")
    return df.rename(columns={"regiao.nome": "regiao"})

def analisar(df):
    return df.groupby("regiao").size().sort_values(ascending=False)

resultado = analisar(validar(coletar()))
print(resultado)`,
          nota: "Portfólio: 2 ou 3 projetos com pergunta clara, dados públicos, código organizado no GitHub e um README com fonte, data da coleta, como rodar (<code>requirements.txt</code>), resultados e limitações.",
          trabalho: `Em entrevistas, recrutadores abrem o seu GitHub. Um projeto como “quantas unidades federativas há em cada região, segundo a API do IBGE” mostra o ciclo completo: coleta com validação, análise, gráfico e um README honesto. Vale mais que dez notebooks copiados de tutoriais.`,
          entrevista: {
            pergunta: "O que torna uma análise de dados reproduzível?",
            resposta: `Código versionado (Git), dependências fixadas (<code>requirements.txt</code>), dados com fonte e data registradas (ou o script que os coleta), etapas em funções que rodam do início ao fim sem passos manuais, sementes aleatórias fixas e um README explicando como rodar e quais são as limitações.`
          },
          busca: ["portfólio ciência de dados github", "api ibge localidades estados", "requirements.txt python"]
        }
      ]
    }
  }
};
