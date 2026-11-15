import { m, vf, l } from "./q.js";
const c = String.raw;

export default {
  topicos: {
    b1: {
      detalhes: `<p>O <b>NumPy</b> é a base numérica do Python para dados: Pandas, Matplotlib e scikit-learn são construídos em cima dele. Seu objeto principal é o <code>ndarray</code>, um bloco de números <b>do mesmo tipo</b> (<code>dtype</code>), com um formato (<code>shape</code>): <code>(5,)</code> é uma fileira de 5; <code>(3, 4)</code> é uma tabela de 3 linhas e 4 colunas.</p>
<p><b>Vetorização</b> significa aplicar a conta ao array inteiro: <code>precos * 1.1</code> aumenta todos os preços em 10%, sem <code>for</code>. Funções de resumo: <code>sum()</code>, <code>mean()</code>, <code>min()</code>, <code>max()</code>, <code>std()</code>. Em tabelas, <code>axis=0</code> calcula por coluna e <code>axis=1</code> por linha.</p>
<p>Uma <b>máscara booleana</b> é um array de <code>True</code>/<code>False</code> criado por uma comparação (<code>minutos &gt; 40</code>). Usada dentro dos colchetes, ela <b>filtra</b>: <code>minutos[minutos &gt; 40]</code>. Para combinar condições, use <code>&amp;</code> (e) e <code>|</code> (ou), com parênteses: <code>(x &gt; 10) &amp; (x &lt; 50)</code>.</p>`,
      partes: [
        [c`import numpy as np`, "Importa o NumPy com o apelido `np`, a convenção usada em todo lugar."],
        [c`minutos = np.array([30, 45, 20, 60, 40])`, "Cria um array a partir de uma lista."],
        [c`print(minutos.mean())`, "Média de todos os itens (39.0)."],
        [c`horas = minutos / 60`, "Vetorização: divide cada item por 60, de uma vez."],
        [c`print(horas.round(2))`, "Arredonda cada item para 2 casas."],
        [c`acima = minutos[minutos > minutos.mean()]`, "`minutos > minutos.mean()` gera True/False por item; usado nos colchetes, mantém só os True."]
      ]
    },
    b2: {
      detalhes: `<p>O <b>Pandas</b> tem duas estruturas: a <b>Series</b> (uma coluna com índice) e o <b>DataFrame</b> (uma tabela: várias Series lado a lado). Você cria um DataFrame a partir de um dicionário (<code>pd.DataFrame({...})</code>) ou lendo arquivos: <code>pd.read_csv</code>, <code>pd.read_excel</code>, <code>pd.read_json</code>, <code>pd.read_sql</code>.</p>
<p>Inspecione <b>sempre</b> antes de analisar: <code>head()</code>/<code>tail()</code> mostram linhas; <code>shape</code> dá o tamanho; <code>info()</code> mostra os tipos e quantos valores não vazios cada coluna tem; <code>describe()</code> resume as colunas numéricas (média, quartis, mínimo, máximo); <code>value_counts()</code> conta as categorias.</p>
<p>Para filtrar, escreva uma condição que gera True/False por linha: <code>df[df["valor"] &gt; 100]</code>. Combine com <code>&amp;</code>/<code>|</code> e parênteses, ou use <code>isin([...])</code> para listas de valores. Ordene com <code>sort_values("coluna", ascending=False)</code>. Crie colunas com contas entre colunas: <code>df["total"] = df["qtd"] * df["preco"]</code>.</p>`,
      partes: [
        [c`import pandas as pd`, "Importa o Pandas com o apelido `pd`."],
        [c`df = pd.DataFrame({...})`, "Cria a tabela a partir de um dicionário: cada chave vira uma coluna."],
        [c`print(df.head())`, "Mostra as 5 primeiras linhas."],
        [c`print(df.shape)`, "Tupla (linhas, colunas)."],
        [c`df.info()`, "Tipos de cada coluna e quantos valores não vazios ela tem."],
        [c`print(df["valor"].describe())`, "Resumo estatístico da coluna valor."],
        [c`recife = df[df["cidade"] == "Recife"]`, "Filtro: mantém só as linhas em que a cidade é Recife."],
        [c`print(recife[["cliente", "valor"]])`, "Seleciona duas colunas (lista dentro dos colchetes)."],
        [c`df.sort_values("valor", ascending=False).head(3)`, "Ordena do maior para o menor valor e pega as 3 primeiras."]
      ]
    },
    b3: {
      detalhes: `<p>Os problemas mais comuns: <b>valores ausentes</b> (<code>NaN</code>/<code>None</code>), <b>duplicados</b>, <b>tipos errados</b> (número lido como texto, por causa de vírgula ou de um “abc”), <b>textos inconsistentes</b> (“recife”, “ Recife”, “RECIFE”) e <b>valores impossíveis</b> (idade −3, preço 0).</p>
<p>Ferramentas: <code>isna().sum()</code> conta vazios; <code>dropna()</code> remove; <code>fillna(valor)</code> preenche; <code>duplicated()</code>/<code>drop_duplicates(subset=...)</code> tratam repetidos; <code>str.strip()</code>, <code>str.lower()</code>/<code>str.title()</code> padronizam textos; <code>pd.to_numeric(..., errors="coerce")</code> e <code>pd.to_datetime(...)</code> convertem tipos, transformando o que não dá para converter em vazio (para você decidir o que fazer).</p>
<p>Use <code>.copy()</code> ao criar uma tabela filtrada que você vai alterar, para não mexer na original sem querer (evita o aviso <i>SettingWithCopyWarning</i>). E registre quantas linhas saíram em cada etapa.</p>`,
      partes: [
        [c`print(df.isna().sum())`, "Conta os vazios de cada coluna."],
        [c`print(df.duplicated(subset="id").sum())`, "Conta as linhas cujo id já apareceu antes."],
        [c`limpo = df.drop_duplicates(subset="id").copy()`, "Remove os ids repetidos e cria uma cópia independente."],
        [c`limpo["cidade"].str.strip().str.title()`, "Tira espaços das pontas e põe a primeira letra maiúscula."],
        [c`str.replace(",", ".")`, "Troca a vírgula decimal pelo ponto, que o Python entende."],
        [c`pd.to_numeric(..., errors="coerce")`, "Converte para número; o que não for número (\"abc\") vira NaN."],
        [c`limpo.dropna(subset=["valor"])`, "Remove as linhas cujo valor ficou vazio."]
      ]
    },
    i1: {
      detalhes: `<p><code>groupby</code> segue a ideia <b>separar → aplicar → combinar</b>: separa as linhas por grupo, aplica uma conta em cada grupo e junta os resultados numa tabela. Contas comuns: <code>sum</code>, <code>mean</code>, <code>count</code>, <code>size</code>, <code>min</code>, <code>max</code>, <code>nunique</code>. Com <code>agg</code> você faz várias de uma vez, inclusive com nomes: <code>agg(total=("valor", "sum"), pedidos=("pedido", "count"))</code>.</p>
<p><code>merge</code> junta tabelas por uma coluna em comum (<code>on=</code>), como o JOIN do SQL: <code>how="inner"</code>, <code>"left"</code>, <code>"right"</code> ou <code>"outer"</code>. Confira o número de linhas antes e depois: se aumentar sem você esperar, há chaves repetidas. O parâmetro <code>validate</code> (<code>"one_to_one"</code>, <code>"many_to_one"</code>) faz essa conferência por você.</p>
<p>Outras ferramentas: <code>pivot_table</code> (tabela dinâmica, como no Excel) e <code>concat</code> (empilhar tabelas com as mesmas colunas, como o UNION ALL).</p>`,
      partes: [
        [c`pedidos.merge(clientes, on="cliente_id", how="left", validate="many_to_one")`, "Junta cada pedido ao seu cliente; mantém todos os pedidos e garante que cada cliente aparece uma vez só no cadastro."],
        [c`base.groupby("uf")["valor"]`, "Separa os valores por estado."],
        [c`.agg(["count", "sum", "mean"])`, "Para cada estado: quantidade de pedidos, soma e média."],
        [c`groupby("nome", as_index=False)["valor"].sum()`, "Total por cliente; `as_index=False` mantém o nome como coluna normal."],
        [c`.sort_values("valor", ascending=False)`, "Ordena do maior total para o menor (ranking)."]
      ]
    },
    i2: {
      detalhes: `<p>Escolha o gráfico pela <b>pergunta</b>: <b>barras</b> comparam categorias; <b>linha</b> mostra evolução no tempo; <b>histograma</b> mostra a distribuição de uma variável; <b>dispersão</b> mostra a relação entre duas variáveis numéricas; <b>boxplot</b> compara distribuições e destaca outliers. Pizza só para poucas partes de um todo.</p>
<p>O Pandas desenha direto com Matplotlib: <code>df.plot(...)</code>, <code>serie.plot.bar()</code>, <code>df.plot.scatter(x=..., y=...)</code>, <code>df["col"].plot.hist()</code>. Para controlar o layout, use <code>fig, ax = plt.subplots()</code> e passe <code>ax=ax</code>.</p>
<p>Um gráfico bom tem <b>título que conta a conclusão</b>, eixos com unidade, escala que começa no zero (em barras), poucas cores e nenhum efeito 3D. A <b>EDA</b> (análise exploratória) é o passo de olhar os dados por vários ângulos antes de concluir qualquer coisa.</p>`,
      partes: [
        [c`fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(9, 3.5))`, "Cria uma figura com 2 gráficos lado a lado e define o tamanho."],
        [c`ax1.plot(vendas["mes"], vendas["receita"], marker="o")`, "Gráfico de linha da receita mês a mês, com bolinhas nos pontos."],
        [c`ax1.set_title("Receita por mês (mil R$)")`, "Título com a unidade."],
        [c`categorias.sort_values().plot.barh(ax=ax2, color="#0f766e")`, "Barras horizontais ordenadas, desenhadas no segundo gráfico."],
        [c`fig.tight_layout()`, "Ajusta os espaços para nada ficar cortado."]
      ]
    },
    i3: {
      detalhes: `<p>Uma <b>API</b> é uma porta de entrada para os dados de um sistema. Você faz uma requisição HTTP (geralmente <code>GET</code> numa URL) e recebe <b>JSON</b>: listas e dicionários aninhados. <code>json.loads(texto)</code> transforma o texto em objetos Python; <code>pd.json_normalize</code> “achata” os campos aninhados em colunas (<code>regiao.nome</code>).</p>
<p>Com a biblioteca <b>requests</b>: <code>r = requests.get(url, timeout=30)</code>, <code>r.raise_for_status()</code> (erro se o status não for 2xx) e <code>r.json()</code>. Respeite limites de uso da API, guarde a data da coleta e trate falhas de rede.</p>
<p>Para bancos SQL, <code>pd.read_sql(consulta, conexao)</code> roda a consulta e devolve um DataFrame. Faça no SQL o que o banco faz bem (filtrar, juntar e agrupar grandes volumes) e no Pandas a análise e os gráficos. A conexão pode ser <code>sqlite3</code> ou, para MySQL/PostgreSQL, um <i>engine</i> do SQLAlchemy.</p>`,
      partes: [
        [c`json.loads(resposta)`, "Converte o texto JSON em lista de dicionários."],
        [c`pd.json_normalize(...)`, "Transforma a lista em tabela; o dicionário aninhado `regiao` vira a coluna `regiao.nome`."],
        [c`sqlite3.connect(":memory:")`, "Abre um banco SQLite temporário, na memória."],
        [c`con.executemany("INSERT ...", [...])`, "Insere várias linhas usando parâmetros `?`."],
        [c`pd.read_sql("SELECT uf, SUM(valor) ...", con)`, "Roda a consulta no banco e traz o resultado como DataFrame."]
      ]
    },
    a1: {
      detalhes: `<p><b>Medidas de centro</b>: média (sensível a extremos), mediana (o valor do meio) e moda (o mais frequente). <b>Dispersão</b>: amplitude, variância e <b>desvio padrão</b> (o quanto os valores se afastam da média), além dos quartis e do intervalo interquartil, usados no boxplot para achar outliers.</p>
<p><b>Correlação</b> (de −1 a 1) mede a força da relação <i>linear</i> entre duas variáveis; perto de 0 não quer dizer “nenhuma relação”, só “nenhuma relação linear”. E correlação não prova causa: pode haver uma terceira variável explicando as duas.</p>
<p>Em <b>experimentos A/B</b>, os usuários são sorteados entre as versões. Um <b>teste de hipótese</b> (ex.: teste de proporções, teste t) ou um <b>intervalo de confiança</b> diz se a diferença observada é grande demais para ser só acaso. Antes de escolher o teste, confira tipo de dado, independência e tamanho da amostra.</p>`,
      partes: [
        [c`salarios.mean()`, "Média: 8928.6, bem acima do salário típico por causa do valor 45000."],
        [c`np.median(salarios)`, "Mediana: 3000, o valor do meio com os dados ordenados."],
        [c`salarios.std()`, "Desvio padrão: mostra o quanto os salários variam."],
        [c`np.corrcoef(horas, notas)[0, 1]`, "Correlação entre horas de estudo e nota (perto de 1 = relação forte)."],
        [c`b.mean() - a.mean()`, "Diferença entre as taxas de conversão das duas versões (0.02 = 2 pontos percentuais)."]
      ]
    },
    a2: {
      detalhes: `<p>No <b>aprendizado supervisionado</b>, o modelo aprende com exemplos que têm a resposta: <b>regressão</b> prevê números (preço) e <b>classificação</b> prevê categorias (fraude ou não). No <b>não supervisionado</b>, ele descobre grupos sozinho (ex.: k-means).</p>
<p>O fluxo honesto: 1) separar <b>treino</b> e <b>teste</b> (e, idealmente, validação) <b>antes</b> de qualquer ajuste; 2) criar um <b>baseline</b> simples; 3) treinar só com o treino; 4) medir no teste com uma métrica que represente o custo real do erro: MAE/RMSE em regressão; acurácia, precisão, recall e matriz de confusão em classificação.</p>
<p>Cuidados: <b>vazamento de dados</b> (informação do futuro ou do teste no treino), classes desbalanceadas (acurácia engana), <b>overfitting</b> e viés nos dados. No scikit-learn, quase tudo segue o padrão <code>modelo.fit(X_treino, y_treino)</code> e <code>modelo.predict(X_teste)</code>.</p>`,
      partes: [
        [c`treino, teste = slice(0, 8), slice(8, 10)`, "Separa as 8 primeiras linhas para treinar e as 2 últimas para testar."],
        [c`np.full(2, preco[treino].mean())`, "Baseline: prevê a média do treino para os 2 imóveis de teste."],
        [c`np.polyfit(area[treino], preco[treino], 1)`, "Ajusta uma reta (grau 1) usando só os dados de treino."],
        [c`prev = a * area[teste] + b`, "Usa a reta para prever o preço dos imóveis de teste."],
        [c`np.abs(p - preco[teste]).mean()`, "MAE: a média dos erros absolutos, na mesma unidade do preço."]
      ]
    },
    a3: {
      detalhes: `<p>Um <b>pipeline</b> de dados organiza o trabalho em etapas: <b>coletar → validar → limpar → analisar → comunicar</b>. Cada etapa vira uma função pequena e testável. Se a validação falhar (resposta vazia, campos faltando, chaves repetidas), o programa <b>para</b> com uma mensagem clara, em vez de seguir com dados ruins.</p>
<p>Para ser <b>reproduzível</b>: Git para versionar; <code>requirements.txt</code> com as versões das bibliotecas; ambiente virtual (<code>venv</code>); fonte e data dos dados anotadas; semente aleatória fixa (<code>np.random.seed</code>); e um README que diz qual é a pergunta, como rodar, os resultados e as limitações.</p>
<p>Projeto guiado: a API do IBGE <code>https://servicodados.ibge.gov.br/api/v1/localidades/estados</code> devolve as 26 UFs mais o Distrito Federal. Pergunta: <b>quantas unidades federativas há em cada região?</b> É uma contagem geográfica: não fala de população nem de economia. Desafio: filtre a região Sudeste, liste as UFs e escreva no README por que a “média por região” não descreve a população.</p>`,
      partes: [
        [c`def coletar():`, "Etapa 1: busca os dados (no projeto real, com requests e timeout)."],
        [c`def validar(registros):`, "Etapa 2: transforma em tabela e confere os problemas que invalidariam a análise."],
        [c`raise ValueError("...")`, "Interrompe com uma mensagem clara se os dados estiverem ruins."],
        [c`df.rename(columns={"regiao.nome": "regiao"})`, "Dá um nome simples para a coluna aninhada."],
        [c`df.groupby("regiao").size()`, "Etapa 3: conta quantas UFs há em cada região."],
        [c`analisar(validar(coletar()))`, "Encadeia as etapas, na ordem, do começo ao fim."]
      ]
    }
  },
  fixacao: {
    basico: [
      m("Qual é a principal vantagem de um array NumPy sobre uma lista para fazer contas?", ["Operações vetorizadas, rápidas, sobre o bloco todo", "Aceita tipos misturados", "Não precisa importar nada", "Guarda textos melhor"], 0, "Contas como `arr * 2` valem para todos os itens, sem laço."),
      m("O que `np.array([1, 2, 3]) * 10` devolve?", ["`[10, 20, 30]`", "`[1, 2, 3, 1, 2, 3, ...]`", "`60`", "Erro"], 0, "A multiplicação é aplicada item a item."),
      l("Complete para manter só os valores maiores que 50:", c`altos = valores[valores ____ 50]`, [">"], "A comparação gera uma máscara True/False usada como filtro."),
      m("Qual estrutura do Pandas representa uma tabela inteira?", ["DataFrame", "Series", "array", "dict"], 0, "A Series é uma única coluna."),
      m("Qual método mostra os tipos das colunas e os valores não vazios?", ["`df.info()`", "`df.head()`", "`df.shape`", "`df.sum()`"], 0, "`info()` é um dos primeiros comandos de qualquer análise."),
      m("Como filtrar as vendas com valor acima de 100?", ["`df[df[\"valor\"] > 100]`", "`df[\"valor\"] > 100`", "`df.filter(100)`", "`df.where(valor > 100)`"], 0, "A segunda opção só gera True/False; é preciso usá-la dentro de `df[...]`."),
      l("Complete para ordenar do maior para o menor:", c`df.sort_values("valor", ascending=____)`, ["False"], "`ascending=False` = decrescente."),
      m("O que `pd.to_numeric(serie, errors=\"coerce\")` faz com o texto \"abc\"?", ["Transforma em NaN (vazio)", "Transforma em 0", "Dá erro", "Mantém \"abc\""], 0, "`coerce` transforma o que não é número em vazio, para você decidir o que fazer."),
      m("Qual método remove linhas com o mesmo id?", ["`drop_duplicates(subset=\"id\")`", "`dropna()`", "`unique()`", "`remove(\"id\")`"], 0, "`dropna` remove vazios, não repetidos."),
      vf("Trocar todos os valores ausentes por zero é sempre seguro.", false, "Isso muda médias e totais. Entenda o motivo do vazio e documente a decisão.")
    ],
    intermediario: [
      m("O que `df.groupby(\"uf\")[\"valor\"].sum()` calcula?", ["A soma dos valores de cada UF", "A soma de todas as colunas", "Quantas UFs existem", "O maior valor"], 0, "Separa por UF e soma cada grupo."),
      l("Complete para juntar pedidos e clientes pela coluna em comum:", c`base = pedidos.merge(clientes, ____="cliente_id")`, ["on"], "`on=` indica a coluna usada para casar as linhas."),
      m("Um `merge` com `how=\"left\"` mantém…", ["todas as linhas da tabela da esquerda", "só as linhas com par nas duas", "todas as linhas das duas", "só a tabela da direita"], 0, "É o LEFT JOIN do SQL."),
      vf("Se o número de linhas aumentar depois de um merge, pode haver chaves repetidas na outra tabela.", true, "Por isso existe o `validate=\"many_to_one\"`."),
      m("Qual gráfico é melhor para mostrar a evolução da receita mês a mês?", ["Linha", "Pizza", "Histograma", "Dispersão"], 0, "Linhas mostram tendência no tempo."),
      m("Qual gráfico mostra a distribuição de uma variável numérica (ex.: idades)?", ["Histograma", "Pizza", "Linha", "Barras empilhadas"], 0, "O histograma conta quantos valores caem em cada faixa."),
      m("Qual gráfico mostra a relação entre duas variáveis numéricas?", ["Dispersão (scatter)", "Pizza", "Barras", "Tabela"], 0, "Cada ponto é um registro com x e y."),
      m("Em que formato a maioria das APIs devolve os dados?", ["JSON", "PDF", "DOCX", "JPG"], 0, "JSON = listas e dicionários em texto."),
      l("Complete para transformar JSON aninhado em tabela:", c`df = pd.____(registros)`, ["json_normalize"], "`json_normalize` achata os campos aninhados em colunas."),
      m("Qual função roda uma consulta SQL e devolve um DataFrame?", ["`pd.read_sql`", "`pd.read_csv`", "`con.fetch_df`", "`pd.sql`"], 0, "`pd.read_sql(consulta, conexao)`.")
    ],
    avancado: [
      m("Num conjunto com salários muito altos de poucas pessoas, qual medida representa melhor o salário típico?", ["Mediana", "Média", "Soma", "Máximo"], 0, "A mediana não é puxada pelos extremos."),
      m("O desvio padrão mede…", ["o quanto os valores se espalham em torno da média", "o valor mais frequente", "o valor do meio", "a soma dos valores"], 0, "Desvio grande = dados espalhados."),
      vf("Se duas variáveis têm correlação alta, uma causa a outra.", false, "Correlação não implica causalidade; pode haver uma terceira variável."),
      m("Num teste A/B, por que os usuários são sorteados entre as versões?", ["Para os grupos serem comparáveis e a diferença vir da versão", "Para economizar servidores", "Porque a lei exige", "Para aumentar as vendas"], 0, "O sorteio evita que outra diferença entre os grupos explique o resultado."),
      m("Para que serve separar dados de treino e de teste?", ["Medir o desempenho em dados que o modelo nunca viu", "Treinar mais rápido", "Ter mais dados de treino", "Evitar gráficos"], 0, "O teste simula dados novos."),
      m("O que é um baseline?", ["Um modelo simples de referência para comparar", "O melhor modelo possível", "A base de dados", "Um tipo de gráfico"], 0, "Se o modelo não supera o baseline, não vale a complexidade."),
      m("Overfitting acontece quando o modelo…", ["vai muito bem no treino e mal no teste", "vai mal no treino e bem no teste", "usa poucos dados de teste", "tem baseline"], 0, "Ele decorou o treino."),
      l("Complete o nome da métrica “erro médio absoluto” em inglês (sigla):", c`____ = media(|previsto - real|)`, ["MAE", "mae"], "*Mean Absolute Error*."),
      m("O que torna uma análise reproduzível?", ["Código versionado, dependências fixadas e fonte dos dados registrada", "Usar muitos gráficos", "Rodar só no seu computador", "Copiar e colar resultados no PowerPoint"], 0, "Qualquer pessoa deve conseguir rodar e chegar ao mesmo resultado."),
      vf("Um bom README de projeto de dados inclui as limitações da análise.", true, "Mostrar limitações transmite maturidade e evita conclusões erradas.")
    ]
  }
};
