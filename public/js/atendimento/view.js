// Tela do simulador "Central de Atendimento" (réplica de treino no estilo Zendesk).
import {
  STATUS, STATUS_ENVIO, PRIORIDADES, TIPOS, CANAIS, GRUPOS, AGENTES, VISOES,
  chamadosDaVisao, cliente, chamado, enviar, processarRespostas, criarChamado, editarEmMassa,
  buscar, registrarAbertura, fecharAntigos, aplicarMacro, indicadores, limparTags,
  nomeStatus, nomeAgente, nomePrioridade, nomeTipo, canal
} from "./motor.js";
import { estadoBase, estadoLivre, novoChamadoAleatorio, MACROS, MISSOES, avaliarChamado, primeiroNome } from "./dados.js";

export const chaveMissao = (id) => "atd_" + id;
export { MISSOES };

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const missoesEmAndamento = new Map(); // estado das missões enquanto a página está aberta

function quando(ms, agora = Date.now()) {
  const d = Math.max(0, agora - ms);
  if (d < 60e3) return "agora";
  if (d < 3600e3) return `há ${Math.floor(d / 60e3)} min`;
  if (d < 86400e3) return `há ${Math.floor(d / 3600e3)} h`;
  if (d < 2 * 86400e3) return "ontem";
  return `há ${Math.floor(d / 86400e3)} dias`;
}
const hora = (ms) => new Date(ms).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
const badge = (st, grande = false) => {
  const s = STATUS.find((x) => x.id === st) || STATUS[0];
  return `<span class="atd-st st-${s.id}${grande ? " grande" : ""}" title="${esc(s.nome)}: ${esc(s.desc)}">${grande ? esc(s.nome) : s.letra}</span>`;
};
const opcoes = (lista, sel, val = (x) => x.id, rot = (x) => x.nome) =>
  lista.map((x) => `<option value="${esc(val(x))}"${val(x) === (sel ?? "") ? " selected" : ""}>${esc(rot(x))}</option>`).join("");

/* =================== Página inicial =================== */

function telaInicio(view, ctx) {
  const prog = ctx.progresso || {};
  const feitas = MISSOES.filter((m) => prog[chaveMissao(m.id)]).length;
  let livre = null;
  try { livre = JSON.parse(localStorage.getItem(chaveLivre(ctx.uid)) || "null"); } catch { /* sem armazenamento */ }
  view.innerHTML = `
  <div class="atd-home">
    <h1>🎧 Central de Atendimento <small class="muted">simulador estilo Zendesk</small></h1>
    <p>Uma réplica de treino do painel de agente do <b>Zendesk</b>, a referência da Central de Atendimento da Eternize. Aqui você pratica o fluxo real de um agente de suporte: fila, visualizações, status, resposta pública, observação interna, macros, busca, criação de chamado e edição em massa.</p>
    <div class="banner info small">Os clientes e chamados são <b>fictícios</b> e nenhuma mensagem sai do simulador. A tela foi simplificada e não é o produto oficial, mas usa os mesmos nomes e regras de status do Zendesk em português.</div>

    <section class="box">
      <h2>📚 O básico antes de começar</h2>
      <div class="atd-glossario">
        <div><h3>Chamado (ticket)</h3><p>Cada pedido do cliente vira um chamado com número, solicitante, canal e histórico. Tudo que acontece fica registrado nele.</p></div>
        <div><h3>Status</h3><ul class="atd-st-lista">${STATUS.map((s) => `<li>${badge(s.id)} <b>${s.nome}</b>: ${esc(s.desc)}</li>`).join("")}</ul></div>
        <div><h3>Pendente × Em espera</h3><p><b>Pendente</b>: você espera o <b>cliente</b>. <b>Em espera</b>: você espera um <b>terceiro</b> (fornecedor, outra área). Nos dois casos, quando o cliente responde, o chamado volta para <b>Aberto</b>.</p></div>
        <div><h3>Resposta pública × Observação interna</h3><p>A pública vai para o cliente. A interna (amarela) só a equipe vê: use para contexto, combinados e transferências.</p></div>
        <div><h3>Tipo e prioridade</h3><p><b>Pergunta</b>, <b>Incidente</b> (algo quebrou para um cliente), <b>Problema</b> (causa que afeta vários) e <b>Tarefa</b>. Prioridade de <b>Baixa</b> a <b>Urgente</b> (cliente parado).</p></div>
        <div><h3>Visualizações, macros e tags</h3><p><b>Visualizações</b> são filas filtradas. <b>Macros</b> são respostas prontas que também mudam campos. <b>Tags</b> são etiquetas para filtrar, contar e acionar regras.</p></div>
      </div>
    </section>

    <section class="box">
      <h2>🎯 Missões <small class="muted">${feitas}/${MISSOES.length} concluídas · 15 pts cada</small></h2>
      <ol class="atd-missoes">
        ${MISSOES.map((m, i) => `<li class="${prog[chaveMissao(m.id)] ? "ok" : ""}">
          <a href="#/atendimento/m/${m.id}">
            <span class="atd-n">${prog[chaveMissao(m.id)] ? "✅" : i + 1}</span>
            <span><b>${esc(m.titulo)}</b><small class="muted">${esc(m.nivel)}</small></span>
            <span aria-hidden="true">→</span>
          </a></li>`).join("")}
      </ol>
    </section>

    <a class="sqlp-card" href="#/atendimento/livre">
      <span class="sqlp-card-ic" aria-hidden="true">🕹️</span>
      <span class="grow"><strong>Modo livre: plantão de atendimento</strong>
      <span class="muted">Uma fila com clientes sorteados, novos chamados chegando e clientes que respondem. Ao resolver, você recebe dicas do que poderia melhorar. Fica salvo neste navegador para continuar outro dia.${livre ? ` <b>Plantão em andamento: ${livre.tickets?.length || 0} chamados.</b>` : ""}</span></span>
      <span aria-hidden="true">→</span>
    </a>
  </div>`;
  return () => {};
}

/* =================== Área de trabalho do agente =================== */

const chaveLivre = (uid) => "progrtotal:atd:livre:" + (uid || "anon");

function montarArea(host, estado, op) {
  const ui = {
    visao: op.visaoInicial || "meus", aberto: null, selecionados: new Set(), busca: "", resultados: null,
    rascunhos: {}, tela: "lista", massa: false, eventos: false
  };
  host.innerHTML = `
    <div class="atd">
      <div class="atd-top">
        <form class="atd-busca" role="search"><input type="search" name="q" placeholder="Buscar: #número, nome, e-mail, assunto ou tag" aria-label="Buscar chamados"><button class="btn tiny" type="submit">Buscar</button></form>
        <button class="btn tiny primary" data-a="novo" type="button">+ Novo chamado</button>
        <span class="atd-agente" title="Você está logado como agente do grupo Suporte">👤 Você · Suporte</span>
      </div>
      <div class="atd-corpo">
        <aside class="atd-visoes" aria-label="Visualizações"></aside>
        <section class="atd-main" aria-live="polite"></section>
      </div>
    </div>`;
  const $ = (s) => host.querySelector(s);
  const salvar = () => op.onMudou?.(estado);
  // Ao recomeçar, a área antiga é destruída: seus ouvintes saem junto.
  const ouvintes = new AbortController();
  const ouvir = (tipo, fn) => host.addEventListener(tipo, fn, { signal: ouvintes.signal });

  function desenharVisoes() {
    $(".atd-visoes").innerHTML = `
      <label class="atd-visoes-sel"><span>Visualização</span><select data-a="visao-sel">${VISOES.map((v) => `<option value="${v.id}"${v.id === ui.visao && ui.tela === "lista" && !ui.resultados ? " selected" : ""}>${esc(v.nome)} (${chamadosDaVisao(estado, v.id).length})</option>`).join("")}</select></label>
      <ul>${VISOES.map((v) => `<li><button type="button" data-a="visao" data-id="${v.id}" class="${v.id === ui.visao && ui.tela === "lista" && !ui.resultados ? "ativo" : ""}"><span>${esc(v.nome)}</span><b>${chamadosDaVisao(estado, v.id).length}</b></button></li>`).join("")}</ul>
      ${op.extraLateral ? op.extraLateral() : ""}`;
  }

  function linhas(lista) {
    if (!lista.length) return `<p class="atd-vazio">Nenhum chamado aqui. 🎉</p>`;
    const todos = lista.every((t) => ui.selecionados.has(t.id));
    return `<div class="atd-tabela" role="table">
      <div class="atd-tr atd-th" role="row">
        <span><input type="checkbox" data-a="sel-todos" aria-label="Selecionar todos" ${todos ? "checked" : ""}></span>
        <span></span><span>Assunto</span><span class="c-sol">Solicitante</span><span class="c-data">Solicitado</span><span class="c-pri">Prioridade</span><span class="c-resp">Responsável</span>
      </div>
      ${lista.map((t) => {
        const c = cliente(estado, t.solicitante);
        return `<div class="atd-tr${t.naoLido ? " nao-lido" : ""}${ui.selecionados.has(t.id) ? " sel" : ""}" role="row">
          <span><input type="checkbox" data-a="sel" data-id="${t.id}" aria-label="Selecionar #${t.id}" ${ui.selecionados.has(t.id) ? "checked" : ""}></span>
          <span>${badge(t.status)}</span>
          <button type="button" class="atd-assunto" data-a="abrir" data-id="${t.id}"><span title="${esc(canal(t.canal).nome)}">${canal(t.canal).icone}</span> ${esc(t.assunto)} <small class="muted">#${t.id}</small></button>
          <span class="c-sol">${esc(c.nome)}<small class="muted">${esc(c.empresa || "")}</small></span>
          <span class="c-data" title="${hora(t.criadoEm)}">${quando(t.criadoEm)}</span>
          <span class="c-pri pri-${t.prioridade || "nenhuma"}">${esc(nomePrioridade(t.prioridade))}</span>
          <span class="c-resp">${t.responsavel ? esc(nomeAgente(t.responsavel)) : `<i class="muted">${esc(t.grupo || "—")}</i>`}</span>
        </div>`;
      }).join("")}
    </div>`;
  }

  function barraMassa() {
    if (!ui.selecionados.size) return "";
    if (!ui.massa) return `<div class="atd-massa"><b>${ui.selecionados.size} selecionado(s)</b><button class="btn tiny primary" type="button" data-a="massa">Editar selecionados</button><button class="btn tiny ghost" type="button" data-a="limpar-sel">Limpar seleção</button></div>`;
    return `<form class="atd-massa form" data-f="massa">
      <b>Editar ${ui.selecionados.size} chamado(s)</b>
      <label>Status<select name="status"><option value="">— manter —</option>${STATUS_ENVIO.map((s) => `<option value="${s}">${nomeStatus(s)}</option>`).join("")}</select></label>
      <label>Responsável<select name="responsavel"><option value="">— manter —</option>${AGENTES.map((a) => `<option value="${a.id}">${esc(a.nome)}</option>`).join("")}<option value="_ninguem">Ninguém</option></select></label>
      <label>Grupo<select name="grupo"><option value="">— manter —</option>${GRUPOS.map((g) => `<option>${g}</option>`).join("")}</select></label>
      <label>Prioridade<select name="prioridade"><option value="">— manter —</option>${opcoes(PRIORIDADES.slice(1), "")}</select></label>
      <label>Tipo<select name="tipo"><option value="">— manter —</option>${opcoes(TIPOS.slice(1), "")}</select></label>
      <label>Adicionar tags<input name="tags" placeholder="ex.: plantao"></label>
      <span class="atd-massa-bt"><button class="btn tiny primary" type="submit">Aplicar</button><button class="btn tiny ghost" type="button" data-a="massa-cancelar">Cancelar</button></span>
    </form>`;
  }

  function desenharLista() {
    const v = VISOES.find((x) => x.id === ui.visao);
    const lista = ui.resultados ? ui.resultados.map((id) => chamado(estado, id)).filter(Boolean) : chamadosDaVisao(estado, ui.visao);
    $(".atd-main").innerHTML = `
      <div class="atd-main-head"><h2>${ui.resultados ? `Resultados para “${esc(ui.busca)}” <small class="muted">(${lista.length})</small>` : esc(v.nome)}</h2>
      ${ui.resultados ? `<button class="btn tiny ghost" type="button" data-a="fechar-busca">✕ Fechar busca</button>` : ""}</div>
      ${barraMassa()}
      ${linhas(lista)}`;
  }

  function rascunhoDe(t) {
    if (!ui.rascunhos[t.id]) {
      ui.rascunhos[t.id] = {
        texto: "", publico: true, status: t.status === "novo" || t.status === "fechado" ? "aberto" : t.status,
        prioridade: t.prioridade, tipo: t.tipo, grupo: t.grupo, responsavel: t.responsavel || "", tags: t.tags.join(" ")
      };
    }
    return ui.rascunhos[t.id];
  }

  function htmlConversa(t) {
    const c = cliente(estado, t.solicitante);
    const msgs = t.comentarios.map((m) => {
      const quem = m.autor === "cliente" ? c.nome : nomeAgente(m.autor);
      return `<article class="atd-msg ${m.autor === "cliente" ? "cli" : "ag"}${m.publico ? "" : " interna"}">
        <header><span class="atd-av" aria-hidden="true">${esc(quem[0] || "?")}</span><b>${esc(quem)}</b>
        <small class="muted">${m.publico ? (m.autor === "cliente" ? `via ${esc(canal(t.canal).nome)}` : m.descricao ? "descrição do chamado" : "resposta pública") : "🔒 observação interna"} · ${hora(m.em)}</small></header>
        <div class="atd-msg-txt">${esc(m.texto).replace(/\n/g, "<br>")}</div></article>`;
    }).join("");
    const ev = ui.eventos ? `<div class="atd-eventos"><h4>Eventos (auditoria)</h4><ul>${t.eventos.length ? t.eventos.map((e) => `<li><small class="muted">${hora(e.em)}</small> <b>${esc(e.por === "cliente" ? c.nome : e.por === "automacao" ? "Automação" : nomeAgente(e.por))}</b>: ${e.mudancas.map((m) => `${esc(m.campo)} <s>${esc(m.campo === "status" ? nomeStatus(m.de) : m.campo === "responsavel" ? nomeAgente(m.de) : m.de || "—")}</s> → <b>${esc(m.campo === "status" ? nomeStatus(m.para) : m.campo === "responsavel" ? nomeAgente(m.para) : m.para || "—")}</b>`).join(", ") || ""}${e.comentario ? (e.mudancas.length ? " + " : "") + (e.publico ? "comentário público" : "observação interna") : ""}</li>`).join("") : "<li class='muted'>Nenhuma alteração ainda.</li>"}</ul></div>` : "";
    return msgs + ev;
  }

  function desenharChamado() {
    const t = chamado(estado, ui.aberto);
    if (!t) { ui.tela = "lista"; return desenhar(); }
    const r = rascunhoDe(t);
    const c = cliente(estado, t.solicitante);
    const outros = estado.tickets.filter((x) => x.solicitante === t.solicitante && x.id !== t.id);
    const fechado = t.status === "fechado";
    $(".atd-main").innerHTML = `
      <div class="atd-tk">
        <div class="atd-tk-head">
          <button class="btn tiny ghost" type="button" data-a="voltar">← Voltar</button>
          <h2><span class="atd-tk-st">${badge(t.status, true)}</span> ${esc(t.assunto)} <small class="muted">#${t.id}</small></h2>
        </div>
        <div class="atd-tk-grid">
          <form class="atd-props" data-f="props" aria-label="Propriedades do chamado">
            <label>Solicitante<input value="${esc(c.nome)}" disabled></label>
            <label>Responsável <span class="atd-assumir">${r.responsavel === "voce" ? "" : `<button class="link" type="button" data-a="assumir">assumir</button>`}</span>
              <select name="responsavel" ${fechado ? "disabled" : ""}><option value="">— ninguém —</option>${opcoes(AGENTES, r.responsavel)}</select></label>
            <label>Grupo<select name="grupo" ${fechado ? "disabled" : ""}><option value="">—</option>${GRUPOS.map((g) => `<option${g === r.grupo ? " selected" : ""}>${g}</option>`).join("")}</select></label>
            <div class="atd-2">
              <label>Tipo<select name="tipo" ${fechado ? "disabled" : ""}>${opcoes(TIPOS, r.tipo)}</select></label>
              <label>Prioridade<select name="prioridade" ${fechado ? "disabled" : ""}>${opcoes(PRIORIDADES, r.prioridade)}</select></label>
            </div>
            <label>Tags <small class="muted">(separe por espaço)</small><input name="tags" value="${esc(r.tags)}" ${fechado ? "disabled" : ""} autocomplete="off"></label>
            <p class="muted small">Canal: ${canal(t.canal).icone} ${esc(canal(t.canal).nome)}<br>Criado ${quando(t.criadoEm)} · ${hora(t.criadoEm)}</p>
          </form>

          <div class="atd-conv">
            <div class="atd-msgs">${htmlConversa(t)}</div>
            <label class="atd-ver-ev small"><input type="checkbox" data-a="eventos" ${ui.eventos ? "checked" : ""}> Mostrar eventos (o que mudou, quem e quando)</label>
            ${fechado ? `<div class="banner warn small">Chamado <b>Fechado</b>: não aceita mais alterações. Se o cliente voltar a falar, abre-se um chamado de acompanhamento.</div>` : `
            <form class="atd-editor${r.publico ? "" : " interna"}" data-f="editor">
              <div class="atd-abas" role="tablist">
                <button type="button" role="tab" data-a="publico" data-v="1" aria-selected="${r.publico}" class="${r.publico ? "ativo" : ""}">💬 Resposta pública</button>
                <button type="button" role="tab" data-a="publico" data-v="0" aria-selected="${!r.publico}" class="${!r.publico ? "ativo" : ""}">🔒 Observação interna</button>
              </div>
              <p class="atd-para small muted">${r.publico ? `Para: <b>${esc(c.nome)}</b> via ${esc(canal(t.canal).nome)}` : "Visível só para a equipe. O cliente não recebe."}</p>
              <textarea name="texto" rows="5" placeholder="${r.publico ? "Escreva a resposta para o cliente…" : "Escreva uma observação para a equipe…"}">${esc(r.texto)}</textarea>
              <div class="atd-editor-bar">
                <select data-a="macro" aria-label="Aplicar macro"><option value="">⚡ Aplicar macro…</option>${MACROS.map((m) => `<option value="${m.id}">${esc(m.nome)}</option>`).join("")}</select>
                <span class="atd-enviar">
                  <select name="status" aria-label="Status ao enviar" class="st-sel st-${r.status}">${STATUS_ENVIO.map((s) => `<option value="${s}"${s === r.status ? " selected" : ""}>${nomeStatus(s)}</option>`).join("")}</select>
                  <button class="btn primary" type="submit"><span>Enviar como <b>${esc(nomeStatus(r.status))}</b></span></button>
                </span>
              </div>
            </form>`}
          </div>

          <aside class="atd-ctx" aria-label="Contexto do cliente">
            <div class="atd-cli"><span class="atd-av grande" aria-hidden="true">${esc(c.nome[0] || "?")}</span><div><b>${esc(c.nome)}</b><small class="muted">${esc(c.empresa || "")}</small></div></div>
            <dl><dt>E-mail</dt><dd>${esc(c.email || "—")}</dd><dt>Telefone</dt><dd>${esc(c.tel || "—")}</dd></dl>
            <h4>Outros chamados (${outros.length})</h4>
            ${outros.length ? `<ul class="atd-outros">${outros.map((o) => `<li><button type="button" class="link" data-a="abrir" data-id="${o.id}">${badge(o.status)} #${o.id} ${esc(o.assunto)}</button></li>`).join("")}</ul>` : `<p class="muted small">Primeiro chamado deste cliente.</p>`}
          </aside>
        </div>
      </div>`;
    const msgs = $(".atd-msgs");
    if (msgs) msgs.scrollTop = msgs.scrollHeight;
  }

  // Quando o cliente reabre o chamado, o status do rascunho volta para Aberto (como no Zendesk).
  function sincronizarStatus(t) {
    if (!t || ui.tela !== "chamado" || ui.aberto !== t.id) return;
    const r = rascunhoDe(t);
    r.status = t.status === "novo" || t.status === "fechado" ? "aberto" : t.status;
    const sel = host.querySelector(".atd-editor select[name=status]");
    if (sel) { sel.value = r.status; sel.className = "st-sel st-" + r.status; }
    const b = host.querySelector(".atd-enviar button b");
    if (b) b.textContent = nomeStatus(r.status);
  }

  function desenharNovo() {
    $(".atd-main").innerHTML = `
      <form class="atd-novo box" data-f="novo">
        <div class="atd-tk-head"><button class="btn tiny ghost" type="button" data-a="voltar">← Voltar</button><h2>Novo chamado</h2></div>
        <label>Solicitante<select name="solicitante" data-a="sol"><option value="">➕ Novo cliente…</option>${estado.clientes.map((c) => `<option value="${esc(c.id)}">${esc(c.nome)}${c.empresa ? " — " + esc(c.empresa) : ""}</option>`).join("")}</select></label>
        <fieldset class="atd-novo-cli"><legend>Dados do novo cliente</legend>
          <div class="atd-2"><label>Nome<input name="nome" autocomplete="off"></label><label>Empresa<input name="empresa" autocomplete="off"></label></div>
          <div class="atd-2"><label>E-mail<input name="email" type="email" autocomplete="off"></label><label>Telefone<input name="tel" autocomplete="off"></label></div>
        </fieldset>
        <div class="atd-2"><label>Canal<select name="canal">${CANAIS.map((c) => `<option value="${c.id}"${c.id === "telefone" ? " selected" : ""}>${c.icone} ${c.nome}</option>`).join("")}</select></label>
        <label>Assunto<input name="assunto" maxlength="120" autocomplete="off"></label></div>
        <label>Descrição (o que o cliente pediu)<textarea name="descricao" rows="4"></textarea></label>
        <div class="atd-4">
          <label>Tipo<select name="tipo">${opcoes(TIPOS, "")}</select></label>
          <label>Prioridade<select name="prioridade">${opcoes(PRIORIDADES, "normal")}</select></label>
          <label>Grupo<select name="grupo"><option value="">—</option>${GRUPOS.map((g) => `<option>${g}</option>`).join("")}</select></label>
          <label>Responsável<select name="responsavel"><option value="">— ninguém —</option>${opcoes(AGENTES, "")}</select></label>
        </div>
        <label>Tags<input name="tags" autocomplete="off"></label>
        <div class="atd-enviar"><select name="status" aria-label="Status ao criar"><option value="novo">Novo</option>${STATUS_ENVIO.map((s) => `<option value="${s}"${s === "aberto" ? " selected" : ""}>${nomeStatus(s)}</option>`).join("")}</select><button class="btn primary" type="submit">Criar chamado</button></div>
        <p class="atd-erro msg" role="alert" hidden></p>
      </form>`;
  }

  function desenhar() {
    desenharVisoes();
    if (ui.tela === "chamado") desenharChamado();
    else if (ui.tela === "novo") desenharNovo();
    else desenharLista();
    op.depois?.();
  }

  function abrir(id) {
    ui.aberto = Number(id);
    ui.tela = "chamado";
    ui.eventos = false;
    registrarAbertura(estado, "abrir", ui.aberto);
    salvar();
    desenhar();
    host.querySelector(".atd-main")?.scrollIntoView({ block: "start", behavior: "smooth" });
  }

  function lerRascunho(form) {
    const t = chamado(estado, ui.aberto);
    if (!t || !form) return;
    const r = rascunhoDe(t);
    const fd = new FormData(form);
    if (form.dataset.f === "props") {
      r.responsavel = fd.get("responsavel") || "";
      r.grupo = fd.get("grupo") || "";
      r.tipo = fd.get("tipo") || "";
      r.prioridade = fd.get("prioridade") || "";
      r.tags = fd.get("tags") || "";
    } else if (form.dataset.f === "editor") {
      r.texto = fd.get("texto") || "";
      r.status = fd.get("status") || r.status;
    }
  }

  /* ---------- eventos ---------- */
  ouvir("click", (ev) => {
    const el = ev.target.closest("[data-a]");
    if (!el || el.tagName === "SELECT" || (el.tagName === "INPUT" && el.type !== "checkbox")) return;
    const a = el.dataset.a;
    if (a === "visao") {
      ui.visao = el.dataset.id; ui.tela = "lista"; ui.resultados = null; ui.selecionados.clear(); ui.massa = false;
      registrarAbertura(estado, "visao", ui.visao); salvar(); desenhar();
    } else if (a === "abrir") abrir(el.dataset.id);
    else if (a === "voltar") { ui.tela = "lista"; desenhar(); }
    else if (a === "novo") { ui.tela = "novo"; desenhar(); host.querySelector("[name=solicitante]")?.focus(); }
    else if (a === "fechar-busca") { ui.resultados = null; ui.busca = ""; host.querySelector(".atd-busca input").value = ""; desenhar(); }
    else if (a === "sel") { const id = Number(el.dataset.id); el.checked ? ui.selecionados.add(id) : ui.selecionados.delete(id); desenharLista(); }
    else if (a === "sel-todos") {
      const lista = ui.resultados ? ui.resultados : chamadosDaVisao(estado, ui.visao).map((t) => t.id);
      if (el.checked) lista.forEach((id) => ui.selecionados.add(Number(id))); else ui.selecionados.clear();
      desenharLista();
    } else if (a === "massa") { ui.massa = true; desenharLista(); }
    else if (a === "massa-cancelar") { ui.massa = false; desenharLista(); }
    else if (a === "limpar-sel") { ui.selecionados.clear(); ui.massa = false; desenharLista(); }
    else if (a === "assumir") {
      const t = chamado(estado, ui.aberto); const r = rascunhoDe(t);
      lerRascunho(host.querySelector("[data-f=props]")); lerRascunho(host.querySelector("[data-f=editor]"));
      r.responsavel = "voce"; if (!r.grupo) r.grupo = "Suporte";
      desenharChamado();
      op.aviso?.("Você foi colocado como responsável. Clique em Enviar para salvar.");
    } else if (a === "publico") {
      const t = chamado(estado, ui.aberto); const r = rascunhoDe(t);
      lerRascunho(host.querySelector("[data-f=props]")); lerRascunho(host.querySelector("[data-f=editor]"));
      r.publico = el.dataset.v === "1";
      desenharChamado();
      host.querySelector("[name=texto]")?.focus();
    } else if (a === "eventos") { ui.eventos = el.checked; const m = host.querySelector(".atd-msgs"); if (m) { m.innerHTML = htmlConversa(chamado(estado, ui.aberto)); m.scrollTop = m.scrollHeight; } }
  });

  ouvir("input", (ev) => {
    const f = ev.target.closest("form[data-f=props], form[data-f=editor]");
    if (f) lerRascunho(f);
  });

  ouvir("change", (ev) => {
    const el = ev.target;
    if (el.dataset.a === "visao-sel") { ui.visao = el.value; ui.tela = "lista"; ui.resultados = null; ui.selecionados.clear(); registrarAbertura(estado, "visao", ui.visao); salvar(); desenhar(); return; }
    if (el.dataset.a === "macro" && el.value) {
      const t = chamado(estado, ui.aberto); const m = MACROS.find((x) => x.id === el.value);
      lerRascunho(host.querySelector("[data-f=props]")); lerRascunho(host.querySelector("[data-f=editor]"));
      const r = rascunhoDe(t);
      const novo = aplicarMacro({ ...r, tags: limparTags(r.tags) }, m, { primeiro_nome: primeiroNome(cliente(estado, t.solicitante).nome) });
      Object.assign(r, novo, { tags: novo.tags.join(" "), responsavel: novo.responsavel ?? r.responsavel });
      estado.log.push({ tipo: "macro", id: t.id, macro: m.id, em: Date.now() });
      salvar();
      desenharChamado();
      op.aviso?.("Macro aplicada ao rascunho. Revise e clique em Enviar.");
      return;
    }
    if (el.dataset.a === "sol") {
      const fs = host.querySelector(".atd-novo-cli");
      if (fs) fs.hidden = !!el.value;
      return;
    }
    const f = el.closest("form[data-f=props], form[data-f=editor]");
    if (f) {
      lerRascunho(f);
      if (el.name === "status") {
        const b = host.querySelector(".atd-enviar button b");
        if (b) b.textContent = nomeStatus(el.value);
        el.className = "st-sel st-" + el.value;
      }
    }
  });

  ouvir("submit", (ev) => {
    ev.preventDefault();
    const f = ev.target;
    if (f.classList.contains("atd-busca")) {
      const q = f.q.value.trim();
      if (!q) return;
      ui.busca = q; ui.resultados = buscar(estado, q).map((t) => t.id); ui.tela = "lista"; ui.selecionados.clear();
      salvar(); desenhar();
      if (ui.resultados.length === 1) op.aviso?.("1 chamado encontrado.");
      return;
    }
    if (f.dataset.f === "editor") {
      lerRascunho(host.querySelector("[data-f=props]")); lerRascunho(f);
      // Resposta do cliente que já venceu entra antes da ação do agente (ordem dos fatos).
      if (processarRespostas(estado).some((x) => x.id === ui.aberto)) {
        sincronizarStatus(chamado(estado, ui.aberto));
        op.aviso?.("O cliente acabou de responder e o chamado reabriu. Leia a mensagem e envie de novo.");
        return;
      }
      const t = chamado(estado, ui.aberto); const r = rascunhoDe(t);
      const antes = t.status;
      const res = enviar(estado, t.id, { ...r, tags: limparTags(r.tags) });
      if (!res.ok) { op.aviso?.(res.erro); return; }
      delete ui.rascunhos[t.id];
      if (estado.livre && t.status === "resolvido" && antes !== "resolvido") {
        const dicas = avaliarChamado(t);
        op.aviso?.(dicas.length ? "Resolvido. Dica: " + dicas[0] : "Resolvido. Atendimento completo! 👏");
      } else op.aviso?.(res.avisos[0] || `Chamado #${t.id} atualizado: ${nomeStatus(t.status)}.`);
      salvar();
      ui.tela = "lista";
      desenhar();
      return;
    }
    if (f.dataset.f === "novo") {
      const fd = Object.fromEntries(new FormData(f));
      const res = criarChamado(estado, { ...fd, tags: limparTags(fd.tags) });
      const err = f.querySelector(".atd-erro");
      if (!res.ok) { err.hidden = false; err.textContent = res.erro; return; }
      salvar();
      op.aviso?.(`Chamado #${res.chamado.id} criado.`);
      abrir(res.chamado.id);
      return;
    }
    if (f.dataset.f === "massa") {
      const fd = Object.fromEntries(new FormData(f));
      const campos = { status: fd.status, responsavel: fd.responsavel, grupo: fd.grupo, prioridade: fd.prioridade, tipo: fd.tipo, tagsAdd: fd.tags };
      if (!Object.values(campos).some(Boolean)) { op.aviso?.("Escolha pelo menos um campo para alterar."); return; }
      const res = editarEmMassa(estado, [...ui.selecionados], campos);
      ui.selecionados.clear(); ui.massa = false;
      salvar();
      op.aviso?.(`${res.alterados} chamado(s) atualizado(s).${res.erros.length ? " Erros: " + res.erros.join("; ") : ""}`);
      desenhar();
    }
  });

  // Atualização periódica: respostas de clientes, chegada de chamados (modo livre), fechamento automático.
  const timer = setInterval(() => {
    const agora = Date.now();
    const mudaram = processarRespostas(estado, agora);
    let novos = 0;
    if (op.aCada) novos = op.aCada(estado, agora) || 0;
    const fechou = estado.livre ? fecharAntigos(estado, agora) : 0;
    if (!mudaram.length && !novos && !fechou) return;
    salvar();
    desenharVisoes();
    if (ui.tela === "lista" && !ui.massa) desenharLista();
    else if (ui.tela === "chamado" && mudaram.some((t) => t.id === ui.aberto)) {
      const t = chamado(estado, ui.aberto);
      const m = host.querySelector(".atd-msgs");
      if (m) { m.innerHTML = htmlConversa(t); m.scrollTop = m.scrollHeight; }
      const st = host.querySelector(".atd-tk-st");
      if (st) st.innerHTML = badge(t.status, true);
      sincronizarStatus(t);
    }
    if (mudaram.length) op.aviso?.(`💬 ${cliente(estado, mudaram[0].solicitante).nome} respondeu o #${mudaram[0].id}${mudaram[0].status === "aberto" ? " e o chamado reabriu" : ""}.`);
    else if (novos) op.aviso?.(`📥 ${novos} chamado(s) novo(s) na fila.`);
    op.depois?.();
  }, 1000);

  desenhar();
  const irPara = (v) => { ui.visao = v; ui.tela = "lista"; desenhar(); };
  return { destruir: () => { clearInterval(timer); ouvintes.abort(); }, redesenhar: desenhar, irPara, ui };
}

/* =================== Missão =================== */

function telaMissao(view, ctx, id) {
  const m = MISSOES.find((x) => x.id === id);
  if (!m) { view.innerHTML = `<h1>Missão não encontrada</h1><a href="#/atendimento">← Central de Atendimento</a>`; return () => {}; }
  const idx = MISSOES.indexOf(m);
  const prox = MISSOES[idx + 1];
  const feita = () => !!ctx.progresso?.[chaveMissao(m.id)];
  const chaveSessao = (ctx.uid || "anon") + ":" + m.id; // separa contas que usam o mesmo navegador
  let sessao = missoesEmAndamento.get(chaveSessao);
  const nova = () => {
    const agora = Date.now();
    const estado = estadoBase(agora);
    m.preparar?.(estado, agora);
    return { estado, inicio: agora };
  };
  if (!sessao) { sessao = nova(); missoesEmAndamento.set(chaveSessao, sessao); }

  view.innerHTML = `
    <a class="back" href="#/atendimento">← Central de Atendimento</a>
    <details class="atd-missao box" open>
      <summary><span class="muted small">Missão ${idx + 1} de ${MISSOES.length} · ${esc(m.nivel)}</span><h1>${esc(m.titulo)} ${feita() ? "✅" : ""}</h1></summary>
      <p class="atd-conceito">💡 ${m.conceito}</p>
      <ol class="atd-passos">${m.passos.map((p) => `<li>${p}</li>`).join("")}</ol>
      <div class="banner-actions">
        <button class="btn primary" type="button" data-m="checar">✅ Verificar missão</button>
        <button class="btn ghost" type="button" data-m="reset">↺ Recomeçar</button>
        ${prox ? `<a class="btn ghost" href="#/atendimento/m/${prox.id}">Próxima →</a>` : `<a class="btn ghost" href="#/atendimento/livre">Modo livre →</a>`}
      </div>
      <ul class="atd-check" aria-live="polite"></ul>
    </details>
    <div class="atd-host"></div>`;

  let area = null;
  const montarSessao = () => {
    area?.destruir();
    // Destaca na lista o chamado usado pela missão
    const marcar = () => m.foco && view.querySelectorAll(`.atd-assunto[data-id="${m.foco}"]`).forEach((b) => b.closest(".atd-tr")?.classList.add("foco"));
    area = montarArea(view.querySelector(".atd-host"), sessao.estado, {
      aviso: ctx.aviso, visaoInicial: ["massa", "fila"].includes(m.id) ? "todos" : "meus", depois: marcar
    });
    if (m.foco && !chamadosDaVisao(sessao.estado, "meus").some((t) => t.id === m.foco)) area.irPara?.("todos");
  };
  montarSessao();

  view.addEventListener("click", async (ev) => {
    const b = ev.target.closest("[data-m]");
    if (!b) return;
    if (b.dataset.m === "reset") {
      sessao = nova(); missoesEmAndamento.set(chaveSessao, sessao);
      view.querySelector(".atd-check").innerHTML = "";
      montarSessao();
      ctx.aviso?.("Fila reiniciada para esta missão.");
      return;
    }
    const res = m.checar(sessao.estado, { inicio: sessao.inicio });
    const ok = res.every((r) => r.ok);
    view.querySelector(".atd-check").innerHTML = res.map((r) => `<li class="${r.ok ? "ok" : "falta"}">${r.ok ? "✅" : "⬜"} ${esc(r.texto)}</li>`).join("") +
      (ok ? `<li class="fim">🎉 Missão concluída!${feita() ? "" : " +15 pts"} ${prox ? `<a href="#/atendimento/m/${prox.id}">Ir para a próxima →</a>` : `<a href="#/atendimento/livre">Agora tente o modo livre →</a>`}</li>` : `<li class="muted small">Ainda falta ${res.filter((r) => !r.ok).length} item(ns). Ajuste e verifique de novo.</li>`);
    if (ok && !feita()) {
      const salvou = await ctx.onConcluir?.(m.id);
      if (salvou === false) {
        const fim = view.querySelector(".atd-check .fim");
        if (fim) fim.textContent = "Missão certa, mas não foi possível salvar. Verifique a internet e clique em Verificar de novo.";
        return;
      }
      const h = view.querySelector(".atd-missao h1");
      if (h && !h.textContent.includes("✅")) h.textContent += " ✅";
    }
  });

  return () => area?.destruir();
}

/* =================== Modo livre =================== */

function telaLivre(view, ctx) {
  const chave = chaveLivre(ctx.uid);
  let estado = null;
  try { estado = JSON.parse(localStorage.getItem(chave) || "null"); } catch { /* sem armazenamento */ }
  if (!estado?.tickets) estado = estadoLivre();
  let chegada = true;
  let proxChegada = Date.now() + 60e3 + Math.random() * 60e3;
  let avisouFalha = false;
  const salvar = (e) => {
    // Mantém o plantão leve: guarda no máximo 40 chamados fechados (os mais recentes).
    const fechados = e.tickets.filter((t) => t.status === "fechado").sort((a, b) => b.atualizadoEm - a.atualizadoEm);
    if (fechados.length > 40) { const sai = new Set(fechados.slice(40).map((t) => t.id)); e.tickets = e.tickets.filter((t) => !sai.has(t.id)); }
    try { localStorage.setItem(chave, JSON.stringify(e)); avisouFalha = false; }
    catch {
      if (!avisouFalha) ctx.aviso?.("Não foi possível salvar o plantão neste navegador. Ao recarregar, as mudanças podem se perder.");
      avisouFalha = true;
    }
  };
  salvar(estado);

  view.innerHTML = `
    <a class="back" href="#/atendimento">← Central de Atendimento</a>
    <div class="atd-livre-head">
      <h1>🕹️ Plantão de atendimento <small class="muted">modo livre</small></h1>
      <div class="atd-kpis"></div>
      <div class="banner-actions">
        <label class="small"><input type="checkbox" data-l="chegada" checked> Novos chamados chegando</label>
        <button class="btn tiny ghost" type="button" data-l="um">+ 1 chamado agora</button>
        <button class="btn tiny ghost" type="button" data-l="reset">↺ Novo plantão</button>
      </div>
      <p class="muted small">Os clientes respondem sozinhos depois das suas respostas públicas. Resolvidos viram Fechados após 10 minutos (no Zendesk real, a automação padrão leva 4 dias).</p>
    </div>
    <div class="atd-host"></div>`;

  const kpis = () => {
    const k = indicadores(estado);
    const min = Math.round(k.mediaPrimeiraMs / 60e3);
    view.querySelector(".atd-kpis").innerHTML = `
      <div class="stat"><small>Não resolvidos</small><strong>${k.abertos}</strong></div>
      <div class="stat"><small>Sem 1ª resposta</small><strong>${k.semResposta}</strong></div>
      <div class="stat"><small>Resolvidos</small><strong>${k.resolvidos}</strong></div>
      <div class="stat"><small>Tempo médio da 1ª resposta</small><strong>${k.mediaPrimeiraMs ? (min < 60 ? min + " min" : Math.round(min / 60) + " h") : "—"}</strong></div>`;
  };

  let area = null;
  const montarSessao = () => {
    area?.destruir();
    area = montarArea(view.querySelector(".atd-host"), estado, {
      aviso: ctx.aviso, visaoInicial: "todos",
      onMudou: salvar, depois: kpis,
      aCada: (e, agora) => {
        if (!chegada || agora < proxChegada) return 0;
        proxChegada = agora + 90e3 + Math.random() * 90e3;
        if (e.tickets.filter((t) => ["novo", "aberto"].includes(t.status)).length >= 12) return 0;
        novoChamadoAleatorio(e, Math.random, agora);
        return 1;
      }
    });
  };
  montarSessao();

  view.addEventListener("change", (ev) => { if (ev.target.dataset.l === "chegada") chegada = ev.target.checked; });
  view.addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-l]");
    if (!b || b.tagName === "INPUT") return;
    if (b.dataset.l === "um") { novoChamadoAleatorio(estado); salvar(estado); area.redesenhar(); ctx.aviso?.("📥 Chegou um chamado novo."); }
    if (b.dataset.l === "reset") {
      if (!confirmarReset(b)) return;
      estado = estadoLivre(); salvar(estado); montarSessao(); ctx.aviso?.("Novo plantão começou.");
    }
  });
  return () => area?.destruir();
}

// Pede um segundo clique em vez de usar confirm() (diálogos bloqueiam a página).
function confirmarReset(b) {
  if (b.dataset.conf === "1") { b.dataset.conf = ""; b.textContent = "↺ Novo plantão"; return true; }
  b.dataset.conf = "1";
  b.textContent = "Clique de novo para apagar o plantão atual";
  setTimeout(() => { if (b.isConnected) { b.dataset.conf = ""; b.textContent = "↺ Novo plantão"; } }, 4000);
  return false;
}

/* =================== Entrada =================== */

// ctx: { uid, progresso, onConcluir(idMissao), aviso(texto) }
export async function renderAtendimento(main, rota, id, ctx) {
  // Um elemento próprio por tela: os ouvintes de eventos somem junto com ele.
  const view = document.createElement("div");
  view.className = "atd-pagina";
  main.replaceChildren(view);
  let limpar;
  if (rota === "m") limpar = telaMissao(view, ctx, id);
  else if (rota === "livre") limpar = telaLivre(view, ctx);
  else limpar = telaInicio(view, ctx);
  return () => limpar?.();
}
