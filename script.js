let livros = [
  { titulo: "Dom Casmurro", autor: "Machado de Assis", genero: "Romance" },
  { titulo: "Harry Potter", autor: "J.K. Rowling", genero: "Ficção" },
  { titulo: "It", autor: "Stephen King", genero: "Terror" }
];

const lista = document.querySelector(".livros");

function mostrarLivros(listaLivros) {
  lista.innerHTML = "";

  listaLivros.forEach(livro => {
    const div = document.createElement("div");
    div.classList.add("book-card");

    div.innerHTML = `
      <h3>${livro.titulo}</h3>
      <p>${livro.autor}</p>
      <p>${livro.genero}</p>
      <button>Trocar</button>
    `;

    div.querySelector("button").addEventListener("click", () => {
      ganharPontos();
      alert("Troca solicitada!");
    });

    lista.appendChild(div);
  });
}

mostrarLivros(livros);

document.getElementById("btnBuscar").addEventListener("click", () => {
  const titulo = document.getElementById("buscaTitulo").value.toLowerCase();
  const autor = document.getElementById("buscaAutor").value.toLowerCase();
  const genero = document.getElementById("buscaGenero").value;

  const filtrados = livros.filter(l => {
    return (
      l.titulo.toLowerCase().includes(titulo) &&
      l.autor.toLowerCase().includes(autor) &&
      (genero === "Todos os gêneros" || l.genero === genero)
    );
  });

  mostrarLivros(filtrados);
});

let pontos = 0;

function ganharPontos() {
  pontos += 10;
  document.getElementById("pontos").innerText = pontos;

  let progresso = (pontos % 100);
  document.getElementById("barra").style.width = progresso + "%";
}

const map = L.map('map').setView([-23.55, -46.63], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap'
}).addTo(map);

L.marker([-23.55, -46.63]).addTo(map)
  .bindPopup('Livro disponível aqui!')
  .openPopup();