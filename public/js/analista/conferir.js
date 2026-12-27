// Conferência das respostas numéricas da trilha Analista de Dados.
export function parseNumero(txt) {
  let s = String(txt ?? "").replace(/R\$|%|\s/g, "");
  if (!s) return NaN;
  if (s.includes(",") && s.includes(".")) s = s.replace(/\./g, "").replace(",", ".");
  else if (s.includes(",")) s = s.replace(",", ".");
  else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
  return Number(s);
}

// x: número digitado ou calculado. Percentual aceita 47,0 ou 0,47.
export function confereValor(resp, x) {
  if (!Number.isFinite(x)) return false;
  const e = resp.calc();
  if (resp.tipo === "inteiro") return Math.abs(x - e) < 0.5;
  if (resp.tipo === "pct") return Math.abs(x - e) <= 0.15 || (Math.abs(x) <= 1.5 && Math.abs(x * 100 - e) <= 0.15);
  // Dinheiro: só a diferença de arredondamento dos centavos.
  return Math.abs(x - e) <= Math.max(0.02, Math.abs(e) * 1e-5);
}

export const confere = (resp, txt) => confereValor(resp, parseNumero(txt));

export function mostraResposta(resp) {
  const e = resp.calc();
  if (resp.tipo === "inteiro") return String(Math.round(e));
  if (resp.tipo === "pct") return e.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + "%";
  return "R$ " + e.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
