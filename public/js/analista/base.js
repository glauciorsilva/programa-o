// Base de dados fictícia da trilha Analista de Dados: a rede "Dado Certo Utilidades".
// Tudo é gerado de forma determinística (mesma semente = mesmos números), então as
// respostas das tarefas de Excel, Sheets, Tableau e Power BI podem ser conferidas aqui.

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r2 = (n) => Math.round(n * 100) / 100;
const pad = (n) => String(n).padStart(2, "0");

export const LOJAS = [
  { id: 1, nome: "Centro Caxias", cidade: "Duque de Caxias", uf: "RJ", gerente: "Marta Ribeiro", abertura: "2018-03-12", canal: "Loja" },
  { id: 2, nome: "Nova Iguaçu", cidade: "Nova Iguaçu", uf: "RJ", gerente: "Paulo Henrique", abertura: "2019-08-05", canal: "Loja" },
  { id: 3, nome: "Meriti", cidade: "São João de Meriti", uf: "RJ", gerente: "Simone Araújo", abertura: "2020-02-17", canal: "Loja" },
  { id: 4, nome: "Belford Roxo", cidade: "Belford Roxo", uf: "RJ", gerente: "Ricardo Gomes", abertura: "2021-10-01", canal: "Loja" },
  { id: 5, nome: "Niterói", cidade: "Niterói", uf: "RJ", gerente: "Juliana Faria", abertura: "2022-06-20", canal: "Loja" },
  { id: 6, nome: "E-commerce", cidade: "Rio de Janeiro", uf: "RJ", gerente: "Diego Martins", abertura: "2023-01-09", canal: "Online" }
];

export const PRODUTOS = [
  [1, "Fone Bluetooth", "Eletrônicos", 129.9, 70],
  [2, "Carregador USB-C", "Eletrônicos", 59.0, 28],
  [3, "Mouse Sem Fio", "Eletrônicos", 89.9, 45],
  [4, "Caixa de Som", "Eletrônicos", 199.0, 110],
  [5, "Cabo HDMI", "Eletrônicos", 39.9, 15],
  [6, "Garrafa Térmica", "Casa", 49.9, 22],
  [7, "Jogo de Panelas", "Casa", 289.0, 160],
  [8, "Toalha de Banho", "Casa", 39.9, 18],
  [9, "Luminária LED", "Casa", 79.9, 38],
  [10, "Caderno 10 Matérias", "Papelaria", 32.9, 14],
  [11, "Kit 12 Canetas", "Papelaria", 19.9, 7],
  [12, "Mochila Escolar", "Papelaria", 149.0, 72],
  [13, "Agenda 2027", "Papelaria", 44.9, 19],
  [14, "Café 500g", "Alimentos", 24.9, 15],
  [15, "Chocolate 200g", "Alimentos", 12.9, 7],
  [16, "Azeite 500ml", "Alimentos", 39.9, 26],
  [17, "Biscoito Pacote", "Alimentos", 9.9, 5],
  [18, "Shampoo 400ml", "Higiene", 21.9, 10],
  [19, "Kit Escova e Pasta", "Higiene", 17.9, 8],
  [20, "Desodorante", "Higiene", 14.9, 7]
].map(([id, nome, categoria, preco, custo]) => ({ id, nome, categoria, preco, custo }));

const NOMES = ["Ana", "Bruno", "Carla", "Daniel", "Eduarda", "Felipe", "Gabriela", "Henrique", "Isabela", "João",
  "Karina", "Leonardo", "Mariana", "Nicolas", "Olívia", "Pedro", "Queila", "Rafael", "Sabrina", "Thiago",
  "Úrsula", "Vinícius", "Wesley", "Yasmin", "Zeca", "Aline", "Caio", "Débora", "Fábio", "Luana"];
const SOBRENOMES = ["Silva", "Souza", "Oliveira", "Santos", "Lima", "Pereira", "Costa", "Rodrigues", "Almeida", "Nascimento",
  "Carvalho", "Ferreira", "Gomes", "Martins", "Rocha", "Barbosa", "Moura", "Teixeira", "Correia", "Freitas"];
const CIDADES = ["Duque de Caxias", "Duque de Caxias", "Nova Iguaçu", "São João de Meriti", "Belford Roxo", "Niterói", "Rio de Janeiro", "Rio de Janeiro", "Nilópolis", "Mesquita"];
const ORIGENS = ["Indicação", "Instagram", "Google", "Loja física", "WhatsApp"];
const PAGAMENTOS = [["Pix", 38], ["Crédito", 30], ["Débito", 20], ["Dinheiro", 12]];
// Peso de cada mês (jul/2025 a jun/2026): Black Friday, Natal e volta às aulas vendem mais.
const MESES = [
  ["2025-07", 31, 0.9], ["2025-08", 31, 0.85], ["2025-09", 30, 0.9], ["2025-10", 31, 1.0], ["2025-11", 30, 1.45], ["2025-12", 31, 1.6],
  ["2026-01", 31, 1.15], ["2026-02", 28, 1.2], ["2026-03", 31, 0.95], ["2026-04", 30, 0.9], ["2026-05", 31, 1.0], ["2026-06", 30, 0.95]
];
const PESO_LOJA = { 1: 1.4, 2: 1.15, 3: 0.9, 4: 0.75, 5: 1.0, 6: 1.3 };

function escolher(r, pares) {
  const total = pares.reduce((s, p) => s + p[1], 0);
  let x = r() * total;
  for (const [v, w] of pares) { if ((x -= w) < 0) return v; }
  return pares[pares.length - 1][0];
}

function gerar() {
  const r = rng(20261226);
  const clientes = [];
  for (let id = 1; id <= 150; id++) {
    const nome = `${NOMES[Math.floor(r() * NOMES.length)]} ${SOBRENOMES[Math.floor(r() * SOBRENOMES.length)]}`;
    const ano = 1960 + Math.floor(r() * 47);
    const nasc = `${ano}-${pad(1 + Math.floor(r() * 12))}-${pad(1 + Math.floor(r() * 28))}`;
    const cad = `${2023 + Math.floor(r() * 3)}-${pad(1 + Math.floor(r() * 12))}-${pad(1 + Math.floor(r() * 28))}`;
    clientes.push({ id, nome, cidade: CIDADES[Math.floor(r() * CIDADES.length)], uf: "RJ", nascimento: nasc, cadastro: cad, origem: ORIGENS[Math.floor(r() * ORIGENS.length)] });
  }
  const vendas = [];
  let id = 1;
  for (const [mes, dias, peso] of MESES) {
    const n = Math.round(75 * peso);
    const linhas = [];
    for (let i = 0; i < n; i++) {
      const loja = Number(escolher(r, Object.entries(PESO_LOJA).map(([k, w]) => [k, w])));
      const dia = 1 + Math.floor(r() * dias);
      // Volta às aulas puxa Papelaria em jan/fev; Natal puxa Eletrônicos e Casa.
      const m = mes.slice(5);
      const pesoCat = { "Eletrônicos": m === "11" || m === "12" ? 3 : 1.6, "Casa": m === "12" ? 2.2 : 1.2, "Papelaria": m === "01" || m === "02" ? 3.2 : 0.8, "Alimentos": 1.8, "Higiene": 1.3 };
      const prod = escolher(r, PRODUTOS.map((p) => [p, pesoCat[p.categoria] / 4]));
      const quantidade = escolher(r, [[1, 50], [2, 25], [3, 13], [4, 7], [5, 5]]);
      const desconto = escolher(r, [[0, 60], [0.05, 20], [0.1, 13], [0.15, 7]]);
      const cliente_id = r() < 0.22 ? null : 1 + Math.floor(r() * 150);
      const pagamento = loja === 6 ? escolher(r, [["Pix", 45], ["Crédito", 55]]) : escolher(r, PAGAMENTOS);
      const preco_unit = prod.preco;
      linhas.push({
        data: `${mes}-${pad(dia)}`, loja_id: loja, cliente_id, produto_id: prod.id, quantidade, preco_unit, desconto,
        valor_total: r2(quantidade * preco_unit * (1 - desconto)), pagamento, canal: loja === 6 ? "Online" : "Loja"
      });
    }
    linhas.sort((a, b) => a.data.localeCompare(b.data));
    for (const l of linhas) vendas.push({ id: id++, ...l });
  }
  // Ninguém compra antes de se cadastrar: o cadastro vai, no máximo, até a primeira compra.
  for (const v of vendas) {
    const c = v.cliente_id && clientes[v.cliente_id - 1];
    if (c && c.cadastro > v.data) c.cadastro = v.data;
  }
  // Metas mensais por loja: perto do realizado, para algumas lojas baterem e outras não.
  const metas = [];
  for (const [mes] of MESES) {
    for (const l of LOJAS) {
      const real = vendas.filter((v) => v.loja_id === l.id && v.data.startsWith(mes)).reduce((s, v) => s + v.valor_total, 0);
      metas.push({ loja_id: l.id, mes, meta: Math.round((real * (0.88 + r() * 0.3)) / 100) * 100 });
    }
  }
  // Arquivo "sujo" para as tarefas de limpeza: datas em formatos diferentes, espaços,
  // maiúsculas misturadas, valores como texto, linhas duplicadas e campos vazios.
  const bruto = [];
  const amostra = vendas.filter((v) => v.id % 9 === 0).slice(0, 70);
  amostra.forEach((v, i) => {
    const loja = LOJAS[v.loja_id - 1].nome;
    const prod = PRODUTOS[v.produto_id - 1].nome;
    const [a, mm, dd] = v.data.split("-");
    bruto.push({
      id_venda: v.id,
      data: i % 3 === 0 ? `${dd}/${mm}/${a}` : v.data,
      loja: i % 4 === 0 ? `  ${loja.toUpperCase()} ` : i % 5 === 0 ? loja.toLowerCase() : loja,
      produto: i % 6 === 0 ? ` ${prod}` : prod,
      quantidade: i % 7 === 0 ? `${v.quantidade} un` : String(v.quantidade),
      valor: i % 11 === 5 ? "" : "R$ " + v.valor_total.toFixed(2).replace(".", ","),
      pagamento: i % 8 === 0 ? v.pagamento.toUpperCase() : v.pagamento
    });
  });
  for (const i of [3, 17, 29, 41, 55]) bruto.push({ ...bruto[i] });
  return { clientes, vendas, metas, bruto };
}

export const BASE = (() => {
  const g = gerar();
  return { lojas: LOJAS, produtos: PRODUTOS, ...g };
})();

/* =================== Arquivos para baixar e para o Python =================== */

const TABELAS = {
  vendas: ["id", "data", "loja_id", "cliente_id", "produto_id", "quantidade", "preco_unit", "desconto", "valor_total", "pagamento", "canal"],
  produtos: ["id", "nome", "categoria", "preco", "custo"],
  lojas: ["id", "nome", "cidade", "uf", "gerente", "abertura", "canal"],
  clientes: ["id", "nome", "cidade", "uf", "nascimento", "cadastro", "origem"],
  metas: ["loja_id", "mes", "meta"],
  vendas_bruto: ["id_venda", "data", "loja", "produto", "quantidade", "valor", "pagamento"]
};
const LINHAS = { vendas: BASE.vendas, produtos: BASE.produtos, lojas: BASE.lojas, clientes: BASE.clientes, metas: BASE.metas, vendas_bruto: BASE.bruto };

export const ARQUIVOS_INFO = [
  { id: "vendas", desc: `Uma linha por item vendido, de jul/2025 a jun/2026 (${BASE.vendas.length} linhas).` },
  { id: "produtos", desc: `Catálogo com preço de venda e custo (${PRODUTOS.length} produtos).` },
  { id: "lojas", desc: `As ${LOJAS.length} lojas da rede, incluindo o e-commerce.` },
  { id: "clientes", desc: `Cadastro de ${BASE.clientes.length} clientes (nomes fictícios).` },
  { id: "metas", desc: "Meta de faturamento por loja e mês." },
  { id: "vendas_bruto", desc: "Exportação \"suja\" do sistema antigo, para treinar limpeza de dados." }
];

function campo(v, sep, decimal) {
  if (v === null || v === undefined) return "";
  if (typeof v === "number") return decimal === "," ? String(v).replace(".", ",") : String(v);
  const s = String(v);
  return s.includes(sep) || s.includes('"') || s.includes("\n") || /^\s|\s$/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

// formato "br": separador ; e vírgula decimal (abre direto no Excel em português).
// formato "padrao": separador , e ponto decimal (Google Sheets, Tableau, Power BI, Python).
export function csv(tabela, formato = "padrao") {
  const sep = formato === "br" ? ";" : ",";
  const dec = formato === "br" ? "," : ".";
  const cols = TABELAS[tabela];
  return [cols.join(sep), ...LINHAS[tabela].map((l) => cols.map((c) => campo(l[c], sep, dec)).join(sep))].join("\n") + "\n";
}

export const ARQUIVOS_PY = Object.fromEntries(Object.keys(TABELAS).map((t) => [t + ".csv", csv(t)]));

/* =================== Banco SQL =================== */

const lit = (v) => (v === null || v === undefined ? "NULL" : typeof v === "number" ? String(v) : `'${String(v).replace(/'/g, "''")}'`);
function inserts(tabela, cols) {
  const linhas = LINHAS[tabela];
  const out = [];
  for (let i = 0; i < linhas.length; i += 200) {
    out.push(`INSERT INTO ${tabela} (${cols.join(", ")}) VALUES\n` + linhas.slice(i, i + 200).map((l) => `(${cols.map((c) => lit(l[c])).join(",")})`).join(",\n") + ";");
  }
  return out.join("\n");
}

// REAL (e não DECIMAL) para o SQLite não guardar 59.0 como inteiro e fazer divisão inteira.
export const SEED_ANALISTA = `
CREATE TABLE lojas (id INTEGER PRIMARY KEY, nome TEXT NOT NULL, cidade TEXT, uf TEXT, gerente TEXT, abertura DATE, canal TEXT);
CREATE TABLE produtos (id INTEGER PRIMARY KEY, nome TEXT NOT NULL, categoria TEXT, preco REAL, custo REAL);
CREATE TABLE clientes (id INTEGER PRIMARY KEY, nome TEXT NOT NULL, cidade TEXT, uf TEXT, nascimento DATE, cadastro DATE, origem TEXT);
CREATE TABLE vendas (id INTEGER PRIMARY KEY, data DATE, loja_id INT REFERENCES lojas(id), cliente_id INT REFERENCES clientes(id),
  produto_id INT REFERENCES produtos(id), quantidade INT, preco_unit REAL, desconto REAL, valor_total REAL, pagamento TEXT, canal TEXT);
CREATE TABLE metas (loja_id INT REFERENCES lojas(id), mes TEXT, meta REAL);
${inserts("lojas", TABELAS.lojas)}
${inserts("produtos", TABELAS.produtos)}
${inserts("clientes", TABELAS.clientes)}
${inserts("vendas", TABELAS.vendas)}
${inserts("metas", TABELAS.metas)}
`;

/* =================== Ajudantes para calcular as respostas =================== */

export const A = {
  r2,
  produto: (id) => PRODUTOS[id - 1],
  loja: (id) => LOJAS[id - 1],
  soma: (lista, f = (v) => v.valor_total) => r2(lista.reduce((s, v) => s + f(v), 0)),
  agrupar(lista, chave, valor = (v) => v.valor_total) {
    const m = new Map();
    for (const v of lista) { const k = chave(v); m.set(k, (m.get(k) || 0) + valor(v)); }
    return [...m.entries()].map(([k, total]) => ({ k, total: r2(total) })).sort((a, b) => b.total - a.total);
  },
  custo: (v) => v.quantidade * PRODUTOS[v.produto_id - 1].custo,
  lucro: (v) => v.valor_total - v.quantidade * PRODUTOS[v.produto_id - 1].custo,
  mes: (v) => v.data.slice(0, 7),
  trimestre: (v) => { const [a, m] = v.data.split("-").map(Number); return `${a}-T${Math.ceil(m / 3)}`; }
};
