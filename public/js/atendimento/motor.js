// Motor do simulador de atendimento (estilo Zendesk).
// Tudo aqui é JavaScript puro, sem DOM: a tela chama estas funções e os testes também.

export const STATUS = [
  { id: "novo", nome: "Novo", letra: "N", desc: "Chegou e ninguém mexeu ainda." },
  { id: "aberto", nome: "Aberto", letra: "A", desc: "A bola está com a equipe: precisamos agir." },
  { id: "pendente", nome: "Pendente", letra: "P", desc: "Esperando resposta do CLIENTE." },
  { id: "espera", nome: "Em espera", letra: "E", desc: "Esperando um TERCEIRO (fornecedor, outra área)." },
  { id: "resolvido", nome: "Resolvido", letra: "R", desc: "Concluído. Se o cliente responder, reabre." },
  { id: "fechado", nome: "Fechado", letra: "F", desc: "Arquivado. Não aceita mais alterações." }
];
export const STATUS_ENVIO = ["aberto", "pendente", "espera", "resolvido"];
export const PRIORIDADES = [
  { id: "", nome: "—" }, { id: "baixa", nome: "Baixa" }, { id: "normal", nome: "Normal" },
  { id: "alta", nome: "Alta" }, { id: "urgente", nome: "Urgente" }
];
export const TIPOS = [
  { id: "", nome: "—" }, { id: "pergunta", nome: "Pergunta" }, { id: "incidente", nome: "Incidente" },
  { id: "problema", nome: "Problema" }, { id: "tarefa", nome: "Tarefa" }
];
export const CANAIS = [
  { id: "whatsapp", nome: "WhatsApp", icone: "💬" }, { id: "email", nome: "E-mail", icone: "✉️" },
  { id: "instagram", nome: "Instagram", icone: "📸" }, { id: "telefone", nome: "Telefone", icone: "📞" },
  { id: "web", nome: "Formulário web", icone: "🌐" }
];
export const GRUPOS = ["Suporte", "Comercial", "Financeiro"];
export const AGENTES = [
  { id: "voce", nome: "Você", grupo: "Suporte" },
  { id: "ana", nome: "Ana Lima", grupo: "Comercial" },
  { id: "bruno", nome: "Bruno Reis", grupo: "Financeiro" }
];

export const nomeStatus = (id) => STATUS.find((s) => s.id === id)?.nome || id;
export const nomeAgente = (id) => AGENTES.find((a) => a.id === id)?.nome || "—";
export const nomePrioridade = (id) => PRIORIDADES.find((p) => p.id === id)?.nome || "—";
export const nomeTipo = (id) => TIPOS.find((p) => p.id === id)?.nome || "—";
export const canal = (id) => CANAIS.find((c) => c.id === id) || { id, nome: id, icone: "•" };

const ABERTOS = ["novo", "aberto", "pendente", "espera"];

// Visualizações (as "filas" da barra lateral)
export const VISOES = [
  { id: "meus", nome: "Seus chamados não resolvidos", filtro: (t) => t.responsavel === "voce" && ABERTOS.includes(t.status) },
  { id: "naoatribuidos", nome: "Chamados não atribuídos", filtro: (t) => !t.responsavel && ABERTOS.includes(t.status) },
  { id: "todos", nome: "Todos os não resolvidos", filtro: (t) => ABERTOS.includes(t.status) },
  { id: "novos", nome: "Chamados novos", filtro: (t) => t.status === "novo" },
  { id: "pendentes", nome: "Chamados pendentes", filtro: (t) => t.status === "pendente" },
  { id: "espera", nome: "Chamados em espera", filtro: (t) => t.status === "espera" },
  { id: "resolvidos", nome: "Resolvidos recentemente", filtro: (t, agora = Date.now()) => (t.status === "resolvido" || t.status === "fechado") && agora - (t.atualizadoEm || 0) < 864e5 }
];

export function chamadosDaVisao(estado, visaoId, agora = Date.now()) {
  const v = VISOES.find((x) => x.id === visaoId) || VISOES[0];
  const peso = { urgente: 0, alta: 1, normal: 2, baixa: 3, "": 4 };
  return estado.tickets.filter((t) => v.filtro(t, agora))
    .sort((a, b) => (peso[a.prioridade || ""] - peso[b.prioridade || ""]) || a.criadoEm - b.criadoEm);
}

export const cliente = (estado, id) => estado.clientes.find((c) => c.id === id) || { id, nome: "Cliente", email: "", tel: "" };
export const chamado = (estado, id) => estado.tickets.find((t) => t.id === Number(id));

function registrar(estado, acao) {
  estado.log.push({ ...acao, em: acao.em ?? Date.now() });
}

export function limparTags(lista) {
  const out = [];
  for (const t of (Array.isArray(lista) ? lista : String(lista || "").split(/[\s,]+/))) {
    const tag = String(t).trim().toLowerCase()
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9_\-]/g, "_").replace(/_+/g, "_").replace(/^_|_$/g, "");
    if (tag && !out.includes(tag)) out.push(tag);
  }
  return out;
}

// Envia a atualização do chamado (o botão "Enviar como …").
// rascunho: { texto, publico, status, prioridade, tipo, grupo, responsavel, tags }
export function enviar(estado, id, rascunho, agente = "voce", agora = Date.now()) {
  const t = chamado(estado, id);
  if (!t) return { ok: false, erro: "Chamado não encontrado." };
  if (t.status === "fechado") return { ok: false, erro: "Chamados fechados não podem ser alterados. Crie um chamado de acompanhamento." };
  const r = { ...rascunho };
  const status = r.status || (t.status === "novo" ? "aberto" : t.status);
  if (!STATUS_ENVIO.includes(status)) return { ok: false, erro: "Escolha um status válido para enviar (Aberto, Pendente, Em espera ou Resolvido)." };
  const avisos = [];
  const novo = {
    status,
    prioridade: r.prioridade ?? t.prioridade,
    tipo: r.tipo ?? t.tipo,
    grupo: r.grupo ?? t.grupo,
    responsavel: r.responsavel === undefined ? t.responsavel : (r.responsavel || null),
    tags: r.tags === undefined ? t.tags : limparTags(r.tags)
  };
  const texto = String(r.texto || "").trim();
  if (status === "resolvido" && !novo.responsavel) {
    novo.responsavel = agente;
    avisos.push("Chamado resolvido precisa de responsável: ele foi atribuído a você.");
  }
  if (novo.responsavel && !novo.grupo) novo.grupo = AGENTES.find((a) => a.id === novo.responsavel)?.grupo || "";
  if (status === "resolvido" && t.status !== "resolvido" && !t.comentarios.some((c) => c.autor !== "cliente" && c.publico && !c.descricao) && !(texto && r.publico !== false)) {
    avisos.push("Boa prática: avise o cliente com uma resposta pública antes de resolver.");
  }
  if (status === "pendente" && !(texto && r.publico !== false)) {
    avisos.push("Pendente significa que você espera o cliente. Normalmente vem junto de uma pergunta pública para ele.");
  }
  const mudancas = [];
  for (const campo of ["status", "prioridade", "tipo", "grupo", "responsavel"]) {
    if ((t[campo] || "") !== (novo[campo] || "")) mudancas.push({ campo, de: t[campo] || "", para: novo[campo] || "" });
  }
  if (t.tags.join(",") !== novo.tags.join(",")) mudancas.push({ campo: "tags", de: t.tags.join(" "), para: novo.tags.join(" ") });
  if (!mudancas.length && !texto) return { ok: false, erro: "Nada para enviar: escreva uma resposta ou altere algum campo." };

  Object.assign(t, novo, { atualizadoEm: agora });
  let comentario = null;
  if (texto) {
    comentario = { autor: agente, publico: r.publico !== false, texto, em: agora };
    t.comentarios.push(comentario);
    if (comentario.publico && !t.primeiraResposta) t.primeiraResposta = agora;
  }
  t.eventos.push({ por: agente, em: agora, mudancas, comentario: !!comentario, publico: comentario?.publico });
  if (status === "resolvido" && !t.resolvidoEm) t.resolvidoEm = agora;
  if (status !== "resolvido") t.resolvidoEm = null;

  // Resposta automática do cliente (roteiro): só quando ele recebe algo público.
  if (comentario?.publico && t.roteiro?.length && !t.respostaAgendada) {
    const prox = t.roteiro[0];
    if (!prox.quando || prox.quando.includes(status)) {
      t.roteiro.shift();
      t.respostaAgendada = { em: agora + (prox.atraso ?? 6000), texto: prox.texto };
    }
  }
  registrar(estado, { tipo: "enviar", id: t.id, status, publico: comentario?.publico ?? null, texto, mudancas, em: agora });
  return { ok: true, avisos, chamado: t };
}

// O cliente responde: Pendente, Em espera ou Resolvido voltam para Aberto (regra do Zendesk).
export function respostaCliente(estado, id, texto, agora = Date.now()) {
  const t = chamado(estado, id);
  if (!t || t.status === "fechado") return null;
  t.comentarios.push({ autor: "cliente", publico: true, texto, em: agora });
  const de = t.status;
  if (["pendente", "espera", "resolvido"].includes(t.status)) t.status = "aberto";
  t.resolvidoEm = null;
  t.atualizadoEm = agora;
  t.eventos.push({ por: "cliente", em: agora, mudancas: de !== t.status ? [{ campo: "status", de, para: t.status }] : [], comentario: true, publico: true });
  t.naoLido = true;
  registrar(estado, { tipo: "cliente", id: t.id, em: agora });
  return t;
}

// Entrega as respostas agendadas que já venceram. Devolve os chamados que mudaram.
export function processarRespostas(estado, agora = Date.now()) {
  const mudaram = [];
  for (const t of estado.tickets) {
    if (t.respostaAgendada && t.respostaAgendada.em <= agora) {
      const { texto } = t.respostaAgendada;
      t.respostaAgendada = null;
      if (respostaCliente(estado, t.id, texto, agora)) mudaram.push(t);
    }
  }
  return mudaram;
}

// Cria um chamado pelo agente (ex.: cliente ligou no telefone).
export function criarChamado(estado, dados, agente = "voce", agora = Date.now()) {
  const assunto = String(dados.assunto || "").trim();
  const descricao = String(dados.descricao || "").trim();
  if (!assunto) return { ok: false, erro: "Informe o assunto." };
  if (!descricao) return { ok: false, erro: "Descreva o pedido do cliente." };
  let cli = dados.solicitante ? estado.clientes.find((c) => c.id === dados.solicitante) : null;
  if (!cli) {
    const nome = String(dados.nome || "").trim();
    if (!nome) return { ok: false, erro: "Escolha um solicitante ou informe o nome do novo cliente." };
    cli = { id: "c" + (estado.clientes.length + 1) + "_" + agora.toString(36), nome, email: String(dados.email || "").trim(), tel: String(dados.tel || "").trim(), empresa: String(dados.empresa || "").trim() };
    estado.clientes.push(cli);
  }
  const status = dados.status === "novo" || STATUS_ENVIO.includes(dados.status) ? dados.status : (dados.responsavel ? "aberto" : "novo");
  // Mesma regra do envio: resolvido precisa de responsável.
  const responsavel = dados.responsavel || (status === "resolvido" ? agente : null);
  const grupo = dados.grupo || AGENTES.find((a) => a.id === responsavel)?.grupo || "";
  const t = novoTicket(estado, {
    assunto, canal: dados.canal || "telefone", solicitante: cli.id, status,
    prioridade: dados.prioridade || "", tipo: dados.tipo || "", grupo,
    responsavel, tags: limparTags(dados.tags || []),
    comentarios: [{ autor: agente, publico: true, texto: descricao, em: agora, descricao: true }]
  }, agora);
  t.criadoPor = agente;
  if (status === "resolvido") t.resolvidoEm = agora;
  registrar(estado, { tipo: "criar", id: t.id, em: agora });
  return { ok: true, chamado: t };
}

export function novoTicket(estado, campos, agora = Date.now()) {
  const t = {
    id: ++estado.seq, assunto: "", canal: "email", solicitante: null, status: "novo",
    prioridade: "", tipo: "", grupo: "", responsavel: null, tags: [],
    criadoEm: agora, atualizadoEm: agora, comentarios: [], eventos: [], roteiro: [],
    respostaAgendada: null, primeiraResposta: null, resolvidoEm: null, naoLido: true,
    ...campos
  };
  t.tags = limparTags(t.tags);
  estado.tickets.push(t);
  return t;
}

// Edição em massa (selecionar vários na lista).
export function editarEmMassa(estado, ids, campos, agente = "voce", agora = Date.now()) {
  let alterados = 0;
  const erros = [];
  for (const id of ids) {
    const t = chamado(estado, id);
    if (!t) continue;
    if (t.status === "fechado") { erros.push(`#${id} está fechado`); continue; }
    const rasc = {};
    const atribuiAlguem = !!campos.responsavel && campos.responsavel !== "_ninguem";
    if (campos.status) rasc.status = campos.status;
    else rasc.status = t.status === "novo" ? (atribuiAlguem ? "aberto" : "novo") : t.status;
    if (campos.responsavel !== undefined && campos.responsavel !== "") rasc.responsavel = campos.responsavel === "_ninguem" ? null : campos.responsavel;
    if (campos.grupo) rasc.grupo = campos.grupo;
    if (campos.prioridade) rasc.prioridade = campos.prioridade;
    if (campos.tipo) rasc.tipo = campos.tipo;
    if (campos.tagsAdd) rasc.tags = [...t.tags, ...limparTags(campos.tagsAdd)];
    if (rasc.status === "novo") {
      // Só mudou campos sem tirar do "Novo" (ex.: prioridade): aplica direto.
      const mud = [];
      for (const k of ["prioridade", "tipo", "grupo"]) if (rasc[k] && rasc[k] !== t[k]) { mud.push({ campo: k, de: t[k], para: rasc[k] }); t[k] = rasc[k]; }
      if (rasc.tags) { const nt = limparTags(rasc.tags); if (nt.join() !== t.tags.join()) { mud.push({ campo: "tags", de: t.tags.join(" "), para: nt.join(" ") }); t.tags = nt; } }
      if (mud.length) { t.eventos.push({ por: agente, em: agora, mudancas: mud }); alterados++; }
      continue;
    }
    const r = enviar(estado, id, rasc, agente, agora);
    if (r.ok) alterados++;
    else if (!/Nada para enviar/.test(r.erro)) erros.push(`#${id}: ${r.erro}`);
  }
  registrar(estado, { tipo: "massa", ids: [...ids], campos, em: agora });
  return { alterados, erros };
}

const semAcento = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

export function buscar(estado, termo, agora = Date.now()) {
  const q = semAcento(termo).trim();
  if (!q) return [];
  registrar(estado, { tipo: "busca", q, em: agora });
  const num = q.replace(/^#/, "");
  return estado.tickets.filter((t) => {
    if (/^\d+$/.test(num) && String(t.id) === num) return true;
    const c = cliente(estado, t.solicitante);
    const alvo = semAcento([t.assunto, c.nome, c.email, c.tel, c.empresa, t.tags.join(" "), "status:" + t.status].join(" | "));
    return q.split(/\s+/).every((p) => alvo.includes(p));
  });
}

// Marca que o agente abriu um chamado ou uma visualização (usado nas missões).
export function registrarAbertura(estado, tipo, id, agora = Date.now()) {
  const t = tipo === "abrir" ? chamado(estado, id) : null;
  if (t) t.naoLido = false;
  registrar(estado, { tipo, id, em: agora });
}

// Resolvidos há mais de N minutos (no simulador) viram Fechados, como a automação do Zendesk (lá são 4 dias).
export function fecharAntigos(estado, agora = Date.now(), prazoMs = 10 * 60 * 1000) {
  let n = 0;
  for (const t of estado.tickets) {
    if (t.status === "resolvido" && t.resolvidoEm && agora - t.resolvidoEm >= prazoMs) {
      t.status = "fechado";
      t.eventos.push({ por: "automacao", em: agora, mudancas: [{ campo: "status", de: "resolvido", para: "fechado" }] });
      n++;
    }
  }
  return n;
}

// Aplica uma macro ao rascunho (não envia: o agente revisa e clica em Enviar).
export function aplicarMacro(rascunho, macro, contexto = {}) {
  const r = { ...rascunho };
  if (macro.texto) {
    const txt = macro.texto.replace(/\{\{(\w+)\}\}/g, (_, k) => contexto[k] ?? "");
    r.texto = r.texto?.trim() ? r.texto.trim() + "\n\n" + txt : txt;
    r.publico = macro.publico !== false;
  }
  if (macro.status) r.status = macro.status;
  if (macro.prioridade) r.prioridade = macro.prioridade;
  if (macro.tipo) r.tipo = macro.tipo;
  if (macro.grupo) r.grupo = macro.grupo;
  if (macro.responsavel) r.responsavel = macro.responsavel;
  if (macro.tags) r.tags = limparTags([...(r.tags || []), ...macro.tags]);
  r.macros = [...(r.macros || []), macro.id];
  return r;
}

export function clonar(x) {
  return JSON.parse(JSON.stringify(x));
}

// Indicadores do turno (modo livre)
export function indicadores(estado) {
  const ts = estado.tickets;
  const comResposta = ts.filter((t) => t.primeiraResposta);
  const mediaPrimeira = comResposta.length
    ? comResposta.reduce((s, t) => s + (t.primeiraResposta - t.criadoEm), 0) / comResposta.length : 0;
  return {
    total: ts.length,
    abertos: ts.filter((t) => ABERTOS.includes(t.status)).length,
    resolvidos: ts.filter((t) => t.status === "resolvido" || t.status === "fechado").length,
    semResposta: ts.filter((t) => ABERTOS.includes(t.status) && !t.primeiraResposta).length,
    mediaPrimeiraMs: mediaPrimeira
  };
}
