// Trilha "Analista de Dados" em 12 semanas: Excel, SQL, Google Sheets, Tableau, Power BI e Python.
import { EXCEL } from "./excel.js";
import { SQL } from "./sql.js";
import { SHEETS } from "./sheets.js";
import { TABLEAU } from "./tableau.js";
import { POWERBI } from "./powerbi.js";
import { PYTHON } from "./python.js";

export const BLOCOS = [EXCEL, SQL, SHEETS, TABLEAU, POWERBI, PYTHON];

// Tipo de cada tarefa e semana (a primeira metade das tarefas fica na 1ª semana do bloco).
for (const b of BLOCOS) {
  const metade = Math.ceil(b.tarefas.length / 2);
  b.tarefas.forEach((t, i) => {
    t.bloco = b;
    t.tipo = b.id === "sql" ? "sql" : b.id === "python" ? "python" : "manual";
    t.semana = b.semanas[i < metade ? 0 : 1];
    t.num = i + 1;
  });
}

export const TAREFAS = Object.fromEntries(BLOCOS.flatMap((b) => b.tarefas.map((t) => [t.id, t])));
export const TOTAL_TAREFAS = Object.keys(TAREFAS).length;
export const chaveTarefa = (id) => "anl_" + id;

export function progressoAnalista(progress = {}) {
  const feitos = Object.keys(TAREFAS).filter((id) => progress[chaveTarefa(id)]).length;
  return { feitos, total: TOTAL_TAREFAS, pct: Math.round((feitos / TOTAL_TAREFAS) * 100) };
}
