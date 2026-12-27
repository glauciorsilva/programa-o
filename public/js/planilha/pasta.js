// Monta a pasta de trabalho da trilha Analista de Dados com as abas da rede Dado Certo.
import { BASE } from "../analista/base.js";
import { Planilha, serialDeISO } from "./motor.js";

const D = (s) => (s ? serialDeISO(s) : null);
export const ABAS = {
  Vendas: { tabela: "tbVendas", cab: ["id", "data", "loja_id", "cliente_id", "produto_id", "quantidade", "preco_unit", "desconto", "valor_total", "pagamento", "canal"], datas: [1],
    linhas: () => BASE.vendas.map((v) => [v.id, D(v.data), v.loja_id, v.cliente_id, v.produto_id, v.quantidade, v.preco_unit, v.desconto, v.valor_total, v.pagamento, v.canal]) },
  Produtos: { tabela: "tbProdutos", cab: ["id", "nome", "categoria", "preco", "custo"], linhas: () => BASE.produtos.map((p) => [p.id, p.nome, p.categoria, p.preco, p.custo]) },
  Lojas: { tabela: "tbLojas", cab: ["id", "nome", "cidade", "uf", "gerente", "abertura", "canal"], datas: [5], linhas: () => BASE.lojas.map((l) => [l.id, l.nome, l.cidade, l.uf, l.gerente, D(l.abertura), l.canal]) },
  Clientes: { tabela: "tbClientes", cab: ["id", "nome", "cidade", "uf", "nascimento", "cadastro", "origem"], datas: [4, 5], linhas: () => BASE.clientes.map((c) => [c.id, c.nome, c.cidade, c.uf, D(c.nascimento), D(c.cadastro), c.origem]) },
  Metas: { tabela: "tbMetas", cab: ["loja_id", "mes", "meta"], linhas: () => BASE.metas.map((m) => [m.loja_id, m.mes, m.meta]) },
  Bruto: { tabela: "tbBruto", cab: ["id_venda", "data", "loja", "produto", "quantidade", "valor", "pagamento"],
    linhas: () => BASE.bruto.map((b) => [b.id_venda, b.data, b.loja, b.produto, /^\d+$/.test(b.quantidade) ? Number(b.quantidade) : b.quantidade, b.valor || null, b.pagamento]) }
};

export function criarPasta(nomes, pergunta = "") {
  const abas = [{ nome: "Respostas", linhas: [["Pergunta:", pergunta], ["Resposta:"]], fixas: 0, cols: 10, rows: 60 }];
  for (const n of nomes) {
    const a = ABAS[n];
    abas.push({ nome: n, tabela: a.tabela, linhas: [a.cab, ...a.linhas()], datas: a.datas, cols: a.cab.length + 6 });
  }
  const p = new Planilha(abas);
  // As linhas de rótulo da aba Respostas podem ser editadas; só os dados das outras abas são fixos.
  for (const k of [...p.abas[0].cel.keys()]) p.abas[0].cel.get(k).base = false;
  return p;
}

// Aplica um conjunto de células: { "Aba!B2": "=...", "Aba!L2:L966": "=F2*G2" (copia para baixo) }.
export function aplicar(p, celulas = {}) {
  for (const [alvo, conteudo] of Object.entries(celulas)) {
    const [aba, ref] = alvo.split("!");
    const [a, b] = ref.split(":");
    p.definir(aba, a, conteudo);
    if (b) p.preencher(aba, a, Number(b.replace(/\D/g, "")) - 1);
  }
}
