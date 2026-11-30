// Conteúdo do simulador de atendimento: clientes fictícios, chamados de exemplo,
// macros, missões com correção automática e gerador de chamados do modo livre.
import { novoTicket, chamado, cliente, chamadosDaVisao, limparTags } from "./motor.js";

const MIN = 60 * 1000;

const CLIENTES = [
  { id: "marina", nome: "Marina Costa", empresa: "Salão Bela Flor", email: "marina@salaobelaflor.com.br", tel: "(21) 97000-1101" },
  { id: "renato", nome: "Renato Alves", empresa: "Clínica Pele Viva", email: "contato@clinicapeleviva.com.br", tel: "(21) 97000-1102" },
  { id: "carla", nome: "Carla Mendes", empresa: "Studio Lumi", email: "carla@studiolumi.com.br", tel: "(21) 97000-1103" },
  { id: "jorge", nome: "Jorge Lima", empresa: "Padaria Trigo Bom", email: "financeiro@trigobom.com.br", tel: "(21) 97000-1104" },
  { id: "paula", nome: "Paula Duarte", empresa: "Duarte Advocacia", email: "paula@duarteadv.com.br", tel: "(21) 97000-1105" },
  { id: "diego", nome: "Diego Souza", empresa: "Barbearia Navalha", email: "diego@barbearianavalha.com.br", tel: "(21) 97000-1106" },
  { id: "luana", nome: "Luana Rocha", empresa: "Pet Shop Patinha", email: "luana@petpatinha.com.br", tel: "(21) 97000-1107" },
  { id: "fernanda", nome: "Fernanda Prado", empresa: "Ótica Visão Clara", email: "fernanda@oticavisaoclara.com.br", tel: "(21) 97000-1108" }
];

// Fila base usada pelas missões (sempre igual, para a correção ser previsível).
export function estadoBase(agora = Date.now()) {
  const e = { seq: 1000, clientes: CLIENTES.map((c) => ({ ...c })), tickets: [], log: [] };
  const t = (min, campos, msgs) => {
    const criado = agora - min * MIN;
    const tk = novoTicket(e, { ...campos, criadoEm: criado, atualizadoEm: criado }, criado);
    tk.comentarios = msgs.map(([autor, texto, publico = true, depois = 0]) => ({ autor, texto, publico, em: criado + depois * MIN }));
    if (tk.comentarios.some((c) => c.autor !== "cliente" && c.publico)) tk.primeiraResposta = criado + 5 * MIN;
    tk.naoLido = tk.status === "novo";
    return tk;
  };
  t(95, { assunto: "Quero ver um site modelo", canal: "whatsapp", solicitante: "marina", tipo: "pergunta", prioridade: "normal",
    roteiro: [{ texto: "Adorei o modelo! Quanto fica para fazer um parecido para o salão?", atraso: 8000 }] },
    [["cliente", "Oi! Vi o anúncio de vocês. Tem algum site de exemplo de salão pra eu ver?"]]);
  t(80, { assunto: "Assistente do WhatsApp não responde desde ontem", canal: "whatsapp", solicitante: "renato", prioridade: "normal" },
    [["cliente", "Bom dia. O assistente automático parou de responder os pacientes desde ontem à noite. Estamos perdendo agendamentos."]]);
  t(300, { assunto: "Remarcar sessão de fotos", canal: "instagram", solicitante: "carla", status: "aberto", responsavel: "voce", grupo: "Suporte", tipo: "tarefa", prioridade: "normal",
    roteiro: [{ texto: "Pode ser na quinta às 14h. Obrigada!", atraso: 8000 }] },
    [["cliente", "Oi, preciso remarcar a sessão de fotos de sábado. Surgiu um compromisso."]]);
  t(240, { assunto: "Segunda via do boleto de novembro", canal: "email", solicitante: "jorge", status: "aberto", grupo: "Financeiro", tipo: "pergunta", prioridade: "normal" },
    [["cliente", "Boa tarde, não recebi o boleto de novembro. Podem mandar a segunda via?"]]);
  t(20, { assunto: "Site fora do ar", canal: "telefone", solicitante: "paula", prioridade: "normal" },
    [["cliente", "(Ligação) A Dra. Paula informou que o site do escritório mostra uma página de erro desde as 9h. Clientes estão reclamando."]]);
  t(1440, { assunto: "Alterar horário de funcionamento no site", canal: "email", solicitante: "diego", status: "pendente", responsavel: "voce", grupo: "Suporte", tipo: "tarefa", prioridade: "baixa" },
    [["cliente", "Quero mudar o horário de sábado no site."], ["voce", "Claro, Diego! Qual é o novo horário de sábado?", true, 30]]);
  t(2000, { assunto: "Dúvida sobre o plano mensal da automação", canal: "whatsapp", solicitante: "luana", status: "espera", responsavel: "ana", grupo: "Comercial", tipo: "pergunta", prioridade: "normal" },
    [["cliente", "O plano mensal inclui atendimento no Instagram também?"], ["ana", "Vou confirmar com o fornecedor da integração e já te retorno, Luana.", true, 20], ["ana", "Aguardando resposta do fornecedor sobre Instagram Direct.", false, 21]]);
  t(180, { assunto: "Obrigada, deu tudo certo!", canal: "email", solicitante: "fernanda", status: "aberto", responsavel: "voce", grupo: "Suporte", tipo: "pergunta", prioridade: "baixa" },
    [["cliente", "O formulário do site voltou a enviar os e-mails?"], ["voce", "Corrigimos o envio. Pode testar e me contar?", true, 40], ["cliente", "Testei agora e chegou tudo certinho. Obrigada!", true, 170]]);
  return e;
}

export const MACROS = [
  { id: "site_modelo", nome: "Comercial › Enviar site modelo", texto: "Oi, {{primeiro_nome}}! Separei um site modelo para você ver como fica na prática: https://sitestetic.web.app\n\nDá uma olhada e me conta o que achou?", status: "pendente", tags: ["site_modelo"], tipo: "pergunta" },
  { id: "pedir_info", nome: "Geral › Pedir mais informações", texto: "Oi, {{primeiro_nome}}! Para eu te ajudar, pode me mandar mais detalhes (prints, horário em que aconteceu e o que aparece na tela)?", status: "pendente" },
  { id: "incidente", nome: "Suporte › Incidente em análise", texto: "{{primeiro_nome}}, já estamos analisando o problema com prioridade. Te aviso aqui assim que tivermos novidade.", status: "aberto", tipo: "incidente", prioridade: "alta", tags: ["incidente"] },
  { id: "encerrar", nome: "Geral › Encerrar com agradecimento", texto: "Que bom que deu certo, {{primeiro_nome}}! Vou encerrar este chamado. Se precisar, é só responder esta mensagem.", status: "resolvido", tags: ["encerrado_cliente"] },
  { id: "financeiro", nome: "Financeiro › Transferir para o Financeiro", texto: "Transferindo para o Financeiro verificar a cobrança.", publico: false, grupo: "Financeiro", responsavel: "bruno", status: "aberto" }
];

/* ---------- ajudantes das correções ---------- */
const doAgente = (t, ctx, publico) => t.comentarios.filter((c) => c.autor === "voce" && c.em >= ctx.inicio && (publico === undefined || c.publico === publico));
const usou = (e, ctx, tipo, f = () => true) => e.log.some((l) => l.tipo === tipo && l.em >= ctx.inicio && f(l));
const item = (ok, texto) => ({ ok: !!ok, texto });
const naoAtribuidos = (e) => chamadosDaVisao(e, "naoatribuidos");

// Cada missão: conceito (o que aprender), passos, preparo da fila e correção.
export const MISSOES = [
  {
    id: "fila", titulo: "Conheça a fila e as visualizações", nivel: "Iniciante", foco: null,
    conceito: "No Zendesk, os chamados (tickets) ficam em <b>visualizações</b>: listas filtradas, como “Seus chamados não resolvidos” ou “Chamados não atribuídos”. O número ao lado de cada uma mostra quantos chamados ela tem. A letra colorida mostra o status: <b>N</b>ovo, <b>A</b>berto, <b>P</b>endente, <b>E</b>m espera e <b>R</b>esolvido.",
    passos: ["Clique na visualização <b>Chamados não atribuídos</b>.", "Abra o chamado da <b>Clínica Pele Viva</b>.", "Leia a mensagem do cliente e veja, à direita, os dados do solicitante."],
    checar: (e, ctx) => [
      item(usou(e, ctx, "visao", (l) => l.id === "naoatribuidos"), "Abriu a visualização Chamados não atribuídos"),
      item(usou(e, ctx, "abrir", (l) => l.id === 1002), "Abriu o chamado #1002 (Clínica Pele Viva)")
    ]
  },
  {
    id: "assumir", titulo: "Assuma um chamado", nivel: "Iniciante", foco: 1001,
    conceito: "Chamado <b>Novo</b> ainda não tem dono. Quando você coloca seu nome em <b>Responsável</b> (ou clica em <b>assumir</b>) e envia, ele passa para <b>Aberto</b>: a equipe está cuidando. Atribuir evita que duas pessoas respondam o mesmo cliente.",
    passos: ["Abra o chamado <b>#1001</b> (Salão Bela Flor).", "Clique em <b>assumir</b>, ao lado do campo Responsável.", "Clique em <b>Enviar como Aberto</b>, mesmo sem escrever nada."],
    checar: (e) => { const t = chamado(e, 1001); return [
      item(t.responsavel === "voce", "O responsável pelo #1001 é você"),
      item(t.status === "aberto", "O #1001 está Aberto")
    ]; }
  },
  {
    id: "pendente", titulo: "Resposta pública e status Pendente", nivel: "Iniciante", foco: 1003,
    conceito: "A <b>resposta pública</b> vai para o cliente pelo canal dele. Quando você faz uma pergunta e precisa da resposta do cliente para continuar, envie como <b>Pendente</b>. Quando o cliente responder, o chamado volta sozinho para <b>Aberto</b>.",
    passos: ["Abra o <b>#1003</b> (Studio Lumi).", "Escreva uma <b>resposta pública</b> oferecendo duas opções de data e perguntando qual ela prefere.", "Envie como <b>Pendente</b>.", "Aguarde alguns segundos: a cliente vai responder e o chamado vai reabrir."],
    checar: (e, ctx) => { const t = chamado(e, 1003); const pub = doAgente(t, ctx, true); return [
      item(pub.length > 0, "Você enviou uma resposta pública"),
      item(pub.some((c) => c.texto.includes("?")), "A resposta faz uma pergunta para a cliente"),
      item(usou(e, ctx, "enviar", (l) => l.id === 1003 && l.status === "pendente" && l.publico), "Você enviou como Pendente junto com a resposta"),
      item(t.comentarios.some((c) => c.autor === "cliente" && c.em >= ctx.inicio), "A cliente respondeu e o chamado reabriu (espere alguns segundos)")
    ]; }
  },
  {
    id: "nota", titulo: "Observação interna", nivel: "Iniciante", foco: 1004,
    conceito: "A <b>observação interna</b> fica amarela e só a equipe vê. Use para passar contexto para um colega sem o cliente ler. Trocar o <b>Responsável</b> transfere o chamado.",
    passos: ["Abra o <b>#1004</b> (Padaria Trigo Bom).", "Troque a aba do editor para <b>Observação interna</b>.", "Escreva para o Bruno que o cliente pediu a segunda via do boleto de novembro.", "Em Responsável, escolha <b>Bruno Reis</b> e envie como <b>Aberto</b>.", "Não mande resposta pública nesta missão."],
    checar: (e, ctx) => { const t = chamado(e, 1004); const int = doAgente(t, ctx, false); return [
      item(int.length > 0, "Você escreveu uma observação interna"),
      item(int.some((c) => /boleto|segunda via|2[ªa] via/i.test(c.texto)), "A observação explica o pedido (boleto / segunda via)"),
      item(doAgente(t, ctx, true).length === 0, "Nenhuma resposta pública foi enviada ao cliente"),
      item(t.responsavel === "bruno", "O responsável agora é Bruno Reis"),
      item(t.status === "aberto", "O chamado continua Aberto")
    ]; }
  },
  {
    id: "classificar", titulo: "Classifique: tipo, prioridade e tags", nivel: "Básico", foco: 1005,
    conceito: "Campos bem preenchidos alimentam relatórios e regras automáticas. <b>Tipo</b>: Pergunta (dúvida), Incidente (algo quebrou para um cliente), Problema (causa que afeta vários) e Tarefa (algo a fazer com prazo). <b>Prioridade</b>: Urgente quando o cliente está parado. <b>Tags</b> são etiquetas para filtrar e contar.",
    passos: ["Abra o <b>#1005</b> (site fora do ar).", "Tipo: <b>Incidente</b>. Prioridade: <b>Urgente</b>. Grupo: <b>Suporte</b>. Responsável: <b>você</b>.", "Adicione a tag <b>site_fora_do_ar</b>.", "Mande uma resposta pública avisando que já estão verificando.", "Envie como <b>Aberto</b>."],
    checar: (e, ctx) => { const t = chamado(e, 1005); return [
      item(t.tipo === "incidente", "Tipo = Incidente"),
      item(t.prioridade === "urgente", "Prioridade = Urgente"),
      item(t.grupo === "Suporte" && t.responsavel === "voce", "Grupo Suporte e responsável você"),
      item(t.tags.includes("site_fora_do_ar"), "Tag site_fora_do_ar"),
      item(doAgente(t, ctx, true).length > 0, "Resposta pública enviada"),
      item(t.status === "aberto", "Status Aberto")
    ]; }
  },
  {
    id: "macro", titulo: "Use uma macro", nivel: "Básico", foco: 1001,
    conceito: "<b>Macro</b> é uma resposta pronta que também pode mudar campos (status, tags, tipo). Ela só preenche o rascunho: você revisa, ajusta e depois clica em Enviar. Economiza tempo e padroniza o atendimento.",
    passos: ["Abra o <b>#1001</b> (Salão Bela Flor).", "Clique em <b>Aplicar macro</b> e escolha <b>Comercial › Enviar site modelo</b>.", "Leia o texto que entrou no editor e veja que o status do botão mudou para Pendente.", "Clique em <b>Enviar como Pendente</b>."],
    checar: (e, ctx) => { const t = chamado(e, 1001); return [
      item(usou(e, ctx, "macro", (l) => l.id === 1001 && l.macro === "site_modelo"), "Aplicou a macro Enviar site modelo"),
      item(doAgente(t, ctx, true).some((c) => c.texto.includes("sitestetic.web.app")), "O link do site modelo foi enviado ao cliente"),
      item(t.tags.includes("site_modelo"), "A macro colocou a tag site_modelo"),
      item(["pendente", "aberto"].includes(t.status) && usou(e, ctx, "enviar", (l) => l.id === 1001 && l.status === "pendente"), "Enviado como Pendente")
    ]; }
  },
  {
    id: "espera", titulo: "Em espera: dependendo de terceiros", nivel: "Básico", foco: 1002,
    conceito: "<b>Em espera</b> é quando a solução depende de alguém de fora (fornecedor, outra empresa, outra área), e não do cliente. A diferença para Pendente: Pendente = espero o <b>cliente</b>; Em espera = espero um <b>terceiro</b>.",
    passos: ["Abra o <b>#1002</b> (Clínica Pele Viva).", "Tipo <b>Incidente</b>, prioridade <b>Alta</b>, responsável <b>você</b>.", "Escreva uma <b>observação interna</b>: abriu chamado no fornecedor da API do WhatsApp e aguarda retorno. Envie como Aberto.", "Depois escreva uma <b>resposta pública</b> avisando o cliente que o fornecedor está verificando.", "Envie como <b>Em espera</b>."],
    checar: (e, ctx) => { const t = chamado(e, 1002); return [
      item(t.tipo === "incidente" && t.prioridade === "alta", "Incidente com prioridade Alta"),
      item(t.responsavel === "voce", "Responsável você"),
      item(doAgente(t, ctx, false).some((c) => /fornecedor|api|meta|evolution/i.test(c.texto)), "Observação interna citando o fornecedor"),
      item(doAgente(t, ctx, true).length > 0, "Resposta pública para o cliente"),
      item(t.status === "espera", "Status Em espera")
    ]; }
  },
  {
    id: "reabrir", titulo: "O cliente respondeu: o chamado reabriu", nivel: "Básico", foco: 1006,
    preparar: (e, agora) => { chamado(e, 1006).respostaAgendada = { em: agora + 4000, texto: "No sábado agora é das 9h às 15h." }; },
    conceito: "Quando o cliente responde um chamado <b>Pendente</b>, <b>Em espera</b> ou <b>Resolvido</b>, o Zendesk volta o status para <b>Aberto</b> e ele reaparece na sua fila. Leia sempre a última mensagem antes de responder.",
    passos: ["Fique na visualização <b>Seus chamados não resolvidos</b> e espere alguns segundos.", "O <b>#1006</b> (Barbearia Navalha) vai mudar de P para A. Abra.", "Responda publicamente confirmando o novo horário que o cliente informou.", "Envie como <b>Resolvido</b>."],
    checar: (e, ctx) => { const t = chamado(e, 1006); const resp = t.comentarios.find((c) => c.autor === "cliente" && c.em >= ctx.inicio); return [
      item(!!resp, "O cliente respondeu (aguarde alguns segundos)"),
      item(resp && doAgente(t, ctx, true).some((c) => c.em >= resp.em), "Você respondeu depois da mensagem do cliente"),
      item(doAgente(t, ctx, true).some((c) => /\b9\s*(h|:|horas)?/i.test(c.texto) && /\b15\s*(h|:|horas)?/i.test(c.texto)), "A resposta confirma o horário completo informado (9h às 15h)"),
      item(t.status === "resolvido", "Status Resolvido")
    ]; }
  },
  {
    id: "busca", titulo: "Ache o chamado pela busca", nivel: "Básico", foco: null,
    conceito: "Na busca você acha chamados pelo número (#1008), pelo nome ou e-mail do cliente, pelo assunto ou pela tag. No Zendesk real também dá para usar filtros, como <code>status:aberto</code>.",
    passos: ["Use a caixa <b>Buscar</b> com o e-mail <b>fernanda@oticavisaoclara.com.br</b>.", "Abra o chamado encontrado.", "A cliente confirmou que deu certo: aplique a macro <b>Geral › Encerrar com agradecimento</b> ou escreva sua própria resposta.", "Envie como <b>Resolvido</b>."],
    checar: (e, ctx) => { const t = chamado(e, 1008); return [
      item(usou(e, ctx, "busca", (l) => /fernanda|oticavisaoclara|otica|1008/.test(l.q)), "Usou a busca para achar o chamado"),
      item(doAgente(t, ctx, true).length > 0, "Respondeu a cliente publicamente"),
      item(t.status === "resolvido", "O #1008 está Resolvido")
    ]; }
  },
  {
    id: "criar", titulo: "Crie um chamado de uma ligação", nivel: "Intermediário", foco: null,
    conceito: "Nem todo pedido chega sozinho no sistema. Quando o cliente liga ou fala com você no balcão, <b>registre um chamado</b> para nada se perder: solicitante, canal, assunto claro e descrição.",
    passos: ["Clique em <b>+ Novo chamado</b>.", "Solicitante novo: <b>Rafaela Nunes</b>, empresa Doceria Açúcar Fino, telefone (21) 97000-2222.", "Canal <b>Telefone</b>. Assunto sobre <b>orçamento de fotos</b> dos produtos.", "Descreva o pedido. Tipo <b>Pergunta</b>, grupo <b>Comercial</b>, responsável <b>Ana Lima</b>.", "Crie como <b>Aberto</b>."],
    checar: (e, ctx) => { const t = e.tickets.find((x) => x.criadoEm >= ctx.inicio && /rafaela/i.test(cliente(e, x.solicitante).nome)); return [
      item(!!t, "Existe um chamado novo da Rafaela Nunes"),
      item(t?.canal === "telefone", "Canal Telefone"),
      item(t && /foto/i.test(t.assunto), "O assunto fala de fotos"),
      item(t?.tipo === "pergunta", "Tipo Pergunta"),
      item(t?.grupo === "Comercial" && t?.responsavel === "ana", "Grupo Comercial com Ana Lima"),
      item(t?.status === "aberto", "Status Aberto")
    ]; }
  },
  {
    id: "massa", titulo: "Edição em massa", nivel: "Intermediário", foco: null,
    conceito: "Na lista dá para marcar vários chamados e mudar todos de uma vez (<b>editar em massa</b>). É útil para distribuir a fila no começo do turno ou corrigir campos de vários chamados.",
    passos: ["Abra a visualização <b>Chamados não atribuídos</b>.", "Marque a caixa do cabeçalho para selecionar todos.", "Clique em <b>Editar selecionados</b>, escolha Responsável <b>Você</b> e aplique.", "Confira que a visualização ficou zerada."],
    checar: (e, ctx) => [
      item(usou(e, ctx, "massa", (l) => l.ids.length >= 2), "Usou a edição em massa com 2 ou mais chamados"),
      item(naoAtribuidos(e).length === 0, "A visualização Chamados não atribuídos está zerada")
    ]
  },
  {
    id: "turno", titulo: "Desafio: um turno completo", nivel: "Desafio", foco: null,
    conceito: "Agora junte tudo. Num turno real você prioriza pelo impacto: primeiro quem está parado (urgente), depois quem espera resposta, e por último o que só precisa ser encerrado.",
    passos: ["#1005: Incidente <b>Urgente</b>, responsável você, resposta pública, Aberto.", "#1001: resposta pública (pode usar macro) e <b>Pendente</b>.", "#1004: <b>observação interna</b> e transferir para o Bruno Reis.", "#1008: responder e <b>Resolver</b>.", "No final, nenhum chamado pode ficar como <b>Novo</b>."],
    checar: (e, ctx) => { const g = (id) => chamado(e, id); return [
      item(g(1005).prioridade === "urgente" && g(1005).tipo === "incidente" && g(1005).responsavel === "voce" && doAgente(g(1005), ctx, true).length, "#1005 classificado como incidente urgente, com você e resposta pública"),
      item(usou(e, ctx, "enviar", (l) => l.id === 1001 && l.status === "pendente" && l.publico), "#1001 respondido e enviado como Pendente"),
      item(doAgente(g(1004), ctx, false).length && g(1004).responsavel === "bruno", "#1004 com observação interna e transferido ao Bruno"),
      item(g(1008).status === "resolvido" && doAgente(g(1008), ctx, true).length, "#1008 resolvido com resposta"),
      item(!e.tickets.some((t) => t.status === "novo"), "Nenhum chamado ficou como Novo")
    ]; }
  }
];

/* ---------- Modo livre: chamados aleatórios ---------- */
const NOMES = ["Bianca", "Rodrigo", "Patrícia", "Wagner", "Simone", "Thiago", "Juliana", "Márcio", "Camila", "Eduardo", "Vanessa", "Leandro", "Priscila", "Rafael", "Aline", "Gustavo"];
const SOBRENOMES = ["Ferreira", "Moraes", "Santana", "Barros", "Teixeira", "Cardoso", "Nogueira", "Pires", "Campos", "Vieira", "Macedo", "Freitas"];
const NEGOCIOS = ["Salão Raiz", "Clínica Sorriso Leve", "Studio Foco", "Mercadinho Bom Preço", "Academia Força Total", "Doceria Mel", "Auto Center Pista", "Escola Pequeno Saber", "Pizzaria Forno a Lenha", "Estética Bem Estar", "Floricultura Jardim", "Consultório Dra. Luz"];

const CENARIOS = [
  { assunto: "Quanto custa um site para meu negócio?", canal: "whatsapp", tipo: "pergunta", msg: "Oi! Quero um site simples para o {{negocio}}. Qual é o valor?", follow: ["Entendi. Faz em quanto tempo?", "Fechado, pode me mandar a proposta?"], ideal: { tipo: "pergunta", grupo: "Comercial" } },
  { assunto: "Assistente do WhatsApp respondendo errado", canal: "whatsapp", tipo: "incidente", msg: "O assistente está mandando o horário errado para os clientes do {{negocio}}!", follow: ["Mandei print agora. Aconteceu hoje de manhã.", "Agora está certo, obrigado!"], ideal: { tipo: "incidente", prioridade: "alta" } },
  { assunto: "Não consigo entrar no painel", canal: "email", tipo: "incidente", msg: "Bom dia, tento entrar no painel e aparece 'senha inválida'.", follow: ["Recebi o link e consegui trocar a senha.", "Tudo certo agora."], ideal: { tipo: "incidente" } },
  { assunto: "Cobrança em duplicidade", canal: "email", tipo: "problema", msg: "Fui cobrado duas vezes este mês. Podem verificar?", follow: ["Segue o comprovante em anexo.", "Vi o estorno, obrigado."], ideal: { grupo: "Financeiro" } },
  { assunto: "Trocar fotos da página inicial", canal: "instagram", tipo: "tarefa", msg: "Quero trocar as fotos do banner do site do {{negocio}}. Mando por aqui?", follow: ["Enviei as 3 fotos no seu e-mail.", "Ficou lindo!"], ideal: { tipo: "tarefa" } },
  { assunto: "Agendar ensaio fotográfico", canal: "whatsapp", tipo: "pergunta", msg: "Vocês fazem fotos de produtos? Queria agendar para semana que vem.", follow: ["Pode ser terça de manhã?", "Combinado!"], ideal: { tipo: "pergunta", grupo: "Comercial" } },
  { assunto: "Site muito lento no celular", canal: "web", tipo: "incidente", msg: "Clientes reclamam que o site demora muito para abrir no celular.", follow: ["Testei e melhorou bastante.", "Obrigado pela ajuda."], ideal: { tipo: "incidente" } },
  { assunto: "Nota fiscal do serviço", canal: "email", tipo: "pergunta", msg: "Preciso da nota fiscal do último pagamento para a contabilidade.", follow: ["O CNPJ é o mesmo do cadastro.", "Recebi a nota, valeu."], ideal: { grupo: "Financeiro" } },
  { assunto: "URGENTE: formulário de agendamento parou", canal: "telefone", tipo: "incidente", msg: "(Ligação) O formulário de agendamento do site do {{negocio}} parou de funcionar e hoje é dia de movimento.", follow: ["Ainda não funciona, alguma novidade?", "Voltou! Obrigado pela rapidez."], ideal: { tipo: "incidente", prioridade: "urgente" } },
  { assunto: "Quero cancelar o plano", canal: "whatsapp", tipo: "pergunta", msg: "Quero cancelar o plano mensal da automação. Como faço?", follow: ["É por questão de custo mesmo.", "Ok, vou pensar na proposta."], ideal: { grupo: "Comercial" } }
];

const sorteia = (arr, rnd) => arr[Math.floor(rnd() * arr.length)];

export function novoChamadoAleatorio(e, rnd = Math.random, agora = Date.now(), atrasoMin = 0) {
  const nome = sorteia(NOMES, rnd) + " " + sorteia(SOBRENOMES, rnd);
  const negocio = sorteia(NEGOCIOS, rnd);
  const usuario = nome.split(" ")[0].toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const dom = negocio.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z]/g, "");
  const cli = { id: "r" + (e.clientes.length + 1) + "_" + Math.floor(rnd() * 1e6).toString(36), nome, empresa: negocio, email: `${usuario}@${dom}.com.br`, tel: `(21) 9${Math.floor(7000 + rnd() * 2999)}-${Math.floor(1000 + rnd() * 8999)}` };
  e.clientes.push(cli);
  const c = sorteia(CENARIOS, rnd);
  const criado = agora - atrasoMin * MIN;
  const t = novoTicket(e, {
    assunto: c.assunto, canal: c.canal, solicitante: cli.id, prioridade: c.ideal.prioridade === "urgente" ? "alta" : "normal",
    criadoEm: criado, atualizadoEm: criado, ideal: c.ideal,
    roteiro: c.follow.map((texto, i) => ({ texto, atraso: 9000 + Math.floor(rnd() * 12000), quando: i === c.follow.length - 1 ? undefined : ["pendente", "aberto", "espera", "resolvido"] }))
  }, criado);
  t.comentarios.push({ autor: "cliente", publico: true, texto: c.msg.replace("{{negocio}}", negocio), em: criado });
  return t;
}

export function estadoLivre(rnd = Math.random, agora = Date.now()) {
  const e = { seq: 2000, clientes: [], tickets: [], log: [], livre: true, iniciadoEm: agora };
  for (let i = 0; i < 6; i++) novoChamadoAleatorio(e, rnd, agora, 5 + Math.floor(rnd() * 120));
  return e;
}

// Dicas mostradas ao resolver um chamado no modo livre.
export function avaliarChamado(t) {
  const dicas = [];
  if (!t.comentarios.some((c) => c.autor !== "cliente" && c.publico && !c.descricao)) dicas.push("Resolveu sem responder o cliente publicamente.");
  if (!t.tipo) dicas.push("Faltou preencher o Tipo.");
  if (t.ideal?.tipo && t.tipo && t.tipo !== t.ideal.tipo) dicas.push(`Tipo sugerido para este caso: ${t.ideal.tipo}.`);
  if (t.ideal?.prioridade === "urgente" && t.prioridade !== "urgente") dicas.push("Cliente parado: este caso pedia prioridade Urgente.");
  if (t.ideal?.grupo && t.grupo !== t.ideal.grupo) dicas.push(`Grupo sugerido: ${t.ideal.grupo}.`);
  if (!t.tags.length) dicas.push("Uma tag ajudaria nos relatórios (ex.: site, cobranca, automacao).");
  return dicas;
}

export const primeiroNome = (nome) => String(nome || "").split(" ")[0];
export { limparTags };
