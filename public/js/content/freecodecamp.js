// Página "freeCodeCamp" — recurso externo gratuito que complementa as trilhas.
// Os nomes dos cursos do freeCodeCamp mudam com o tempo; por isso os links levam
// para o currículo geral (/learn) ou para a busca no canal do YouTube.

const LEARN = "https://www.freecodecamp.org/learn";
const LEARN_PT = "https://www.freecodecamp.org/portuguese/learn";
const YT = (q) => `https://www.youtube.com/@freecodecamp/search?query=${encodeURIComponent(q)}`;

export const FCC_LINKS = {
  site: "https://www.freecodecamp.org/",
  learn: LEARN,
  learnPt: LEARN_PT,
  artigosPt: "https://www.freecodecamp.org/portuguese/news/",
  youtube: "https://www.youtube.com/@freecodecamp",
  forum: "https://forum.freecodecamp.org/",
  github: "https://github.com/freeCodeCamp/freeCodeCamp"
};

// Por trilha do ProgrTotal: onde praticar no freeCodeCamp.
// tipo "curriculo" = exercícios interativos no site; "video" = curso completo no YouTube.
export const FCC_TRILHAS = {
  html:       { tipo: "curriculo", url: LEARN, oque: "Design web responsivo: HTML semântico e formulários, com projetos de páginas" },
  css:        { tipo: "curriculo", url: LEARN, oque: "Design web responsivo: Flexbox, Grid, responsividade e acessibilidade" },
  javascript: { tipo: "curriculo", url: LEARN, oque: "JavaScript do zero: lógica, algoritmos, estruturas de dados e projetos" },
  react:      { tipo: "curriculo", url: LEARN, oque: "Bibliotecas de front-end: React e projetos de interface" },
  python:     { tipo: "curriculo", url: LEARN, oque: "Python: fundamentos, computação científica e projetos" },
  dados:      { tipo: "curriculo", url: LEARN, oque: "Análise de dados com Python (NumPy, pandas, gráficos)" },
  sql:        { tipo: "curriculo", url: LEARN, oque: "Banco de dados relacional: SQL e terminal, com projetos práticos" },
  mysql:      { tipo: "video", url: YT("mysql"), oque: "Cursos completos de MySQL no canal do YouTube" },
  go:         { tipo: "video", url: YT("golang"), oque: "Cursos completos de Go no canal do YouTube" },
  csharp:     { tipo: "video", url: YT("c#"), oque: "Cursos completos de C# no canal do YouTube" },
  java:       { tipo: "video", url: YT("java"), oque: "Cursos completos de Java no canal do YouTube" },
  cpp:        { tipo: "video", url: YT("c++"), oque: "Cursos completos de C++ no canal do YouTube" }
};

export const FCC_SECOES = [
  {
    titulo: "O que é o freeCodeCamp",
    html: `<ul>
      <li>Organização <b>sem fins lucrativos</b> que ensina programação <b>de graça</b>, mantida por doações.</li>
      <li>Currículo <b>interativo no navegador</b>: você lê, escreve o código e o próprio site corrige.</li>
      <li><b>Certificações gratuitas</b> ao concluir os projetos de cada curso.</li>
      <li>Código aberto: é um dos repositórios mais estrelados do GitHub.</li>
    </ul>`
  },
  {
    titulo: "Como usar junto com o ProgrTotal",
    html: `<ol>
      <li>Estude o tópico aqui no ProgrTotal (explicação, código explicado e exercício de fixação).</li>
      <li>Quer <b>mais repetição</b>? Faça a parte equivalente no freeCodeCamp (tabela abaixo).</li>
      <li>Use os <b>projetos de certificação</b> deles como portfólio no GitHub e no currículo.</li>
      <li>Travou? Pesquise no <a href="${FCC_LINKS.forum}" target="_blank" rel="noopener">fórum</a> antes de perguntar (veja <a href="#/pesquisar">Como pesquisar</a>).</li>
    </ol>`
  },
  {
    titulo: "Dicas",
    html: `<ul>
      <li>O conteúdo principal está em <b>inglês</b>. Há uma <a href="${LEARN_PT}" target="_blank" rel="noopener">versão em português</a> e muitos <a href="${FCC_LINKS.artigosPt}" target="_blank" rel="noopener">artigos traduzidos</a>.</li>
      <li>Crie uma conta para salvar o progresso e emitir os certificados.</li>
      <li>Os vídeos do <a href="${FCC_LINKS.youtube}" target="_blank" rel="noopener">canal no YouTube</a> são longos: assista um trecho por sessão de estudo e marque onde parou.</li>
    </ul>`
  }
];
