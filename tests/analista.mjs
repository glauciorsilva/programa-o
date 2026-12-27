// Testes da trilha Analista de Dados: estrutura, respostas calculáveis, consultas SQL e soluções Python.
// Rode com: node tests/analista.mjs
// O SQL usa o pacote sql.js se estiver instalado (npm i sql.js@1.10.3); o Python precisa de pandas e matplotlib.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";

const { BLOCOS, TAREFAS, TOTAL_TAREFAS } = await import("../public/js/analista/index.js");
const { SEED_ANALISTA, ARQUIVOS_PY, BASE } = await import("../public/js/analista/base.js");

// Mesmas semanas e quantidades do plano: 32, 45, 21, 37, 26 e 41 tarefas.
assert.deepEqual(BLOCOS.map((b) => [b.id, b.tarefas.length, b.semanas.join("-")]), [
  ["excel", 32, "1-2"], ["sql", 45, "3-4"], ["sheets", 21, "5-6"], ["tableau", 37, "7-8"], ["powerbi", 26, "9-10"], ["python", 41, "11-12"]
]);
assert.equal(TOTAL_TAREFAS, 202);
assert.equal(new Set(Object.keys(TAREFAS)).size, 202, "ids repetidos");
let respostas = 0;
for (const b of BLOCOS) {
  assert.ok(b.licoes.length >= 4 && b.mercado, `${b.id}: teoria e mercado`);
  assert.ok(b.tarefas.at(-1).projeto, `${b.id}: a última tarefa é o projeto`);
  for (const t of b.tarefas) {
    assert.ok(t.titulo && t.enunciado, t.id);
    if (t.tipo === "manual") {
      assert.ok(t.resposta || t.conferir, `${t.id}: precisa de resposta ou lista de conferência`);
      if (t.resposta) { respostas++; assert.ok(Number.isFinite(t.resposta.calc()), `${t.id}: resposta`); assert.ok(t.pergunta, `${t.id}: pergunta`); }
    }
    if (t.tipo === "sql") assert.ok(t.solucao, t.id);
    if (t.tipo === "python") assert.ok(t.solucao && t.teste && t.inicial, t.id);
  }
}
assert.equal(BASE.vendas.length, 965, "a base é determinística");
console.log(`✔ estrutura: ${TOTAL_TAREFAS} tarefas, ${respostas} respostas conferidas automaticamente`);

// Planilha do site: cada solução chega na resposta, e o modelo de "completar" (com lacunas) ainda não.
const { PLANILHAS } = await import("../public/js/planilha/tarefas.js");
const { criarPasta, aplicar } = await import("../public/js/planilha/pasta.js");
const { confereValor } = await import("../public/js/analista/conferir.js");
for (const [id, spec] of Object.entries(PLANILHAS)) {
  const t = TAREFAS[id];
  assert.ok(t?.resposta, `${id}: a tarefa precisa de resposta`);
  for (const modo of ["solucao", "completar"]) {
    const p = criarPasta(spec.abas, t.pergunta);
    aplicar(p, spec.inicio);
    aplicar(p, spec[modo]);
    const v = p.valor("Respostas", "B2");
    const certo = typeof v === "number" && confereValor(t.resposta, v);
    if (modo === "solucao") assert.ok(certo, `${id}: a solução da planilha deu ${v?.tipo || v}`);
    else assert.ok(!certo || Object.values(spec.completar).some((f) => /_{4,}/.test(f)), `${id}: o modelo de completar já está certo`);
    if (modo === "completar") assert.ok(Object.values(spec.completar).some((f) => /_{4,}/.test(f)), `${id}: o modelo precisa de lacunas ____`);
  }
}
console.log(`✔ planilha do site: ${Object.keys(PLANILHAS).length} tarefas de Excel e Sheets com solução conferida`);

// SQL: todas as soluções rodam no banco da trilha e devolvem uma tabela.
let initSqlJs = null;
try { initSqlJs = (await import("sql.js")).default; } catch { /* opcional */ }
if (initSqlJs) {
  const SQL = await initSqlJs();
  const db = new SQL.Database();
  db.exec(SEED_ANALISTA);
  // Resultado esperado de cada solução: número de linhas e soma dos números (confere se nada mudou sem querer).
  const ESPERADO = {"sq01":[6,21],"sq02":[20,1365.4],"sq03":[5,75.5],"sq04":[84,52101.94],"sq05":[120,71108.21],"sq06":[4,188.7],"sq07":[5,396],"sq08":[212,134135.31],"sq09":[8,0],"sq10":[20,1696.8],"sq11":[1,965],"sq12":[1,121980.73],"sq13":[1,0],"sq14":[20,0],"sq15":[4,121854.46],"sq16":[6,122840.46],"sq17":[14,1603],"sq18":[12,121854.46],"sq19":[4,122819.76],"sq20":[1,148],"sq21":[2,3.9],"sq22":[1,283],"sq23":[3,6602.02],"sq24":[2,2014.13],"sq25":[5,121854.46],"sq26":[30,121854.46],"sq27":[2,214],"sq28":[20,57319.46],"sq29":[5,236.4],"sq30":[8,93380.15],"sq31":[5,93528.15],"sq32":[6,35668.21],"sq33":[1,32],"sq34":[10,16035.25],"sq35":[86,6445],"sq36":[6,121875.46],"sq37":[5,100],"sq38":[12,898697.65],"sq39":[12,121933.96],"sq40":[6,25429.74],"sq41":[7,121854.46],"sq42":[9,148],"sq43":[1,100],"sq44":[20,0],"sq45":[4,179863.35]};
  for (const t of BLOCOS[1].tarefas) {
    const r = db.exec(t.solucao).pop();
    assert.ok(r && r.values.length, `${t.id}: a solução não devolveu linhas`);
    const soma = Math.round(r.values.flat().filter((v) => typeof v === "number").reduce((x, v) => x + v, 0) * 100) / 100;
    assert.deepEqual([r.values.length, soma], ESPERADO[t.id], `${t.id}: o resultado da solução mudou`);
  }
  console.log("✔ SQL: 45 soluções rodam no banco da trilha e dão o resultado esperado");
} else console.log("… SQL pulado (instale sql.js para testar)");

// Python: cada solução passa no próprio teste e o código inicial não passa.
const script = String.raw`
import json, sys, os, io, contextlib, tempfile
import matplotlib; matplotlib.use("Agg")
import matplotlib.pyplot as plt
d = json.load(sys.stdin)
os.chdir(tempfile.mkdtemp())
erros = []
for t in d["tasks"]:
    for modo in ("solucao", "inicial"):
        for n, c in d["files"].items(): open(n, "w", encoding="utf-8").write(c)
        plt.close("all"); ns = {}; buf = io.StringIO()
        try:
            with contextlib.redirect_stdout(buf): exec(compile(t[modo], t["id"], "exec"), ns)
            ns["__saida__"] = buf.getvalue()
            exec(compile(t["teste"], t["id"] + "_teste", "exec"), ns); ok = True
        except Exception as e:
            ok = False; msg = str(e)
        if modo == "solucao" and not ok: erros.append(t["id"] + " solução: " + msg)
        if modo == "inicial" and ok: erros.append(t["id"] + ": o código inicial já passa no teste")
print("\n".join(erros)); sys.exit(1 if erros else 0)
`;
const py = spawnSync("python3", ["-I", "-c", script], { input: JSON.stringify({ files: ARQUIVOS_PY, tasks: BLOCOS[5].tarefas.map(({ id, solucao, inicial, teste }) => ({ id, solucao, inicial, teste })) }), encoding: "utf8" });
if (/No module named/.test(py.stderr)) console.log("… Python pulado (instale pandas e matplotlib para testar)");
else {
  assert.equal(py.status, 0, "Python:\n" + py.stdout + py.stderr);
  console.log("✔ Python: 41 soluções passam e nenhum código inicial passa");
}
