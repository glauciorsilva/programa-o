// Bloco 6 (semanas 11-12): Python para análise de dados — 41 tarefas com correção automática.
// Os arquivos vendas.csv, produtos.csv, lojas.csv, clientes.csv, metas.csv e vendas_bruto.csv
// já estão na pasta do Python (são os mesmos da trilha inteira).

const LER = `import pandas as pd
df = pd.read_csv("vendas.csv")
`;

export const PYTHON = {
  id: "python",
  nome: "Python Análise de Dados",
  icone: "🐍",
  cor: "#3776ab",
  semanas: [11, 12],
  resumo: "O passo que diferencia o currículo: pandas para tratar e analisar, matplotlib para visualizar e análises que planilha não faz bem (coorte, RFM, ABC). As 41 tarefas rodam aqui no navegador e são corrigidas na hora.",
  ferramenta: "Nada para instalar: o Python roda no navegador (Pyodide) com pandas e matplotlib. Para projetos maiores, use o Google Colab ou o VS Code com Jupyter.",
  licoes: [
    {
      titulo: "O mínimo de Python para dados",
      html: `<pre>valores = [150.0, 89.9, 320.5]      # lista
precos = {"Café": 24.9, "Biscoito": 9.9}   # dicionário
total = sum(valores)
media = total / len(valores)
def ticket(lista):
    return sum(lista) / len(lista) if lista else 0
print(f"Total: R$ {total:.2f}")</pre>
<p>Você vai usar muito: listas, dicionários, funções, <code>if</code>, <code>for</code> e f-strings. O resto quem faz é o pandas.</p>`
    },
    {
      titulo: "pandas: DataFrame, leitura e seleção",
      html: `<pre>import pandas as pd
df = pd.read_csv("vendas.csv")
df.head()          # primeiras linhas
df.info()          # colunas, tipos e nulos
df.describe()      # estatísticas
df["valor_total"]                    # uma coluna (Series)
df[["data", "valor_total"]]          # várias colunas (DataFrame)
df[df["pagamento"] == "Pix"]         # filtro
df[(df["canal"] == "Online") &amp; (df["desconto"] &gt; 0)]   # E (use parênteses)
df.sort_values("valor_total", ascending=False).head(5)</pre>
<p>Nos filtros, use <code>&amp;</code> (e), <code>|</code> (ou) e <code>~</code> (não), sempre com parênteses em cada condição.</p>`
    },
    {
      titulo: "Agrupar e juntar",
      html: `<pre>df.groupby("loja_id")["valor_total"].sum()
df.groupby("canal").agg(vendas=("id", "count"), faturamento=("valor_total", "sum"))
produtos = pd.read_csv("produtos.csv")
base = df.merge(produtos, left_on="produto_id", right_on="id", suffixes=("", "_prod"))
pd.pivot_table(base, index="loja_id", columns="categoria", values="valor_total", aggfunc="sum")</pre>
<p><code>merge</code> é o JOIN do pandas (<code>how="left"</code> para LEFT JOIN). <code>pivot_table</code> é a tabela dinâmica.</p>`
    },
    {
      titulo: "Datas e limpeza",
      html: `<pre>df["data"] = pd.to_datetime(df["data"])
df["mes"] = df["data"].dt.strftime("%Y-%m")
df["dia_semana"] = df["data"].dt.dayofweek      # 0 = segunda

bruto["loja"] = bruto["loja"].str.strip().str.title()
bruto["valor"] = (bruto["valor"].str.replace("R$ ", "", regex=False)
                                .str.replace(",", ".", regex=False).astype(float))
bruto = bruto.drop_duplicates(subset="id_venda")
bruto["valor"].isna().sum()</pre>`
    },
    {
      titulo: "Gráficos com matplotlib",
      html: `<pre>import matplotlib.pyplot as plt
fig, ax = plt.subplots(figsize=(8, 4))
ax.plot(mensal.index, mensal.values, marker="o")
ax.set_title("Faturamento mensal")
ax.set_xlabel("Mês")
ax.set_ylabel("R$")
plt.xticks(rotation=45)
plt.show()</pre>
<p>Todo gráfico precisa de título e eixos com nome. <code>ax.bar</code>, <code>ax.barh</code> e <code>ax.hist</code> seguem o mesmo jeito.</p>`
    },
    {
      titulo: "Análises que o mercado pede",
      html: `<ul>
<li><b>Coorte:</b> agrupar clientes pelo mês da primeira compra e acompanhar quantos voltam.</li>
<li><b>RFM:</b> recência (há quantos dias comprou), frequência (quantas vezes) e valor (quanto gastou) de cada cliente, para segmentar a base.</li>
<li><b>Curva ABC:</b> poucos produtos fazem a maior parte do faturamento (Pareto 80/20).</li>
<li><b>Correlação</b> (<code>df["a"].corr(df["b"])</code>): mede se duas variáveis andam juntas, de −1 a 1. Correlação não prova causa.</li></ul>`
    }
  ],
  mercado: `<ul>
<li><b>Nas vagas:</b> Python com pandas aparece como requisito ou diferencial na maioria das vagas de analista de dados, e é obrigatório para cientista de dados.</li>
<li><b>Teste técnico comum:</b> um notebook (Jupyter ou Colab) que lê CSVs, limpa, responde perguntas e mostra 2 ou 3 gráficos, com texto explicando cada passo.</li>
<li><b>Perguntas de entrevista:</b> "loc × iloc?", "Como você trata valores nulos?", "merge × concat?", "Como encontraria duplicatas?", "O que é groupby?".</li>
<li><b>Para o portfólio:</b> um notebook no GitHub com o projeto da tarefa 41 e as análises de coorte, RFM e ABC, com conclusões em português.</li>
</ul>`,
  tarefas: [
    // ===== Semana 11 =====
    { id: "py01", titulo: "Lista de vendas", enunciado: "Dada a lista <code>vendas</code>, crie <code>total</code> (soma) e <code>media</code> (média) sem usar pandas.",
      inicial: `vendas = [150.0, 89.9, 320.5, 45.0, 210.0]\n\ntotal = None   # troque\nmedia = None   # troque\nprint(total, media)\n`,
      solucao: `vendas = [150.0, 89.9, 320.5, 45.0, 210.0]\ntotal = sum(vendas)\nmedia = total / len(vendas)\nprint(total, media)\n`,
      dica: "<code>sum(lista)</code> e <code>len(lista)</code>.",
      teste: `assert abs(total - 815.4) < 1e-6, f"total deveria ser 815.4, mas é {total}"\nassert abs(media - 163.08) < 1e-6, f"media deveria ser 163.08, mas é {media}"` },
    { id: "py02", titulo: "Dicionário de preços", enunciado: "Crie <code>preco_cafe</code> com o preço do Café e um dicionário <code>com_desconto</code> com todos os preços 10% menores (arredondados a 2 casas).",
      inicial: `precos = {"Café": 24.9, "Biscoito": 9.9, "Azeite": 39.9}\n\npreco_cafe = None\ncom_desconto = {}\nprint(preco_cafe, com_desconto)\n`,
      solucao: `precos = {"Café": 24.9, "Biscoito": 9.9, "Azeite": 39.9}\npreco_cafe = precos["Café"]\ncom_desconto = {nome: round(p * 0.9, 2) for nome, p in precos.items()}\nprint(preco_cafe, com_desconto)\n`,
      dica: "Use <code>precos[\"Café\"]</code> e um <code>for nome, p in precos.items()</code> (ou um dict comprehension).",
      teste: `assert preco_cafe == 24.9, "preco_cafe deveria ser 24.9"\nassert com_desconto == {"Café": 22.41, "Biscoito": 8.91, "Azeite": 35.91}, f"com_desconto ficou {com_desconto}"` },
    { id: "py03", titulo: "Função ticket_medio", enunciado: "Escreva a função <code>ticket_medio(valores)</code> que devolve a média da lista, ou <code>0</code> se a lista estiver vazia.",
      inicial: `def ticket_medio(valores):\n    # seu código aqui\n    pass\n\nprint(ticket_medio([100, 200]), ticket_medio([]))\n`,
      solucao: `def ticket_medio(valores):\n    if not valores:\n        return 0\n    return sum(valores) / len(valores)\n\nprint(ticket_medio([100, 200]), ticket_medio([]))\n`,
      dica: "<code>if not valores: return 0</code> antes de dividir.",
      teste: `assert ticket_medio([100, 200]) == 150, "ticket_medio([100, 200]) deveria ser 150"\nassert ticket_medio([]) == 0, "Para lista vazia, devolva 0"\nassert abs(ticket_medio([10, 20, 30.5]) - 20.1666666) < 1e-4, "A média de [10, 20, 30.5] está errada"` },
    { id: "py04", titulo: "Ler o CSV", enunciado: "Leia <code>vendas.csv</code> em <code>df</code> e guarde o número de linhas em <code>linhas</code>.",
      inicial: `import pandas as pd\n\ndf = None\nlinhas = None\nprint(linhas)\n`,
      solucao: `${LER}linhas = len(df)\nprint(linhas)\n`,
      dica: "<code>pd.read_csv(\"vendas.csv\")</code> e <code>len(df)</code> (ou <code>df.shape[0]</code>).",
      teste: `assert linhas == len(pd.read_csv("vendas.csv")), f"linhas deveria ser {len(pd.read_csv('vendas.csv'))}, mas é {linhas}"` },
    { id: "py05", titulo: "Conhecer as colunas", enunciado: "Guarde em <code>colunas</code> a lista com os nomes das colunas e em <code>n_colunas</code> quantas são. Rode também <code>df.info()</code> para ver os tipos.",
      inicial: `${LER}\ncolunas = None\nn_colunas = None\ndf.info()\n`,
      solucao: `${LER}colunas = list(df.columns)\nn_colunas = len(colunas)\ndf.info()\n`,
      dica: "<code>list(df.columns)</code>",
      teste: `assert list(colunas) == list(pd.read_csv("vendas.csv").columns), "colunas deve ter os nomes, na ordem do arquivo"\nassert n_colunas == 11, f"n_colunas deveria ser 11, mas é {n_colunas}"` },
    { id: "py06", titulo: "Selecionar colunas", enunciado: "Crie <code>df2</code> só com as colunas <code>data</code> e <code>valor_total</code>.",
      inicial: `${LER}\ndf2 = None\nprint(df2.head())\n`,
      solucao: `${LER}df2 = df[["data", "valor_total"]]\nprint(df2.head())\n`,
      dica: "Dois pares de colchetes: <code>df[[\"a\", \"b\"]]</code>.",
      teste: `assert list(df2.columns) == ["data", "valor_total"], f"df2 tem as colunas {list(df2.columns)}"\nassert len(df2) == len(df), "df2 deve ter todas as linhas"` },
    { id: "py07", titulo: "Filtrar o Pix", enunciado: "Crie <code>pix</code> com as vendas pagas com Pix e <code>total_pix</code> com o faturamento delas.",
      inicial: `${LER}\npix = None\ntotal_pix = None\nprint(round(total_pix, 2))\n`,
      solucao: `${LER}pix = df[df["pagamento"] == "Pix"]\ntotal_pix = pix["valor_total"].sum()\nprint(round(total_pix, 2))\n`,
      dica: "<code>df[df[\"pagamento\"] == \"Pix\"]</code>",
      teste: `_d = pd.read_csv("vendas.csv")\n_e = _d.loc[_d["pagamento"] == "Pix", "valor_total"].sum()\nassert len(pix) == (_d["pagamento"] == "Pix").sum(), "pix deve ter só as vendas no Pix"\nassert abs(total_pix - _e) < 0.01, f"total_pix deveria ser {_e:.2f}"` },
    { id: "py08", titulo: "Filtro com duas condições", enunciado: "Crie <code>qtd</code> com o número de vendas <b>online</b> que tiveram <b>desconto</b>.",
      inicial: `${LER}\nqtd = None\nprint(qtd)\n`,
      solucao: `${LER}filtro = df[(df["canal"] == "Online") & (df["desconto"] > 0)]\nqtd = len(filtro)\nprint(qtd)\n`,
      dica: "<code>(cond1) &amp; (cond2)</code>, com parênteses.",
      teste: `_d = pd.read_csv("vendas.csv")\n_e = int(((_d["canal"] == "Online") & (_d["desconto"] > 0)).sum())\nassert qtd == _e, f"qtd deveria ser {_e}, mas é {qtd}"` },
    { id: "py09", titulo: "Top 5 vendas", enunciado: "Crie <code>top5</code> com as 5 vendas de maior <code>valor_total</code>, da maior para a menor.",
      inicial: `${LER}\ntop5 = None\nprint(top5)\n`,
      solucao: `${LER}top5 = df.sort_values("valor_total", ascending=False).head(5)\nprint(top5)\n`,
      dica: "<code>sort_values(..., ascending=False).head(5)</code> ou <code>nlargest(5, \"valor_total\")</code>.",
      teste: `_d = pd.read_csv("vendas.csv")\n_e = _d["valor_total"].nlargest(5).round(2).tolist()\nassert len(top5) == 5, "top5 deve ter 5 linhas"\nassert top5["valor_total"].round(2).tolist() == _e, f"Os valores deveriam ser {_e}"` },
    { id: "py10", titulo: "Coluna nova: valor bruto", enunciado: "Crie a coluna <code>valor_bruto</code> = quantidade × preco_unit e a variável <code>total_desconto</code> = soma do bruto − soma do valor_total.",
      inicial: `${LER}\n# df["valor_bruto"] = ...\ntotal_desconto = None\nprint(round(total_desconto, 2))\n`,
      solucao: `${LER}df["valor_bruto"] = df["quantidade"] * df["preco_unit"]\ntotal_desconto = df["valor_bruto"].sum() - df["valor_total"].sum()\nprint(round(total_desconto, 2))\n`,
      dica: "Operações entre colunas são feitas linha a linha automaticamente.",
      teste: `_d = pd.read_csv("vendas.csv")\n_e = (_d["quantidade"] * _d["preco_unit"]).sum() - _d["valor_total"].sum()\nassert "valor_bruto" in df.columns, "Crie a coluna valor_bruto em df"\nassert abs(total_desconto - _e) < 0.01, f"total_desconto deveria ser {_e:.2f}"` },
    { id: "py11", titulo: "Estatística descritiva", enunciado: "Calcule <code>media</code>, <code>mediana</code> e <code>desvio</code> (desvio-padrão) de <code>valor_total</code>.",
      inicial: `${LER}\nmedia = None\nmediana = None\ndesvio = None\nprint(media, mediana, desvio)\nprint(df["valor_total"].describe())\n`,
      solucao: `${LER}media = df["valor_total"].mean()\nmediana = df["valor_total"].median()\ndesvio = df["valor_total"].std()\nprint(media, mediana, desvio)\nprint(df["valor_total"].describe())\n`,
      dica: "<code>.mean()</code>, <code>.median()</code> e <code>.std()</code>. Por que a média é bem maior que a mediana?",
      teste: `_s = pd.read_csv("vendas.csv")["valor_total"]\nassert abs(media - _s.mean()) < 0.01, "media errada"\nassert abs(mediana - _s.median()) < 0.01, "mediana errada"\nassert abs(desvio - _s.std()) < 0.01, "desvio errado (use .std())"` },
    { id: "py12", titulo: "value_counts", enunciado: "Crie <code>contagem</code> com o número de vendas por forma de pagamento e <code>mais_usado</code> com o nome da forma mais usada.",
      inicial: `${LER}\ncontagem = None\nmais_usado = None\nprint(contagem)\nprint(mais_usado)\n`,
      solucao: `${LER}contagem = df["pagamento"].value_counts()\nmais_usado = contagem.idxmax()\nprint(contagem)\nprint(mais_usado)\n`,
      dica: "<code>value_counts()</code> já vem ordenado; <code>.idxmax()</code> ou <code>.index[0]</code> dá o nome.",
      teste: `_c = pd.read_csv("vendas.csv")["pagamento"].value_counts()\nassert dict(contagem) == dict(_c), "contagem deve ter o número de vendas por pagamento"\nassert mais_usado == _c.idxmax(), f"mais_usado deveria ser {_c.idxmax()}"` },
    { id: "py13", titulo: "groupby por loja", enunciado: "Crie <code>fat_loja</code>: uma Series com o faturamento de cada <code>loja_id</code>.",
      inicial: `${LER}\nfat_loja = None\nprint(fat_loja)\n`,
      solucao: `${LER}fat_loja = df.groupby("loja_id")["valor_total"].sum()\nprint(fat_loja)\n`,
      dica: "<code>df.groupby(\"loja_id\")[\"valor_total\"].sum()</code>",
      teste: `_e = pd.read_csv("vendas.csv").groupby("loja_id")["valor_total"].sum()\nassert {int(k): round(float(v), 2) for k, v in fat_loja.items()} == {int(k): round(float(v), 2) for k, v in _e.items()}, "fat_loja não bate com o faturamento por loja"` },
    { id: "py14", titulo: "agg com várias medidas", enunciado: "Crie <code>resumo</code>, com uma linha por <code>canal</code> e as colunas <code>vendas</code> (contagem), <code>faturamento</code> (soma) e <code>ticket</code> (média de valor_total).",
      inicial: `${LER}\nresumo = None\nprint(resumo)\n`,
      solucao: `${LER}resumo = df.groupby("canal").agg(vendas=("id", "count"), faturamento=("valor_total", "sum"), ticket=("valor_total", "mean"))\nprint(resumo)\n`,
      dica: "Agregação nomeada: <code>.agg(nova=(\"coluna\", \"funcao\"))</code>.",
      teste: `_d = pd.read_csv("vendas.csv")\nassert set(["vendas", "faturamento", "ticket"]) <= set(resumo.columns), "resumo precisa das colunas vendas, faturamento e ticket"\nfor _c in ("Loja", "Online"):\n    _x = _d[_d["canal"] == _c]\n    assert int(resumo.loc[_c, "vendas"]) == len(_x), f"vendas de {_c} errado"\n    assert abs(resumo.loc[_c, "faturamento"] - _x["valor_total"].sum()) < 0.01, f"faturamento de {_c} errado"\n    assert abs(resumo.loc[_c, "ticket"] - _x["valor_total"].mean()) < 0.01, f"ticket de {_c} errado"` },
    { id: "py15", titulo: "Datas: faturamento por mês", enunciado: "Converta <code>data</code> com <code>pd.to_datetime</code>, crie a coluna <code>mes</code> (texto <code>AAAA-MM</code>) e a Series <code>fat_mes</code> com o faturamento de cada mês, em ordem.",
      inicial: `${LER}\n# df["data"] = ...\n# df["mes"] = ...\nfat_mes = None\nprint(fat_mes)\n`,
      solucao: `${LER}df["data"] = pd.to_datetime(df["data"])\ndf["mes"] = df["data"].dt.strftime("%Y-%m")\nfat_mes = df.groupby("mes")["valor_total"].sum().sort_index()\nprint(fat_mes)\n`,
      dica: "<code>df[\"data\"].dt.strftime(\"%Y-%m\")</code> e depois groupby.",
      teste: `_d = pd.read_csv("vendas.csv")\n_e = _d.groupby(_d["data"].str[:7])["valor_total"].sum()\nassert [str(k) for k in fat_mes.index] == list(_e.index), "O índice de fat_mes deve ser os meses AAAA-MM em ordem"\nassert all(abs(a - b) < 0.01 for a, b in zip(fat_mes.values, _e.values)), "Os valores por mês não batem"` },
    { id: "py16", titulo: "Dia da semana", enunciado: "Crie <code>fat_dia</code>: faturamento por dia da semana, com o índice de 0 (segunda) a 6 (domingo).",
      inicial: `${LER}df["data"] = pd.to_datetime(df["data"])\n\nfat_dia = None\nprint(fat_dia)\n`,
      solucao: `${LER}df["data"] = pd.to_datetime(df["data"])\nfat_dia = df.groupby(df["data"].dt.dayofweek)["valor_total"].sum()\nprint(fat_dia)\n`,
      dica: "<code>df[\"data\"].dt.dayofweek</code>",
      teste: `_d = pd.read_csv("vendas.csv")\n_e = _d.groupby(pd.to_datetime(_d["data"]).dt.dayofweek)["valor_total"].sum()\nassert sorted(int(k) for k in fat_dia.index) == list(range(7)), "O índice deve ir de 0 a 6"\nassert all(abs(fat_dia.loc[k] - _e.loc[k]) < 0.01 for k in range(7)), "Valores por dia não batem"` },
    { id: "py17", titulo: "merge com produtos", enunciado: "Junte vendas com <code>produtos.csv</code> em <code>base</code> e crie <code>fat_cat</code> com o faturamento por categoria.",
      inicial: `${LER}produtos = pd.read_csv("produtos.csv")\n\nbase = None\nfat_cat = None\nprint(fat_cat)\n`,
      solucao: `${LER}produtos = pd.read_csv("produtos.csv")\nbase = df.merge(produtos, left_on="produto_id", right_on="id", suffixes=("", "_prod"))\nfat_cat = base.groupby("categoria")["valor_total"].sum()\nprint(fat_cat)\n`,
      dica: "<code>df.merge(produtos, left_on=\"produto_id\", right_on=\"id\", suffixes=(\"\", \"_prod\"))</code>. Os dois arquivos têm a coluna <code>id</code>, daí o sufixo.",
      teste: `_d = pd.read_csv("vendas.csv"); _p = pd.read_csv("produtos.csv")\n_e = _d.merge(_p, left_on="produto_id", right_on="id").groupby("categoria")["valor_total"].sum()\nassert len(base) == len(_d), "O merge não pode mudar o número de linhas"\nassert all(abs(fat_cat.loc[k] - _e.loc[k]) < 0.01 for k in _e.index), "fat_cat não bate"` },
    { id: "py18", titulo: "Lucro e margem", enunciado: "Na <code>base</code> (vendas + produtos), crie a coluna <code>lucro</code> = valor_total − quantidade × custo. Guarde <code>lucro_total</code> e <code>margem</code> (em %, de 0 a 100).",
      inicial: `${LER}produtos = pd.read_csv("produtos.csv")\nbase = df.merge(produtos, left_on="produto_id", right_on="id", suffixes=("", "_prod"))\n\nlucro_total = None\nmargem = None\nprint(lucro_total, margem)\n`,
      solucao: `${LER}produtos = pd.read_csv("produtos.csv")\nbase = df.merge(produtos, left_on="produto_id", right_on="id", suffixes=("", "_prod"))\nbase["lucro"] = base["valor_total"] - base["quantidade"] * base["custo"]\nlucro_total = base["lucro"].sum()\nmargem = lucro_total / base["valor_total"].sum() * 100\nprint(lucro_total, margem)\n`,
      dica: "A margem é a soma do lucro dividida pela soma do faturamento, vezes 100.",
      teste: `_d = pd.read_csv("vendas.csv").merge(pd.read_csv("produtos.csv"), left_on="produto_id", right_on="id")\n_l = (_d["valor_total"] - _d["quantidade"] * _d["custo"]).sum()\nassert abs(lucro_total - _l) < 0.01, f"lucro_total deveria ser {_l:.2f}"\nassert abs(margem - _l / _d["valor_total"].sum() * 100) < 0.01, "margem errada (use soma/soma × 100)"` },
    { id: "py19", titulo: "Faturamento pelo nome da loja", enunciado: "Junte com <code>lojas.csv</code> e crie <code>fat_loja_nome</code>: faturamento por nome da loja, do maior para o menor.",
      inicial: `${LER}lojas = pd.read_csv("lojas.csv")\n\nfat_loja_nome = None\nprint(fat_loja_nome)\n`,
      solucao: `${LER}lojas = pd.read_csv("lojas.csv")\nbase = df.merge(lojas, left_on="loja_id", right_on="id", suffixes=("", "_loja"))\nfat_loja_nome = base.groupby("nome")["valor_total"].sum().sort_values(ascending=False)\nprint(fat_loja_nome)\n`,
      dica: "merge pela <code>loja_id</code>, groupby por <code>nome</code> e <code>sort_values(ascending=False)</code>.",
      teste: `_d = pd.read_csv("vendas.csv").merge(pd.read_csv("lojas.csv"), left_on="loja_id", right_on="id")\n_e = _d.groupby("nome")["valor_total"].sum().sort_values(ascending=False)\nassert list(fat_loja_nome.index) == list(_e.index), f"A ordem deveria ser {list(_e.index)}"\nassert all(abs(a - b) < 0.01 for a, b in zip(fat_loja_nome.values, _e.values)), "Valores não batem"` },
    { id: "py20", titulo: "Valores ausentes", enunciado: "Guarde em <code>sem_cliente</code> quantas vendas não têm <code>cliente_id</code> e em <code>pct_sem_cliente</code> o percentual (0 a 100).",
      inicial: `${LER}\nsem_cliente = None\npct_sem_cliente = None\nprint(sem_cliente, pct_sem_cliente)\n`,
      solucao: `${LER}sem_cliente = df["cliente_id"].isna().sum()\npct_sem_cliente = sem_cliente / len(df) * 100\nprint(sem_cliente, pct_sem_cliente)\n`,
      dica: "<code>.isna().sum()</code> conta os nulos.",
      teste: `_d = pd.read_csv("vendas.csv")\n_n = int(_d["cliente_id"].isna().sum())\nassert int(sem_cliente) == _n, f"sem_cliente deveria ser {_n}"\nassert abs(pct_sem_cliente - _n / len(_d) * 100) < 0.01, "pct_sem_cliente errado"` },
    { id: "py21", titulo: "Projeto da semana: resumo executivo", projeto: true, enunciado: "Crie o dicionário <code>resumo</code> com as chaves <code>faturamento</code>, <code>vendas</code>, <code>ticket_medio</code>, <code>lucro</code> e <code>margem_pct</code> (todos arredondados a 2 casas) e imprima cada um formatado.",
      inicial: `${LER}produtos = pd.read_csv("produtos.csv")\n\nresumo = {}\nfor chave, valor in resumo.items():\n    print(f"{chave}: {valor}")\n`,
      solucao: `${LER}produtos = pd.read_csv("produtos.csv")\nb = df.merge(produtos, left_on="produto_id", right_on="id", suffixes=("", "_prod"))\nfat = b["valor_total"].sum()\nlucro = (b["valor_total"] - b["quantidade"] * b["custo"]).sum()\nresumo = {\n    "faturamento": round(fat, 2),\n    "vendas": len(b),\n    "ticket_medio": round(fat / len(b), 2),\n    "lucro": round(lucro, 2),\n    "margem_pct": round(lucro / fat * 100, 2),\n}\nfor chave, valor in resumo.items():\n    print(f"{chave}: {valor}")\n`,
      dica: "Junte o que você fez nas tarefas 4, 10 e 18.",
      teste: `_d = pd.read_csv("vendas.csv").merge(pd.read_csv("produtos.csv"), left_on="produto_id", right_on="id")\n_f = _d["valor_total"].sum(); _l = (_d["valor_total"] - _d["quantidade"] * _d["custo"]).sum()\n_e = {"faturamento": _f, "vendas": len(_d), "ticket_medio": _f / len(_d), "lucro": _l, "margem_pct": _l / _f * 100}\nfor _k, _v in _e.items():\n    assert _k in resumo, f"Falta a chave {_k}"\n    assert abs(float(resumo[_k]) - _v) < 0.011, f"{_k} deveria ser {_v:.2f}"` },
    // ===== Semana 12 =====
    { id: "py22", titulo: "Limpeza: texto e duplicatas", enunciado: "Leia <code>vendas_bruto.csv</code> em <code>bruto</code>, tire os espaços e padronize a loja com <code>.str.strip().str.title()</code>, remova duplicatas por <code>id_venda</code> e guarde o número de linhas em <code>linhas_limpas</code>.",
      inicial: `import pandas as pd\nbruto = pd.read_csv("vendas_bruto.csv")\nprint(bruto.head(10))\n\nlinhas_limpas = None\n`,
      solucao: `import pandas as pd\nbruto = pd.read_csv("vendas_bruto.csv")\nbruto["loja"] = bruto["loja"].str.strip().str.title()\nbruto = bruto.drop_duplicates(subset="id_venda")\nlinhas_limpas = len(bruto)\nprint(bruto["loja"].value_counts())\n`,
      dica: "<code>drop_duplicates(subset=\"id_venda\")</code>",
      teste: `_b = pd.read_csv("vendas_bruto.csv")\nassert linhas_limpas == _b["id_venda"].nunique(), f"linhas_limpas deveria ser {_b['id_venda'].nunique()}"\nassert set(bruto["loja"]) <= {"Centro Caxias", "Nova Iguaçu", "Meriti", "Belford Roxo", "Niterói", "E-Commerce", "E-commerce"}, f"As lojas ainda estão sujas: {sorted(set(bruto['loja']))}"` },
    { id: "py23", titulo: "Limpeza: valor em reais", enunciado: "Transforme a coluna <code>valor</code> (\"R$ 39,90\") em número decimal, remova duplicatas por id_venda e guarde a soma em <code>total_limpo</code> (os vazios ficam de fora).",
      inicial: `import pandas as pd\nbruto = pd.read_csv("vendas_bruto.csv").drop_duplicates(subset="id_venda")\n\ntotal_limpo = None\nprint(total_limpo)\n`,
      solucao: `import pandas as pd\nbruto = pd.read_csv("vendas_bruto.csv").drop_duplicates(subset="id_venda")\nbruto["valor"] = (bruto["valor"].str.replace("R$ ", "", regex=False)\n                                .str.replace(".", "", regex=False)\n                                .str.replace(",", ".", regex=False)\n                                .astype(float))\ntotal_limpo = bruto["valor"].sum()\nprint(total_limpo)\n`,
      dica: "Tire \"R$ \", troque a vírgula por ponto e use <code>.astype(float)</code>. Valores vazios viram <code>NaN</code> e o <code>sum()</code> ignora.",
      teste: `_b = pd.read_csv("vendas_bruto.csv").drop_duplicates(subset="id_venda")\n_e = _b["valor"].dropna().map(lambda s: float(s.replace("R$ ", "").replace(".", "").replace(",", "."))).sum()\nassert abs(float(total_limpo) - _e) < 0.01, f"total_limpo deveria ser {_e:.2f}"` },
    { id: "py24", titulo: "Limpeza: quantidade \"2 un\"", enunciado: "A quantidade às vezes vem como \"2 un\". Extraia o número com <code>.str.extract</code>, converta para inteiro e guarde a soma (sem duplicatas) em <code>qtd_total</code>.",
      inicial: `import pandas as pd\nbruto = pd.read_csv("vendas_bruto.csv", dtype={"quantidade": str}).drop_duplicates(subset="id_venda")\n\nqtd_total = None\nprint(qtd_total)\n`,
      solucao: `import pandas as pd\nbruto = pd.read_csv("vendas_bruto.csv", dtype={"quantidade": str}).drop_duplicates(subset="id_venda")\nbruto["quantidade"] = bruto["quantidade"].str.extract(r"(\\d+)")[0].astype(int)\nqtd_total = bruto["quantidade"].sum()\nprint(qtd_total)\n`,
      dica: "<code>.str.extract(r\"(\\d+)\")[0].astype(int)</code>",
      teste: `_b = pd.read_csv("vendas_bruto.csv", dtype={"quantidade": str}).drop_duplicates(subset="id_venda")\n_e = sum(int(str(s).split()[0]) for s in _b["quantidade"])\nassert int(qtd_total) == _e, f"qtd_total deveria ser {_e}"` },
    { id: "py25", titulo: "Limpeza: datas misturadas", enunciado: "As datas vêm como <code>03/07/2025</code> ou <code>2025-07-03</code>. Crie a coluna <code>data_ok</code> (datetime) e guarde em <code>qtd_2026</code> quantas vendas (sem duplicatas) são de 2026.",
      inicial: `import pandas as pd\nbruto = pd.read_csv("vendas_bruto.csv").drop_duplicates(subset="id_venda")\n\nqtd_2026 = None\nprint(qtd_2026)\n`,
      solucao: `import pandas as pd\nbruto = pd.read_csv("vendas_bruto.csv").drop_duplicates(subset="id_venda")\nbr = pd.to_datetime(bruto["data"], format="%d/%m/%Y", errors="coerce")\niso = pd.to_datetime(bruto["data"], format="%Y-%m-%d", errors="coerce")\nbruto["data_ok"] = br.fillna(iso)\nqtd_2026 = (bruto["data_ok"].dt.year == 2026).sum()\nprint(qtd_2026)\n`,
      dica: "Converta duas vezes com <code>errors=\"coerce\"</code> (cada formato vira NaT no outro) e junte com <code>.fillna()</code>.",
      teste: `_b = pd.read_csv("vendas_bruto.csv").drop_duplicates(subset="id_venda")\n_e = sum(1 for s in _b["data"] if (s.split("/")[2] if "/" in s else s[:4]) == "2026")\nassert "data_ok" in bruto.columns, "Crie a coluna data_ok"\nassert bruto["data_ok"].notna().all(), "Ainda há datas que não foram convertidas"\nassert int(qtd_2026) == _e, f"qtd_2026 deveria ser {_e}"` },
    { id: "py26", titulo: "Padronizar categorias", enunciado: "Padronize a coluna <code>pagamento</code> (PIX, Pix, DINHEIRO…) com <code>.str.title()</code>, remova duplicatas e guarde em <code>contagem</code> o <code>value_counts()</code>.",
      inicial: `import pandas as pd\nbruto = pd.read_csv("vendas_bruto.csv").drop_duplicates(subset="id_venda")\nprint(bruto["pagamento"].unique())\n\ncontagem = None\n`,
      solucao: `import pandas as pd\nbruto = pd.read_csv("vendas_bruto.csv").drop_duplicates(subset="id_venda")\nbruto["pagamento"] = bruto["pagamento"].str.strip().str.title()\ncontagem = bruto["pagamento"].value_counts()\nprint(contagem)\n`,
      dica: "<code>\"DÉBITO\".title()</code> vira <code>\"Débito\"</code>.",
      teste: `_b = pd.read_csv("vendas_bruto.csv").drop_duplicates(subset="id_venda")\n_e = _b["pagamento"].str.strip().str.title().value_counts()\nassert set(contagem.index) == set(_e.index) and len(contagem) == 4, f"Deveriam sobrar 4 formas: {sorted(_e.index)}"\nassert all(int(contagem[k]) == int(_e[k]) for k in _e.index), "As contagens não batem"` },
    { id: "py27", titulo: "pivot_table: loja × categoria", enunciado: "Crie <code>tabela</code> com <code>pd.pivot_table</code>: nome da loja nas linhas, categoria nas colunas e soma de valor_total nos valores.",
      inicial: `${LER}produtos = pd.read_csv("produtos.csv")\nlojas = pd.read_csv("lojas.csv")\nbase = (df.merge(produtos, left_on="produto_id", right_on="id", suffixes=("", "_prod"))\n          .merge(lojas, left_on="loja_id", right_on="id", suffixes=("", "_loja")))\n# o nome do produto ficou em "nome" e o da loja em "nome_loja"\n\ntabela = None\nprint(tabela)\n`,
      solucao: `${LER}produtos = pd.read_csv("produtos.csv")\nlojas = pd.read_csv("lojas.csv")\nbase = (df.merge(produtos, left_on="produto_id", right_on="id", suffixes=("", "_prod"))\n          .merge(lojas, left_on="loja_id", right_on="id", suffixes=("", "_loja")))\ntabela = pd.pivot_table(base, index="nome_loja", columns="categoria", values="valor_total", aggfunc="sum")\nprint(tabela.round(2))\n`,
      dica: "<code>pd.pivot_table(base, index=..., columns=..., values=..., aggfunc=\"sum\")</code>",
      teste: `_v = pd.read_csv("vendas.csv"); _p = pd.read_csv("produtos.csv")\n_x = _v.merge(_p, left_on="produto_id", right_on="id")\n_e = _x[(_x["loja_id"] == 4) & (_x["categoria"] == "Eletrônicos")]["valor_total"].sum()\nassert tabela.shape == (6, 5), f"tabela deveria ter 6 lojas × 5 categorias, mas tem {tabela.shape}"\nassert abs(tabela.loc["Belford Roxo", "Eletrônicos"] - _e) < 0.01, "O valor de Belford Roxo × Eletrônicos não bate"` },
    { id: "py28", titulo: "pivot_table: mês × canal", enunciado: "Crie <code>mensal</code> com os meses (<code>AAAA-MM</code>) nas linhas, o canal nas colunas e a soma de valor_total, com 0 onde não houver venda.",
      inicial: `${LER}df["mes"] = df["data"].str[:7]\n\nmensal = None\nprint(mensal)\n`,
      solucao: `${LER}df["mes"] = df["data"].str[:7]\nmensal = pd.pivot_table(df, index="mes", columns="canal", values="valor_total", aggfunc="sum", fill_value=0)\nprint(mensal)\n`,
      dica: "<code>fill_value=0</code>",
      teste: `_d = pd.read_csv("vendas.csv")\n_e = _d[(_d["data"].str[:7] == "2025-11") & (_d["canal"] == "Online")]["valor_total"].sum()\nassert mensal.shape == (12, 2), f"mensal deveria ter 12 meses × 2 canais, mas tem {mensal.shape}"\nassert abs(mensal.loc["2025-11", "Online"] - _e) < 0.01, "O valor de nov/2025 Online não bate"` },
    { id: "py29", titulo: "Realizado × meta", enunciado: "Calcule o realizado por <code>loja_id</code> e <code>mes</code>, junte com <code>metas.csv</code> e guarde em <code>bateram</code> quantas combinações tiveram realizado ≥ meta.",
      inicial: `${LER}metas = pd.read_csv("metas.csv")\ndf["mes"] = df["data"].str[:7]\n\nbateram = None\nprint(bateram)\n`,
      solucao: `${LER}metas = pd.read_csv("metas.csv")\ndf["mes"] = df["data"].str[:7]\nreal = df.groupby(["loja_id", "mes"], as_index=False)["valor_total"].sum()\nm = metas.merge(real, on=["loja_id", "mes"], how="left")\nbateram = (m["valor_total"] >= m["meta"]).sum()\nprint(bateram)\n`,
      dica: "groupby com duas colunas e <code>as_index=False</code>, depois <code>merge(on=[\"loja_id\", \"mes\"])</code>.",
      teste: `_d = pd.read_csv("vendas.csv"); _m = pd.read_csv("metas.csv")\n_r = _d.assign(mes=_d["data"].str[:7]).groupby(["loja_id", "mes"])["valor_total"].sum()\n_e = sum(1 for _, x in _m.iterrows() if _r.get((x["loja_id"], x["mes"]), 0) >= x["meta"])\nassert int(bateram) == _e, f"bateram deveria ser {_e}"` },
    { id: "py30", titulo: "Ranking de lojas", enunciado: "Crie <code>ranking</code>: Series com a posição de cada <code>loja_id</code> pelo faturamento (1 = maior), usando <code>.rank()</code>.",
      inicial: `${LER}fat = df.groupby("loja_id")["valor_total"].sum()\n\nranking = None\nprint(ranking)\n`,
      solucao: `${LER}fat = df.groupby("loja_id")["valor_total"].sum()\nranking = fat.rank(ascending=False, method="min").astype(int)\nprint(ranking.sort_values())\n`,
      dica: "<code>fat.rank(ascending=False, method=\"min\")</code>",
      teste: `_f = pd.read_csv("vendas.csv").groupby("loja_id")["valor_total"].sum().sort_values(ascending=False)\nassert [int(ranking[k]) for k in _f.index] == list(range(1, 7)), "A posição 1 deve ser a loja que mais faturou, e assim por diante"` },
    { id: "py31", titulo: "Acumulado mensal", enunciado: "Crie <code>acumulado</code>: o faturamento acumulado mês a mês (Series com os meses em ordem).",
      inicial: `${LER}fat_mes = df.groupby(df["data"].str[:7])["valor_total"].sum()\n\nacumulado = None\nprint(acumulado)\n`,
      solucao: `${LER}fat_mes = df.groupby(df["data"].str[:7])["valor_total"].sum()\nacumulado = fat_mes.cumsum()\nprint(acumulado)\n`,
      dica: "<code>.cumsum()</code>",
      teste: `_d = pd.read_csv("vendas.csv")\n_e = _d.groupby(_d["data"].str[:7])["valor_total"].sum().cumsum()\nassert len(acumulado) == 12, "acumulado deve ter 12 meses"\nassert abs(acumulado.iloc[-1] - _d["valor_total"].sum()) < 0.01, "O último acumulado deve ser o faturamento total"\nassert all(abs(a - b) < 0.01 for a, b in zip(acumulado.values, _e.values)), "Os valores acumulados não batem"` },
    { id: "py32", titulo: "Variação mês a mês", enunciado: "Crie <code>variacao</code>: a variação % de cada mês contra o anterior (o primeiro fica NaN).",
      inicial: `${LER}fat_mes = df.groupby(df["data"].str[:7])["valor_total"].sum()\n\nvariacao = None\nprint(variacao.round(1))\n`,
      solucao: `${LER}fat_mes = df.groupby(df["data"].str[:7])["valor_total"].sum()\nvariacao = fat_mes.pct_change() * 100\nprint(variacao.round(1))\n`,
      dica: "<code>.pct_change() * 100</code>",
      teste: `import math\n_d = pd.read_csv("vendas.csv")\n_f = _d.groupby(_d["data"].str[:7])["valor_total"].sum()\nassert math.isnan(variacao.iloc[0]), "O primeiro mês deve ficar NaN"\nassert abs(variacao.loc["2025-12"] - (_f["2025-12"] / _f["2025-11"] - 1) * 100) < 0.01, "Use variação em %, ex.: 20.6 para 20,6%"` },
    { id: "py33", titulo: "Coorte: novos clientes por mês", enunciado: "Para cada cliente, ache o mês da primeira compra. Guarde em <code>novos</code> uma Series com quantos clientes começaram em cada mês (em ordem).",
      inicial: `${LER}df["mes"] = df["data"].str[:7]\n\nnovos = None\nprint(novos)\n`,
      solucao: `${LER}df["mes"] = df["data"].str[:7]\nprimeira = df.dropna(subset=["cliente_id"]).groupby("cliente_id")["mes"].min()\nnovos = primeira.value_counts().sort_index()\nprint(novos)\n`,
      dica: "<code>groupby(\"cliente_id\")[\"mes\"].min()</code> e depois <code>value_counts().sort_index()</code>.",
      teste: `_d = pd.read_csv("vendas.csv").dropna(subset=["cliente_id"])\n_e = _d.groupby("cliente_id")["data"].min().str[:7].value_counts().sort_index()\nassert list(novos.index) == list(_e.index), "Os meses de novos não batem"\nassert [int(x) for x in novos.values] == [int(x) for x in _e.values], "As quantidades por mês não batem"` },
    { id: "py34", titulo: "RFM por cliente", enunciado: "Crie <code>rfm</code> com uma linha por cliente e as colunas <code>recencia</code> (dias entre a última compra e 30/06/2026), <code>frequencia</code> (número de compras) e <code>valor</code> (total gasto). Guarde em <code>melhor</code> o cliente_id de maior valor.",
      inicial: `${LER}df = df.dropna(subset=["cliente_id"])\ndf["data"] = pd.to_datetime(df["data"])\nref = pd.Timestamp("2026-06-30")\n\nrfm = None\nmelhor = None\nprint(rfm.head())\n`,
      solucao: `${LER}df = df.dropna(subset=["cliente_id"])\ndf["data"] = pd.to_datetime(df["data"])\nref = pd.Timestamp("2026-06-30")\nrfm = df.groupby("cliente_id").agg(ultima=("data", "max"), frequencia=("id", "count"), valor=("valor_total", "sum"))\nrfm["recencia"] = (ref - rfm["ultima"]).dt.days\nmelhor = rfm["valor"].idxmax()\nprint(rfm.sort_values("valor", ascending=False).head())\n`,
      dica: "agg com <code>max</code> da data, <code>count</code> e <code>sum</code>; recência = <code>(ref - ultima).dt.days</code>.",
      teste: `_d = pd.read_csv("vendas.csv").dropna(subset=["cliente_id"])\n_g = _d.groupby("cliente_id")\n_v = _g["valor_total"].sum()\nassert {"recencia", "frequencia", "valor"} <= set(rfm.columns), "rfm precisa de recencia, frequencia e valor"\nassert len(rfm) == _d["cliente_id"].nunique(), "Uma linha por cliente"\nassert int(melhor) == int(_v.idxmax()), f"melhor deveria ser {int(_v.idxmax())}"\n_c = _v.idxmax()\nassert int(rfm.loc[_c, "frequencia"]) == len(_d[_d["cliente_id"] == _c]), "frequencia errada"\nassert int(rfm.loc[_c, "recencia"]) == (pd.Timestamp("2026-06-30") - pd.to_datetime(_d[_d["cliente_id"] == _c]["data"]).max()).days, "recencia errada"` },
    { id: "py35", titulo: "Curva ABC", enunciado: "Calcule o faturamento por produto, ordene do maior para o menor, calcule o % acumulado e classifique: <b>A</b> até 80%, <b>B</b> até 95%, <b>C</b> o resto. Guarde em <code>abc</code> (Series produto_id → classe) e em <code>qtd_A</code> quantos são A.",
      inicial: `${LER}\nabc = None\nqtd_A = None\nprint(abc)\n`,
      solucao: `${LER}fat = df.groupby("produto_id")["valor_total"].sum().sort_values(ascending=False)\nacum = fat.cumsum() / fat.sum() * 100\nabc = acum.apply(lambda p: "A" if p <= 80 else ("B" if p <= 95 else "C"))\nqtd_A = (abc == "A").sum()\nprint(abc)\n`,
      dica: "<code>cumsum() / sum() * 100</code> e um <code>apply</code> com if/else.",
      teste: `_f = pd.read_csv("vendas.csv").groupby("produto_id")["valor_total"].sum().sort_values(ascending=False)\n_a = _f.cumsum() / _f.sum() * 100\n_e = {int(k): ("A" if p <= 80 else "B" if p <= 95 else "C") for k, p in _a.items()}\nassert {int(k): v for k, v in abc.items()} == _e, "As classes não batem"\nassert int(qtd_A) == list(_e.values()).count("A"), "qtd_A errado"` },
    { id: "py36", titulo: "Gráfico de linha mensal", graficos: true, enunciado: "Faça um gráfico de linha do faturamento mensal com título, nome no eixo X e nome no eixo Y.",
      inicial: `${LER}import matplotlib.pyplot as plt\nfat_mes = df.groupby(df["data"].str[:7])["valor_total"].sum()\n\nfig, ax = plt.subplots(figsize=(9, 4))\n# ax.plot(...)\nplt.show()\n`,
      solucao: `${LER}import matplotlib.pyplot as plt\nfat_mes = df.groupby(df["data"].str[:7])["valor_total"].sum()\n\nfig, ax = plt.subplots(figsize=(9, 4))\nax.plot(fat_mes.index, fat_mes.values, marker="o")\nax.set_title("Faturamento mensal da rede")\nax.set_xlabel("Mês")\nax.set_ylabel("Faturamento (R$)")\nplt.xticks(rotation=45)\nplt.tight_layout()\nplt.show()\n`,
      dica: "<code>ax.plot(x, y)</code>, <code>ax.set_title</code>, <code>ax.set_xlabel</code>, <code>ax.set_ylabel</code>.",
      teste: `import matplotlib.pyplot as plt\n_ax = plt.gcf().axes[0] if plt.gcf().axes else None\nassert _ax is not None, "Crie o gráfico com plt.subplots()"\nassert len(_ax.get_lines()) >= 1, "Desenhe uma linha com ax.plot"\nassert len(_ax.get_lines()[0].get_xdata()) == 12, "A linha deve ter os 12 meses"\n_d = pd.read_csv("vendas.csv")\n_e = _d.groupby(_d["data"].str[:7])["valor_total"].sum().sort_index().tolist()\nassert all(abs(float(a) - b) < 0.01 for a, b in zip(_ax.get_lines()[0].get_ydata(), _e)), "Os valores da linha devem ser o faturamento de cada mês, em ordem"\nassert _ax.get_title(), "Coloque um título"\nassert _ax.get_xlabel() and _ax.get_ylabel(), "Dê nome aos dois eixos"` },
    { id: "py37", titulo: "Barras por loja", graficos: true, enunciado: "Faça um gráfico de <b>barras horizontais</b> com o faturamento por nome da loja, ordenado (a maior no topo), com título e eixo X nomeado.",
      inicial: `${LER}import matplotlib.pyplot as plt\nlojas = pd.read_csv("lojas.csv")\n\nfig, ax = plt.subplots(figsize=(8, 4))\n# ax.barh(...)\nplt.show()\n`,
      solucao: `${LER}import matplotlib.pyplot as plt\nlojas = pd.read_csv("lojas.csv")\nfat = df.merge(lojas, left_on="loja_id", right_on="id", suffixes=("", "_loja")).groupby("nome")["valor_total"].sum().sort_values()\n\nfig, ax = plt.subplots(figsize=(8, 4))\nax.barh(fat.index, fat.values, color="#3776ab")\nax.set_title("Faturamento por loja")\nax.set_xlabel("Faturamento (R$)")\nplt.tight_layout()\nplt.show()\n`,
      dica: "Ordene crescente (<code>sort_values()</code>): no barh a última barra fica no topo.",
      teste: `import matplotlib.pyplot as plt\n_ax = plt.gcf().axes[0] if plt.gcf().axes else None\nassert _ax is not None, "Crie o gráfico com plt.subplots()"\n_bars = [p for p in _ax.patches if p.get_width() > 0]\nassert len(_bars) == 6, f"Deveria haver 6 barras horizontais, há {len(_bars)}"\n_w = [b.get_width() for b in sorted(_bars, key=lambda b: b.get_y())]\nassert _w == sorted(_w), "Ordene para a maior barra ficar no topo"\n_f = pd.read_csv("vendas.csv").groupby("loja_id")["valor_total"].sum().sort_values().tolist()\nassert all(abs(a - b) < 0.01 for a, b in zip(_w, _f)), "O tamanho das barras deve ser o faturamento de cada loja"\nassert _ax.get_title() and _ax.get_xlabel(), "Coloque título e nome no eixo X"` },
    { id: "py38", titulo: "Histograma dos valores", graficos: true, enunciado: "Faça um histograma de <code>valor_total</code> com 20 faixas (bins), título e eixos nomeados. Olhe o formato: a maioria das vendas é pequena?",
      inicial: `${LER}import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots(figsize=(8, 4))\n# ax.hist(...)\nplt.show()\n`,
      solucao: `${LER}import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots(figsize=(8, 4))\nax.hist(df["valor_total"], bins=20, color="#e97627", edgecolor="white")\nax.set_title("Distribuição do valor das vendas")\nax.set_xlabel("Valor da venda (R$)")\nax.set_ylabel("Número de vendas")\nplt.show()\n`,
      dica: "<code>ax.hist(df[\"valor_total\"], bins=20)</code>",
      teste: `import matplotlib.pyplot as plt\n_ax = plt.gcf().axes[0] if plt.gcf().axes else None\nassert _ax is not None, "Crie o gráfico com plt.subplots()"\nassert len(_ax.patches) == 20, f"Use 20 bins (há {len(_ax.patches)} barras)"\nassert sum(p.get_height() for p in _ax.patches) == len(pd.read_csv("vendas.csv")), "O histograma deve usar todas as vendas"\nassert _ax.get_title() and _ax.get_xlabel() and _ax.get_ylabel(), "Coloque título e nome nos eixos"` },
    { id: "py39", titulo: "Correlação", enunciado: "Calcule em <code>corr</code> a correlação entre <code>desconto</code> e <code>quantidade</code>. Escreva num <code>print</code> se ela é fraca, moderada ou forte.",
      inicial: `${LER}\ncorr = None\nprint(round(corr, 3))\n`,
      solucao: `${LER}corr = df["desconto"].corr(df["quantidade"])\nprint(round(corr, 3))\nprint("Correlação fraca: dar desconto quase não muda a quantidade por venda.")\n`,
      dica: "<code>df[\"a\"].corr(df[\"b\"])</code>. Em módulo: abaixo de 0,3 é fraca, de 0,3 a 0,7 é moderada, acima de 0,7 é forte.",
      teste: `_d = pd.read_csv("vendas.csv")\nassert abs(corr - _d["desconto"].corr(_d["quantidade"])) < 1e-6, "corr errada"\n_r = abs(_d["desconto"].corr(_d["quantidade"]))\n_c = "fraca" if _r < 0.3 else ("moderada" if _r < 0.7 else "forte")\n_s = __saida__.lower()\nassert _c in _s, f"Pelo valor da correlação, ela é {_c}: escreva isso no print"\nassert not any(w in _s for w in ("fraca", "moderada", "forte") if w != _c), "O print cita uma classificação que não combina com o valor"` },
    { id: "py40", titulo: "Loja × online: ticket médio", enunciado: "Compare o ticket médio do canal <b>Online</b> com o do canal <b>Loja</b>. Guarde em <code>diff_pct</code> quanto o online é maior ou menor, em % (online ÷ loja − 1, × 100).",
      inicial: `${LER}\ndiff_pct = None\nprint(round(diff_pct, 1))\n`,
      solucao: `${LER}ticket = df.groupby("canal")["valor_total"].mean()\ndiff_pct = (ticket["Online"] / ticket["Loja"] - 1) * 100\nprint(ticket.round(2))\nprint(round(diff_pct, 1))\n`,
      dica: "groupby por canal com <code>mean()</code>.",
      teste: `_t = pd.read_csv("vendas.csv").groupby("canal")["valor_total"].mean()\n_e = (_t["Online"] / _t["Loja"] - 1) * 100\nassert abs(diff_pct - _e) < 0.01, f"diff_pct deveria ser {_e:.2f}"` },
    { id: "py41", titulo: "Projeto final: relatório por loja", projeto: true, enunciado: "Escreva a função <code>relatorio(df, produtos, lojas)</code> que devolve um DataFrame com o <b>nome da loja como índice</b> e as colunas <code>faturamento</code>, <code>lucro</code>, <code>margem_pct</code> e <code>ticket</code>, ordenado pelo faturamento (maior primeiro). Guarde o resultado em <code>rel</code>.",
      inicial: `import pandas as pd\ndf = pd.read_csv("vendas.csv")\nprodutos = pd.read_csv("produtos.csv")\nlojas = pd.read_csv("lojas.csv")\n\ndef relatorio(df, produtos, lojas):\n    # seu código aqui\n    pass\n\nrel = relatorio(df, produtos, lojas)\nprint(rel)\n`,
      solucao: `import pandas as pd\ndf = pd.read_csv("vendas.csv")\nprodutos = pd.read_csv("produtos.csv")\nlojas = pd.read_csv("lojas.csv")\n\ndef relatorio(df, produtos, lojas):\n    b = (df.merge(produtos, left_on="produto_id", right_on="id", suffixes=("", "_prod"))\n           .merge(lojas, left_on="loja_id", right_on="id", suffixes=("", "_loja")))\n    b["lucro"] = b["valor_total"] - b["quantidade"] * b["custo"]\n    r = b.groupby("nome_loja").agg(faturamento=("valor_total", "sum"), lucro=("lucro", "sum"), ticket=("valor_total", "mean"))\n    r["margem_pct"] = r["lucro"] / r["faturamento"] * 100\n    return r[["faturamento", "lucro", "margem_pct", "ticket"]].sort_values("faturamento", ascending=False).round(2)\n\nrel = relatorio(df, produtos, lojas)\nprint(rel)\n`,
      dica: "Dois merges (produtos e lojas), coluna lucro, groupby pelo nome da loja com agg, margem depois do groupby.",
      teste: `_d = pd.read_csv("vendas.csv").merge(pd.read_csv("produtos.csv"), left_on="produto_id", right_on="id").merge(pd.read_csv("lojas.csv"), left_on="loja_id", right_on="id", suffixes=("_p", "_l"))\n_d["lucro"] = _d["valor_total"] - _d["quantidade"] * _d["custo"]\n_g = _d.groupby("nome_l").agg(f=("valor_total", "sum"), l=("lucro", "sum"), t=("valor_total", "mean")).sort_values("f", ascending=False)\nassert rel is not None, "A função precisa devolver o DataFrame (return)"\nassert {"faturamento", "lucro", "margem_pct", "ticket"} <= set(rel.columns), "Faltam colunas"\nassert list(rel.index) == list(_g.index), f"O índice deveria ser {list(_g.index)} nessa ordem"\nfor _n, _x in _g.iterrows():\n    assert abs(rel.loc[_n, "faturamento"] - _x["f"]) < 0.011, f"faturamento de {_n} errado"\n    assert abs(rel.loc[_n, "lucro"] - _x["l"]) < 0.011, f"lucro de {_n} errado"\n    assert abs(rel.loc[_n, "margem_pct"] - _x["l"] / _x["f"] * 100) < 0.011, f"margem_pct de {_n} errada"\n    assert abs(rel.loc[_n, "ticket"] - _x["t"]) < 0.011, f"ticket de {_n} errado"` }
  ]
};
