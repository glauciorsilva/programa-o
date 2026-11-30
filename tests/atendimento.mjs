// Testes do simulador da Central de Atendimento: regras de status e correção das missões.
// Rode com: node tests/atendimento.mjs
import assert from "node:assert/strict";
import * as M from "../public/js/atendimento/motor.js";
import { estadoBase, estadoLivre, MISSOES, MACROS, novoChamadoAleatorio, avaliarChamado } from "../public/js/atendimento/dados.js";

const T0 = Date.UTC(2026, 10, 30, 12, 0, 0);
let ok = 0;
const teste = (nome, fn) => { fn(); ok++; console.log("✔", nome); };

/* ---------- regras do motor ---------- */
teste("enviar tira do Novo e grava evento", () => {
  const e = estadoBase(T0);
  const r = M.enviar(e, 1001, { responsavel: "voce" }, "voce", T0 + 1);
  assert.ok(r.ok);
  const t = M.chamado(e, 1001);
  assert.equal(t.status, "aberto");
  assert.equal(t.grupo, "Suporte");
  assert.ok(t.eventos.at(-1).mudancas.some((m) => m.campo === "status" && m.de === "novo"));
});

teste("não envia nada sem mudança", () => {
  const e = estadoBase(T0);
  assert.equal(M.enviar(e, 1003, {}, "voce", T0).ok, false);
});

teste("resolver sem responsável atribui a quem resolveu", () => {
  const e = estadoBase(T0);
  const r = M.enviar(e, 1004, { texto: "Enviado", status: "resolvido" }, "voce", T0);
  assert.equal(M.chamado(e, 1004).responsavel, "voce");
  assert.match(r.avisos[0], /responsável/);
});

teste("cliente respondendo reabre Pendente, Em espera e Resolvido", () => {
  for (const st of ["pendente", "espera", "resolvido"]) {
    const e = estadoBase(T0);
    M.enviar(e, 1003, { texto: "Pode ser?", status: st }, "voce", T0);
    M.respostaCliente(e, 1003, "Sim", T0 + 10);
    assert.equal(M.chamado(e, 1003).status, "aberto", st);
  }
});

teste("roteiro: resposta pública agenda a resposta do cliente", () => {
  const e = estadoBase(T0);
  M.enviar(e, 1003, { texto: "Quinta ou sexta?", status: "pendente" }, "voce", T0);
  assert.equal(M.processarRespostas(e, T0 + 1000).length, 0);
  assert.equal(M.processarRespostas(e, T0 + 60000).length, 1);
  assert.equal(M.chamado(e, 1003).status, "aberto");
});

teste("observação interna não agenda resposta do cliente", () => {
  const e = estadoBase(T0);
  M.enviar(e, 1003, { texto: "nota", publico: false, status: "pendente" }, "voce", T0);
  assert.equal(M.chamado(e, 1003).respostaAgendada, null);
});

teste("fechado não aceita alteração; resolvidos antigos fecham", () => {
  const e = estadoBase(T0);
  M.enviar(e, 1008, { texto: "Obrigado!", status: "resolvido" }, "voce", T0);
  assert.equal(M.fecharAntigos(e, T0 + 11 * 60e3), 1);
  assert.equal(M.chamado(e, 1008).status, "fechado");
  assert.equal(M.enviar(e, 1008, { texto: "oi" }, "voce", T0).ok, false);
});

teste("busca por número, e-mail sem acento e tag", () => {
  const e = estadoBase(T0);
  assert.deepEqual(M.buscar(e, "#1005").map((t) => t.id), [1005]);
  assert.deepEqual(M.buscar(e, "fernanda@oticavisaoclara.com.br").map((t) => t.id), [1008]);
  assert.deepEqual(M.buscar(e, "otica").map((t) => t.id), [1008]);
  M.enviar(e, 1002, { tags: "vip urgente" }, "voce", T0);
  assert.deepEqual(M.buscar(e, "vip").map((t) => t.id), [1002]);
});

teste("tags são normalizadas", () => {
  assert.deepEqual(M.limparTags("Site Fora, Cobrança  site"), ["site", "fora", "cobranca"]);
});

teste("macro preenche o rascunho sem enviar", () => {
  const m = MACROS.find((x) => x.id === "site_modelo");
  const r = M.aplicarMacro({ texto: "", tags: [] }, m, { primeiro_nome: "Marina" });
  assert.match(r.texto, /^Oi, Marina!/);
  assert.equal(r.status, "pendente");
  assert.deepEqual(r.tags, ["site_modelo"]);
});

teste("edição em massa zera não atribuídos", () => {
  const e = estadoBase(T0);
  const ids = M.chamadosDaVisao(e, "naoatribuidos").map((t) => t.id);
  assert.ok(ids.length >= 3);
  const r = M.editarEmMassa(e, ids, { responsavel: "voce" }, "voce", T0);
  assert.equal(r.alterados, ids.length);
  assert.equal(M.chamadosDaVisao(e, "naoatribuidos").length, 0);
});

teste("criar chamado com cliente novo", () => {
  const e = estadoBase(T0);
  assert.equal(M.criarChamado(e, { assunto: "", descricao: "x" }).ok, false);
  const r = M.criarChamado(e, { nome: "Teste", assunto: "A", descricao: "B", responsavel: "ana" }, "voce", T0);
  assert.equal(r.chamado.status, "aberto");
  assert.equal(r.chamado.id, 1009);
});

teste("modo livre gera fila e avalia", () => {
  let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const e = estadoLivre(rnd, T0);
  assert.equal(e.tickets.length, 6);
  const t = novoChamadoAleatorio(e, rnd, T0);
  assert.ok(t.comentarios[0].texto.length > 10);
  assert.ok(avaliarChamado(t).length > 0);
  JSON.parse(JSON.stringify(e)); // precisa caber no localStorage
});

/* ---------- missões: fila sem mexer reprova; solução certa aprova ---------- */
const SOLUCOES = {
  fila: (e, t) => { M.registrarAbertura(e, "visao", "naoatribuidos", t); M.registrarAbertura(e, "abrir", 1002, t); },
  assumir: (e, t) => M.enviar(e, 1001, { responsavel: "voce", status: "aberto" }, "voce", t),
  pendente: (e, t) => { M.enviar(e, 1003, { texto: "Temos quinta 14h ou sexta 10h. Qual prefere?", status: "pendente" }, "voce", t); M.processarRespostas(e, t + 60e3); },
  nota: (e, t) => M.enviar(e, 1004, { texto: "Bruno, cliente pediu a segunda via do boleto de novembro.", publico: false, responsavel: "bruno", status: "aberto" }, "voce", t),
  classificar: (e, t) => M.enviar(e, 1005, { texto: "Dra. Paula, já estamos verificando.", tipo: "incidente", prioridade: "urgente", grupo: "Suporte", responsavel: "voce", tags: "site_fora_do_ar", status: "aberto" }, "voce", t),
  macro: (e, t) => {
    const r = M.aplicarMacro({ texto: "", tags: [] }, MACROS.find((m) => m.id === "site_modelo"), { primeiro_nome: "Marina" });
    e.log.push({ tipo: "macro", id: 1001, macro: "site_modelo", em: t });
    M.enviar(e, 1001, r, "voce", t);
  },
  espera: (e, t) => {
    M.enviar(e, 1002, { texto: "Aberto chamado no fornecedor da API do WhatsApp.", publico: false, tipo: "incidente", prioridade: "alta", responsavel: "voce", status: "aberto" }, "voce", t);
    M.enviar(e, 1002, { texto: "Renato, o fornecedor está verificando.", status: "espera" }, "voce", t + 1);
  },
  reabrir: (e, t) => { M.processarRespostas(e, t + 10e3); M.enviar(e, 1006, { texto: "Pronto, Diego: sábado das 9h às 15h no site.", status: "resolvido" }, "voce", t + 20e3); },
  busca: (e, t) => { M.buscar(e, "fernanda@oticavisaoclara.com.br", t); M.enviar(e, 1008, { texto: "Que bom! Encerrando.", status: "resolvido" }, "voce", t); },
  criar: (e, t) => M.criarChamado(e, { nome: "Rafaela Nunes", empresa: "Doceria Açúcar Fino", tel: "(21) 97000-2222", canal: "telefone", assunto: "Orçamento de fotos dos produtos", descricao: "Quer fotos dos doces", tipo: "pergunta", grupo: "Comercial", responsavel: "ana", status: "aberto" }, "voce", t),
  massa: (e, t) => M.editarEmMassa(e, M.chamadosDaVisao(e, "naoatribuidos").map((x) => x.id), { responsavel: "voce" }, "voce", t),
  turno: (e, t) => {
    M.enviar(e, 1005, { texto: "Verificando!", tipo: "incidente", prioridade: "urgente", responsavel: "voce", status: "aberto" }, "voce", t);
    M.enviar(e, 1001, { texto: "Veja o modelo: https://sitestetic.web.app", status: "pendente" }, "voce", t);
    M.enviar(e, 1004, { texto: "Bruno, segunda via.", publico: false, responsavel: "bruno", status: "aberto" }, "voce", t);
    M.enviar(e, 1008, { texto: "Ótimo!", status: "resolvido" }, "voce", t);
    M.enviar(e, 1002, { responsavel: "voce" }, "voce", t);
  }
};

assert.equal(Object.keys(SOLUCOES).length, MISSOES.length, "toda missão tem solução de teste");
assert.equal(new Set(MISSOES.map((m) => m.id)).size, MISSOES.length, "ids únicos");
for (const m of MISSOES) {
  teste(`missão ${m.id}`, () => {
    const inicio = T0;
    const vazio = estadoBase(inicio); m.preparar?.(vazio, inicio);
    assert.ok(m.checar(vazio, { inicio }).some((r) => !r.ok), "fila sem mexer não pode passar");
    const e = estadoBase(inicio); m.preparar?.(e, inicio);
    SOLUCOES[m.id](e, inicio + 1000);
    const res = m.checar(e, { inicio });
    assert.ok(res.every((r) => r.ok), JSON.stringify(res.filter((r) => !r.ok)));
  });
}

// Respostas erradas também devem reprovar
teste("Pendente sem resposta pública reprova a missão pendente", () => {
  const e = estadoBase(T0);
  M.enviar(e, 1003, { texto: "nota", publico: false, status: "pendente" }, "voce", T0 + 1);
  assert.ok(MISSOES.find((m) => m.id === "pendente").checar(e, { inicio: T0 }).some((r) => !r.ok));
});
teste("nota pública em vez de interna reprova a missão nota", () => {
  const e = estadoBase(T0);
  M.enviar(e, 1004, { texto: "boleto", responsavel: "bruno", status: "aberto" }, "voce", T0 + 1);
  assert.ok(MISSOES.find((m) => m.id === "nota").checar(e, { inicio: T0 }).some((r) => !r.ok));
});

/* ---------- correções da revisão ---------- */
teste("criar como Resolvido sem responsável atribui ao agente e herda o grupo", () => {
  const e = estadoBase(T0);
  const r = M.criarChamado(e, { nome: "X", assunto: "A", descricao: "B", status: "resolvido" }, "voce", T0);
  assert.equal(r.chamado.responsavel, "voce");
  assert.equal(r.chamado.grupo, "Suporte");
});
teste("criar como Novo com responsável respeita o Novo", () => {
  const e = estadoBase(T0);
  assert.equal(M.criarChamado(e, { nome: "X", assunto: "A", descricao: "B", status: "novo", responsavel: "ana" }, "voce", T0).chamado.status, "novo");
});
teste("grupo vem do responsável na criação", () => {
  const e = estadoBase(T0);
  assert.equal(M.criarChamado(e, { nome: "X", assunto: "A", descricao: "B", responsavel: "bruno" }, "voce", T0).chamado.grupo, "Financeiro");
});
teste("massa com Ninguém não tira chamado do Novo", () => {
  const e = estadoBase(T0);
  M.editarEmMassa(e, [1001], { responsavel: "_ninguem", prioridade: "alta" }, "voce", T0);
  const t = M.chamado(e, 1001);
  assert.equal(t.status, "novo"); assert.equal(t.responsavel, null); assert.equal(t.prioridade, "alta");
});
teste("descrição do chamado não conta como resposta ao cliente", () => {
  const e = estadoBase(T0);
  const t = M.criarChamado(e, { nome: "X", assunto: "A", descricao: "B" }, "voce", T0).chamado;
  assert.ok(avaliarChamado(t).some((d) => /sem responder/.test(d)));
  const r = M.enviar(e, t.id, { status: "resolvido" }, "voce", T0 + 1);
  assert.ok(r.avisos.some((a) => /resposta pública/.test(a)));
});
teste("missão reabrir exige 9h e 15h", () => {
  const m = MISSOES.find((x) => x.id === "reabrir");
  const e = estadoBase(T0); m.preparar(e, T0);
  M.processarRespostas(e, T0 + 10e3);
  M.enviar(e, 1006, { texto: "Pronto, sábado às 9h.", status: "resolvido" }, "voce", T0 + 20e3);
  assert.ok(m.checar(e, { inicio: T0 }).some((r) => !r.ok));
});
teste("Resolvidos recentemente mostra só as últimas 24 h", () => {
  const e = estadoBase(T0);
  M.enviar(e, 1008, { texto: "ok", status: "resolvido" }, "voce", T0);
  assert.equal(M.chamadosDaVisao(e, "resolvidos", T0 + 3600e3).length, 1);
  assert.equal(M.chamadosDaVisao(e, "resolvidos", T0 + 2 * 864e5).length, 0);
});

console.log(`\n${ok} testes passaram.`);
