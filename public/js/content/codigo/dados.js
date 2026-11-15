// Exercícios de código da trilha de Ciência de Dados (completar e criar do zero), por tópico.
// Os exercícios com gráfico usam graficos: true (o Matplotlib desenha embaixo da saída).
const c = String.raw;
const G = { graficos: true };

const comp = (titulo, enunciado, dica, inicial, solucao, teste, extra = {}) =>
  ({ tipo: "completar", titulo, enunciado, dica, lang: "python", inicial, solucao, teste, ...extra });
const criar = (titulo, enunciado, dica, inicial, solucao, teste, extra = {}) =>
  ({ tipo: "criar", titulo, enunciado, dica, lang: "python", inicial, solucao, teste, ...extra });

const LACUNAS = "Clique em cada retângulo e escreva o que falta.";

export default {
  /* ======================= Iniciante ======================= */
  p1: [
    comp("Total de pães da semana", `A padaria anotou os pães vendidos em cada dia. ${LACUNAS} O programa deve guardar o total em <code>total</code>.`, `A função que soma uma lista é <code>sum</code>.`,
      c`paes = [120, 110, 115, 130, 160, 240]
total = ____(paes)
print("Total:", total)`, c`paes = [120, 110, 115, 130, 160, 240]
total = sum(paes)
print("Total:", total)`, c`
assert total == 875, f"total deveria ser 875, mas é {total}"`),
    comp("O melhor dia", `${LACUNAS} Descubra o <b>maior</b> número de pães vendidos num dia e guarde em <code>maior</code>.`, `<code>max(lista)</code> devolve o maior item.`,
      c`paes = [120, 110, 115, 130, 160, 240]
maior = ____(paes)
print("Maior venda:", maior)`, c`paes = [120, 110, 115, 130, 160, 240]
maior = max(paes)
print("Maior venda:", maior)`, c`
assert maior == 240, f"maior deveria ser 240, mas é {maior}"`),
    comp("Que dia foi?", `As listas <code>dias</code> e <code>paes</code> estão na mesma ordem. ${LACUNAS} O programa deve achar o <b>dia</b> com mais vendas.`, `<code>paes.index(valor)</code> devolve a posição do valor; use essa posição na lista <code>dias</code>.`,
      c`dias = ["seg", "ter", "qua", "qui", "sex", "sáb"]
paes = [120, 110, 115, 130, 160, 240]
posicao = paes.____(max(paes))
melhor_dia = dias[____]
print(melhor_dia)`, c`dias = ["seg", "ter", "qua", "qui", "sex", "sáb"]
paes = [120, 110, 115, 130, 160, 240]
posicao = paes.index(max(paes))
melhor_dia = dias[posicao]
print(melhor_dia)`, c`
assert posicao == 5, f"posicao deveria ser 5, mas é {posicao}"
assert melhor_dia == "sáb", f"melhor_dia deveria ser 'sáb', mas é {melhor_dia!r}"`),
    criar("Resumo da semana", `Crie a função <code>resumo(vendas)</code> que recebe uma lista de números e devolve uma tupla <code>(total, maior, menor)</code>. Ex.: <code>resumo([3, 9, 5])</code> → <code>(17, 9, 3)</code>.`, `Use <code>sum</code>, <code>max</code> e <code>min</code> e devolva os três separados por vírgula.`,
      c`def resumo(vendas):
    # devolva (total, maior, menor)
    pass
`, c`def resumo(vendas):
    return sum(vendas), max(vendas), min(vendas)`, c`
assert resumo([3, 9, 5]) == (17, 9, 3), f"resumo([3, 9, 5]) deveria ser (17, 9, 3), deu {resumo([3, 9, 5])}"
assert resumo([120, 110, 240]) == (470, 240, 110), "Confira com outra lista"`),
    criar("Pergunta respondida", `Crie a função <code>dia_campeao(dias, valores)</code> que devolve o nome do dia com o maior valor. Ex.: <code>dia_campeao(["seg", "ter"], [5, 8])</code> → <code>"ter"</code>.`, `Ache a posição do maior valor com <code>valores.index(max(valores))</code>.`,
      c`def dia_campeao(dias, valores):
    pass
`, c`def dia_campeao(dias, valores):
    return dias[valores.index(max(valores))]`, c`
assert dia_campeao(["seg", "ter"], [5, 8]) == "ter", "Esperava 'ter'"
assert dia_campeao(["jan", "fev", "mar"], [30, 10, 20]) == "jan", "Esperava 'jan'"`)
  ],
  p2: [
    comp("Uma linha da tabela", `Cada venda é um dicionário. ${LACUNAS} Pegue o <b>cliente</b> e o <b>valor</b> da primeira venda.`, `A primeira linha tem índice 0; as colunas são as chaves do dicionário.`,
      c`vendas = [
    {"cliente": "Ana", "cidade": "Recife", "valor": 150.0},
    {"cliente": "Bruno", "cidade": "São Paulo", "valor": 320.5},
]
cliente = vendas[____]["cliente"]
valor = vendas[0][____]
print(cliente, valor)`, c`vendas = [
    {"cliente": "Ana", "cidade": "Recife", "valor": 150.0},
    {"cliente": "Bruno", "cidade": "São Paulo", "valor": 320.5},
]
cliente = vendas[0]["cliente"]
valor = vendas[0]["valor"]
print(cliente, valor)`, c`
assert cliente == "Ana" and valor == 150.0, f"Esperava Ana e 150.0, veio {cliente!r} e {valor!r}"`),
    comp("Quantas linhas?", `${LACUNAS} Guarde em <code>quantidade</code> quantas vendas a tabela tem.`, `A função que conta itens de uma lista é <code>len</code>.`,
      c`vendas = [{"cliente": "Ana"}, {"cliente": "Bruno"}, {"cliente": "Carla"}]
quantidade = ____(vendas)
print(quantidade, "vendas")`, c`vendas = [{"cliente": "Ana"}, {"cliente": "Bruno"}, {"cliente": "Carla"}]
quantidade = len(vendas)
print(quantidade, "vendas")`, c`
assert quantidade == 3, f"quantidade deveria ser 3, mas é {quantidade}"`),
    comp("Contando por cidade", `${LACUNAS} O laço deve contar quantas vendas são de <code>"Recife"</code>.`, `Compare a coluna cidade de cada linha com "Recife" e some 1 no contador.`,
      c`vendas = [
    {"cliente": "Ana", "cidade": "Recife"},
    {"cliente": "Bruno", "cidade": "São Paulo"},
    {"cliente": "Carla", "cidade": "Recife"},
]
de_recife = 0
for v in ____:
    if v["cidade"] == ____:
        de_recife += 1
print(de_recife)`, c`vendas = [
    {"cliente": "Ana", "cidade": "Recife"},
    {"cliente": "Bruno", "cidade": "São Paulo"},
    {"cliente": "Carla", "cidade": "Recife"},
]
de_recife = 0
for v in vendas:
    if v["cidade"] == "Recife":
        de_recife += 1
print(de_recife)`, c`
assert de_recife == 2, f"de_recife deveria ser 2, mas é {de_recife}"`),
    criar("Lista de nomes", `Crie a função <code>nomes(vendas)</code> que recebe a lista de dicionários e devolve uma lista só com os valores da coluna <code>"cliente"</code>, na mesma ordem.`, `Use uma compreensão: <code>[v["cliente"] for v in vendas]</code>.`,
      c`def nomes(vendas):
    pass
`, c`def nomes(vendas):
    return [v["cliente"] for v in vendas]`, c`
t = [{"cliente": "Ana", "valor": 1}, {"cliente": "Bia", "valor": 2}]
assert nomes(t) == ["Ana", "Bia"], f"Deu {nomes(t)}"
assert nomes([]) == [], "Tabela vazia: lista vazia"`),
    criar("Contagem por categoria", `Crie <code>contar_por(vendas, coluna)</code> que devolve um dicionário com quantas linhas há para cada valor da coluna. Ex.: com a coluna <code>"cidade"</code> → <code>{"Recife": 2, "São Paulo": 1}</code>.`, `Para cada linha: <code>chave = v[coluna]</code> e <code>contagem[chave] = contagem.get(chave, 0) + 1</code>.`,
      c`def contar_por(vendas, coluna):
    pass
`, c`def contar_por(vendas, coluna):
    contagem = {}
    for v in vendas:
        chave = v[coluna]
        contagem[chave] = contagem.get(chave, 0) + 1
    return contagem`, c`
t = [{"cidade": "Recife", "uf": "PE"}, {"cidade": "São Paulo", "uf": "SP"}, {"cidade": "Recife", "uf": "PE"}]
assert contar_por(t, "cidade") == {"Recife": 2, "São Paulo": 1}, f"Deu {contar_por(t, 'cidade')}"
assert contar_por(t, "uf") == {"PE": 2, "SP": 1}, "Deve funcionar com qualquer coluna"`)
  ],
  p3: [
    comp("Média dos gastos", `${LACUNAS} Calcule a <b>média</b> dos gastos (total ÷ quantidade).`, `<code>sum(gastos) / len(gastos)</code>.`,
      c`gastos = [35.0, 12.5, 80.0, 22.5, 50.0]
media = ____(gastos) / ____(gastos)
print(media)`, c`gastos = [35.0, 12.5, 80.0, 22.5, 50.0]
media = sum(gastos) / len(gastos)
print(media)`, c`
assert media == 40.0, f"media deveria ser 40.0, mas é {media}"`),
    comp("Ticket médio arredondado", `O ticket médio é a média por venda. ${LACUNAS} Arredonde para <b>2 casas</b>.`, `<code>round(valor, 2)</code>.`,
      c`vendas = [150.0, 320.5, 89.9]
ticket = ____(sum(vendas) / len(vendas), ____)
print(ticket)`, c`vendas = [150.0, 320.5, 89.9]
ticket = round(sum(vendas) / len(vendas), 2)
print(ticket)`, c`
assert ticket == 186.8, f"ticket deveria ser 186.8, mas é {ticket}"`),
    comp("Gastos acima de 30", `${LACUNAS} A compreensão deve guardar só os gastos <b>maiores que 30</b>.`, `<code>[g for g in gastos if g &gt; 30]</code>.`,
      c`gastos = [35.0, 12.5, 80.0, 22.5, 50.0]
caros = [g for g in gastos ____ g > 30]
print(len(caros), caros)`, c`gastos = [35.0, 12.5, 80.0, 22.5, 50.0]
caros = [g for g in gastos if g > 30]
print(len(caros), caros)`, c`
assert caros == [35.0, 80.0, 50.0], f"caros deveria ser [35.0, 80.0, 50.0], mas é {caros}"`),
    criar("Média de uma turma", `Crie <code>media(notas)</code> que devolve a média arredondada com 1 casa. Se a lista estiver vazia, devolva <code>0</code> (para não dividir por zero).`, `Teste <code>if not notas: return 0</code> antes da conta.`,
      c`def media(notas):
    pass
`, c`def media(notas):
    if not notas:
        return 0
    return round(sum(notas) / len(notas), 1)`, c`
assert media([7, 8, 9]) == 8.0, "media([7, 8, 9]) = 8.0"
assert media([6.5, 7.25]) == 6.9, f"media([6.5, 7.25]) deveria ser 6.9, deu {media([6.5, 7.25])}"
assert media([]) == 0, "Lista vazia: 0"`),
    criar("Acima da média", `Crie <code>acima_da_media(valores)</code> que devolve a lista dos valores <b>maiores</b> que a média da própria lista.`, `Calcule a média primeiro e depois filtre.`,
      c`def acima_da_media(valores):
    pass
`, c`def acima_da_media(valores):
    media = sum(valores) / len(valores)
    return [v for v in valores if v > media]`, c`
assert acima_da_media([10, 20, 30, 40]) == [30, 40], f"Deu {acima_da_media([10, 20, 30, 40])}"
assert acima_da_media([5, 5, 5]) == [], "Todos iguais à média: lista vazia"`)
  ],
  p4: [
    comp("Barras da padaria", `${LACUNAS} Desenhe um gráfico de <b>barras</b> com os dias e os pães vendidos.`, `<code>plt.bar(rótulos, valores)</code>.`,
      c`import matplotlib.pyplot as plt
dias = ["seg", "ter", "qua"]
paes = [120, 110, 240]
plt.____(dias, ____)
plt.show()`, c`import matplotlib.pyplot as plt
dias = ["seg", "ter", "qua"]
paes = [120, 110, 240]
plt.bar(dias, paes)
plt.show()`, c`
import matplotlib.pyplot as _p
ax = _p.gcf().axes[0]
assert [round(b.get_height()) for b in ax.patches] == [120, 110, 240], "Desenhe uma barra para cada dia com os pães vendidos"`, G),
    comp("Título e eixo", `${LACUNAS} Coloque o título <code>"Pães por dia"</code> e o nome do eixo Y <code>"pães"</code>.`, `<code>plt.title(...)</code> e <code>plt.ylabel(...)</code>.`,
      c`import matplotlib.pyplot as plt
plt.bar(["seg", "sáb"], [120, 240])
plt.____("Pães por dia")
plt.____("pães")
plt.show()`, c`import matplotlib.pyplot as plt
plt.bar(["seg", "sáb"], [120, 240])
plt.title("Pães por dia")
plt.ylabel("pães")
plt.show()`, c`
import matplotlib.pyplot as _p
ax = _p.gcf().axes[0]
assert ax.get_title() == "Pães por dia", f"Título: {ax.get_title()!r}"
assert ax.get_ylabel() == "pães", f"Eixo Y: {ax.get_ylabel()!r}"`, G),
    comp("Linha dos clientes", `${LACUNAS} Desenhe uma <b>linha</b> com os clientes por mês, com bolinhas nos pontos (<code>marker="o"</code>).`, `<code>plt.plot(x, y, marker="o")</code>.`,
      c`import matplotlib.pyplot as plt
meses = ["jan", "fev", "mar", "abr"]
clientes = [50, 65, 80, 110]
plt.____(meses, clientes, marker=____)
plt.show()`, c`import matplotlib.pyplot as plt
meses = ["jan", "fev", "mar", "abr"]
clientes = [50, 65, 80, 110]
plt.plot(meses, clientes, marker="o")
plt.show()`, c`
import matplotlib.pyplot as _p
ax = _p.gcf().axes[0]
assert len(ax.lines) == 1 and list(ax.lines[0].get_ydata()) == [50, 65, 80, 110], "Desenhe a linha dos clientes"
assert ax.lines[0].get_marker() == "o", "Use marker='o'"`, G),
    criar("Gastos do mês em barras", `Desenhe um gráfico de barras com as categorias <code>["Aluguel", "Mercado", "Lazer"]</code> e os valores <code>[1500, 600, 300]</code>, com o título <code>"Gastos do mês"</code>.`, `<code>plt.bar</code> + <code>plt.title</code> + <code>plt.show()</code>.`,
      c`import matplotlib.pyplot as plt
`, c`import matplotlib.pyplot as plt
plt.bar(["Aluguel", "Mercado", "Lazer"], [1500, 600, 300])
plt.title("Gastos do mês")
plt.show()`, c`
import matplotlib.pyplot as _p
ax = _p.gcf().axes[0]
assert [round(b.get_height()) for b in ax.patches] == [1500, 600, 300], "Confira as 3 barras"
assert ax.get_title() == "Gastos do mês", "Coloque o título 'Gastos do mês'"`, G),
    criar("Evolução das vendas", `Desenhe uma <b>linha</b> com os meses <code>["jan", "fev", "mar"]</code> e as vendas <code>[10, 14, 19]</code>, com rótulos de eixo <code>"mês"</code> (X) e <code>"vendas"</code> (Y).`, `<code>plt.plot</code>, <code>plt.xlabel</code> e <code>plt.ylabel</code>.`,
      c`import matplotlib.pyplot as plt
`, c`import matplotlib.pyplot as plt
plt.plot(["jan", "fev", "mar"], [10, 14, 19])
plt.xlabel("mês")
plt.ylabel("vendas")
plt.show()`, c`
import matplotlib.pyplot as _p
ax = _p.gcf().axes[0]
assert len(ax.lines) == 1 and list(ax.lines[0].get_ydata()) == [10, 14, 19], "Desenhe uma linha com as vendas"
assert ax.get_xlabel() == "mês" and ax.get_ylabel() == "vendas", "Rotule os eixos"`, G)
  ],

  /* ======================= Básico ======================= */
  b1: [
    comp("Primeiro array", `${LACUNAS} Crie um array NumPy com os tempos de estudo e calcule a média.`, `<code>np.array(lista)</code> e o método <code>.mean()</code>.`,
      c`import numpy as np
minutos = np.____([30, 45, 20, 60, 40])
media = minutos.____()
print(media)`, c`import numpy as np
minutos = np.array([30, 45, 20, 60, 40])
media = minutos.mean()
print(media)`, c`
import numpy as np
assert isinstance(minutos, np.ndarray), "minutos deveria ser um array NumPy"
assert media == 39.0, f"media deveria ser 39.0, mas é {media}"`),
    comp("Reajuste de preços", `${LACUNAS} Aumente <b>todos</b> os preços em 10% de uma vez (vetorização).`, `Multiplique o array por 1.1.`,
      c`import numpy as np
precos = np.array([10.0, 25.0, 40.0])
novos = precos ____ 1.1
print(novos.round(2))`, c`import numpy as np
precos = np.array([10.0, 25.0, 40.0])
novos = precos * 1.1
print(novos.round(2))`, c`
import numpy as np
assert np.allclose(novos, [11.0, 27.5, 44.0]), f"novos deveria ser [11, 27.5, 44], mas é {novos}"`),
    comp("Máscara: dias produtivos", `${LACUNAS} Selecione os dias com <b>40 minutos ou mais</b> de estudo.`, `Use a comparação <code>minutos &gt;= 40</code> dentro dos colchetes.`,
      c`import numpy as np
minutos = np.array([30, 45, 20, 60, 40])
produtivos = minutos[minutos ____ 40]
print(produtivos)`, c`import numpy as np
minutos = np.array([30, 45, 20, 60, 40])
produtivos = minutos[minutos >= 40]
print(produtivos)`, c`
import numpy as np
assert np.array_equal(produtivos, [45, 60, 40]), f"Esperava [45, 60, 40], veio {produtivos}"`),
    criar("Entregas atrasadas", `Crie <code>pct_atrasos(tempos, limite)</code> que recebe uma lista de tempos de entrega e devolve a <b>porcentagem</b> (0 a 100) de entregas acima do limite, usando NumPy. Ex.: <code>pct_atrasos([30, 70, 50, 90], 60)</code> → 50.0.`, `<code>(np.array(tempos) &gt; limite).mean() * 100</code>: a média de True/False é a proporção de True.`,
      c`import numpy as np

def pct_atrasos(tempos, limite):
    pass
`, c`import numpy as np

def pct_atrasos(tempos, limite):
    return float((np.array(tempos) > limite).mean() * 100)`, c`
assert pct_atrasos([30, 70, 50, 90], 60) == 50.0, f"Deu {pct_atrasos([30, 70, 50, 90], 60)}"
assert pct_atrasos([10, 20], 60) == 0.0, "Nenhum atraso: 0"`),
    criar("Notas da turma (tabela 2D)", `Cada linha de <code>notas</code> é um aluno e cada coluna, uma prova. Crie <code>medias_por_aluno(notas)</code> que devolve um array com a média de cada aluno (média por <b>linha</b>).`, `<code>np.array(notas).mean(axis=1)</code>: <code>axis=1</code> calcula ao longo das colunas de cada linha.`,
      c`import numpy as np

def medias_por_aluno(notas):
    pass
`, c`import numpy as np

def medias_por_aluno(notas):
    return np.array(notas).mean(axis=1)`, c`
import numpy as np
r = medias_por_aluno([[7, 8, 9], [5, 6, 10]])
assert np.allclose(r, [8, 7]), f"Esperava [8, 7], veio {r}"`)
  ],
  b2: [
    comp("Inspecionando a tabela", `${LACUNAS} Mostre as primeiras linhas e guarde o tamanho da tabela (linhas, colunas) em <code>tamanho</code>.`, `<code>df.head()</code> e o atributo <code>df.shape</code>.`,
      c`import pandas as pd
df = pd.DataFrame({"cliente": ["Ana", "Bruno", "Carla"], "valor": [150.0, 320.5, 89.9]})
print(df.____())
tamanho = df.____
print(tamanho)`, c`import pandas as pd
df = pd.DataFrame({"cliente": ["Ana", "Bruno", "Carla"], "valor": [150.0, 320.5, 89.9]})
print(df.head())
tamanho = df.shape
print(tamanho)`, c`
assert tamanho == (3, 2), f"tamanho deveria ser (3, 2), mas é {tamanho}"`),
    comp("Filtrando por cidade", `${LACUNAS} Guarde em <code>recife</code> só as vendas da cidade <code>"Recife"</code>.`, `<code>df[df["cidade"] == "Recife"]</code>.`,
      c`import pandas as pd
df = pd.DataFrame({
    "cliente": ["Ana", "Bruno", "Carla"],
    "cidade": ["Recife", "São Paulo", "Recife"],
    "valor": [150.0, 320.5, 89.9],
})
recife = df[df[____] == ____]
print(recife)`, c`import pandas as pd
df = pd.DataFrame({
    "cliente": ["Ana", "Bruno", "Carla"],
    "cidade": ["Recife", "São Paulo", "Recife"],
    "valor": [150.0, 320.5, 89.9],
})
recife = df[df["cidade"] == "Recife"]
print(recife)`, c`
assert list(recife["cliente"]) == ["Ana", "Carla"], f"Esperava Ana e Carla, veio {list(recife['cliente'])}"`),
    comp("Nova coluna e ordenação", `${LACUNAS} Crie a coluna <code>total</code> (= <code>qtd * preco</code>) e ordene do maior total para o menor.`, `Multiplique as colunas e use <code>sort_values("total", ascending=False)</code>.`,
      c`import pandas as pd
df = pd.DataFrame({"produto": ["café", "pão", "queijo"], "qtd": [2, 10, 1], "preco": [12.0, 0.5, 28.0]})
df["total"] = df["qtd"] ____ df["preco"]
ordenado = df.sort_values("total", ascending=____)
print(ordenado)`, c`import pandas as pd
df = pd.DataFrame({"produto": ["café", "pão", "queijo"], "qtd": [2, 10, 1], "preco": [12.0, 0.5, 28.0]})
df["total"] = df["qtd"] * df["preco"]
ordenado = df.sort_values("total", ascending=False)
print(ordenado)`, c`
assert list(df["total"]) == [24.0, 5.0, 28.0], f"total ficou {list(df['total'])}"
assert list(ordenado["produto"]) == ["queijo", "café", "pão"], f"Ordem: {list(ordenado['produto'])}"`),
    criar("Lendo o CSV de vendas", `O arquivo <code>clientes.csv</code> já está disponível. Leia-o com <code>pd.read_csv</code> em <code>df</code> e guarde em <code>de_sp</code> os <b>nomes</b> (coluna <code>nome</code>) dos clientes com <code>uf</code> igual a <code>"SP"</code>, como lista.`, `<code>df.loc[df["uf"] == "SP", "nome"].tolist()</code>.`,
      c`import pandas as pd
`, c`import pandas as pd
df = pd.read_csv("clientes.csv")
de_sp = df.loc[df["uf"] == "SP", "nome"].tolist()
print(de_sp)`, c`
assert len(df) == 5, "Leia o arquivo clientes.csv inteiro (5 linhas)"
assert de_sp == ["Bruno Lima", "Eva Rocha"], f"de_sp deveria ser ['Bruno Lima', 'Eva Rocha'], veio {de_sp}"`, { padroes: [[/read_csv\s*\(\s*["']clientes\.csv["']/, "Leia o arquivo com pd.read_csv(\"clientes.csv\")."]] }),
    criar("Top 3 vendas", `Crie <code>top3(df)</code> que recebe um DataFrame com as colunas <code>cliente</code> e <code>valor</code> e devolve a lista com os <b>clientes</b> das 3 maiores vendas, da maior para a menor.`, `<code>df.sort_values("valor", ascending=False).head(3)["cliente"].tolist()</code>.`,
      c`import pandas as pd

def top3(df):
    pass
`, c`import pandas as pd

def top3(df):
    return df.sort_values("valor", ascending=False).head(3)["cliente"].tolist()`, c`
d = pd.DataFrame({"cliente": ["A", "B", "C", "D"], "valor": [10, 40, 30, 20]})
assert top3(d) == ["B", "C", "D"], f"Deu {top3(d)}"
assert len(d) == 4, "Não altere o DataFrame original"`)
  ],
  b3: [
    comp("Contando os problemas", `${LACUNAS} Conte os vazios de cada coluna e quantos <code>id</code> estão repetidos.`, `<code>isna().sum()</code> e <code>duplicated(subset="id").sum()</code>.`,
      c`import pandas as pd
df = pd.DataFrame({"id": [1, 2, 2, 3], "valor": [10.0, None, None, 30.0]})
vazios = df.____().sum()
repetidos = df.____(subset="id").sum()
print(vazios, repetidos)`, c`import pandas as pd
df = pd.DataFrame({"id": [1, 2, 2, 3], "valor": [10.0, None, None, 30.0]})
vazios = df.isna().sum()
repetidos = df.duplicated(subset="id").sum()
print(vazios, repetidos)`, c`
assert vazios["valor"] == 2 and vazios["id"] == 0, f"vazios: {dict(vazios)}"
assert repetidos == 1, f"repetidos deveria ser 1, mas é {repetidos}"`),
    comp("Removendo duplicados e vazios", `${LACUNAS} Remova os <code>id</code> repetidos e depois as linhas sem <code>valor</code>. Devem sobrar 2 linhas.`, `<code>drop_duplicates(subset="id")</code> e <code>dropna(subset=["valor"])</code>.`,
      c`import pandas as pd
df = pd.DataFrame({"id": [1, 2, 2, 3], "valor": [10.0, 20.0, 20.0, None]})
limpo = df.____(subset="id").____(subset=["valor"])
print(limpo)`, c`import pandas as pd
df = pd.DataFrame({"id": [1, 2, 2, 3], "valor": [10.0, 20.0, 20.0, None]})
limpo = df.drop_duplicates(subset="id").dropna(subset=["valor"])
print(limpo)`, c`
assert list(limpo["id"]) == [1, 2], f"Deveriam sobrar os ids 1 e 2, sobrou {list(limpo['id'])}"`),
    comp("Padronizando textos", `${LACUNAS} Tire os espaços das pontas e deixe a primeira letra de cada palavra maiúscula na coluna <code>cidade</code>.`, `<code>.str.strip()</code> e <code>.str.title()</code>.`,
      c`import pandas as pd
df = pd.DataFrame({"cidade": ["  recife", "SÃO PAULO ", "Recife"]})
df["cidade"] = df["cidade"].str.____().str.____()
print(df["cidade"].value_counts())`, c`import pandas as pd
df = pd.DataFrame({"cidade": ["  recife", "SÃO PAULO ", "Recife"]})
df["cidade"] = df["cidade"].str.strip().str.title()
print(df["cidade"].value_counts())`, c`
assert list(df["cidade"]) == ["Recife", "São Paulo", "Recife"], f"cidade ficou {list(df['cidade'])}"`),
    criar("Convertendo valores com vírgula", `Crie <code>para_numero(serie)</code> que recebe uma Series de textos como <code>"320,50"</code>, <code>"150.00"</code> e <code>"abc"</code> e devolve uma Series numérica: vírgula vira ponto e o que não for número vira vazio (NaN).`, `<code>pd.to_numeric(serie.str.replace(",", "."), errors="coerce")</code>.`,
      c`import pandas as pd

def para_numero(serie):
    pass
`, c`import pandas as pd

def para_numero(serie):
    return pd.to_numeric(serie.str.replace(",", "."), errors="coerce")`, c`
r = para_numero(pd.Series(["320,50", "150.00", "abc"]))
assert r.iloc[0] == 320.5 and r.iloc[1] == 150.0, f"Deu {list(r)}"
assert pd.isna(r.iloc[2]), "'abc' deveria virar NaN"`),
    criar("Limpando o vendas.csv", `O arquivo <code>vendas.csv</code> tem problemas reais (valor <code>"abc"</code>, valor com vírgula). Leia-o em <code>df</code>, converta a coluna <code>valor</code> para número (vírgula → ponto, inválidos → NaN), remova as linhas sem valor e guarde em <code>total_pago</code> a soma dos valores com <code>status</code> igual a <code>"pago"</code>, arredondada com 2 casas.`, `Converta com <code>pd.to_numeric(df["valor"].astype(str).str.replace(",", "."), errors="coerce")</code>, depois <code>dropna</code> e filtre o status.`,
      c`import pandas as pd
`, c`import pandas as pd
df = pd.read_csv("vendas.csv")
df["valor"] = pd.to_numeric(df["valor"].astype(str).str.replace(",", "."), errors="coerce")
df = df.dropna(subset=["valor"])
total_pago = round(df.loc[df["status"] == "pago", "valor"].sum(), 2)
print(total_pago)`, c`
assert len(df) == 8, f"Depois da limpeza deveriam sobrar 8 linhas, sobraram {len(df)}"
assert total_pago == 3190.4, f"total_pago deveria ser 3190.4, mas é {total_pago}"`)
  ],

  /* ======================= Intermediário ======================= */
  i1: [
    comp("Total por estado", `${LACUNAS} Some o <code>valor</code> por <code>uf</code>.`, `<code>df.groupby("uf")["valor"].sum()</code>.`,
      c`import pandas as pd
df = pd.DataFrame({"uf": ["PE", "SP", "PE", "SP", "BA"], "valor": [100, 250, 50, 150, 80]})
por_uf = df.____("uf")["valor"].____()
print(por_uf)`, c`import pandas as pd
df = pd.DataFrame({"uf": ["PE", "SP", "PE", "SP", "BA"], "valor": [100, 250, 50, 150, 80]})
por_uf = df.groupby("uf")["valor"].sum()
print(por_uf)`, c`
assert por_uf.to_dict() == {"BA": 80, "PE": 150, "SP": 400}, f"Deu {por_uf.to_dict()}"`),
    comp("Várias contas de uma vez", `${LACUNAS} Para cada <code>uf</code>, calcule a quantidade de pedidos e a média do valor.`, `<code>.agg(["count", "mean"])</code>.`,
      c`import pandas as pd
df = pd.DataFrame({"uf": ["PE", "SP", "PE", "SP"], "valor": [100, 250, 50, 150]})
resumo = df.groupby("uf")["valor"].____(["count", ____])
print(resumo)`, c`import pandas as pd
df = pd.DataFrame({"uf": ["PE", "SP", "PE", "SP"], "valor": [100, 250, 50, 150]})
resumo = df.groupby("uf")["valor"].agg(["count", "mean"])
print(resumo)`, c`
assert resumo.loc["PE", "count"] == 2 and resumo.loc["PE", "mean"] == 75, "PE: 2 pedidos, média 75"
assert resumo.loc["SP", "mean"] == 200, "SP: média 200"`),
    comp("Juntando pedidos e clientes", `${LACUNAS} Junte os pedidos ao cadastro pela coluna <code>cliente_id</code>, mantendo <b>todos</b> os pedidos.`, `<code>pedidos.merge(clientes, on="cliente_id", how="left")</code>.`,
      c`import pandas as pd
pedidos = pd.DataFrame({"pedido": [1, 2, 3], "cliente_id": [1, 2, 9], "valor": [60, 90, 40]})
clientes = pd.DataFrame({"cliente_id": [1, 2], "nome": ["Ana", "Bia"]})
base = pedidos.merge(clientes, ____="cliente_id", how=____)
print(base)`, c`import pandas as pd
pedidos = pd.DataFrame({"pedido": [1, 2, 3], "cliente_id": [1, 2, 9], "valor": [60, 90, 40]})
clientes = pd.DataFrame({"cliente_id": [1, 2], "nome": ["Ana", "Bia"]})
base = pedidos.merge(clientes, on="cliente_id", how="left")
print(base)`, c`
assert len(base) == 3, f"Todos os 3 pedidos devem continuar (how='left'), há {len(base)}"
assert pd.isna(base.loc[base["pedido"] == 3, "nome"]).all(), "O pedido 3 não tem cliente no cadastro: o nome fica vazio"`),
    criar("Faturamento por cliente", `Crie <code>faturamento(pedidos, clientes)</code> que junta as tabelas por <code>cliente_id</code> e devolve uma Series com a soma de <code>valor</code> por <code>nome</code>, ordenada da maior para a menor.`, `<code>merge</code> → <code>groupby("nome")["valor"].sum()</code> → <code>sort_values(ascending=False)</code>.`,
      c`import pandas as pd

def faturamento(pedidos, clientes):
    pass
`, c`import pandas as pd

def faturamento(pedidos, clientes):
    base = pedidos.merge(clientes, on="cliente_id", how="inner")
    return base.groupby("nome")["valor"].sum().sort_values(ascending=False)`, c`
p = pd.DataFrame({"cliente_id": [1, 1, 2, 3], "valor": [60, 90, 120, 40]})
cl = pd.DataFrame({"cliente_id": [1, 2, 3], "nome": ["Ana", "Bia", "Caio"]})
r = faturamento(p, cl)
assert list(r.index) == ["Ana", "Bia", "Caio"] and list(r) == [150, 120, 40], f"Deu {r.to_dict()}"`),
    criar("Junção sem inflar o total", `O cadastro tem um cliente <b>repetido</b> por erro. Crie <code>juntar_seguro(pedidos, clientes)</code> que remove os <code>cliente_id</code> duplicados do cadastro (mantendo o primeiro) e faz o merge com <code>validate="many_to_one"</code>, para o total não ficar inflado.`, `<code>clientes.drop_duplicates(subset="cliente_id")</code> antes do <code>merge(..., validate="many_to_one")</code>.`,
      c`import pandas as pd

def juntar_seguro(pedidos, clientes):
    pass
`, c`import pandas as pd

def juntar_seguro(pedidos, clientes):
    unicos = clientes.drop_duplicates(subset="cliente_id")
    return pedidos.merge(unicos, on="cliente_id", how="left", validate="many_to_one")`, c`
p = pd.DataFrame({"cliente_id": [1, 2], "valor": [100, 50]})
cl = pd.DataFrame({"cliente_id": [1, 1, 2], "nome": ["Ana", "Ana S.", "Bia"]})
r = juntar_seguro(p, cl)
assert len(r) == 2 and r["valor"].sum() == 150, f"O total deveria continuar 150 em 2 linhas (veio {r['valor'].sum()} em {len(r)})"`, { padroes: [[/validate\s*=\s*["']many_to_one["']/, "Use validate=\"many_to_one\" no merge."]] })
  ],
  i2: [
    comp("Receita mês a mês", `${LACUNAS} Desenhe a receita como <b>linha</b> e coloque o título <code>"Receita mensal"</code>.`, `<code>ax.plot(x, y)</code> e <code>ax.set_title(...)</code>.`,
      c`import pandas as pd
import matplotlib.pyplot as plt
df = pd.DataFrame({"mes": ["jan", "fev", "mar", "abr"], "receita": [12.5, 14.0, 13.2, 17.8]})
fig, ax = plt.subplots()
ax.____(df["mes"], df["receita"], marker="o")
ax.____("Receita mensal")
plt.show()`, c`import pandas as pd
import matplotlib.pyplot as plt
df = pd.DataFrame({"mes": ["jan", "fev", "mar", "abr"], "receita": [12.5, 14.0, 13.2, 17.8]})
fig, ax = plt.subplots()
ax.plot(df["mes"], df["receita"], marker="o")
ax.set_title("Receita mensal")
plt.show()`, c`
import matplotlib.pyplot as _p
ax = _p.gcf().axes[0]
assert len(ax.lines) == 1 and list(ax.lines[0].get_ydata()) == [12.5, 14.0, 13.2, 17.8], "Desenhe a linha da receita"
assert ax.get_title() == "Receita mensal", "Título: 'Receita mensal'"`, G),
    comp("Barras com o Pandas", `${LACUNAS} Agrupe as vendas por categoria e desenhe barras <b>horizontais</b> com o Pandas.`, `<code>serie.plot.barh()</code>.`,
      c`import pandas as pd
import matplotlib.pyplot as plt
df = pd.DataFrame({"categoria": ["Bebidas", "Doces", "Bebidas", "Grãos"], "valor": [30, 25, 12, 33]})
total = df.groupby("categoria")["valor"].sum().sort_values()
total.plot.____()
plt.show()`, c`import pandas as pd
import matplotlib.pyplot as plt
df = pd.DataFrame({"categoria": ["Bebidas", "Doces", "Bebidas", "Grãos"], "valor": [30, 25, 12, 33]})
total = df.groupby("categoria")["valor"].sum().sort_values()
total.plot.barh()
plt.show()`, c`
import matplotlib.pyplot as _p
ax = _p.gcf().axes[0]
assert [round(b.get_width()) for b in ax.patches] == [25, 33, 42], "Desenhe barras horizontais com os totais (25, 33, 42)"`, G),
    comp("Histograma das idades", `${LACUNAS} Mostre a <b>distribuição</b> das idades num histograma com 5 faixas.`, `<code>plt.hist(dados, bins=5)</code>.`,
      c`import matplotlib.pyplot as plt
idades = [18, 22, 25, 25, 31, 34, 40, 41, 45, 52, 60, 65]
plt.____(idades, bins=____)
plt.title("Idade dos clientes")
plt.show()`, c`import matplotlib.pyplot as plt
idades = [18, 22, 25, 25, 31, 34, 40, 41, 45, 52, 60, 65]
plt.hist(idades, bins=5)
plt.title("Idade dos clientes")
plt.show()`, c`
import matplotlib.pyplot as _p
ax = _p.gcf().axes[0]
assert len(ax.patches) == 5, f"O histograma deveria ter 5 faixas, tem {len(ax.patches)}"
assert sum(round(b.get_height()) for b in ax.patches) == 12, "Use todas as 12 idades"`, G),
    criar("Idade × gasto", `Com o DataFrame <code>df</code> abaixo, desenhe um gráfico de <b>dispersão</b> (idade no X, gasto no Y), rotule os eixos como <code>"idade"</code> e <code>"gasto (R$)"</code> e guarde a correlação entre as colunas em <code>corr</code> (<code>df["idade"].corr(df["gasto"])</code>).`, `<code>plt.scatter(df["idade"], df["gasto"])</code>.`,
      c`import pandas as pd
import matplotlib.pyplot as plt
df = pd.DataFrame({"idade": [22, 35, 41, 29, 55], "gasto": [150, 320, 410, 200, 380]})
`, c`import pandas as pd
import matplotlib.pyplot as plt
df = pd.DataFrame({"idade": [22, 35, 41, 29, 55], "gasto": [150, 320, 410, 200, 380]})
plt.scatter(df["idade"], df["gasto"])
plt.xlabel("idade")
plt.ylabel("gasto (R$)")
corr = df["idade"].corr(df["gasto"])
print(round(corr, 3))
plt.show()`, c`
import matplotlib.pyplot as _p
ax = _p.gcf().axes[0]
assert len(ax.collections) == 1 and len(ax.collections[0].get_offsets()) == 5, "Use plt.scatter com os 5 clientes"
assert ax.get_xlabel() == "idade" and ax.get_ylabel() == "gasto (R$)", "Rotule os eixos"
assert abs(corr - 0.857) < 0.01, f"corr deveria ser ~0.857, deu {corr}"`, G),
    criar("Resumo de EDA", `Crie <code>resumo_eda(df)</code> que devolve um dicionário com: <code>"linhas"</code> (número de linhas), <code>"colunas"</code> (número de colunas), <code>"vazios"</code> (total de valores vazios na tabela toda) e <code>"duplicadas"</code> (linhas totalmente repetidas).`, `<code>df.shape</code>, <code>df.isna().sum().sum()</code> e <code>df.duplicated().sum()</code>; converta com <code>int()</code>.`,
      c`import pandas as pd

def resumo_eda(df):
    pass
`, c`import pandas as pd

def resumo_eda(df):
    return {
        "linhas": df.shape[0],
        "colunas": df.shape[1],
        "vazios": int(df.isna().sum().sum()),
        "duplicadas": int(df.duplicated().sum()),
    }`, c`
d = pd.DataFrame({"a": [1, 1, None, 4], "b": ["x", "x", "y", None]})
assert resumo_eda(d) == {"linhas": 4, "colunas": 2, "vazios": 2, "duplicadas": 1}, f"Deu {resumo_eda(d)}"`)
  ],
  i3: [
    comp("JSON da API", `${LACUNAS} Converta o texto JSON e transforme em tabela com as colunas aninhadas achatadas.`, `<code>json.loads(texto)</code> e <code>pd.json_normalize(...)</code>.`,
      c`import json
import pandas as pd
resposta = '[{"sigla": "PE", "regiao": {"nome": "Nordeste"}}, {"sigla": "SP", "regiao": {"nome": "Sudeste"}}]'
registros = json.____(resposta)
df = pd.____(registros)
print(df)`, c`import json
import pandas as pd
resposta = '[{"sigla": "PE", "regiao": {"nome": "Nordeste"}}, {"sigla": "SP", "regiao": {"nome": "Sudeste"}}]'
registros = json.loads(resposta)
df = pd.json_normalize(registros)
print(df)`, c`
assert list(df.columns) == ["sigla", "regiao.nome"], f"Colunas: {list(df.columns)}"
assert list(df["regiao.nome"]) == ["Nordeste", "Sudeste"], "Confira as regiões"`),
    comp("Consulta SQL para DataFrame", `${LACUNAS} Rode a consulta no banco e traga o resultado como DataFrame.`, `<code>pd.read_sql(consulta, con)</code>.`,
      c`import sqlite3
import pandas as pd
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE vendas (uf TEXT, valor REAL)")
con.executemany("INSERT INTO vendas VALUES (?, ?)", [("PE", 100), ("SP", 250), ("PE", 50)])
df = pd.____("SELECT uf, SUM(valor) AS total FROM vendas GROUP BY uf ORDER BY uf", ____)
print(df)`, c`import sqlite3
import pandas as pd
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE vendas (uf TEXT, valor REAL)")
con.executemany("INSERT INTO vendas VALUES (?, ?)", [("PE", 100), ("SP", 250), ("PE", 50)])
df = pd.read_sql("SELECT uf, SUM(valor) AS total FROM vendas GROUP BY uf ORDER BY uf", con)
print(df)`, c`
assert df.to_dict("list") == {"uf": ["PE", "SP"], "total": [150.0, 250.0]}, f"Deu {df.to_dict('list')}"`),
    comp("Contando por região", `${LACUNAS} Depois de achatar o JSON, conte quantas UFs há em cada região.`, `<code>groupby("regiao.nome").size()</code>.`,
      c`import pandas as pd
registros = [
    {"sigla": "PE", "regiao": {"nome": "Nordeste"}},
    {"sigla": "BA", "regiao": {"nome": "Nordeste"}},
    {"sigla": "SP", "regiao": {"nome": "Sudeste"}},
]
df = pd.json_normalize(registros)
por_regiao = df.____("regiao.nome").____()
print(por_regiao)`, c`import pandas as pd
registros = [
    {"sigla": "PE", "regiao": {"nome": "Nordeste"}},
    {"sigla": "BA", "regiao": {"nome": "Nordeste"}},
    {"sigla": "SP", "regiao": {"nome": "Sudeste"}},
]
df = pd.json_normalize(registros)
por_regiao = df.groupby("regiao.nome").size()
print(por_regiao)`, c`
assert por_regiao.to_dict() == {"Nordeste": 2, "Sudeste": 1}, f"Deu {por_regiao.to_dict()}"`),
    criar("Validando a resposta da API", `Crie <code>validar(registros)</code> que transforma a lista em DataFrame com <code>pd.json_normalize</code> e levanta <code>ValueError</code> se a lista estiver vazia, se faltar a coluna <code>"sigla"</code> ou se houver siglas repetidas. Se estiver tudo certo, devolve o DataFrame.`, `Teste <code>df.empty</code>, <code>"sigla" not in df.columns</code> e <code>df["sigla"].duplicated().any()</code>.`,
      c`import pandas as pd

def validar(registros):
    pass
`, c`import pandas as pd

def validar(registros):
    df = pd.json_normalize(registros)
    if df.empty or "sigla" not in df.columns or df["sigla"].duplicated().any():
        raise ValueError("Resposta inválida")
    return df`, c`
ok = validar([{"sigla": "PE"}, {"sigla": "SP"}])
assert len(ok) == 2, "Com dados válidos, devolva o DataFrame"
for ruim in ([], [{"nome": "x"}], [{"sigla": "PE"}, {"sigla": "PE"}]):
    try:
        validar(ruim)
        assert False, f"validar({ruim}) deveria levantar ValueError"
    except ValueError:
        pass`),
    criar("Do banco ao gráfico", `Crie a tabela <code>vendas(mes TEXT, valor REAL)</code> num banco SQLite em memória, insira <code>("jan", 100), ("fev", 140), ("mar", 90)</code>, leia com <code>pd.read_sql</code> em <code>df</code> e desenhe um gráfico de <b>barras</b> de valor por mês.`, `<code>con.executemany</code> para inserir; <code>plt.bar(df["mes"], df["valor"])</code>.`,
      c`import sqlite3
import pandas as pd
import matplotlib.pyplot as plt
`, c`import sqlite3
import pandas as pd
import matplotlib.pyplot as plt
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE vendas (mes TEXT, valor REAL)")
con.executemany("INSERT INTO vendas VALUES (?, ?)", [("jan", 100), ("fev", 140), ("mar", 90)])
df = pd.read_sql("SELECT mes, valor FROM vendas", con)
plt.bar(df["mes"], df["valor"])
plt.show()`, c`
assert list(df["valor"]) == [100.0, 140.0, 90.0], f"df['valor'] ficou {list(df['valor'])}"
import matplotlib.pyplot as _p
assert [round(b.get_height()) for b in _p.gcf().axes[0].patches] == [100, 140, 90], "Desenhe as barras com os valores do banco"`, { ...G, padroes: [[/read_sql/, "Leia os dados com pd.read_sql."]] })
  ],

  /* ======================= Avançado ======================= */
  a1: [
    comp("Média × mediana", `${LACUNAS} Calcule a média e a mediana dos salários e veja a diferença.`, `<code>salarios.mean()</code> e <code>np.median(salarios)</code>.`,
      c`import numpy as np
salarios = np.array([2500, 2800, 3000, 3200, 3100, 2900, 45000])
media = salarios.____()
mediana = np.____(salarios)
print(round(media, 1), mediana)`, c`import numpy as np
salarios = np.array([2500, 2800, 3000, 3200, 3100, 2900, 45000])
media = salarios.mean()
mediana = np.median(salarios)
print(round(media, 1), mediana)`, c`
assert abs(media - 8928.57) < 0.01, f"media deveria ser ~8928.57, deu {media}"
assert mediana == 3000, f"mediana deveria ser 3000, deu {mediana}"`),
    comp("Desvio padrão", `${LACUNAS} Calcule o desvio padrão das duas lojas e descubra qual é mais estável.`, `<code>np.std(lista)</code>; a mais estável tem o menor desvio.`,
      c`import numpy as np
loja_a = [100, 102, 98, 101, 99]
loja_b = [60, 140, 90, 130, 80]
desvio_a = np.____(loja_a)
desvio_b = np.____(loja_b)
mais_estavel = "A" if desvio_a < desvio_b else "B"
print(mais_estavel)`, c`import numpy as np
loja_a = [100, 102, 98, 101, 99]
loja_b = [60, 140, 90, 130, 80]
desvio_a = np.std(loja_a)
desvio_b = np.std(loja_b)
mais_estavel = "A" if desvio_a < desvio_b else "B"
print(mais_estavel)`, c`
assert abs(desvio_a - 1.414) < 0.01 and abs(desvio_b - 30.33) < 0.01, f"Desvios: {desvio_a:.3f} e {desvio_b:.3f}"
assert mais_estavel == "A", "A loja A é a mais estável"`),
    comp("Correlação", `${LACUNAS} Calcule a correlação entre horas de estudo e nota.`, `<code>df["horas"].corr(df["nota"])</code>.`,
      c`import pandas as pd
df = pd.DataFrame({"horas": [2, 4, 5, 7, 9], "nota": [5.0, 6.1, 6.8, 8.0, 9.2]})
corr = df["horas"].____(df["nota"])
print(round(corr, 3))`, c`import pandas as pd
df = pd.DataFrame({"horas": [2, 4, 5, 7, 9], "nota": [5.0, 6.1, 6.8, 8.0, 9.2]})
corr = df["horas"].corr(df["nota"])
print(round(corr, 3))`, c`
assert abs(corr - 0.9993) < 0.001, f"corr deveria ser ~0.999, deu {corr}"`),
    criar("Outliers pelo IQR", `Crie <code>outliers(valores)</code> que devolve a lista dos valores fora do intervalo <code>[Q1 − 1,5·IQR, Q3 + 1,5·IQR]</code>, em que Q1 e Q3 são os percentis 25 e 75 (<code>np.percentile</code>) e <code>IQR = Q3 − Q1</code>.`, `Calcule <code>q1, q3 = np.percentile(valores, [25, 75])</code>, os limites e filtre.`,
      c`import numpy as np

def outliers(valores):
    pass
`, c`import numpy as np

def outliers(valores):
    q1, q3 = np.percentile(valores, [25, 75])
    iqr = q3 - q1
    baixo, alto = q1 - 1.5 * iqr, q3 + 1.5 * iqr
    return [v for v in valores if v < baixo or v > alto]`, c`
assert outliers([2500, 2800, 3000, 3200, 3100, 2900, 45000]) == [45000], f"Deu {outliers([2500, 2800, 3000, 3200, 3100, 2900, 45000])}"
assert outliers([10, 11, 12, 13]) == [], "Sem outliers: lista vazia"`),
    criar("Teste A/B: intervalo da diferença", `Crie <code>ab(conv_a, n_a, conv_b, n_b)</code> que recebe as conversões e os totais de visitantes das versões A e B e devolve a tupla <code>(diferenca, margem)</code>: <code>diferenca = pb − pa</code> e <code>margem = 1.96 * sqrt(pa(1−pa)/n_a + pb(1−pb)/n_b)</code> (intervalo de 95%), ambos arredondados com 4 casas.`, `<code>pa = conv_a / n_a</code>; use <code>math.sqrt</code> ou <code>** 0.5</code>. Se <code>|diferença| &gt; margem</code>, a diferença provavelmente não é acaso.`,
      c`def ab(conv_a, n_a, conv_b, n_b):
    pass
`, c`def ab(conv_a, n_a, conv_b, n_b):
    pa, pb = conv_a / n_a, conv_b / n_b
    margem = 1.96 * (pa * (1 - pa) / n_a + pb * (1 - pb) / n_b) ** 0.5
    return round(pb - pa, 4), round(margem, 4)`, c`
assert ab(100, 1000, 120, 1000) == (0.02, 0.0274), f"Deu {ab(100, 1000, 120, 1000)}"
d, mg = ab(1000, 10000, 1200, 10000)
assert d == 0.02 and abs(d) > mg, f"Com 10 mil visitantes por versão a diferença de 2 pontos já é maior que a margem ({mg})"`)
  ],
  a2: [
    comp("Separando treino e teste", `${LACUNAS} Use os 8 primeiros imóveis para treinar e os 2 últimos para testar.`, `Fatiamento: <code>[:8]</code> e <code>[8:]</code>.`,
      c`import numpy as np
area = np.array([40, 50, 55, 60, 70, 75, 80, 90, 100, 120])
area_treino = area[____]
area_teste = area[____]
print(area_treino, area_teste)`, c`import numpy as np
area = np.array([40, 50, 55, 60, 70, 75, 80, 90, 100, 120])
area_treino = area[:8]
area_teste = area[8:]
print(area_treino, area_teste)`, c`
assert list(area_treino) == [40, 50, 55, 60, 70, 75, 80, 90] and list(area_teste) == [100, 120], "Treino: 8 primeiros; teste: 2 últimos"`),
    comp("Baseline", `${LACUNAS} O baseline prevê, para os imóveis de teste, a <b>média do preço de treino</b>.`, `<code>np.full(quantidade, valor)</code> repete o valor.`,
      c`import numpy as np
preco_treino = np.array([200, 245, 260, 290, 330, 345, 370, 410])
baseline = np.full(2, preco_treino.____())
print(baseline)`, c`import numpy as np
preco_treino = np.array([200, 245, 260, 290, 330, 345, 370, 410])
baseline = np.full(2, preco_treino.mean())
print(baseline)`, c`
import numpy as np
assert np.allclose(baseline, [306.25, 306.25]), f"baseline deveria ser [306.25, 306.25], veio {baseline}"`),
    comp("Erro médio absoluto (MAE)", `${LACUNAS} Calcule o MAE: a média do valor absoluto dos erros.`, `<code>np.abs(previsto - real).mean()</code>.`,
      c`import numpy as np
real = np.array([460, 540])
previsto = np.array([450, 560])
mae = np.____(previsto - real).____()
print(mae)`, c`import numpy as np
real = np.array([460, 540])
previsto = np.array([450, 560])
mae = np.abs(previsto - real).mean()
print(mae)`, c`
assert mae == 15.0, f"mae deveria ser 15.0, deu {mae}"`),
    criar("Modelo × baseline", `Crie <code>comparar(x, y, n_treino)</code>: separe os <code>n_treino</code> primeiros pontos para treino e o resto para teste, ajuste uma reta com <code>np.polyfit</code> <b>só no treino</b> e devolva a tupla <code>(mae_baseline, mae_modelo)</code> no teste, arredondados com 1 casa (baseline = média do <code>y</code> de treino).`, `<code>a, b = np.polyfit(x[:n], y[:n], 1)</code>; previsão: <code>a * x[n:] + b</code>.`,
      c`import numpy as np

def comparar(x, y, n_treino):
    pass
`, c`import numpy as np

def comparar(x, y, n_treino):
    x, y = np.array(x), np.array(y)
    xt, yt, xs, ys = x[:n_treino], y[:n_treino], x[n_treino:], y[n_treino:]
    base = np.full(len(ys), yt.mean())
    a, b = np.polyfit(xt, yt, 1)
    prev = a * xs + b
    return round(float(np.abs(base - ys).mean()), 1), round(float(np.abs(prev - ys).mean()), 1)`, c`
area = [40, 50, 55, 60, 70, 75, 80, 90, 100, 120]
preco = [200, 245, 260, 290, 330, 345, 370, 410, 460, 540]
mb, mm = comparar(area, preco, 8)
assert mb == 193.8, f"mae_baseline deveria ser 193.8, deu {mb}"
assert mm < 15 and mm < mb, f"O modelo deveria errar bem menos que o baseline (deu {mm})"`),
    criar("Acurácia, precisão e recall", `Crie <code>metricas(reais, previstos)</code> para classificação binária (1 = positivo) que devolve o dicionário <code>{"acuracia": ..., "precisao": ..., "recall": ...}</code>, cada um arredondado com 2 casas.`, `Conte VP, VN, FP e FN com <code>zip</code>. Acurácia = (VP+VN)/total; precisão = VP/(VP+FP); recall = VP/(VP+FN).`,
      c`def metricas(reais, previstos):
    pass
`, c`def metricas(reais, previstos):
    vp = sum(1 for r, p in zip(reais, previstos) if r == 1 and p == 1)
    vn = sum(1 for r, p in zip(reais, previstos) if r == 0 and p == 0)
    fp = sum(1 for r, p in zip(reais, previstos) if r == 0 and p == 1)
    fn = sum(1 for r, p in zip(reais, previstos) if r == 1 and p == 0)
    return {
        "acuracia": round((vp + vn) / len(reais), 2),
        "precisao": round(vp / (vp + fp), 2),
        "recall": round(vp / (vp + fn), 2),
    }`, c`
r = metricas([1, 0, 1, 1, 0, 0, 1, 0, 1, 0], [1, 0, 0, 1, 0, 1, 1, 0, 1, 1])
assert r == {"acuracia": 0.7, "precisao": 0.67, "recall": 0.8}, f"Deu {r}"`)
  ],
  a3: [
    comp("Etapa de validação", `${LACUNAS} A função deve parar com <code>ValueError</code> se houver siglas repetidas.`, `<code>df["sigla"].duplicated().any()</code> e <code>raise ValueError(...)</code>.`,
      c`import pandas as pd

def validar(registros):
    df = pd.json_normalize(registros)
    if df.empty or df["sigla"].____().any():
        ____ ValueError("Resposta vazia ou com UFs repetidas")
    return df.rename(columns={"regiao.nome": "regiao"})

print(validar([{"sigla": "PE", "regiao": {"nome": "Nordeste"}}]))`, c`import pandas as pd

def validar(registros):
    df = pd.json_normalize(registros)
    if df.empty or df["sigla"].duplicated().any():
        raise ValueError("Resposta vazia ou com UFs repetidas")
    return df.rename(columns={"regiao.nome": "regiao"})

print(validar([{"sigla": "PE", "regiao": {"nome": "Nordeste"}}]))`, c`
assert list(validar([{"sigla": "PE", "regiao": {"nome": "Nordeste"}}]).columns) == ["sigla", "regiao"], "Renomeie regiao.nome para regiao"
try:
    validar([{"sigla": "PE", "regiao": {"nome": "Nordeste"}}, {"sigla": "PE", "regiao": {"nome": "Nordeste"}}])
    assert False, "Siglas repetidas deveriam levantar ValueError"
except ValueError:
    pass`),
    comp("Encadeando o pipeline", `${LACUNAS} Encadeie as etapas na ordem certa: coletar → validar → analisar.`, `A função de dentro roda primeiro: <code>analisar(validar(coletar()))</code>.`,
      c`import pandas as pd

def coletar():
    return [{"sigla": "PE", "regiao": "Nordeste"}, {"sigla": "BA", "regiao": "Nordeste"}, {"sigla": "SP", "regiao": "Sudeste"}]

def validar(registros):
    df = pd.DataFrame(registros)
    if df["sigla"].duplicated().any():
        raise ValueError("UFs repetidas")
    return df

def analisar(df):
    return df.groupby("regiao").size()

resultado = ____(____(coletar()))
print(resultado)`, c`import pandas as pd

def coletar():
    return [{"sigla": "PE", "regiao": "Nordeste"}, {"sigla": "BA", "regiao": "Nordeste"}, {"sigla": "SP", "regiao": "Sudeste"}]

def validar(registros):
    df = pd.DataFrame(registros)
    if df["sigla"].duplicated().any():
        raise ValueError("UFs repetidas")
    return df

def analisar(df):
    return df.groupby("regiao").size()

resultado = analisar(validar(coletar()))
print(resultado)`, c`
assert resultado.to_dict() == {"Nordeste": 2, "Sudeste": 1}, f"Deu {resultado.to_dict()}"`),
    comp("Semente para reproduzir", `${LACUNAS} Fixe a semente aleatória em 42 para que a amostra seja sempre a mesma.`, `<code>np.random.seed(42)</code>.`,
      c`import numpy as np
np.random.____(____)
amostra = np.random.randint(1, 100, size=5)
print(amostra)`, c`import numpy as np
np.random.seed(42)
amostra = np.random.randint(1, 100, size=5)
print(amostra)`, c`
import numpy as np
np.random.seed(42)
assert list(amostra) == list(np.random.randint(1, 100, size=5)), "Use np.random.seed(42) antes de sortear"`),
    criar("Projeto IBGE: contagem por região", `Crie <code>ufs_por_regiao(registros)</code> no formato da API do IBGE (cada registro tem <code>"sigla"</code> e <code>"regiao": {"nome": ...}</code>). Valide (lista vazia ou siglas repetidas → <code>ValueError</code>) e devolva uma Series com a quantidade de UFs por região, da maior para a menor.`, `<code>pd.json_normalize</code> → validação → <code>groupby("regiao.nome").size().sort_values(ascending=False)</code>.`,
      c`import pandas as pd

def ufs_por_regiao(registros):
    pass
`, c`import pandas as pd

def ufs_por_regiao(registros):
    df = pd.json_normalize(registros)
    if df.empty or df["sigla"].duplicated().any():
        raise ValueError("Resposta vazia ou com UFs repetidas")
    return df.groupby("regiao.nome").size().sort_values(ascending=False)`, c`
reg = [{"sigla": s, "regiao": {"nome": r}} for s, r in [("PE", "Nordeste"), ("BA", "Nordeste"), ("CE", "Nordeste"), ("SP", "Sudeste"), ("RJ", "Sudeste"), ("PR", "Sul")]]
r = ufs_por_regiao(reg)
assert list(r.index) == ["Nordeste", "Sudeste", "Sul"] and list(r) == [3, 2, 1], f"Deu {r.to_dict()}"
for ruim in ([], [{"sigla": "PE", "regiao": {"nome": "Nordeste"}}] * 2):
    try:
        ufs_por_regiao(ruim)
        assert False, "Deveria levantar ValueError para dados inválidos"
    except ValueError:
        pass`),
    criar("README do projeto", `Crie <code>readme(titulo, pergunta, fonte, data_coleta)</code> que devolve o texto de um README em Markdown com, nesta ordem: <code>"# " + titulo</code>, uma linha <code>"Pergunta: " + pergunta</code>, uma linha <code>"Fonte: " + fonte</code> e uma linha <code>"Coletado em: " + data_coleta</code>, separadas por quebra de linha (<code>"\\n"</code>).`, `Monte uma lista com as 4 linhas e use <code>"\\n".join(linhas)</code>.`,
      c`def readme(titulo, pergunta, fonte, data_coleta):
    pass
`, c`def readme(titulo, pergunta, fonte, data_coleta):
    linhas = [
        "# " + titulo,
        "Pergunta: " + pergunta,
        "Fonte: " + fonte,
        "Coletado em: " + data_coleta,
    ]
    return "\n".join(linhas)`, c`
t = readme("UFs por região", "Quantas UFs há em cada região?", "API do IBGE", "2026-11-15")
assert t.split("\n") == ["# UFs por região", "Pergunta: Quantas UFs há em cada região?", "Fonte: API do IBGE", "Coletado em: 2026-11-15"], f"Deu {t!r}"`)
  ]
};
