// Motor de planilha do ProgrTotal: fórmulas no estilo do Excel e do Google Sheets em português
// (separador ; e vírgula decimal), com os nomes em inglês também. Roda no navegador e no Node.

export const LETRAS = (n) => { let s = ""; n++; while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; };
export const COLUNA = (s) => [...s.toUpperCase()].reduce((a, ch) => a * 26 + ch.charCodeAt(0) - 64, 0) - 1;
export const nomeCelula = (r, c) => LETRAS(c) + (r + 1);

export class Erro { constructor(tipo, msg = "") { this.tipo = tipo; this.msg = msg; } toString() { return this.tipo; } }
const E = (t, m) => new Erro(t, m);
const ehErro = (v) => v instanceof Erro;

/* =================== Datas (número de série do Excel) =================== */
const BASE_DATA = Date.UTC(1899, 11, 30);
export const serial = (a, m, d) => Math.round((Date.UTC(a, m - 1, d) - BASE_DATA) / 864e5);
export const serialDeISO = (s) => { const [a, m, d] = s.split("-").map(Number); return serial(a, m, d); };
const partes = (n) => { const dt = new Date(BASE_DATA + Math.floor(n) * 864e5); return { a: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate(), sem: dt.getUTCDay() }; };
const DIAS = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];
const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
function dataDeTexto(s) {
  s = String(s).trim();
  let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (m) return serial(+m[1], +m[2], +m[3]);
  m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (m) return serial(+m[3], +m[2], +m[1]);
  return null;
}

/* =================== Conversões =================== */
export function numeroDeTexto(s) {
  let t = String(s).trim().replace(/^R\$\s*/, "").replace(/\s/g, "");
  if (!t) return null;
  let pct = false;
  if (t.endsWith("%")) { pct = true; t = t.slice(0, -1); }
  if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, "").replace(",", ".");
  else if (/^-?\d+,\d+$/.test(t)) t = t.replace(",", ".");
  if (!/^-?(\d+\.?\d*|\.\d+)(e-?\d+)?$/i.test(t)) return null;
  return pct ? Number(t) / 100 : Number(t);
}
const vazio = (v) => v === null || v === undefined || v === "";
function num(v) {
  if (ehErro(v)) throw v;
  if (Array.isArray(v)) return num(v[0]?.[0]);
  if (vazio(v)) return 0;
  if (typeof v === "number") return v;
  if (typeof v === "boolean") return v ? 1 : 0;
  const n = numeroDeTexto(v);
  if (n === null) { const d = dataDeTexto(v); if (d !== null) return d; throw E("#VALOR!", `"${v}" não é número`); }
  return n;
}
export function texto(v) {
  if (ehErro(v)) throw v;
  if (Array.isArray(v)) return texto(v[0]?.[0]);
  if (vazio(v)) return "";
  if (typeof v === "boolean") return v ? "VERDADEIRO" : "FALSO";
  if (typeof v === "number") return String(Math.round(v * 1e10) / 1e10).replace(".", ",");
  return String(v);
}
function bool(v) {
  if (ehErro(v)) throw v;
  if (Array.isArray(v)) return bool(v[0]?.[0]);
  if (typeof v === "boolean") return v;
  if (vazio(v)) return false;
  if (typeof v === "number") return v !== 0;
  const s = String(v).toUpperCase();
  if (s === "VERDADEIRO" || s === "TRUE") return true;
  if (s === "FALSO" || s === "FALSE") return false;
  throw E("#VALOR!", `"${v}" não é VERDADEIRO nem FALSO`);
}
const matriz = (v) => (Array.isArray(v) ? v : [[v]]);
const plano = (v) => matriz(v).flat();
const escalar = (v) => (Array.isArray(v) ? v[0]?.[0] ?? null : v);

/* =================== Leitor de fórmulas =================== */
const RE_REF = /^(?:(?:'([^']+)'|([A-Za-zÀ-ú_][\wÀ-ú.]*))!)?(\$?[A-Za-z]{1,3}\$?\d+(?::\$?[A-Za-z]{1,3}\$?\d+)?|\$?[A-Za-z]{1,3}:\$?[A-Za-z]{1,3})(?![\w(])/;

function tokens(f) {
  const out = [];
  let i = 0;
  while (i < f.length) {
    const c = f[i];
    if (/\s/.test(c)) { i++; continue; }
    if (c === '"') {
      let s = ""; i++;
      while (i < f.length) { if (f[i] === '"') { if (f[i + 1] === '"') { s += '"'; i += 2; continue; } break; } s += f[i++]; }
      if (f[i] !== '"') throw E("#ERRO!", "Faltou fechar as aspas");
      i++; out.push({ t: "str", v: s }); continue;
    }
    const resto = f.slice(i);
    let m = resto.match(/^(tb[A-Za-zÀ-ú_]+)\[(@?)([^\]]+)\]/i) || resto.match(/^\[(@)([^\]]+)\]/);
    if (m) {
      if (m.length === 4) out.push({ t: "est", tabela: m[1], linha: m[2] === "@", coluna: m[3].trim() });
      else out.push({ t: "est", tabela: null, linha: true, coluna: m[2].trim() });
      i += m[0].length; continue;
    }
    m = resto.match(/^\d+(?:[.,]\d+)?(?:e-?\d+)?/i);
    if (m && !/^[A-Za-z$:(]/.test(resto.slice(m[0].length))) {
      out.push({ t: "num", v: Number(m[0].replace(",", ".")) });
      i += m[0].length; continue;
    }
    m = resto.match(RE_REF);
    if (m && !/^[A-Za-zÀ-ú_][\wÀ-ú.]*\(/.test(resto)) {
      out.push({ t: "ref", aba: m[1] || m[2] || null, alvo: m[3].toUpperCase() });
      i += m[0].length; continue;
    }
    m = resto.match(/^[A-Za-zÀ-ú_][\wÀ-ú.]*/);
    if (m) {
      const nome = m[0];
      i += nome.length;
      if (f[i] === "(") { out.push({ t: "fn", v: nome.toUpperCase() }); continue; }
      const u = nome.toUpperCase();
      if (u === "VERDADEIRO" || u === "TRUE") { out.push({ t: "bool", v: true }); continue; }
      if (u === "FALSO" || u === "FALSE") { out.push({ t: "bool", v: false }); continue; }
      throw E("#NOME?", `Não conheço "${nome}"`);
    }
    const dois = f.slice(i, i + 2);
    if (["<=", ">=", "<>"].includes(dois)) { out.push({ t: "op", v: dois }); i += 2; continue; }
    if ("+-*/^&=<>%".includes(c)) { out.push({ t: "op", v: c }); i++; continue; }
    if (c === "(" || c === ")") { out.push({ t: c }); i++; continue; }
    if (c === ";" || c === ",") { out.push({ t: "sep" }); i++; continue; }
    if (c === "{" || c === "}") throw E("#ERRO!", "Matrizes com { } não funcionam aqui");
    throw E("#ERRO!", `Caractere inesperado: ${c}`);
  }
  return out;
}

export function analisar(formula) {
  const tk = tokens(formula);
  let p = 0;
  const ver = () => tk[p];
  const pega = (t) => { const x = tk[p]; if (!x || (t && x.t !== t)) throw E("#ERRO!", t === ")" ? "Faltou fechar um parêntese" : "Fórmula incompleta"); p++; return x; };
  const op = (...ops) => ver()?.t === "op" && ops.includes(ver().v);
  function comparacao() { let a = concat(); while (op("=", "<>", "<", ">", "<=", ">=")) { const o = pega().v; a = { k: "bin", o, a, b: concat() }; } return a; }
  function concat() { let a = soma(); while (op("&")) { pega(); a = { k: "bin", o: "&", a, b: soma() }; } return a; }
  function soma() { let a = mult(); while (op("+", "-")) { const o = pega().v; a = { k: "bin", o, a, b: mult() }; } return a; }
  function mult() { let a = pot(); while (op("*", "/")) { const o = pega().v; a = { k: "bin", o, a, b: pot() }; } return a; }
  function pot() { let a = unario(); while (op("^")) { pega(); a = { k: "bin", o: "^", a, b: unario() }; } return a; }
  function unario() { if (op("-")) { pega(); return { k: "neg", a: unario() }; } if (op("+")) { pega(); return unario(); } return pct(); }
  function pct() { let a = prim(); while (op("%")) { pega(); a = { k: "bin", o: "/", a, b: { k: "num", v: 100 } }; } return a; }
  function prim() {
    const x = pega();
    if (x.t === "num") return { k: "num", v: x.v };
    if (x.t === "str") return { k: "str", v: x.v };
    if (x.t === "bool") return { k: "bool", v: x.v };
    if (x.t === "ref") return { k: "ref", aba: x.aba, alvo: x.alvo };
    if (x.t === "est") return { k: "est", ...x };
    if (x.t === "(") { const e = comparacao(); pega(")"); return e; }
    if (x.t === "fn") {
      pega("(");
      const args = [];
      if (ver()?.t !== ")") {
        for (;;) {
          if (ver()?.t === "sep" || ver()?.t === ")") args.push({ k: "vazio" });
          else args.push(comparacao());
          if (ver()?.t === "sep") { pega(); continue; }
          break;
        }
      }
      pega(")");
      return { k: "fn", nome: x.v, args };
    }
    throw E("#ERRO!", "Fórmula incompleta");
  }
  const arvore = comparacao();
  if (p < tk.length) throw E("#ERRO!", "Sobrou algo no fim da fórmula (confira os ; e os parênteses)");
  return arvore;
}

/* =================== Critérios (SOMASE, CONT.SE…) =================== */
function criterio(c) {
  if (ehErro(c)) throw c;
  if (typeof c === "number") return (v) => (typeof v === "number" ? Math.abs(v - c) < 1e-9 : numeroDeTexto(v ?? "") === c);
  if (typeof c === "boolean") return (v) => v === c;
  let s = texto(c), o = "=";
  const m = s.match(/^(<=|>=|<>|<|>|=)/);
  if (m) { o = m[1]; s = s.slice(o.length); }
  const n = s === "" ? null : numeroDeTexto(s) ?? dataDeTexto(s);
  if (n !== null && n !== undefined) {
    return (v) => {
      const x = typeof v === "number" ? v : vazio(v) ? null : numeroDeTexto(v);
      if (x === null) return o === "<>";
      return { "=": x === n, "<>": x !== n, "<": x < n, ">": x > n, "<=": x <= n, ">=": x >= n }[o];
    };
  }
  if (o === "=" || o === "<>") {
    if (s === "") return (v) => (o === "=" ? vazio(v) : !vazio(v));
    const re = new RegExp("^" + s.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/~\*/g, "\u0001").replace(/\*/g, ".*").replace(/\?/g, ".").replace(/\u0001/g, "\\*") + "$", "i");
    return (v) => { const t = vazio(v) ? "" : texto(v); return o === "=" ? re.test(t) : !re.test(t); };
  }
  const sl = s.toLowerCase();
  return (v) => { const t = texto(v).toLowerCase(); return { "<": t < sl, ">": t > sl, "<=": t <= sl, ">=": t >= sl }[o]; };
}
function paresCriterio(args, inicio) {
  const pares = [];
  for (let i = inicio; i < args.length; i += 2) pares.push([plano(args[i]), criterio(escalar(args[i + 1]))]);
  return pares;
}
const passa = (pares, i) => pares.every(([vals, f]) => f(vals[i]));

/* =================== Funções =================== */
const nums = (args) => args.flatMap((a) => (Array.isArray(a) ? a.flat().filter((v) => typeof v === "number" || ehErro(v)) : [a])).map((v) => { if (ehErro(v)) throw v; return num(v); });
function formatar(v, f) {
  const fmt = String(f);
  if (/[adymhs]/i.test(fmt.replace(/"[^"]*"/g, ""))) {
    const n = num(v), d = partes(n);
    return fmt.replace(/aaaa|yyyy|aa|yy|dddd|ddd|dd|d|mmmm|mmm|mm|m/gi, (t) => {
      const x = t.toLowerCase();
      if (x === "aaaa" || x === "yyyy") return String(d.a);
      if (x === "aa" || x === "yy") return String(d.a).slice(2);
      if (x === "dddd") return DIAS[d.sem];
      if (x === "ddd") return DIAS[d.sem].slice(0, 3);
      if (x === "dd") return String(d.d).padStart(2, "0");
      if (x === "d") return String(d.d);
      if (x === "mmmm") return MESES[d.m - 1];
      if (x === "mmm") return MESES[d.m - 1].slice(0, 3);
      if (x === "mm") return String(d.m).padStart(2, "0");
      return String(d.m);
    });
  }
  const n = num(v);
  const pct = fmt.includes("%");
  const casas = (fmt.split(/[,.]/)[1] || "").replace(/[^0#]/g, "").length;
  return (pct ? n * 100 : n).toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas, useGrouping: /#\.#|0\.0{3}|#,#/.test(fmt) }) + (pct ? "%" : "");
}
function buscaIgual(valor, lista) {
  const f = criterio(typeof valor === "string" ? "=" + valor.replace(/[*?~]/g, "~$&") : valor);
  return lista.findIndex((x) => f(x));
}

const FUNCOES = {
  SOMA: (a) => nums(a).reduce((s, x) => s + x, 0),
  "MÉDIA": (a) => { const n = nums(a); if (!n.length) throw E("#DIV/0!"); return n.reduce((s, x) => s + x, 0) / n.length; },
  "MÁXIMO": (a) => { const n = nums(a); return n.length ? Math.max(...n) : 0; },
  "MÍNIMO": (a) => { const n = nums(a); return n.length ? Math.min(...n) : 0; },
  "CONT.NÚM": (a) => a.flatMap(plano).filter((v) => typeof v === "number").length,
  "CONT.VALORES": (a) => a.flatMap(plano).filter((v) => !vazio(v)).length,
  "CONTAR.VAZIO": (a) => a.flatMap(plano).filter((v) => vazio(v)).length,
  "CONT.SE": (a) => { const v = plano(a[0]), f = criterio(escalar(a[1])); return v.filter((x) => f(x)).length; },
  "CONT.SES": (a) => { const p = paresCriterio(a, 0); return p[0][0].filter((_, i) => passa(p, i)).length; },
  SOMASE: (a) => { const v = plano(a[0]), f = criterio(escalar(a[1])), s = a.length > 2 ? plano(a[2]) : v; return v.reduce((t, x, i) => t + (f(x) && typeof s[i] === "number" ? s[i] : 0), 0); },
  SOMASES: (a) => { const s = plano(a[0]), p = paresCriterio(a, 1); return s.reduce((t, x, i) => t + (typeof x === "number" && passa(p, i) ? x : 0), 0); },
  "MÉDIASE": (a) => { const v = plano(a[0]), f = criterio(escalar(a[1])), s = a.length > 2 ? plano(a[2]) : v; const n = s.filter((x, i) => f(v[i]) && typeof x === "number"); if (!n.length) throw E("#DIV/0!"); return n.reduce((t, x) => t + x, 0) / n.length; },
  "MÉDIASES": (a) => { const s = plano(a[0]), p = paresCriterio(a, 1); const n = s.filter((x, i) => typeof x === "number" && passa(p, i)); if (!n.length) throw E("#DIV/0!"); return n.reduce((t, x) => t + x, 0) / n.length; },
  SOMARPRODUTO: (a) => { const l = a.map(plano); return l[0].reduce((t, _, i) => t + l.reduce((p, x) => p * (typeof x[i] === "number" ? x[i] : typeof x[i] === "boolean" ? +x[i] : 0), 1), 0); },
  ARRED: (a) => { const d = a.length > 1 ? num(a[1]) : 0, f = 10 ** d; return Math.round((num(a[0]) + Math.sign(num(a[0])) * 1e-12) * f) / f; },
  INT: (a) => Math.floor(num(a[0])),
  ABS: (a) => Math.abs(num(a[0])),
  SE: (a) => (bool(a[0]) ? (a.length > 1 ? a[1] : true) : a.length > 2 ? a[2] : false),
  SES: (a) => { for (let i = 0; i < a.length; i += 2) if (bool(a[i])) return a[i + 1]; throw E("#N/D", "Nenhuma condição do SES foi verdadeira"); },
  E: (a) => a.flatMap(plano).every((v) => bool(v)),
  OU: (a) => a.flatMap(plano).some((v) => bool(v)),
  "NÃO": (a) => !bool(a[0]),
  "ÉNÚM": (a) => typeof escalar(a[0]) === "number",
  "ÉCÉL.VAZIA": (a) => vazio(escalar(a[0])),
  "ÉERROS": (a) => ehErro(escalar(a[0])),
  "ÉERRO": (a) => ehErro(escalar(a[0])),
  "PROCV": (a) => {
    const v = escalar(a[0]), t = matriz(a[1]), c = num(a[2]), aprox = a.length > 3 ? bool(a[3]) : true;
    if (c < 1 || c > (t[0]?.length || 0)) throw E("#REF!", "O número da coluna é maior que a tabela");
    const col = t.map((l) => l[0]);
    let i = buscaIgual(v, col);
    if (i < 0 && aprox && typeof v === "number") { for (let k = 0; k < col.length; k++) if (typeof col[k] === "number" && col[k] <= v) i = k; }
    if (i < 0) throw E("#N/D", `Não achei ${texto(v)} na primeira coluna`);
    return t[i][c - 1];
  },
  PROCX: (a) => {
    const v = escalar(a[0]), procura = plano(a[1]), ret = matriz(a[2]);
    const i = buscaIgual(v, procura);
    if (i < 0) { if (a.length > 3 && a[3] !== undefined) return a[3]; throw E("#N/D", `Não achei ${texto(v)}`); }
    return ret.length === procura.length ? (ret[i].length === 1 ? ret[i][0] : [ret[i]]) : ret[0][i];
  },
  "ÍNDICE": (a) => {
    const t = matriz(a[0]); let l = num(a[1]), c = a.length > 2 ? num(a[2]) : 1;
    if (t.length === 1 && a.length === 2) { c = l; l = 1; }
    const v = t[l - 1]?.[c - 1];
    if (v === undefined) throw E("#REF!", "Linha ou coluna fora da tabela");
    return v;
  },
  CORRESP: (a) => {
    const v = escalar(a[0]), l = plano(a[1]), tipo = a.length > 2 ? num(a[2]) : 1;
    let i = tipo === 0 ? buscaIgual(v, l) : -1;
    if (tipo !== 0) for (let k = 0; k < l.length; k++) if (typeof l[k] === "number" && (tipo > 0 ? l[k] <= num(v) : l[k] >= num(v))) i = k;
    if (i < 0) throw E("#N/D", `Não achei ${texto(v)}`);
    return i + 1;
  },
  SEERRO: () => null, // tratado no avaliador
  "SENÃODISP": () => null,
  LINS: (a) => matriz(a[0]).length,
  COLS: (a) => matriz(a[0])[0]?.length || 0,
  ARRUMAR: (a) => texto(escalar(a[0])).trim().replace(/ {2,}/g, " "),
  "PRI.MAIÚSCULA": (a) => texto(escalar(a[0])).toLowerCase().replace(/(^|[^\p{L}])(\p{L})/gu, (m, p, l) => p + l.toUpperCase()),
  "MAIÚSCULA": (a) => texto(escalar(a[0])).toUpperCase(),
  "MINÚSCULA": (a) => texto(escalar(a[0])).toLowerCase(),
  SUBSTITUIR: (a) => texto(escalar(a[0])).split(texto(escalar(a[1]))).join(texto(escalar(a[2]))),
  VALOR: (a) => { const v = escalar(a[0]); if (typeof v === "number") return v; const n = numeroDeTexto(v); if (n === null) throw E("#VALOR!", `"${texto(v)}" não vira número`); return n; },
  ESQUERDA: (a) => texto(escalar(a[0])).slice(0, a.length > 1 ? num(a[1]) : 1),
  DIREITA: (a) => { const s = texto(escalar(a[0])), n = a.length > 1 ? num(a[1]) : 1; return n ? s.slice(-n) : ""; },
  "EXT.TEXTO": (a) => texto(escalar(a[0])).substr(num(a[1]) - 1, num(a[2])),
  "NÚM.CARACT": (a) => texto(escalar(a[0])).length,
  LOCALIZAR: (a) => { const i = texto(escalar(a[1])).toLowerCase().indexOf(texto(escalar(a[0])).toLowerCase(), (a.length > 2 ? num(a[2]) : 1) - 1); if (i < 0) throw E("#VALOR!", "Texto não encontrado"); return i + 1; },
  PROCURAR: (a) => { const i = texto(escalar(a[1])).indexOf(texto(escalar(a[0])), (a.length > 2 ? num(a[2]) : 1) - 1); if (i < 0) throw E("#VALOR!", "Texto não encontrado"); return i + 1; },
  CONCATENAR: (a) => a.flatMap(plano).map(texto).join(""),
  TEXTO: (a) => formatar(escalar(a[0]), texto(escalar(a[1]))),
  DATA: (a) => serial(num(a[0]), num(a[1]), num(a[2])),
  "DATA.VALOR": (a) => { const v = escalar(a[0]); if (typeof v === "number") return v; const d = dataDeTexto(v); if (d === null) throw E("#VALOR!", `"${texto(v)}" não é uma data`); return d; },
  ANO: (a) => partes(num(escalar(a[0]))).a,
  "MÊS": (a) => partes(num(escalar(a[0]))).m,
  DIA: (a) => partes(num(escalar(a[0]))).d,
  "DIA.DA.SEMANA": (a) => { const s = partes(num(escalar(a[0]))).sem, t = a.length > 1 ? num(a[1]) : 1; return t === 2 ? ((s + 6) % 7) + 1 : t === 3 ? (s + 6) % 7 : s + 1; },
  "FIMMÊS": (a) => { const d = partes(num(escalar(a[0]))); return serial(d.a, d.m + num(a[1]) + 1, 1) - 1; },
  HOJE: () => { const d = new Date(); return serial(d.getFullYear(), d.getMonth() + 1, d.getDate()); },
  // Funções que devolvem várias células (transbordam para as vizinhas)
  "ÚNICO": (a) => { const vist = new Set(), out = []; for (const l of matriz(a[0])) { const k = JSON.stringify(l); if (!vist.has(k)) { vist.add(k); out.push(l); } } return out; },
  FILTRO: (a) => {
    const t = matriz(a[0]); let seVazio;
    const conds = [];
    for (const c of a.slice(1)) { const m = matriz(c); if (m.length === t.length && m.length > 1) conds.push(m.map((l) => l[0])); else if (m.length === t.length) conds.push(m.map((l) => l[0])); else seVazio = c; }
    const out = t.filter((_, i) => conds.every((c) => bool(c[i])));
    if (!out.length) { if (seVazio !== undefined) return seVazio; throw E("#N/D", "O FILTRO não achou nenhuma linha"); }
    return out;
  },
  CLASSIFICAR: (a) => {
    const t = matriz(a[0]).slice(), c = a.length > 1 ? num(a[1]) - 1 : 0, cresc = a.length > 2 ? (typeof escalar(a[2]) === "number" ? num(a[2]) >= 0 : bool(a[2])) : true;
    return t.sort((x, y) => { const p = x[c], q = y[c]; const r = typeof p === "number" && typeof q === "number" ? p - q : texto(p).localeCompare(texto(q), "pt-BR"); return cresc ? r : -r; });
  },
  ARRAYFORMULA: (a) => a[0],
  SPLIT: (a) => [texto(escalar(a[0])).split(texto(escalar(a[1]))).map((s) => { const n = numeroDeTexto(s); return n === null ? s : n; })],
  REGEXEXTRACT: (a) => mapear(a[0], (s) => { const m = texto(s).match(new RegExp(texto(escalar(a[1])))); if (!m) throw E("#N/D", "O padrão não foi encontrado"); return m[1] ?? m[0]; }),
  REGEXREPLACE: (a) => mapear(a[0], (s) => texto(s).replace(new RegExp(texto(escalar(a[1])), "g"), texto(escalar(a[2])))),
  REGEXMATCH: (a) => mapear(a[0], (s) => new RegExp(texto(escalar(a[1]))).test(texto(s)))
};
function mapear(v, f) { return Array.isArray(v) ? v.map((l) => l.map((x) => { try { return f(x); } catch (e) { return ehErro(e) ? e : E("#ERRO!"); } })) : f(v); }

const SINONIMOS = {
  SUM: "SOMA", AVERAGE: "MÉDIA", MEDIA: "MÉDIA", MAX: "MÁXIMO", MAXIMO: "MÁXIMO", MIN: "MÍNIMO", MINIMO: "MÍNIMO",
  COUNT: "CONT.NÚM", "CONT.NUM": "CONT.NÚM", COUNTA: "CONT.VALORES", COUNTBLANK: "CONTAR.VAZIO", COUNTIF: "CONT.SE", COUNTIFS: "CONT.SES",
  SUMIF: "SOMASE", SUMIFS: "SOMASES", AVERAGEIF: "MÉDIASE", AVERAGEIFS: "MÉDIASES", MEDIASE: "MÉDIASE", MEDIASES: "MÉDIASES", SUMPRODUCT: "SOMARPRODUTO",
  ROUND: "ARRED", IF: "SE", IFS: "SES", AND: "E", OR: "OU", NOT: "NÃO", NAO: "NÃO", ISNUMBER: "ÉNÚM", ISBLANK: "ÉCÉL.VAZIA", ISERROR: "ÉERROS",
  VLOOKUP: "PROCV", XLOOKUP: "PROCX", INDEX: "ÍNDICE", INDICE: "ÍNDICE", MATCH: "CORRESP", IFERROR: "SEERRO", IFNA: "SENÃODISP",
  ROWS: "LINS", COLUMNS: "COLS", TRIM: "ARRUMAR", PROPER: "PRI.MAIÚSCULA", "PRI.MAIUSCULA": "PRI.MAIÚSCULA", UPPER: "MAIÚSCULA", MAIUSCULA: "MAIÚSCULA",
  LOWER: "MINÚSCULA", MINUSCULA: "MINÚSCULA", SUBSTITUTE: "SUBSTITUIR", VALUE: "VALOR", LEFT: "ESQUERDA", RIGHT: "DIREITA", MID: "EXT.TEXTO",
  LEN: "NÚM.CARACT", SEARCH: "LOCALIZAR", FIND: "PROCURAR", CONCAT: "CONCATENAR", CONCATENATE: "CONCATENAR", TEXT: "TEXTO", DATE: "DATA",
  DATEVALUE: "DATA.VALOR", "DATA.VALOR": "DATA.VALOR", DATAVALOR: "DATA.VALOR", YEAR: "ANO", MONTH: "MÊS", MES: "MÊS", DAY: "DIA", WEEKDAY: "DIA.DA.SEMANA",
  EOMONTH: "FIMMÊS", FIMMES: "FIMMÊS", TODAY: "HOJE", UNIQUE: "ÚNICO", UNICO: "ÚNICO", FILTER: "FILTRO", SORT: "CLASSIFICAR", "ÉCEL.VAZIA": "ÉCÉL.VAZIA"
};
const SEM_SUPORTE = { QUERY: "QUERY só existe no Google Sheets. Aqui, faça a mesma conta com SOMASE, SOMASES ou CONT.SES", IMPORTRANGE: "IMPORTRANGE só funciona no Google Sheets", SPARKLINE: "SPARKLINE só funciona no Google Sheets" };
export const nomeFuncao = (n) => SINONIMOS[n] || n;
export const FUNCOES_DISPONIVEIS = Object.keys(FUNCOES).filter((n) => !["SENÃODISP", "ÉERRO"].includes(n));
const DEVOLVE_DATA = new Set(["DATA", "DATA.VALOR", "FIMMÊS", "HOJE"]);
const ELEMENTO = new Set(["TEXTO", "ARRUMAR", "PRI.MAIÚSCULA", "MAIÚSCULA", "MINÚSCULA", "SUBSTITUIR", "VALOR", "ESQUERDA", "DIREITA", "EXT.TEXTO",
  "NÚM.CARACT", "ANO", "MÊS", "DIA", "DIA.DA.SEMANA", "ARRED", "INT", "ABS", "DATA.VALOR", "PROCV", "PROCX", "LOCALIZAR", "PROCURAR", "ÉNÚM", "ÉCÉL.VAZIA", "ÉERROS"]);
// Estas recebem intervalos inteiros; um erro numa célula só atrapalha se a função precisar daquela célula.
const AGREGA = new Set(["SOMA", "MÉDIA", "MÁXIMO", "MÍNIMO", "CONT.NÚM", "CONT.VALORES", "CONTAR.VAZIO", "CONT.SE", "CONT.SES", "SOMASE", "SOMASES", "MÉDIASE", "MÉDIASES",
  "SOMARPRODUTO", "LINS", "COLS", "ÚNICO", "FILTRO", "CLASSIFICAR", "ARRAYFORMULA", "E", "OU", "PROCV", "PROCX", "ÍNDICE", "CORRESP", "CONCATENAR"]);

/* =================== A planilha =================== */
export class Planilha {
  // abas: [{ nome, tabela?, linhas: [[valores]], datas?: [índices de coluna], fixas?: número de linhas protegidas, cols, rows }]
  constructor(abas) {
    this.abas = abas.map((a) => ({
      nome: a.nome, tabela: a.tabela || null, cols: a.cols || Math.max(12, (a.linhas[0]?.length || 0) + 6),
      rows: a.rows || Math.max(40, a.linhas.length + 20), fixas: a.fixas ?? a.linhas.length, datas: new Set(a.datas || []),
      cel: new Map(a.linhas.flatMap((l, r) => l.map((v, c) => [r + "," + c, { base: true, v }]).filter(([, x]) => !vazio(x.v)))),
      formulas: new Set()
    }));
    this.ult = new Map();
    this.memo = new Map();
    this.transb = new Map();
  }
  aba(nome) {
    if (!nome) return null;
    const n = nome.toLowerCase();
    return this.abas.find((a) => a.nome.toLowerCase() === n) || null;
  }
  fixa(aba, r, c) { const x = aba.cel.get(r + "," + c); return !!x?.base; }
  entrada(aba, r, c) { const x = aba.cel.get(r + "," + c); return x ? (x.f !== undefined ? x.f : texto(x.v) === "" ? "" : x.base && aba.datas.has(c) && typeof x.v === "number" ? this.mostrar(x.v, true) : String(x.v).replace(/^(-?\d+)\.(\d+)$/, "$1,$2")) : ""; }
  definir(nomeAba, ref, entradaTexto) {
    const aba = typeof nomeAba === "string" ? this.aba(nomeAba) : nomeAba;
    const [r, c] = typeof ref === "string" ? posicao(ref) : ref;
    if (this.fixa(aba, r, c)) throw new Error("Esta célula faz parte dos dados e não pode ser alterada");
    const k = r + "," + c, s = String(entradaTexto ?? "");
    aba.formulas.delete(k);
    this.ult.clear();
    if (!s.trim()) aba.cel.delete(k);
    else if (s.startsWith("=")) {
      let arvore = null, erro = null;
      try { arvore = analisar(s.slice(1)); } catch (e) { erro = ehErro(e) ? e : E("#ERRO!", e.message); }
      aba.cel.set(k, { f: s, arvore, erro });
      aba.formulas.add(k);
    } else {
      const n = numeroDeTexto(s), d = n === null ? dataDeTexto(s) : null;
      aba.cel.set(k, { v: n !== null ? n : d !== null ? d : s, data: d !== null, txt: s });
    }
    this.memo.clear();
    this.transb.clear();
  }
  // Copia a fórmula da célula para baixo, ajustando as referências relativas (como arrastar a alça).
  preencher(nomeAba, ref, ate) {
    const aba = this.aba(nomeAba), [r, c] = posicao(ref), x = aba.cel.get(r + "," + c);
    if (!x) return 0;
    let n = 0;
    for (let i = r + 1; i <= ate; i++) {
      if (this.fixa(aba, i, c)) continue;
      this.definir(aba, [i, c], x.f !== undefined ? deslocar(x.f, i - r, 0) : x.txt ?? texto(x.v));
      n++;
    }
    return n;
  }
  ultimaLinha(aba) {
    if (this.ult.has(aba.nome)) return this.ult.get(aba.nome);
    let m = 0;
    for (const k of aba.cel.keys()) { const r = +k.split(",")[0]; if (r > m) m = r; }
    this.ult.set(aba.nome, m);
    return m;
  }
  valor(nomeAba, ref) {
    const aba = typeof nomeAba === "string" ? this.aba(nomeAba) : nomeAba;
    const [r, c] = typeof ref === "string" ? posicao(ref) : ref;
    return this.calc(aba, r, c);
  }
  calc(aba, r, c) {
    const k = aba.nome + "!" + r + "," + c;
    if (this.memo.has(k)) { const v = this.memo.get(k); if (v === CALCULANDO) return E("#CIRC!", "Referência circular: a fórmula depende dela mesma"); return v; }
    const x = aba.cel.get(r + "," + c);
    if (!x) return this.transbordo(aba, r, c);
    if (x.f === undefined) return x.v;
    if (x.erro) return x.erro;
    this.memo.set(k, CALCULANDO);
    let v;
    try { v = this.avaliar(x.arvore, { aba, r, c }); } catch (e) { v = ehErro(e) ? e : E("#ERRO!", e.message); }
    if (Array.isArray(v)) {
      if (v.length === 1 && v[0].length === 1) v = v[0][0];
      else { this.registrarTransbordo(aba, r, c, v); v = v[0][0]; }
    }
    if (vazio(v) && v !== "") v = 0;
    this.memo.set(k, v);
    return v;
  }
  registrarTransbordo(aba, r, c, m) {
    for (let i = 0; i < m.length; i++) for (let j = 0; j < m[i].length; j++) if (i || j) this.transb.set(aba.nome + "!" + (r + i) + "," + (c + j), m[i][j] ?? "");
  }
  transbordo(aba, r, c) {
    const k = aba.nome + "!" + r + "," + c;
    if (this.transb.has(k)) return this.transb.get(k);
    // Calcula fórmulas acima e à esquerda que possam transbordar até aqui.
    for (const kk of aba.formulas) {
      const [rr, cc] = kk.split(",").map(Number);
      if ((cc === c && rr < r) || (rr === r && cc < c) || (rr < r && cc < c)) {
        if (!this.memo.has(aba.nome + "!" + kk)) this.calc(aba, rr, cc);
        if (this.transb.has(k)) return this.transb.get(k);
      }
    }
    return null;
  }
  ehData(aba, r, c) {
    const x = aba.cel.get(r + "," + c);
    if (!x) return false;
    if (x.base) return aba.datas.has(c);
    if (x.data) return true;
    return x.arvore?.k === "fn" && DEVOLVE_DATA.has(nomeFuncao(x.arvore.nome));
  }
  mostrar(v, data = false) {
    if (ehErro(v)) return v.tipo;
    if (v === null || v === undefined) return "";
    if (typeof v === "boolean") return v ? "VERDADEIRO" : "FALSO";
    if (typeof v === "number") {
      if (data && v > 0 && v < 2958466) { const d = partes(v); return `${String(d.d).padStart(2, "0")}/${String(d.m).padStart(2, "0")}/${d.a}`; }
      return v.toLocaleString("pt-BR", { maximumFractionDigits: Math.abs(v) < 1 && v !== 0 ? 4 : 2 });
    }
    return String(v);
  }
  colunaDaTabela(nomeTabela, coluna, ctx) {
    const aba = nomeTabela ? this.abas.find((a) => (a.tabela || "").toLowerCase() === nomeTabela.toLowerCase()) : ctx.aba;
    if (!aba) throw E("#REF!", `Não existe a tabela ${nomeTabela}`);
    for (let c = 0; c < aba.cols; c++) {
      const h = aba.cel.get("0," + c);
      if (h && texto(h.f !== undefined ? this.calc(aba, 0, c) : h.v).trim().toLowerCase() === coluna.toLowerCase()) return { aba, c };
    }
    throw E("#REF!", `A tabela ${aba.tabela || aba.nome} não tem a coluna ${coluna}`);
  }
  intervalo(aba, r1, c1, r2, c2) {
    const out = [];
    for (let r = r1; r <= r2; r++) { const l = []; for (let c = c1; c <= c2; c++) l.push(this.calc(aba, r, c)); out.push(l); }
    return out;
  }
  avaliar(n, ctx) {
    switch (n.k) {
      case "num": case "str": case "bool": return n.v;
      case "vazio": return null;
      case "neg": return mapa1(this.avaliar(n.a, ctx), (x) => -num(x));
      case "ref": {
        const aba = n.aba ? this.aba(n.aba) : ctx.aba;
        if (!aba) throw E("#REF!", `Não existe a aba ${n.aba}`);
        const [a, b] = n.alvo.replace(/\$/g, "").split(":");
        if (!b) { const [r, c] = posicao(a); return this.calc(aba, r, c); }
        if (/^[A-Z]+$/.test(a)) { const last = Math.max(this.ultimaLinha(aba), 1); return this.intervalo(aba, 0, COLUNA(a), last, COLUNA(b)); }
        const [r1, c1] = posicao(a), [r2, c2] = posicao(b);
        return this.intervalo(aba, Math.min(r1, r2), Math.min(c1, c2), Math.max(r1, r2), Math.max(c1, c2));
      }
      case "est": {
        const { aba, c } = this.colunaDaTabela(n.tabela, n.coluna, ctx);
        if (n.linha) { if (aba !== ctx.aba) throw E("#VALOR!", "[@coluna] só funciona dentro da própria tabela"); return this.calc(aba, ctx.r, c); }
        return this.intervalo(aba, 1, c, Math.max(this.ultimaLinha(aba), 1), c);
      }
      case "bin": {
        const a = this.avaliar(n.a, ctx), b = this.avaliar(n.b, ctx);
        return mapa2(a, b, (x, y) => operar(n.o, x, y));
      }
      case "fn": {
        const nome = nomeFuncao(n.nome);
        if (SEM_SUPORTE[nome]) throw E("#NOME?", SEM_SUPORTE[nome]);
        if (nome === "SEERRO" || nome === "SENÃODISP") {
          let v;
          try { v = this.avaliar(n.args[0], ctx); } catch (e) { if (!ehErro(e)) throw e; v = e; }
          const troca = (x) => (ehErro(x) && (nome === "SEERRO" || x.tipo === "#N/D") ? this.avaliar(n.args[1] || { k: "str", v: "" }, ctx) : x);
          return Array.isArray(v) ? v.map((l) => l.map((x) => escalar(troca(x)))) : troca(v);
        }
        if (nome === "SE" || nome === "SES") {
          // Avalia só o lado escolhido (e funciona linha a linha com matrizes).
          const cond = this.avaliar(n.args[0], ctx);
          if (nome === "SE" && Array.isArray(cond)) {
            const a = n.args[1] ? this.avaliar(n.args[1], ctx) : true, b = n.args[2] ? this.avaliar(n.args[2], ctx) : false;
            return mapa2(mapa2(cond, a, (x, y) => [x, y]), b, (xy, z) => (bool(xy[0]) ? xy[1] : z));
          }
          if (nome === "SE") return bool(cond) ? (n.args[1] ? this.avaliar(n.args[1], ctx) : true) : n.args[2] ? this.avaliar(n.args[2], ctx) : false;
          if (bool(cond)) return this.avaliar(n.args[1], ctx);
          for (let i = 2; i < n.args.length; i += 2) if (bool(this.avaliar(n.args[i], ctx))) return this.avaliar(n.args[i + 1], ctx);
          throw E("#N/D", "Nenhuma condição do SES foi verdadeira");
        }
        const f = FUNCOES[nome];
        if (!f) throw E("#NOME?", `A função ${n.nome} não existe (ou não funciona aqui)`);
        const args = n.args.map((a) => { try { return this.avaliar(a, ctx); } catch (e) { if (ehErro(e)) return e; throw e; } });
        if (!["ÉNÚM", "ÉERROS", "ÉERRO", "ÉCÉL.VAZIA"].includes(nome)) { const e = args.find((x) => ehErro(x)); if (e && !AGREGA.has(nome)) throw e; }
        // Funções de uma célula aplicadas a um intervalo (como no ARRAYFORMULA): calcula item a item.
        if (ELEMENTO.has(nome) && Array.isArray(args[0])) return mapear(args[0], (x) => { const r = f([x, ...args.slice(1)]); return Array.isArray(r) ? r[0]?.[0] : r; });
        return f(args);
      }
    }
    throw E("#ERRO!");
  }
}
const CALCULANDO = Symbol("calculando");

function operar(o, x, y) {
  if (ehErro(x)) return x;
  if (ehErro(y)) return y;
  try {
    switch (o) {
      case "+": return num(x) + num(y);
      case "-": return num(x) - num(y);
      case "*": return num(x) * num(y);
      case "/": { const d = num(y); if (d === 0) return E("#DIV/0!", "Divisão por zero"); return num(x) / d; }
      case "^": return num(x) ** num(y);
      case "&": return texto(x) + texto(y);
      default: {
        let p = x, q = y;
        if (vazio(p)) p = typeof q === "number" ? 0 : "";
        if (vazio(q)) q = typeof p === "number" ? 0 : "";
        let r;
        if (typeof p === "number" && typeof q === "number") r = p - q;
        else if (typeof p === "boolean" && typeof q === "boolean") r = +p - +q;
        else r = texto(p).toLowerCase().localeCompare(texto(q).toLowerCase(), "pt-BR");
        return { "=": r === 0, "<>": r !== 0, "<": r < 0, ">": r > 0, "<=": r <= 0, ">=": r >= 0 }[o] || (Math.abs(r) < 1e-9 && o === "=");
      }
    }
  } catch (e) { return ehErro(e) ? e : E("#VALOR!"); }
}
function mapa1(a, f) { return Array.isArray(a) ? a.map((l) => l.map((x) => { try { return f(x); } catch (e) { return ehErro(e) ? e : E("#VALOR!"); } })) : f(a); }
function mapa2(a, b, f) {
  if (!Array.isArray(a) && !Array.isArray(b)) return f(a, b);
  const A = matriz(a), B = matriz(b);
  const h = Math.max(A.length, B.length), w = Math.max(A[0].length, B[0].length);
  const pega = (M, i, j) => M[M.length === 1 ? 0 : i]?.[M[0].length === 1 ? 0 : j] ?? E("#N/D");
  const out = [];
  for (let i = 0; i < h; i++) { const l = []; for (let j = 0; j < w; j++) l.push(f(pega(A, i, j), pega(B, i, j))); out.push(l); }
  return out;
}
export function posicao(ref) {
  const m = String(ref).replace(/\$/g, "").toUpperCase().match(/^([A-Z]+)(\d+)$/);
  if (!m) throw E("#REF!", `Referência inválida: ${ref}`);
  return [Number(m[2]) - 1, COLUNA(m[1])];
}
// Ajusta as referências relativas de uma fórmula deslocada dl linhas e dc colunas.
export function deslocar(formula, dl, dc) {
  let out = "", i = 0;
  while (i < formula.length) {
    if (formula[i] === '"') { const j = formula.indexOf('"', i + 1); const fim = j < 0 ? formula.length : j + 1; out += formula.slice(i, fim); i = fim; continue; }
    if (formula[i] === "[") { const j = formula.indexOf("]", i); const fim = j < 0 ? formula.length : j + 1; out += formula.slice(i, fim); i = fim; continue; }
    const antes = out.slice(-1);
    const m = /[A-Za-z0-9_.À-ú]/.test(antes) ? null : formula.slice(i).match(/^(\$?)([A-Za-z]{1,3})(\$?)(\d+)(?![\w(])/);
    if (m) {
      const col = m[1] ? m[2].toUpperCase() : LETRAS(COLUNA(m[2]) + dc);
      const lin = m[3] ? m[4] : String(Number(m[4]) + dl);
      out += m[1] + col + m[3] + lin;
      i += m[0].length; continue;
    }
    out += formula[i++];
  }
  return out;
}
