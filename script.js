/* ==========================================
   TROCABOOK
   Sistema de protótipo
========================================== */


/* ==========================================
   BANCO DE DADOS LOCAL
========================================== */

const dadosIniciais = {

  livros: [

      {
          id: 1,
          titulo: "Dom Casmurro",
          autor: "Machado de Assis",
          genero: "Romance",
          tipo: "Troca",
          preco: 0,
          local: "São Paulo - SP",
          descricao: "Livro em ótimo estado.",
          imagem: ""
      },

      {
          id: 2,
          titulo: "Harry Potter",
          autor: "J.K. Rowling",
          genero: "Ficção",
          tipo: "Venda",
          preco: 35,
          local: "São Paulo - SP",
          descricao: "Edição usada em bom estado.",
          imagem: ""
      },

      {
          id: 3,
          titulo: "It",
          autor: "Stephen King",
          genero: "Terror",
          tipo: "Venda",
          preco: 45,
          local: "Campinas - SP",
          descricao: "Capa conservada.",
          imagem: ""
      },

      {
          id: 4,
          titulo: "O Hobbit",
          autor: "J.R.R. Tolkien",
          genero: "Fantasia",
          tipo: "Troca",
          preco: 0,
          local: "Rio de Janeiro - RJ",
          descricao: "Procuro trocar por fantasia.",
          imagem: ""
      },

      {
          id: 5,
          titulo: "Death Note",
          autor: "Tsugumi Ohba",
          genero: "Mangá",
          tipo: "Venda",
          preco: 25,
          local: "Belo Horizonte - MG",
          descricao: "Volume em ótimo estado.",
          imagem: ""
      }

  ],

  usuarios: [],

  pdfs: [

      {
          id: 1,
          titulo: "O Alienista",
          autor: "Machado de Assis",
          tipo: "Livro",
          arquivo: "",
          disponivel: true
      },

      {
          id: 2,
          titulo: "A Cartomante",
          autor: "Machado de Assis",
          tipo: "Livro",
          arquivo: "",
          disponivel: true
      }

  ],

  pontos: 150

};


/* ==========================================
 LOCAL STORAGE
========================================== */

function inicializarBanco() {

  if (!localStorage.getItem("trocaBookLivros")) {

      localStorage.setItem(
          "trocaBookLivros",
          JSON.stringify(dadosIniciais.livros)
      );

  }

  if (!localStorage.getItem("trocaBookUsuarios")) {

      localStorage.setItem(
          "trocaBookUsuarios",
          JSON.stringify(dadosIniciais.usuarios)
      );

  }

  if (!localStorage.getItem("trocaBookPDFs")) {

      localStorage.setItem(
          "trocaBookPDFs",
          JSON.stringify(dadosIniciais.pdfs)
      );

  }

  if (!localStorage.getItem("trocaBookPontos")) {

      localStorage.setItem(
          "trocaBookPontos",
          "150"
      );

  }
}


inicializarBanco();


/* ==========================================
 HELPERS
========================================== */

function pegarLivros() {

  return JSON.parse(
      localStorage.getItem("trocaBookLivros")
  ) || [];

}


function pegarUsuarios() {

  return JSON.parse(
      localStorage.getItem("trocaBookUsuarios")
  ) || [];

}


function pegarPDFs() {

  return JSON.parse(
      localStorage.getItem("trocaBookPDFs")
  ) || [];

}


function salvarLivros(livros) {

  localStorage.setItem(
      "trocaBookLivros",
      JSON.stringify(livros)
  );

}


function salvarPDFs(pdfs) {

  localStorage.setItem(
      "trocaBookPDFs",
      JSON.stringify(pdfs)
  );

}


function mostrarToast(mensagem) {

  const toast = document.getElementById("toast");

  toast.textContent = mensagem;

  toast.classList.add("show");

  setTimeout(() => {

      toast.classList.remove("show");

  }, 3000);
}


/* ==========================================
 MODAIS
========================================== */

function abrirModal(id) {

  document
      .getElementById(id)
      .classList.add("active");

}


function fecharModais() {

  document
      .querySelectorAll(".modal")
      .forEach(modal => {

          modal.classList.remove("active");

      });

}


function abrirLogin() {

  fecharModais();

  abrirModal("modalLogin");

}


function trocarParaCadastro() {

  fecharModais();

  abrirModal("modalCadastro");

}


/* Fecha clicando fora */

document.addEventListener("click", function(event) {

  if (event.target.classList.contains("modal")) {

      fecharModais();

  }

});


/* ==========================================
 LOGIN
========================================== */

document
  .getElementById("btnLogin")
  .addEventListener("click", abrirLogin);


document
  .getElementById("formLogin")
  .addEventListener("submit", function(event) {

      event.preventDefault();

      const email =
          document
              .getElementById("loginEmail")
              .value
              .trim();

      const senha =
          document
              .getElementById("loginSenha")
              .value;

      const usuarios = pegarUsuarios();

      const usuario = usuarios.find(user =>
          user.email === email &&
          user.senha === senha
      );

      if (!usuario) {

          mostrarToast(
              "❌ E-mail ou senha incorretos."
          );

          return;

      }


      localStorage.setItem(
          "trocaBookUsuarioLogado",
          JSON.stringify(usuario)
      );


      fecharModais();

      atualizarLogin();

      mostrarToast(
          `💜 Bem-vindo(a), ${usuario.nome}!`
      );

  });


/* ==========================================
 CADASTRO
========================================== */

document
  .getElementById("formCadastro")
  .addEventListener("submit", function(event) {

      event.preventDefault();

      const nome =
          document
              .getElementById("cadNome")
              .value
              .trim();

      const email =
          document
              .getElementById("cadEmail")
              .value
              .trim();

      const senha =
          document
              .getElementById("cadSenha")
              .value;


      const usuarios = pegarUsuarios();


      if (
          usuarios.some(user =>
              user.email === email
          )
      ) {

          mostrarToast(
              "⚠️ Esse e-mail já está cadastrado."
          );

          return;

      }


      const novoUsuario = {

          id: Date.now(),

          nome,

          email,

          senha,

          pontos: 150

      };


      usuarios.push(novoUsuario);


      localStorage.setItem(
          "trocaBookUsuarios",
          JSON.stringify(usuarios)
      );


      localStorage.setItem(
          "trocaBookUsuarioLogado",
          JSON.stringify(novoUsuario)
      );


      fecharModais();

      atualizarLogin();

      mostrarToast(
          "🎉 Conta criada com sucesso!"
      );

      this.reset();

  });


/* ==========================================
 LOGIN / LOGOUT VISUAL
========================================== */

function atualizarLogin() {

  const usuario =
      JSON.parse(
          localStorage.getItem(
              "trocaBookUsuarioLogado"
          )
      );


  const botao =
      document.getElementById("btnLogin");


  if (usuario) {

      botao.textContent =
          `👤 ${usuario.nome.split(" ")[0]}`;

      botao.onclick = logout;

  } else {

      botao.textContent =
          "👤 Entrar";

      botao.onclick = abrirLogin;

  }

}


function logout() {

  localStorage.removeItem(
      "trocaBookUsuarioLogado"
  );

  atualizarLogin();

  mostrarToast(
      "👋 Você saiu da sua conta."
  );

}


atualizarLogin();


/* ==========================================
 RENDERIZAR LIVROS
========================================== */

function renderizarLivros(livros = pegarLivros()) {

  const container =
      document.getElementById("listaLivros");


  if (livros.length === 0) {

      container.innerHTML = `

          <div class="empty-state">

              <div>📚</div>

              <h3>Nenhum livro encontrado</h3>

              <p>
                  Tente alterar os filtros.
              </p>

          </div>

      `;

      return;

  }


  container.innerHTML =
      livros.map(livro => {

          let tipoClass = "tag-venda";

          if (livro.tipo === "Troca") {

              tipoClass = "tag-troca";

          }

          if (livro.tipo === "Doação") {

              tipoClass = "tag-doacao";

          }


          let preco = "";


          if (livro.tipo === "Venda") {

              preco =
                  `<span class="book-price">
                      R$ ${Number(livro.preco || 0)
                          .toFixed(2)
                          .replace(".", ",")}
                  </span>`;

          } else if (livro.tipo === "Troca") {

              preco =
                  `<span class="book-price">
                      🔄 Troca
                  </span>`;

          } else {

              preco =
                  `<span class="book-price">
                      💜 Gratuito
                  </span>`;

          }


          const capa =
              livro.imagem
                  ? `<img src="${livro.imagem}" alt="Capa de ${livro.titulo}">`
                  : `<span>📖</span>`;


          let botaoTexto = "Trocar";

          if (livro.tipo === "Venda") {

              botaoTexto = "Comprar";

          }

          if (livro.tipo === "Doação") {

              botaoTexto = "Pedir";

          }


          return `

              <article class="book-card">

                  <div class="book-cover">

                      ${capa}

                  </div>


                  <span class="tag ${tipoClass}">
                      ${livro.tipo}
                  </span>


                  <h3>
                      ${escaparHTML(livro.titulo)}
                  </h3>


                  <p class="book-author">
                      ${escaparHTML(livro.autor)}
                  </p>


                  <span class="book-genre">
                      ${escaparHTML(livro.genero)}
                  </span>


                  <p class="book-description">
                      ${escaparHTML(
                          livro.descricao ||
                          "Livro disponível na comunidade."
                      )}
                  </p>


                  <div class="book-location">
                      📍 ${escaparHTML(
                          livro.local || "Local não informado"
                      )}
                  </div>


                  <div class="book-bottom">

                      ${preco}

                      <button
                          class="btn-primary"
                          onclick="acaoLivro(${livro.id})">
                          ${botaoTexto}
                      </button>

                  </div>

              </article>

          `;

      }).join("");

}


/* ==========================================
 ESCAPAR HTML
========================================== */

function escaparHTML(texto) {

  return String(texto)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");

}


/* ==========================================
 FILTROS
========================================== */

function filtrarLivros() {

  const titulo =
      document
          .getElementById("buscaTitulo")
          .value
          .toLowerCase()
          .trim();


  const autor =
      document
          .getElementById("buscaAutor")
          .value
          .toLowerCase()
          .trim();


  const genero =
      document
          .getElementById("filtroGenero")
          .value;


  const tipo =
      document
          .getElementById("filtroTipo")
          .value;


  const livros = pegarLivros();


  const resultado = livros.filter(livro => {

      const correspondeTitulo =
          livro.titulo
              .toLowerCase()
              .includes(titulo);


      const correspondeAutor =
          livro.autor
              .toLowerCase()
              .includes(autor);


      const correspondeGenero =
          !genero ||
          livro.genero === genero;


      const correspondeTipo =
          !tipo ||
          livro.tipo === tipo;


      return (
          correspondeTitulo &&
          correspondeAutor &&
          correspondeGenero &&
          correspondeTipo
      );

  });


  renderizarLivros(resultado);

}


/* ==========================================
 CADASTRAR LIVRO
========================================== */

document
  .getElementById("formLivro")
  .addEventListener("submit", function(event) {

      event.preventDefault();


      const usuario =
          JSON.parse(
              localStorage.getItem(
                  "trocaBookUsuarioLogado"
              )
          );


      if (!usuario) {

          fecharModais();

          abrirLogin();

          mostrarToast(
              "👤 Entre na sua conta para cadastrar um livro."
          );

          return;

      }


      const titulo =
          document
              .getElementById("livroTitulo")
              .value
              .trim();


      const autor =
          document
              .getElementById("livroAutor")
              .value
              .trim();


      const genero =
          document
              .getElementById("livroGenero")
              .value;


      const tipo =
          document
              .getElementById("livroTipo")
              .value;


      const preco =
          document
              .getElementById("livroPreco")
              .value;


      const local =
          document
              .getElementById("livroLocal")
              .value
              .trim();


      const descricao =
          document
              .getElementById("livroDescricao")
              .value
              .trim();


      const arquivo =
          document
              .getElementById("livroImagem")
              .files[0];


      const salvarLivro = function(imagem = "") {

          const livros = pegarLivros();


          const novoLivro = {

              id: Date.now(),

              titulo,

              autor,

              genero,

              tipo,

              preco:
                  tipo === "Venda"
                      ? Number(preco || 0)
                      : 0,

              local,

              descricao,

              imagem,

              usuarioId: usuario.id

          };


          livros.unshift(novoLivro);


          salvarLivros(livros);


          renderizarLivros();

          atualizarEstatisticas();


          fecharModais();

          mostrarToast(
              "📚 Livro publicado com sucesso!"
          );


          document
              .getElementById("formLivro")
              .reset();

      };


      if (arquivo) {

          const reader = new FileReader();


          reader.onload = function(e) {

              salvarLivro(e.target.result);

          };


          reader.readAsDataURL(arquivo);

      } else {

          salvarLivro();

      }

  });


/* ==========================================
 AÇÕES DO LIVRO
========================================== */

function acaoLivro(id) {

  const livros = pegarLivros();

  const livro = livros.find(
      item => item.id === id
  );


  if (!livro) return;


  const usuario =
      JSON.parse(
          localStorage.getItem(
              "trocaBookUsuarioLogado"
          )
      );


  if (!usuario) {

      abrirLogin();

      mostrarToast(
          "👤 Entre para realizar essa ação."
      );

      return;

  }


  if (livro.tipo === "Venda") {

      mostrarToast(
          `🛒 Solicitação de compra enviada para "${livro.titulo}".`
      );

  } else if (livro.tipo === "Troca") {

      mostrarToast(
          `🔄 Solicitação de troca enviada para "${livro.titulo}".`
      );

  } else {

      mostrarToast(
          `💜 Pedido de "${livro.titulo}" enviado.`
      );

  }


  adicionarPontos(10);

}


/* ==========================================
 PDF
========================================== */

function renderizarPDFs() {

  const container =
      document.getElementById("listaPDFs");


  const pdfs = pegarPDFs();


  container.innerHTML =
      pdfs.map(pdf => {

          const disponivel =
              pdf.disponivel !== false;


          return `

              <article class="pdf-card">

                  <div class="pdf-icon">
                      ${pdf.tipo === "Mangá" ? "📕" : "📄"}
                  </div>

                  <span class="book-genre">
                      ${escaparHTML(pdf.tipo)}
                  </span>

                  <h3>
                      ${escaparHTML(pdf.titulo)}
                  </h3>

                  <p>
                      ${escaparHTML(pdf.autor)}
                  </p>

                  <p>
                      ${
                          disponivel
                          ? "🟢 Disponível para empréstimo"
                          : "🔴 Atualmente emprestado"
                      }
                  </p>

                  <div class="pdf-actions">

                      ${
                          disponivel
                          ?
                          `
                          <button
                              class="btn-primary"
                              onclick="emprestarPDF(${pdf.id})">
                              📖 Emprestar
                          </button>
                          `
                          :
                          `
                          <button
                              class="btn-secondary"
                              onclick="devolverPDF(${pdf.id})">
                              ↩️ Devolver
                          </button>
                          `
                      }


                      ${
                          pdf.arquivo
                          ?
                          `
                          <button
                              class="btn-secondary"
                              onclick="abrirPDF(${pdf.id})">
                              👁️ Ver
                          </button>
                          `
                          :
                          ""
                      }

                  </div>

              </article>

          `;

      }).join("");

}


/* ==========================================
 CADASTRAR PDF
========================================== */

document
  .getElementById("formPDF")
  .addEventListener("submit", function(event) {

      event.preventDefault();


      const usuario =
          JSON.parse(
              localStorage.getItem(
                  "trocaBookUsuarioLogado"
              )
          );


      if (!usuario) {

          fecharModais();

          abrirLogin();

          mostrarToast(
              "👤 Entre para adicionar arquivos."
          );

          return;

      }


      const titulo =
          document
              .getElementById("pdfTitulo")
              .value
              .trim();


      const autor =
          document
              .getElementById("pdfAutor")
              .value
              .trim();


      const tipo =
          document
              .getElementById("pdfTipo")
              .value;


      const arquivo =
          document
              .getElementById("pdfArquivo")
              .files[0];


      if (!arquivo) {

          mostrarToast(
              "📄 Selecione um PDF."
          );

          return;

      }


      if (arquivo.type !== "application/pdf") {

          mostrarToast(
              "❌ O arquivo precisa ser PDF."
          );

          return;

      }


      const reader = new FileReader();


      reader.onload = function(e) {

          const pdfs = pegarPDFs();


          pdfs.unshift({

              id: Date.now(),

              titulo,

              autor,

              tipo,

              arquivo: e.target.result,

              disponivel: true

          });


          salvarPDFs(pdfs);


          renderizarPDFs();


          fecharModais();


          mostrarToast(
              "📄 PDF adicionado à biblioteca!"
          );


          document
              .getElementById("formPDF")
              .reset();

      };


      reader.readAsDataURL(arquivo);

  });


/* ==========================================
 EMPRESTAR PDF
========================================== */

function emprestarPDF(id) {

  const usuario =
      JSON.parse(
          localStorage.getItem(
              "trocaBookUsuarioLogado"
          )
      );


  if (!usuario) {

      abrirLogin();

      return;

  }


  const pdfs = pegarPDFs();


  const pdf = pdfs.find(
      item => item.id === id
  );


  if (!pdf) return;


  pdf.disponivel = false;


  salvarPDFs(pdfs);

  renderizarPDFs();

  adicionarPontos(5);


  mostrarToast(
      `📖 "${pdf.titulo}" foi emprestado para você.`
  );

}


/* ==========================================
 DEVOLVER PDF
========================================== */

function devolverPDF(id) {

  const pdfs = pegarPDFs();


  const pdf = pdfs.find(
      item => item.id === id
  );


  if (!pdf) return;


  pdf.disponivel = true;


  salvarPDFs(pdfs);


  renderizarPDFs();


  adicionarPontos(5);


  mostrarToast(
      "💜 Obrigado por devolver o livro!"
  );

}


/* ==========================================
 ABRIR PDF
========================================== */

function abrirPDF(id) {

  const pdfs = pegarPDFs();


  const pdf = pdfs.find(
      item => item.id === id
  );


  if (!pdf || !pdf.arquivo) {

      mostrarToast(
          "Arquivo não disponível."
      );

      return;

  }


  const novaJanela =
      window.open();


  novaJanela.document.write(`

      <html>

          <head>

              <title>
                  ${escaparHTML(pdf.titulo)}
              </title>

              <style>

                  body {
                      margin: 0;
                      background: #241354;
                  }

                  iframe {
                      width: 100%;
                      height: 100vh;
                      border: 0;
                  }

              </style>

          </head>

          <body>

              <iframe
                  src="${pdf.arquivo}">
              </iframe>

          </body>

      </html>

  `);

}


/* ==========================================
 CLUBE DO LIVRO
========================================== */

function entrarClube() {

  const usuario =
      JSON.parse(
          localStorage.getItem(
              "trocaBookUsuarioLogado"
          )
      );


  if (!usuario) {

      abrirLogin();

      mostrarToast(
          "👤 Entre para participar do clube."
      );

      return;

  }


  adicionarPontos(20);


  mostrarToast(
      "👥 Você entrou no Clube do Livro!"
  );

}


/* ==========================================
 PONTOS
========================================== */

function adicionarPontos(valor) {

  let pontos =
      Number(
          localStorage.getItem(
              "trocaBookPontos"
          ) || 0
      );


  pontos += valor;


  localStorage.setItem(
      "trocaBookPontos",
      pontos
  );


  document.getElementById(
      "userPoints"
  ).textContent = pontos;

}


function atualizarPontos() {

  const pontos =
      Number(
          localStorage.getItem(
              "trocaBookPontos"
          ) || 0
      );


  document.getElementById(
      "userPoints"
  ).textContent = pontos;

}


/* ==========================================
 ESTATÍSTICAS
========================================== */

function atualizarEstatisticas() {

  const livros = pegarLivros();

  const usuarios = pegarUsuarios();


  document.getElementById(
      "totalLivrosHero"
  ).textContent = livros.length;


  document.getElementById(
      "totalUsuariosHero"
  ).textContent = usuarios.length;

}


/* ==========================================
 EVENTOS DOS FILTROS
========================================== */

document
  .getElementById("buscaTitulo")
  .addEventListener(
      "input",
      filtrarLivros
  );


document
  .getElementById("buscaAutor")
  .addEventListener(
      "input",
      filtrarLivros
  );


document
  .getElementById("filtroGenero")
  .addEventListener(
      "change",
      filtrarLivros
  );


document
  .getElementById("filtroTipo")
  .addEventListener(
      "change",
      filtrarLivros
  );


/* ==========================================
 INICIALIZAÇÃO
========================================== */

renderizarLivros();

renderizarPDFs();

atualizarEstatisticas();

atualizarPontos();