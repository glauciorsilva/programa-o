// Tela da planilha do site (#/analista/p/<tarefa> e #/analista/p/livre).
import { LETRAS, nomeCelula, posicao, FUNCOES_DISPONIVEIS } from "./motor.js";
import { criarPasta, aplicar, ABAS } from "./pasta.js";
import { PLANILHAS } from "./tarefas.js";
import { confereValor, mostraResposta } from "../analista/conferir.js";

export { PLANILHAS };
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ALT = 28;           // altura de cada linha da grade, em px
const VISIVEIS = 30;      // linhas desenhadas por vez (a grade só desenha o que aparece na tela)
const LACUNA = /_{4,}/;

const chaveLocal = (uid, id) => `progrtotal:pl:${uid}:${id}`;
function lerSalvo(uid, id) { try { return JSON.parse(localStorage.getItem(chaveLocal(uid, id)) || "null"); } catch { return null; } }
function gravar(uid, id, dados) { try { localStorage.setItem(chaveLocal(uid, id), JSON.stringify(dados)); return true; } catch { return false; } }

// Tudo o que a pessoa escreveu (células que não são dos dados), para salvar e restaurar.
function celulasEditadas(pasta) {
  const out = {};
  for (const a of pasta.abas) for (const [k, x] of a.cel) if (!x.base) { const [r, c] = k.split(",").map(Number); out[a.nome + "!" + nomeCelula(r, c)] = x.f !== undefined ? x.f : x.txt ?? String(x.v); }
  return out;
}

export function renderPlanilha(view, id, ctx) {
  const tarefa = id === "livre" ? null : ctx.tarefas[id];
  const spec = tarefa ? PLANILHAS[id] : { abas: Object.keys(ABAS), inicio: {} };
  if (tarefa && !spec) { view.innerHTML = `<h1>🧮 Planilha</h1><div class="banner warn">Esta tarefa não tem planilha no site.</div>`; return; }
  const nomesAbas = ["Respostas", ...spec.abas];
  let pasta, modo;
  let resolvido = !!(tarefa && ctx.feita(id));

  function montarPasta(qual) {
    pasta = criarPasta(spec.abas, tarefa?.pergunta || "Use esta aba para suas contas.");
    aplicar(pasta, spec.inicio);
    if (qual === "salvo") { const s = lerSalvo(ctx.uid, id); if (s?.celulas) for (const [alvo, txt] of Object.entries(s.celulas)) { const [a, ref] = alvo.split("!"); try { pasta.definir(a, ref, txt); } catch { /* célula de dados */ } } modo = s?.modo || "completar"; }
    else { if (qual !== "zero") aplicar(pasta, spec[qual] || {}); modo = qual; }
  }
  const salvo = tarefa ? lerSalvo(ctx.uid, id) : lerSalvo(ctx.uid, "livre");
  montarPasta(salvo ? "salvo" : tarefa ? "completar" : "zero");
  const salvar = () => gravar(ctx.uid, id, { modo, celulas: celulasEditadas(pasta) });
  let retrato = JSON.stringify(celulasEditadas(pasta));
  const temEdicao = () => JSON.stringify(celulasEditadas(pasta)) !== retrato;

  const sel = { aba: tarefa ? "Respostas" : (spec.abas[0] || "Respostas"), r: tarefa ? 1 : 1, c: 1 };
  let editando = null; // célula em edição pela barra de fórmulas

  const b = tarefa?.bloco;
  view.innerHTML = `
  <div class="anl pl-tela">
    <a class="back" href="${tarefa ? `#/analista/${b.id}/${id}` : "#/analista"}">← ${tarefa ? esc(b.nome) : "Analista de Dados"}</a>
    <h1>🧮 ${tarefa ? `${tarefa.num}. ${esc(tarefa.titulo)}` : "Planilha livre"}</h1>
    <p class="muted">${tarefa ? `Planilha do site · <b>${esc(b.nome)}</b> · semana ${tarefa.semana}` : "Todas as abas da rede Dado Certo para você praticar à vontade. Nada aqui é corrigido."}</p>
    ${tarefa ? `<section class="box sbx-enunciado">
      <div class="sbx-status ${resolvido ? "ok" : ""}" id="pl-status">${resolvido ? "✅ Resolvido" : "⏳ Não resolvido ainda"}</div>
      <div><p>${tarefa.enunciado}</p>
      <p><b>${esc(tarefa.pergunta)}</b> Responda na aba <b>Respostas</b>, célula <b>B2</b>, com uma fórmula.</p>
      ${spec.dica ? `<p class="small muted">${spec.dica}</p>` : ""}</div>
      <div class="sbx-dica" id="pl-dica" hidden><b>💡 Como fazer:</b> ${tarefa.passos || ""}</div>
    </section>
    <div class="pl-modos">
      <button class="btn tiny ${modo === "completar" ? "primary" : "ghost"}" data-modo="completar" title="Começa com a fórmula pronta e algumas lacunas ____ para você preencher">✏️ Completar</button>
      <button class="btn tiny ${modo === "zero" ? "primary" : "ghost"}" data-modo="zero" title="Começa só com os dados">🛠️ Do zero</button>
      <button class="btn tiny ghost" id="pl-ver-dica">💡 Dica</button>
      <button class="btn tiny ghost" id="pl-solucao">👀 Solução</button>
      <button class="btn tiny success" id="pl-verificar">✅ Verificar</button>
    </div>
    <div id="pl-resultado"></div>` : `<div class="pl-modos"><button class="btn tiny ghost" data-modo="zero">↺ Limpar tudo</button></div>`}

    <div class="pl" id="pl">
      <div class="pl-formula">
        <span class="pl-nome" id="pl-nome">B2</span><span class="pl-fx">fx</span>
        <input id="pl-entrada" spellcheck="false" autocomplete="off" aria-label="Conteúdo da célula">
      </div>
      <div class="pl-grade" id="pl-grade" tabindex="0" aria-label="Planilha"><table><thead></thead><tbody></tbody></table></div>
      <div class="pl-abas" role="tablist">${nomesAbas.map((n) => `<button role="tab" data-aba="${n}">${n}</button>`).join("")}</div>
      <div class="pl-acoes">
        <label>⬇ Copiar a fórmula da célula selecionada até a linha <input type="number" id="pl-ate" min="2" step="1"></label>
        <button class="btn tiny" id="pl-preencher">Copiar para baixo</button>
        <span class="muted small" id="pl-msg"></span>
      </div>
    </div>

    <details class="box pl-ajuda">
      <summary><b>📖 Como usar a planilha</b></summary>
      <ul>
        <li>Clique numa célula e digite. Fórmulas começam com <code>=</code>. <kbd>Enter</kbd> confirma, <kbd>Esc</kbd> cancela, as setas andam.</li>
        <li>Como no Excel em português: <b>;</b> separa os argumentos e a <b>vírgula</b> é o decimal (<code>=SE(H2&gt;0;"sim";"não")</code>, <code>=I2*0,06</code>).</li>
        <li>Referências: <code>A2</code>, <code>$A$2</code> (fixa), <code>A2:A966</code>, a coluna inteira <code>A:A</code>, outra aba <code>Produtos!A:E</code>, e as tabelas <code>tbVendas[valor_total]</code> e <code>[@quantidade]</code>.</li>
        <li>Enquanto escreve uma fórmula, clique numa célula (até de outra aba) para inserir a referência dela.</li>
        <li>Para criar uma coluna nova, escreva o título na linha 1 (ex.: <code>L1</code>), a fórmula na linha 2 e use <b>Copiar para baixo</b>. As células cinzas são os dados e não mudam.</li>
        <li>Fórmulas como <code>ÚNICO</code>, <code>FILTRO</code> e <code>ARRAYFORMULA</code> "transbordam" para as células de baixo.</li>
        <li>Seu trabalho fica salvo neste navegador.</li>
      </ul>
      <p class="small"><b>Funções disponíveis</b> (também em inglês, como SUMIFS, VLOOKUP e XLOOKUP): ${FUNCOES_DISPONIVEIS.map((f) => `<code>${f}</code>`).join(" ")}</p>
      <p class="small muted">Não existem aqui: tabela dinâmica, gráficos, QUERY, Power Query e formatação condicional. Essas ficam para o Excel ou o Google Sheets.</p>
    </details>
  </div>`;

  const grade = view.querySelector("#pl-grade");
  const entrada = view.querySelector("#pl-entrada");
  const aba = () => pasta.aba(sel.aba);
  const msg = (t) => { view.querySelector("#pl-msg").textContent = t || ""; };
  const resultado = (html, ok) => { const el = view.querySelector("#pl-resultado"); if (el) { el.innerHTML = html ? `<div class="sbx-teste ${ok ? "ok" : "erro"}">${html}</div>` : ""; } };
  let inicio = -1;

  function desenhar(forcar = false) {
    const a = aba();
    const novo = Math.max(0, Math.floor(grade.scrollTop / ALT) - 5);
    if (!forcar && novo === inicio) return;
    inicio = novo;
    const fim = Math.min(a.rows, inicio + VISIVEIS + 10);
    const thead = `<tr><th class="pl-canto"></th>${Array.from({ length: a.cols }, (_, c) => `<th class="${c === sel.c ? "sel" : ""}">${LETRAS(c)}</th>`).join("")}</tr>`;
    let linhas = `<tr style="height:${inicio * ALT}px"><td colspan="${a.cols + 1}" class="pl-vazio"></td></tr>`;
    for (let r = inicio; r < fim; r++) {
      let tds = `<th class="pl-lin${r === sel.r ? " sel" : ""}">${r + 1}</th>`;
      for (let c = 0; c < a.cols; c++) {
        const x = a.cel.get(r + "," + c);
        const v = pasta.calc(a, r, c);
        const txt = pasta.mostrar(v, pasta.ehData(a, r, c));
        const cls = [x?.base ? "base" : "", x?.f ? "form" : "", v && v.tipo ? "erro" : "", typeof v === "number" ? "num" : "", r === 0 && a.nome !== "Respostas" ? "cab" : "",
          a.nome === "Respostas" && r === 1 && c === 1 && tarefa ? "alvo" : "", r === sel.r && c === sel.c ? "sel" : ""].filter(Boolean).join(" ");
        tds += `<td data-r="${r}" data-c="${c}" class="${cls}" title="${esc(v && v.msg ? v.msg : "")}">${esc(txt)}</td>`;
      }
      linhas += `<tr>${tds}</tr>`;
    }
    linhas += `<tr style="height:${Math.max(0, (a.rows - fim) * ALT)}px"><td colspan="${a.cols + 1}" class="pl-vazio"></td></tr>`;
    grade.querySelector("thead").innerHTML = thead;
    grade.querySelector("tbody").innerHTML = linhas;
  }

  function atualizarBarra() {
    const a = aba();
    view.querySelector("#pl-nome").textContent = (sel.aba !== "Respostas" || !tarefa ? sel.aba + "!" : "") + nomeCelula(sel.r, sel.c);
    if (document.activeElement !== entrada) entrada.value = pasta.entrada(a, sel.r, sel.c);
    entrada.readOnly = pasta.fixa(a, sel.r, sel.c);
    view.querySelectorAll("[data-aba]").forEach((x) => x.classList.toggle("active", x.dataset.aba === sel.aba));
    const ultimo = a.fixas > 1 ? a.fixas : Math.min(a.rows, sel.r + 12);
    view.querySelector("#pl-ate").value = ultimo;
  }

  function selecionar(r, c, rolar = true) {
    const a = aba();
    sel.r = Math.max(0, Math.min(a.rows - 1, r));
    sel.c = Math.max(0, Math.min(a.cols - 1, c));
    if (rolar) {
      const topo = sel.r * ALT, h = grade.clientHeight - ALT * 2;
      if (topo < grade.scrollTop) grade.scrollTop = topo;
      else if (topo > grade.scrollTop + h) grade.scrollTop = topo - h;
    }
    desenhar(true);
    atualizarBarra();
  }

  function confirmar(mover = [1, 0]) {
    if (!editando) return;
    const { aba: nAba, r, c } = editando;
    editando = null;
    try {
      pasta.definir(nAba, [r, c], entrada.value);
      salvar();
      msg("");
    } catch (e) { msg("⚠️ " + e.message); }
    sel.aba = nAba;
    selecionar(r + mover[0], c + mover[1]);
    grade.focus();
  }

  function trocarAba(n) { sel.aba = n; inicio = -1; grade.scrollTop = 0; selecionar(n === "Respostas" && tarefa ? 1 : 1, 1, false); }

  // ===== Eventos =====
  grade.addEventListener("scroll", () => requestAnimationFrame(() => desenhar()));
  grade.addEventListener("mousedown", (e) => {
    const td = e.target.closest("td[data-r]");
    if (!td) return;
    const r = +td.dataset.r, c = +td.dataset.c;
    // Escrevendo uma fórmula: clicar em outra célula insere a referência dela.
    if (editando && document.activeElement === entrada && /^=/.test(entrada.value) && /[=(;+\-*/&<>:]$/.test(entrada.value.slice(0, entrada.selectionStart).trimEnd())) {
      e.preventDefault();
      const ref = (sel.aba !== editando.aba ? (/\s/.test(sel.aba) ? `'${sel.aba}'` : sel.aba) + "!" : "") + nomeCelula(r, c);
      const p = entrada.selectionStart;
      entrada.value = entrada.value.slice(0, p) + ref + entrada.value.slice(entrada.selectionEnd);
      entrada.setSelectionRange(p + ref.length, p + ref.length);
      return;
    }
    if (editando) confirmar([0, 0]);
    selecionar(r, c, false);
  });
  grade.addEventListener("dblclick", (e) => { if (e.target.closest("td[data-r]") && !entrada.readOnly) { entrada.focus(); entrada.setSelectionRange(entrada.value.length, entrada.value.length); } });
  grade.addEventListener("keydown", (e) => {
    const mov = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1], Enter: [1, 0], Tab: [0, e.shiftKey ? -1 : 1] }[e.key];
    if (mov && !(e.key === "Enter" && false)) { e.preventDefault(); return selecionar(sel.r + mov[0], sel.c + mov[1]); }
    if (e.key === "F2") { e.preventDefault(); entrada.focus(); return; }
    if ((e.key === "Delete" || e.key === "Backspace") && !entrada.readOnly) { e.preventDefault(); try { pasta.definir(sel.aba, [sel.r, sel.c], ""); salvar(); } catch (er) { msg("⚠️ " + er.message); } return selecionar(sel.r, sel.c); }
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (entrada.readOnly) { msg("⚠️ Esta célula faz parte dos dados e não pode ser alterada"); return; }
      e.preventDefault();
      entrada.value = e.key;
      entrada.focus();
    }
  });
  entrada.addEventListener("focus", () => { if (!editando) editando = { aba: sel.aba, r: sel.r, c: sel.c }; });
  entrada.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); confirmar([1, 0]); }
    else if (e.key === "Tab") { e.preventDefault(); confirmar([0, 1]); }
    else if (e.key === "Escape") { e.preventDefault(); editando = null; entrada.value = pasta.entrada(aba(), sel.r, sel.c); grade.focus(); }
  });
  entrada.addEventListener("blur", () => setTimeout(() => { if (editando && document.activeElement !== entrada) confirmar([0, 0]); }, 150));
  view.querySelectorAll("[data-aba]").forEach((x) => x.addEventListener("mousedown", (e) => {
    if (editando && /^=/.test(entrada.value)) { e.preventDefault(); sel.aba = x.dataset.aba; inicio = -1; grade.scrollTop = 0; desenhar(true); view.querySelectorAll("[data-aba]").forEach((y) => y.classList.toggle("active", y === x)); return; }
    trocarAba(x.dataset.aba);
  }));
  view.querySelector("#pl-preencher").addEventListener("click", () => {
    const ate = Number(view.querySelector("#pl-ate").value);
    const a = aba();
    if (!a.cel.get(sel.r + "," + sel.c)) return msg("Selecione uma célula com fórmula para copiar.");
    if (!(ate > sel.r + 1)) return msg("Escolha uma linha abaixo da célula selecionada.");
    const n = pasta.preencher(sel.aba, nomeCelula(sel.r, sel.c), Math.min(ate, a.rows) - 1);
    salvar();
    msg(`Fórmula copiada para ${n} células.`);
    desenhar(true);
  });

  view.querySelectorAll("[data-modo]").forEach((x) => x.addEventListener("click", () => {
    if (temEdicao() && !window.confirm("Isso apaga o que você escreveu na planilha. Continuar?")) return;
    montarPasta(x.dataset.modo);
    retrato = JSON.stringify(celulasEditadas(pasta));
    salvar();
    view.querySelectorAll("[data-modo]").forEach((y) => { y.classList.toggle("primary", y === x); y.classList.toggle("ghost", y !== x); });
    resultado("");
    selecionar(sel.r, sel.c);
  }));
  view.querySelector("#pl-ver-dica")?.addEventListener("click", () => { const d = view.querySelector("#pl-dica"); d.hidden = !d.hidden; });
  view.querySelector("#pl-solucao")?.addEventListener("click", () => {
    if (temEdicao() && !window.confirm("A solução substitui o que você escreveu. Continuar?")) return;
    montarPasta("solucao");
    retrato = JSON.stringify(celulasEditadas(pasta));
    salvar();
    resultado(`Esta é a solução. Clique em cada célula para ver a fórmula. Para ganhar os pontos, tente de novo em <b>Completar</b> ou <b>Do zero</b> (a solução não conta).`, true);
    sel.aba = "Respostas"; selecionar(1, 1);
  });
  view.querySelector("#pl-verificar")?.addEventListener("click", async () => {
    if (editando) confirmar([0, 0]);
    if (modo === "solucao") return resultado("❌ Você abriu a solução. Escolha <b>Completar</b> ou <b>Do zero</b> e faça de novo para concluir.", false);
    const editadas = celulasEditadas(pasta);
    if (Object.values(editadas).some((t) => LACUNA.test(t))) return resultado("❌ <b>Ainda não.</b> Há lacunas <code>____</code> na planilha. Clique nas células com fórmula e troque cada ____ pelo que falta.", false);
    const r = pasta.aba("Respostas"), x = r.cel.get("1,1");
    if (!x || x.f === undefined) return resultado("❌ <b>Ainda não.</b> Escreva a resposta em <b>Respostas!B2</b> como uma <b>fórmula</b> (começando com =), e não o número digitado.", false);
    const v = pasta.valor("Respostas", "B2");
    if (v && v.tipo) return resultado(`❌ <b>Ainda não.</b> A fórmula em B2 deu <code>${esc(v.tipo)}</code>${v.msg ? `: ${esc(v.msg)}` : ""}.`, false);
    if (typeof v !== "number" || !confereValor(tarefa.resposta, v)) return resultado(`❌ <b>Ainda não.</b> B2 mostra <b>${esc(pasta.mostrar(v))}</b>, que não é o resultado esperado. Confira os intervalos, os critérios e se a fórmula foi copiada até a última linha.`, false);
    const ok = await ctx.onConcluir(id);
    if (ok === false) return resultado("A resposta está certa, mas não consegui salvar. Verifique a internet e clique em Verificar de novo.", false);
    resolvido = true;
    const st = view.querySelector("#pl-status"); st.textContent = "✅ Resolvido"; st.classList.add("ok");
    resultado(`🎉 <b>Certo!</b> ${esc(mostraResposta(tarefa.resposta))}. +10 pts.${ctx.proximo ? ` <a class="btn tiny primary" href="${ctx.proximo.href}">${esc(ctx.proximo.texto)} →</a>` : ""}`, true);
  });

  selecionar(sel.r, sel.c, false);
  return () => { if (editando) confirmar([0, 0]); };
}
