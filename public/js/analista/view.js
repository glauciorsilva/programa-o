// Tela da trilha Analista de Dados (rota #/analista).
import { BLOCOS, TAREFAS, TOTAL_TAREFAS, chaveTarefa, progressoAnalista } from "./index.js";
import { ARQUIVOS_INFO, ARQUIVOS_PY, SEED_ANALISTA, csv } from "./base.js";

export { BLOCOS, TAREFAS, TOTAL_TAREFAS, chaveTarefa, progressoAnalista };

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmtData = (d) => d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
const barra = (pct, cor) => `<div class="progress small" style="--accent:${cor || "var(--primary)"}"><div style="width:${pct}%"></div></div>`;
const feita = (prog, id) => !!prog[chaveTarefa(id)];

/* =================== Cronograma (data de início salva no navegador) =================== */

const chaveInicio = (uid) => `progrtotal:anl:inicio:${uid}`;
function lerInicio(uid) {
  try {
    const v = localStorage.getItem(chaveInicio(uid));
    return v && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null;
  } catch {
    return null;
  }
}
function proximaSegunda() {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + ((8 - d.getDay()) % 7 || 7));
  return d.toISOString().slice(0, 10);
}
function cronograma(inicio) {
  if (!inicio) return null;
  const ini = new Date(inicio + "T12:00:00");
  const fim = new Date(ini);
  fim.setDate(fim.getDate() + 12 * 7 - 1);
  const hoje = new Date();
  hoje.setHours(12, 0, 0, 0);
  const semana = Math.floor((hoje - ini) / (7 * 864e5)) + 1;
  return { ini, fim, semana };
}
const inicioSemana = (c, n) => { const d = new Date(c.ini); d.setDate(d.getDate() + (n - 1) * 7); return d; };

/* =================== Arquivos =================== */

function baixar(tabela, formato) {
  const blob = new Blob(["\uFEFF" + csv(tabela, formato)], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${tabela}${formato === "br" ? "_excel-br" : ""}.csv`;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}

function listaArquivos(ids) {
  const lista = ARQUIVOS_INFO.filter((f) => !ids || ids.includes(f.id));
  if (!lista.length) return "";
  return `<ul class="anl-arquivos">${lista.map((f) => `<li>
    <div><b>${f.id}.csv</b><br><small class="muted">${esc(f.desc)}</small></div>
    <div class="anl-baixar">
      <button class="btn tiny" data-baixar="${f.id}" data-formato="br" title="Separador ; e vírgula decimal">⬇ Excel (BR)</button>
      <button class="btn tiny ghost" data-baixar="${f.id}" data-formato="padrao" title="Separador , e ponto decimal">⬇ CSV padrão</button>
    </div></li>`).join("")}</ul>`;
}

function ligarDownloads(view) {
  view.querySelectorAll("[data-baixar]").forEach((b) => b.addEventListener("click", () => baixar(b.dataset.baixar, b.dataset.formato)));
}

/* =================== Página inicial da trilha =================== */

function telaInicio(view, ctx) {
  const prog = ctx.progresso || {};
  const geral = progressoAnalista(prog);
  const inicio = lerInicio(ctx.uid);
  const c = cronograma(inicio);
  const ritmo = Math.ceil(TOTAL_TAREFAS / 12);
  let status = "";
  if (c) {
    if (c.semana < 1) status = `Começa em <b>${fmtData(c.ini)}</b>.`;
    else if (c.semana > 12) status = `O prazo de 12 semanas terminou em <b>${fmtData(c.fim)}</b>. No seu ritmo, continue de onde parou.`;
    else {
      const bloco = BLOCOS.find((b) => b.semanas.includes(c.semana));
      const esperadas = BLOCOS.flatMap((b) => b.tarefas).filter((t) => t.semana <= c.semana).length;
      status = `Você está na <b>semana ${c.semana} de 12</b>: <a href="#/analista/${bloco.id}">${bloco.icone} ${esc(bloco.nome)}</a>. Para estar em dia até o fim desta semana: ${esperadas} tarefas (você fez ${geral.feitos}).`;
    }
  }
  view.innerHTML = `
  <div class="anl">
    <h1>📊 Analista de Dados <small class="muted">trilha de 12 semanas</small></h1>
    <p>Do Excel ao Python, no seu ritmo: <b>6 ferramentas</b>, <b>${TOTAL_TAREFAS} tarefas práticas</b> e uma base de dados só, a da rede fictícia <b>Dado Certo Utilidades</b> (6 lojas na Baixada, Niterói e e-commerce). Cerca de <b>80% do tempo é prática</b>: a teoria de cada bloco é curta e vai direto ao que as vagas pedem.</p>

    <div class="stat-row">
      <div class="stat"><small>Tarefas concluídas</small><strong>${geral.feitos}/${geral.total}</strong>${barra(geral.pct)}</div>
      <div class="stat"><small>Ritmo sugerido</small><strong class="smaller">${ritmo} tarefas por semana (~${Math.ceil(ritmo / 5)} por dia útil)</strong></div>
      <div class="stat"><small>Pontos</small><strong class="smaller">10 pts por tarefa</strong></div>
    </div>

    <section class="box">
      <h2>🗓️ Seu cronograma</h2>
      <div class="anl-crono">
        <label>Data de início <input type="date" id="anl-inicio" value="${inicio || proximaSegunda()}"></label>
        <button class="btn tiny primary" id="anl-salvar-inicio">${inicio ? "Atualizar" : "Começar nesta data"}</button>
        ${c ? `<span class="muted small">Término previsto: <b>${fmtData(c.fim)}</b></span>` : `<span class="muted small">Começando na próxima segunda, você termina em março.</span>`}
      </div>
      ${status ? `<p class="anl-status">${status}</p>` : ""}
    </section>

    <section class="anl-timeline">
      ${BLOCOS.map((b) => {
        const f = b.tarefas.filter((t) => feita(prog, t.id)).length;
        const pct = Math.round((f / b.tarefas.length) * 100);
        const atual = c && b.semanas.includes(c.semana);
        return `<a class="anl-bloco${atual ? " atual" : ""}" href="#/analista/${b.id}" style="--accent:${b.cor}">
          <div class="anl-bloco-sem">Semana ${b.semanas[0]}-${b.semanas[1]}${c ? `<br><small>${fmtData(inicioSemana(c, b.semanas[0])).slice(0, 5)} a ${fmtData(new Date(inicioSemana(c, b.semanas[1]).getTime() + 6 * 864e5)).slice(0, 5)}</small>` : ""}</div>
          <div class="anl-bloco-corpo">
            <h3>${b.icone} ${esc(b.nome)} <small class="muted">(${b.tarefas.length} tarefas)</small></h3>
            <p>${esc(b.resumo)}</p>
            ${barra(pct, b.cor)}
            <small class="muted">${f}/${b.tarefas.length} concluídas${atual ? " · <b>você está aqui</b>" : ""}</small>
          </div>
        </a>`;
      }).join("")}
    </section>

    <section class="box">
      <h2>🧭 Como funciona</h2>
      <ul>
        <li><b>Excel, Google Sheets, Tableau e Power BI:</b> você baixa os arquivos, faz a tarefa na ferramenta e digita a resposta aqui. O ProgrTotal confere na hora. As tarefas de construção (gráficos, painéis) têm uma lista de conferência.</li>
        <li><b>SQL e Python:</b> rodam aqui mesmo, no navegador, com correção automática, dica e solução.</li>
        <li>Cada bloco tem <b>teoria curta</b>, a seção <b>No mercado</b> (o que as vagas e entrevistas pedem) e um <b>projeto final</b> para o portfólio.</li>
        <li>Os números são os mesmos em todas as ferramentas: o faturamento que você acha no Excel é o mesmo do SQL, do Power BI e do Python. Isso ajuda a conferir seu trabalho.</li>
      </ul>
    </section>

    <section class="box">
      <h2>🗂️ Arquivos da rede Dado Certo</h2>
      <p class="muted small">Dados fictícios, criados para estudo. Use <b>Excel (BR)</b> no Excel em português e <b>CSV padrão</b> no Google Sheets, Tableau, Power BI e Python.</p>
      ${listaArquivos()}
    </section>
  </div>`;
  ligarDownloads(view);
  view.querySelector("#anl-salvar-inicio").addEventListener("click", () => {
    const v = view.querySelector("#anl-inicio").value;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return ctx.aviso?.("Escolha uma data válida.");
    try { localStorage.setItem(chaveInicio(ctx.uid), v); } catch { /* sem armazenamento */ }
    telaInicio(view, ctx);
  });
}

/* =================== Página de um bloco =================== */

function parseNumero(txt) {
  let s = String(txt || "").replace(/R\$|%|\s/g, "");
  if (!s) return NaN;
  if (s.includes(",") && s.includes(".")) s = s.replace(/\./g, "").replace(",", ".");
  else if (s.includes(",")) s = s.replace(",", ".");
  else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
  return Number(s);
}

function confere(resp, txt) {
  const x = parseNumero(txt);
  if (!Number.isFinite(x)) return false;
  const e = resp.calc();
  if (resp.tipo === "inteiro") return Math.round(x) === Math.round(e) && Math.abs(x - e) < 0.5;
  if (resp.tipo === "pct") return Math.abs(x - e) <= 0.15 || (Math.abs(x) <= 1.5 && Math.abs(x * 100 - e) <= 0.15);
  return Math.abs(x - e) <= Math.max(0.02, Math.abs(e) * 0.0005);
}

function mostraResposta(resp) {
  const e = resp.calc();
  if (resp.tipo === "inteiro") return String(Math.round(e));
  if (resp.tipo === "pct") return e.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + "%";
  return "R$ " + e.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function cartaoTarefa(t, prog) {
  const ok = feita(prog, t.id);
  const cab = `<summary><span class="anl-check" aria-hidden="true">${ok ? "✅" : "⬜"}</span>
    <span class="anl-t-num">${t.num}</span> <span class="anl-t-tit">${esc(t.titulo)}</span>
    ${t.projeto ? `<span class="anl-tag">projeto</span>` : ""}</summary>`;
  if (t.tipo !== "manual") {
    return `<li class="anl-tarefa${ok ? " ok" : ""}" id="t-${t.id}"><a class="anl-link" href="#/analista/t/${t.id}">
      <span class="anl-check" aria-hidden="true">${ok ? "✅" : "⬜"}</span>
      <span class="anl-t-num">${t.num}</span> <span class="anl-t-tit">${esc(t.titulo)}</span>
      ${t.projeto ? `<span class="anl-tag">projeto</span>` : ""}
      <span class="anl-ir">${ok ? "Rever" : "Resolver"} →</span></a></li>`;
  }
  return `<li class="anl-tarefa${ok ? " ok" : ""}" id="t-${t.id}"><details>
    ${cab}
    <div class="anl-t-corpo">
      <p>${t.enunciado}</p>
      ${t.arquivos?.length ? `<p class="small muted">Arquivos: ${t.arquivos.map((a) => `<code>${a}.csv</code>`).join(", ")} (baixe na seção Arquivos acima).</p>` : ""}
      ${t.passos ? `<details class="anl-passos"><summary>💡 Como fazer</summary><p>${t.passos}</p></details>` : ""}
      ${t.resposta ? `
        <div class="anl-resp">
          <label>${esc(t.pergunta)} <input type="text" inputmode="decimal" data-resp="${t.id}" placeholder="${t.resposta.tipo === "pct" ? "ex.: 23,5" : t.resposta.tipo === "inteiro" ? "ex.: 120" : "ex.: 1.234,56"}" ${ok ? `value="${mostraResposta(t.resposta)}"` : ""}></label>
          <button class="btn tiny primary" data-conferir="${t.id}">Conferir</button>
          <button class="btn tiny ghost" data-ver="${t.id}">👀 Ver resposta</button>
          <div class="anl-feedback" data-fb="${t.id}">${ok ? "✅ Tarefa concluída." : ""}</div>
        </div>` : ""}
      ${t.conferir ? `
        <div class="anl-conferir">
          <b>Confira antes de marcar:</b>
          <ul>${t.conferir.map((c, i) => `<li><label><input type="checkbox" data-chk="${t.id}" ${ok ? "checked" : ""}> ${c}</label></li>`).join("")}</ul>
          ${t.resposta ? "" : `<button class="btn tiny primary" data-marcar="${t.id}" ${ok ? "" : "disabled"}>${ok ? "✅ Concluída" : "Marcar como feita"}</button>
          <div class="anl-feedback" data-fb="${t.id}"></div>`}
        </div>` : ""}
    </div></details></li>`;
}

function telaBloco(view, b, ctx) {
  const prog = ctx.progresso || {};
  const f = b.tarefas.filter((t) => feita(prog, t.id)).length;
  const idx = BLOCOS.indexOf(b);
  const arquivos = [...new Set(b.tarefas.flatMap((t) => t.arquivos || []))];
  const semanas = b.semanas.map((s) => ({ s, lista: b.tarefas.filter((t) => t.semana === s) }));
  view.innerHTML = `
  <div class="anl" style="--accent:${b.cor}">
    <a class="back" href="#/analista">← Analista de Dados</a>
    <h1>${b.icone} ${esc(b.nome)} <small class="muted">semanas ${b.semanas[0]}-${b.semanas[1]}</small></h1>
    <p>${esc(b.resumo)}</p>
    <div class="stat-row">
      <div class="stat"><small>Tarefas</small><strong>${f}/${b.tarefas.length}</strong>${barra(Math.round((f / b.tarefas.length) * 100), b.cor)}</div>
      <div class="stat"><small>Ferramenta</small><strong class="smaller">${esc(b.ferramenta)}</strong></div>
    </div>

    <section class="box">
      <h2>📚 Teoria rápida</h2>
      ${b.licoes.map((l, i) => `<details class="anl-licao"${i === 0 ? " open" : ""}><summary>${i + 1}. ${esc(l.titulo)}</summary><div>${l.html}</div></details>`).join("")}
    </section>

    <section class="box work">
      <h2>💼 No mercado</h2>
      ${b.mercado}
    </section>

    ${arquivos.length ? `<section class="box"><h2>🗂️ Arquivos deste bloco</h2>${listaArquivos(arquivos)}</section>` : `
    <section class="box"><h2>🗂️ Dados</h2>
      <p>O banco${b.id === "python" ? " (arquivos <code>vendas.csv</code>, <code>produtos.csv</code>, <code>lojas.csv</code>, <code>clientes.csv</code>, <code>metas.csv</code> e <code>vendas_bruto.csv</code>)" : " (tabelas <code>vendas</code>, <code>produtos</code>, <code>lojas</code>, <code>clientes</code> e <code>metas</code>)"} já está carregado no editor de cada tarefa. Quer praticar no seu computador também? Baixe os CSVs:</p>
      ${listaArquivos(["vendas", "produtos", "lojas", "clientes", "metas"].concat(b.id === "python" ? ["vendas_bruto"] : []))}
    </section>`}

    ${semanas.map(({ s, lista }) => `
      <section class="box">
        <h2>✅ Semana ${s} <small class="muted">${lista.filter((t) => feita(prog, t.id)).length}/${lista.length}</small></h2>
        <ol class="anl-tarefas">${lista.map((t) => cartaoTarefa(t, prog)).join("")}</ol>
      </section>`).join("")}

    <div class="anl-nav">
      ${idx > 0 ? `<a class="btn ghost" href="#/analista/${BLOCOS[idx - 1].id}">← ${esc(BLOCOS[idx - 1].nome)}</a>` : "<span></span>"}
      ${idx < BLOCOS.length - 1 ? `<a class="btn ghost" href="#/analista/${BLOCOS[idx + 1].id}">${esc(BLOCOS[idx + 1].nome)} →</a>` : "<span></span>"}
    </div>
  </div>`;
  ligarDownloads(view);

  const fb = (id, html, ok) => {
    view.querySelectorAll(`[data-fb="${id}"]`).forEach((el) => {
      el.innerHTML = html;
      el.className = "anl-feedback " + (ok ? "ok" : "erro");
    });
  };
  const concluir = async (id) => {
    const r = await ctx.onConcluir?.(id);
    if (r === false) return false;
    const li = view.querySelector(`#t-${id}`);
    li?.classList.add("ok");
    li?.querySelectorAll(".anl-check").forEach((c) => (c.textContent = "✅"));
    return true;
  };
  view.querySelectorAll("[data-conferir]").forEach((btn) => btn.addEventListener("click", async () => {
    const t = TAREFAS[btn.dataset.conferir];
    const input = view.querySelector(`[data-resp="${t.id}"]`);
    if (!input.value.trim()) return fb(t.id, "Digite a resposta antes de conferir.", false);
    if (!confere(t.resposta, input.value)) return fb(t.id, "❌ Ainda não. Confira a fórmula, os filtros e se usou o arquivo certo. Se travar, abra o <b>Como fazer</b>.", false);
    btn.disabled = true;
    const ok = await concluir(t.id);
    btn.disabled = false;
    fb(t.id, ok ? "🎉 Certo! +10 pts." : "Não consegui salvar. Verifique a internet e confira de novo.", ok);
  }));
  view.querySelectorAll("[data-resp]").forEach((input) => input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") view.querySelector(`[data-conferir="${input.dataset.resp}"]`)?.click();
  }));
  view.querySelectorAll("[data-ver]").forEach((btn) => btn.addEventListener("click", () => {
    const t = TAREFAS[btn.dataset.ver];
    fb(t.id, `Resposta: <b>${mostraResposta(t.resposta)}</b>. Tente chegar nela na ferramenta e depois confira para concluir.`, true);
  }));
  view.querySelectorAll("[data-marcar]").forEach((btn) => {
    const id = btn.dataset.marcar;
    const caixas = [...view.querySelectorAll(`[data-chk="${id}"]`)];
    const atualiza = () => { if (!feita(ctx.progresso || {}, id)) btn.disabled = !caixas.every((c) => c.checked); };
    caixas.forEach((c) => c.addEventListener("change", atualiza));
    btn.addEventListener("click", async () => {
      if (feita(ctx.progresso || {}, id)) return;
      btn.disabled = true;
      const ok = await concluir(id);
      if (ok) { btn.textContent = "✅ Concluída"; fb(id, "🎉 Boa! +10 pts.", true); } else { btn.disabled = false; fb(id, "Não consegui salvar. Tente de novo.", false); }
    });
  });
  // Abre a tarefa indicada no endereço (ex.: ao voltar do editor).
  const alvo = ctx.tarefa && view.querySelector(`#t-${ctx.tarefa}`);
  if (alvo) {
    alvo.querySelector("details")?.setAttribute("open", "");
    setTimeout(() => alvo.scrollIntoView({ block: "center" }), 50);
  }
}

/* =================== Tarefas de SQL e Python (no sandbox) =================== */

const ESQUEMA = `<details class="anl-esquema"><summary>🗄️ Tabelas do banco</summary>
<ul>
<li><code>vendas</code>(id, data, loja_id, cliente_id, produto_id, quantidade, preco_unit, desconto, valor_total, pagamento, canal)</li>
<li><code>produtos</code>(id, nome, categoria, preco, custo)</li>
<li><code>lojas</code>(id, nome, cidade, uf, gerente, abertura, canal)</li>
<li><code>clientes</code>(id, nome, cidade, uf, nascimento, cadastro, origem)</li>
<li><code>metas</code>(loja_id, mes, meta) — mes no formato AAAA-MM</li>
</ul><p class="small muted">Uma linha de <code>vendas</code> é um item vendido. <code>cliente_id</code> é vazio (NULL) quando o cliente não se identificou.</p></details>`;

const ARQS_PY = `<details class="anl-esquema"><summary>🗂️ Arquivos disponíveis</summary>
<ul>
<li><code>vendas.csv</code>: id, data, loja_id, cliente_id, produto_id, quantidade, preco_unit, desconto, valor_total, pagamento, canal</li>
<li><code>produtos.csv</code>: id, nome, categoria, preco, custo</li>
<li><code>lojas.csv</code>: id, nome, cidade, uf, gerente, abertura, canal</li>
<li><code>clientes.csv</code>: id, nome, cidade, uf, nascimento, cadastro, origem</li>
<li><code>metas.csv</code>: loja_id, mes, meta</li>
<li><code>vendas_bruto.csv</code>: id_venda, data, loja, produto, quantidade, valor, pagamento (exportação suja)</li>
</ul></details>`;

export function opcoesSandbox(id, prog = {}) {
  const t = TAREFAS[id];
  if (!t || t.tipo === "manual") return null;
  const b = t.bloco;
  const irmaos = b.tarefas;
  const prox = irmaos[irmaos.indexOf(t) + 1];
  const sql = t.tipo === "sql";
  return {
    modo: "exercicio",
    lang: sql ? "sql" : "python",
    inicial: t.inicial || `-- ${t.titulo}\n-- Escreva sua consulta abaixo e clique em Executar.\n\n`,
    exercicio: {
      tipo: "criar", lang: sql ? "sql" : "python",
      enunciado: `<p>${t.enunciado}</p>${sql ? ESQUEMA : ARQS_PY}`,
      dica: t.dica, solucao: t.solucao, teste: t.teste, ordem: t.ordem,
      nota: sql ? (t.ordem ? "A correção confere os dados e a ordem das linhas." : "A correção confere os dados; a ordem das linhas não importa.") : ""
    },
    exId: id,
    seed: sql ? SEED_ANALISTA : undefined,
    arquivos: sql ? undefined : ARQUIVOS_PY,
    graficos: !!t.graficos,
    titulo: `${t.num}. ${t.titulo}`,
    subtitulo: `Analista de Dados · <b>${esc(b.nome)}</b> · semana ${t.semana}`,
    voltar: { href: `#/analista/${b.id}`, texto: `${b.nome} (semanas ${b.semanas[0]}-${b.semanas[1]})` },
    proximo: prox ? { href: prox.tipo === "manual" ? `#/analista/${b.id}` : `#/analista/t/${prox.id}`, texto: "Próxima tarefa" } : { href: `#/analista/${b.id}`, texto: "Voltar ao bloco" },
    resolvido: !!prog[chaveTarefa(id)],
    chave: chaveTarefa(id),
    nuvem: true
  };
}

/* =================== Entrada =================== */

export function renderAnalista(view, sub, id, ctx) {
  const b = BLOCOS.find((x) => x.id === sub);
  if (b) return telaBloco(view, b, { ...ctx, tarefa: id });
  return telaInicio(view, ctx);
}
