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

// SQL: todas as soluções rodam no banco da trilha e devolvem uma tabela.
let initSqlJs = null;
try { initSqlJs = (await import("sql.js")).default; } catch { /* opcional */ }
if (initSqlJs) {
  const SQL = await initSqlJs();
  const db = new SQL.Database();
  db.exec(SEED_ANALISTA);
  for (const t of BLOCOS[1].tarefas) {
    const r = db.exec(t.solucao).pop();
    assert.ok(r && r.values.length, `${t.id}: a solução não devolveu linhas`);
  }
  console.log("✔ SQL: 45 soluções rodam no banco da trilha");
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
