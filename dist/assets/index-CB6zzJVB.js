(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))t(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const n of i.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&t(n)}).observe(document,{childList:!0,subtree:!0});function a(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function t(r){if(r.ep)return;r.ep=!0;const i=a(r);fetch(r.href,i)}})();const I={livros:[{id:1,titulo:"Dom Casmurro",autor:"Machado de Assis",genero:"Romance",categoria:"Clássico",tipo:"Troca",preco:0,local:"São Paulo - SP (Vila Mariana)",lat:-23.5895,lng:-46.6348,descricao:"Edição com notas explicativas e fortuna crítica. Livro em excelente estado de conservação. Aceito trocar por ficção científica ou fantasia.",imagem:"https://covers.openlibrary.org/b/isbn/9788594318602-L.jpg",avaliacao:4.8,usuarioId:999,usuarioNome:"Mariana Costa",dataCadastro:"2026-02-15"},{id:2,titulo:"Harry Potter e a Pedra Filosofal",autor:"J.K. Rowling",genero:"Fantasia",categoria:"Fantasia",tipo:"Venda",preco:32,local:"São Paulo - SP (Pinheiros)",lat:-23.5615,lng:-46.6872,descricao:"Primeiro volume da saga mais famosa do mundo. Capa tradicional brasileira impecável, páginas alvas sem amassos.",imagem:"https://covers.openlibrary.org/b/isbn/9788532511010-L.jpg",avaliacao:4.9,usuarioId:998,usuarioNome:"Lucas Andrade",dataCadastro:"2026-02-18"},{id:3,titulo:"1984",autor:"George Orwell",genero:"Ficção Científica",categoria:"Ficção Científica",tipo:"Troca",preco:0,local:"Campinas - SP (Cambuí)",lat:-22.9056,lng:-47.0543,descricao:"Distopia clássica atemporal sobre vigilância e autoritarismo. Tradução moderna com posfácio histórico. Troco por distopias semelhantes.",imagem:"https://covers.openlibrary.org/b/isbn/9788535914849-L.jpg",avaliacao:4.9,usuarioId:997,usuarioNome:"Renan Silveira",dataCadastro:"2026-02-19"},{id:4,titulo:"O Pequeno Príncipe",autor:"Antoine de Saint-Exupéry",genero:"Fábula / Filosofia",categoria:"Clássico",tipo:"Doação",preco:0,local:"Curitiba - PR (Batel)",lat:-25.4411,lng:-49.2887,descricao:"Edição ilustrada com as aquarelas clássicas do autor. Doação gratuita para incentivar novos leitores jovens.",imagem:"https://covers.openlibrary.org/b/isbn/9788522031443-L.jpg",avaliacao:5,usuarioId:996,usuarioNome:"Beatriz Nogueira",dataCadastro:"2026-02-20"},{id:5,titulo:"O Hobbit",autor:"J.R.R. Tolkien",genero:"Fantasia",categoria:"Fantasia",tipo:"Troca",preco:0,local:"Rio de Janeiro - RJ (Copacabana)",lat:-22.9698,lng:-43.1869,descricao:"Tradução de Reinaldo José Lopes com capa dura e mapa da Terra Média incluso. Aceito trocar por O Senhor dos Anéis.",imagem:"https://covers.openlibrary.org/b/isbn/9788595084742-L.jpg",avaliacao:4.9,usuarioId:995,usuarioNome:"Gabriel Pires",dataCadastro:"2026-02-14"},{id:6,titulo:"It: A Coisa",autor:"Stephen King",genero:"Terror",categoria:"Terror",tipo:"Venda",preco:45,local:"Belo Horizonte - MG (Savassi)",lat:-19.9388,lng:-43.9378,descricao:"Edição calhamaço em perfeito estado. Uma das maiores histórias de terror do mestre King sobre a cidade de Derry.",imagem:"https://covers.openlibrary.org/b/isbn/9788581050393-L.jpg",avaliacao:4.7,usuarioId:994,usuarioNome:"Camila Rocha",dataCadastro:"2026-02-12"},{id:7,titulo:"Torto Arado",autor:"Itamar Vieira Junior",genero:"Romance",categoria:"Romance",tipo:"Troca",preco:0,local:"Salvador - BA (Rio Vermelho)",lat:-13.0118,lng:-38.4908,descricao:"Vencedor dos prêmios Jabuti e Oceanos. Uma das maiores obras literárias do Brasil contemporâneo.",imagem:"https://covers.openlibrary.org/b/isbn/9786556920275-L.jpg",avaliacao:4.9,usuarioId:993,usuarioNome:"Rodrigo Mendonça",dataCadastro:"2026-02-21"},{id:8,titulo:"Orgulho e Preconceito",autor:"Jane Austen",genero:"Romance",categoria:"Romance",tipo:"Venda",preco:22,local:"São Paulo - SP (Mooca)",lat:-23.5558,lng:-46.6025,descricao:"Clássico romance de época inglês que acompanha Elizabeth Bennet e o Sr. Darcy. Livro impecável.",imagem:"https://covers.openlibrary.org/b/isbn/9788544001820-L.jpg",avaliacao:4.8,usuarioId:992,usuarioNome:"Juliana Castro",dataCadastro:"2026-02-10"},{id:9,titulo:"Death Note (Black Edition Vol. 1)",autor:"Tsugumi Ohba",genero:"Mangá / HQ",categoria:"Mangá / HQ",tipo:"Venda",preco:28.5,local:"Florianópolis - SC (Centro)",lat:-27.5954,lng:-48.548,descricao:"Edição especial Black Edition compilando os 2 primeiros volumes com páginas coloridas iniciais.",imagem:"https://covers.openlibrary.org/b/isbn/9788577876877-L.jpg",avaliacao:4.9,usuarioId:991,usuarioNome:"Henrique Farias",dataCadastro:"2026-02-17"},{id:10,titulo:"Hábitos Atômicos",autor:"James Clear",genero:"Desenvolvimento Pessoal",categoria:"Desenvolvimento Pessoal",tipo:"Venda",preco:38,local:"Porto Alegre - RS (Moinhos)",lat:-30.0277,lng:-51.2008,descricao:"Guia prático definitivo para criar bons hábitos e eliminar os maus com pequenas mudanças diárias de 1%.",imagem:"https://covers.openlibrary.org/b/isbn/9788550807560-L.jpg",avaliacao:4.8,usuarioId:990,usuarioNome:"Tatiane Nunes",dataCadastro:"2026-02-16"},{id:11,titulo:"Percy Jackson: O Ladrão de Raios",autor:"Rick Riordan",genero:"Jovem Adulto",categoria:"Jovem Adulto",tipo:"Troca",preco:0,local:"Brasília - DF (Asa Sul)",lat:-15.8016,lng:-47.8979,descricao:"Primeiro livro da saga dos Semideuses e do Acampamento Meio-Sangue. Livro lido apenas uma vez.",imagem:"https://covers.openlibrary.org/b/isbn/9788580575392-L.jpg",avaliacao:4.7,usuarioId:989,usuarioNome:"Mateus Borges",dataCadastro:"2026-02-13"},{id:12,titulo:"Corte de Espinhos e Rosas",autor:"Sarah J. Maas",genero:"Fantasia",categoria:"Fantasia",tipo:"Troca",preco:0,local:"Recife - PE (Boa Viagem)",lat:-8.1189,lng:-34.8989,descricao:"Fantasia romântica envolvente e cheia de intrigas feéricas. Gostaria de trocar pelo segundo volume da série.",imagem:"https://covers.openlibrary.org/b/isbn/9788501105875-L.jpg",avaliacao:4.6,usuarioId:988,usuarioNome:"Larissa Duarte",dataCadastro:"2026-02-11"},{id:13,titulo:"Memórias Póstumas de Brás Cubas",autor:"Machado de Assis",genero:"Clássico",categoria:"Clássico",tipo:"Doação",preco:0,local:"São Paulo - SP (Tatuapé)",lat:-23.5401,lng:-46.5765,descricao:"O defunto autor que narra sua própria vida com ironia genial. Exemplar extra da minha estante para doar.",imagem:"https://covers.openlibrary.org/b/isbn/9788594318725-L.jpg",avaliacao:5,usuarioId:987,usuarioNome:"Clarice Lins",dataCadastro:"2026-02-19"},{id:14,titulo:"A Revolução dos Bichos",autor:"George Orwell",genero:"Fábula / Política",categoria:"Clássico",tipo:"Venda",preco:19.9,local:"Santos - SP (Gonzaga)",lat:-23.9688,lng:-46.3339,descricao:"Clássico alegórico sobre poder e sociedade. Leitura fluida e impactante.",imagem:"https://covers.openlibrary.org/b/isbn/9788535909555-L.jpg",avaliacao:4.9,usuarioId:986,usuarioNome:"Felipe Guedes",dataCadastro:"2026-02-18"},{id:15,titulo:"Capitães da Areia",autor:"Jorge Amado",genero:"Romance",categoria:"Clássico",tipo:"Troca",preco:0,local:"Salvador - BA (Pelourinho)",lat:-12.9714,lng:-38.5113,descricao:"A emocionante história dos meninos de rua de Salvador liderados por Pedro Bala.",imagem:"https://covers.openlibrary.org/b/isbn/9788535914061-L.jpg",avaliacao:4.8,usuarioId:985,usuarioNome:"Caio Bahia",dataCadastro:"2026-02-15"},{id:16,titulo:"Naruto (Vol. 1)",autor:"Masashi Kishimoto",genero:"Mangá / HQ",categoria:"Mangá / HQ",tipo:"Venda",preco:18,local:"São Paulo - SP (Liberdade)",lat:-23.5552,lng:-46.6358,descricao:"O início da lenda de Naruto Uzumaki em Konoha! Volume bem conservado.",imagem:"https://covers.openlibrary.org/b/isbn/9788542617658-L.jpg",avaliacao:4.9,usuarioId:984,usuarioNome:"Kenji Sato",dataCadastro:"2026-02-17"},{id:17,titulo:"O Alquimista",autor:"Paulo Coelho",genero:"Filosofia / Ficção",categoria:"Filosofia",tipo:"Venda",preco:24,local:"Rio de Janeiro - RJ (Ipanema)",lat:-22.9868,lng:-43.2009,descricao:"A jornada do jovem Santiago em busca de sua Lenda Pessoal pelas pirâmides do Egito.",imagem:"https://covers.openlibrary.org/b/isbn/9788580579994-L.jpg",avaliacao:4.7,usuarioId:983,usuarioNome:"Priscila Ramos",dataCadastro:"2026-02-14"},{id:18,titulo:"Duna",autor:"Frank Herbert",genero:"Ficção Científica",categoria:"Ficção Científica",tipo:"Troca",preco:0,local:"São Paulo - SP (Perdizes)",lat:-23.5358,lng:-46.6748,descricao:"A maior saga espacial de ficção científica em Arrakis. Edição especial com glossário.",imagem:"https://covers.openlibrary.org/b/isbn/9788576573135-L.jpg",avaliacao:5,usuarioId:982,usuarioNome:"Arthur Valente",dataCadastro:"2026-02-16"},{id:19,titulo:"A Culpa é das Estrelas",autor:"John Green",genero:"Jovem Adulto",categoria:"Jovem Adulto",tipo:"Doação",preco:0,local:"Fortaleza - CE (Aldeota)",lat:-3.7375,lng:-38.4975,descricao:"A emocionante história de Hazel Grace e Augustus Waters. Doando para quem ama romance.",imagem:"https://covers.openlibrary.org/b/isbn/9788580572261-L.jpg",avaliacao:4.6,usuarioId:981,usuarioNome:"Debora Castro",dataCadastro:"2026-02-13"},{id:20,titulo:"O Cortiço",autor:"Aluísio Azevedo",genero:"Clássico",categoria:"Clássico",tipo:"Venda",preco:15,local:"Niterói - RJ (Icaraí)",lat:-22.9056,lng:-43.1119,descricao:"Retrato contundente do Naturalismo brasileiro no Rio de Janeiro do século XIX.",imagem:"https://covers.openlibrary.org/b/isbn/9788508115686-L.jpg",avaliacao:4.8,usuarioId:980,usuarioNome:"Vinicius Leal",dataCadastro:"2026-02-11"}],pontosDeTroca:[{id:101,nome:"Ponto Comunitário — Biblioteca Mário de Andrade",local:"São Paulo - SP (República)",lat:-23.5489,lng:-46.6432,tipo:"Ponto",descricao:"Ponto público de doação e troca livre 24 horas."},{id:102,nome:"Geladeira Literária — Parque Ibirapuera",local:"São Paulo - SP (Portão 7)",lat:-23.5874,lng:-46.6576,tipo:"Ponto",descricao:"Pegue um livro, deixe outro. Ponto de troca livre no parque."},{id:103,nome:"Estação das Letras — Tijuca",local:"Rio de Janeiro - RJ (Praça Saens Peña)",lat:-22.9242,lng:-43.2326,tipo:"Ponto",descricao:"Armário de trocas livres mantido por leitores da Zona Norte."},{id:104,nome:"Livraria Comunitária da Savassi",local:"Belo Horizonte - MG (Praça Diogo de Vasconcelos)",lat:-19.9388,lng:-43.9378,tipo:"Ponto",descricao:"Ponto fixo de encontro de clubes de leitura e trocas todo sábado."}],clubes:[{id:1,nome:"Clássicos da Literatura",descricao:"Espaço para ler e discutir grandes marcos da literatura brasileira e mundial, analisando personagens, contexto histórico e temas centrais.",encontro:"Toda Sexta-feira às 19h30 via Sala Virtual",membros:148,status:"EM DESTAQUE",destaque:!0,leituraAtual:"Dom Casmurro (Machado de Assis)",progressoLeitura:"Capítulos 1 a 20 lidos (40%)",proximoEncontro:"Sexta-feira, 20:00",votacaoAberta:"Memórias Póstumas vs O Cortiço",mensagensChat:[{autor:"Mariana Costa",texto:"Olá pessoal! O que acharam do capítulo sobre os olhos de cigana oblíqua e dissimulada?",tempo:"Ontem"},{autor:"Lucas Andrade",texto:"Achei genial a forma como o Bentinho tenta justificar os próprios ciúmes desde a adolescência.",tempo:"Hoje"}]},{id:2,nome:"Fantasia & Mundos Épicos",descricao:"Para apaixonados por universos mágicos, sagas épicas, sistemas de magia e jornadas extraordinárias.",encontro:"Todo Domingo às 17h00",membros:104,status:"ABERTO",destaque:!1,leituraAtual:"O Hobbit (J.R.R. Tolkien)",progressoLeitura:"Capítulos 1 a 8 lidos (50%)",proximoEncontro:"Domingo, 17:00",votacaoAberta:"Duna vs O Nome do Vento",mensagensChat:[{autor:"Beatriz Nogueira",texto:"As canções dos anões na casa de Bilbo são a melhor introdução para a Terra Média!",tempo:"Ontem"}]},{id:3,nome:"Terror, Mistério & Thrillers",descricao:"Histórias arrepiantes, suspense psicológico e investigações de crimes com debates semanais.",encontro:"Toda Quarta-feira às 20h00",membros:89,status:"ABERTO",destaque:!1,leituraAtual:"It: A Coisa (Stephen King)",progressoLeitura:"Parte 1 concluída (30%)",proximoEncontro:"Quarta-feira, 20:00",votacaoAberta:"Drácula vs O Iluminado",mensagensChat:[{autor:"Renan Silveira",texto:"King sabe criar uma atmosfera de tensão na infância como ninguém.",tempo:"Hoje"}]},{id:4,nome:"Ficção Científica & Distopias",descricao:"Explorando o futuro da humanidade, viagens espaciais, IA e distopias sociopolíticas.",encontro:"Todo Sábado às 18h00",membros:76,status:"ABERTO",destaque:!1,leituraAtual:"1984 (George Orwell)",progressoLeitura:"Capítulo 5 lido (35%)",proximoEncontro:"Sábado, 18:00",votacaoAberta:"Fahrenheit 451 vs Admirável Mundo Novo",mensagensChat:[{autor:"Arthur Valente",texto:"A novilíngua e a manipulação dos registros históricos são assustadoramente atuais.",tempo:"Ontem"}]},{id:5,nome:"Mangás, Quadrinhos & Webtoons",descricao:"Debates sobre lançamentos semanais de mangás, teorias de roteiro e adaptações.",encontro:"Toda Quinta-feira às 19h00",membros:92,status:"ABERTO",destaque:!1,leituraAtual:"Death Note (Tsugumi Ohba)",progressoLeitura:"Volume 1 concluído",proximoEncontro:"Quinta-feira, 19:00",votacaoAberta:"Naruto vs Attack on Titan",mensagensChat:[{autor:"Kenji Sato",texto:"A batalha intelectual entre Light e L no início é impecável.",tempo:"Hoje"}]}],discussoes:[{id:1,autorNome:"Mariana Costa",autorAvatar:"M",data:"Há 1 hora",tema:"Capitu traiu ou não traiu Bentinho? Qual a sua interpretação definitiva?",detalhe:"Depois de reler Dom Casmurro prestando atenção nas omissões do narrador Bentinho, fiquei ainda mais fascinada pela técnica de Machado de Assis.",curtidas:48,comentarios:[{autor:"Lucas Andrade",data:"Há 45 min",texto:"A genialidade está no fato de que o próprio Bentinho é um narrador não-confiável e nós só temos a versão dele."},{autor:"Beatriz Nogueira",data:"Há 20 min",texto:"Exatamente! O livro não é sobre adultério, é sobre a mente humana e o ciúme que corrói as relações."},{autor:"Renan Silveira",data:"Agora mesmo",texto:"Machado construiu um dos maiores enigmas psicológicos da literatura mundial."}]},{id:2,autorNome:"Gabriel Pires",autorAvatar:"G",data:"Ontem",tema:"Qual obra de Ficção ou Fantasia tem a melhor construção de mundo que você já leu?",detalhe:"Estou em dúvida entre a Terra Média de Tolkien ou o universo de Duna de Frank Herbert. O que recomendam?",curtidas:35,comentarios:[{autor:"Camila Rocha",data:"Ontem",texto:"Tolkien criou idiomas, mitologias e linhagens completas. Um marco histórico!"},{autor:"Yasmin Silva",data:"Ontem",texto:"Recomendo muito ler Duna pela complexidade ecológica e política."}]}],pdfs:[{id:1,titulo:"Dom Casmurro (Edição Completa)",autor:"Machado de Assis",tipo:"Livro",genero:"Romance Clássico",disponivel:!0,emprestadoPara:null,imagem:"https://covers.openlibrary.org/b/isbn/9788594318602-L.jpg",descricao:"A obra-prima definitiva do Realismo Brasileiro com os capítulos integrais restaurados.",conteudoTexto:`DOM CASMURRO — Machado de Assis

CAPÍTULO I: DO TÍTULO

Uma noite destas, vindo da cidade para o Engenho Novo, encontrei num trem da Central um rapaz aqui do bairro, o qual me cumprimentou, sentou-se ao pé de mim, falou do tempo, dos ministros e dos acontecimentos da semana. Em seguida começou a ler versos. A viagem era longa, e a cantilena monótona; além disso, eu ia cansado, fechei os olhos e acabei dormindo.

Quando acordei, a estação era próxima.
— Já chegamos! — exclamou ele. — Gostou dos meus versos?
— Muito! — respondi eu, com a polidez dos homens sonolentos.

No dia seguinte entrou a dizer aos vizinhos que eu era um casmurro, que me recolhia cedo e não dava confiança a ninguém. A alcunha pegou. Ora, como não achei melhor título para este livro de memórias, dei-lhe o de Dom Casmurro.

CAPÍTULO II: DO MEU CASAMENTO E DE CAPITU

Capitu era Capitu, isto é, uma criatura muito particular, mais mulher do que eu era homem. Olhos de ressaca? Olhos de cigana oblíqua e dissimulada. Eu não sabia o que era oblíqua, mas dissimulada sabia, e queria ver se se podiam chamar assim. Capitu deixou-se fitar e examinar. Só me lembrava que eram uns olhos grandes e lavados, onde a alma se debruçava com espanto...`},{id:2,titulo:"O Alienista",autor:"Machado de Assis",tipo:"Livro",genero:"Sátira / Ficção",disponivel:!0,emprestadoPara:null,imagem:"https://covers.openlibrary.org/b/isbn/9788572327763-L.jpg",descricao:"Crítica brilhante à ciência dogmática na vila de Itaguaí através do ilustre Dr. Simão Bacamarte.",conteudoTexto:`O ALIENISTA — Machado de Assis

CAPÍTULO I: DE COMO ITAGUAÍ GANHOU UMA CASA DE ORATES

As crônicas da vila de Itaguaí contam que em tempos remotos viveu ali um certo médico, o Dr. Simão Bacamarte, filho da nobreza da terra e o maior dos médicos do Brasil, de Portugal e das Espanhas. Estudara em Coimbra e Pádua. Aos trinta e quatro anos regressou ao Brasil, não podendo el-rei alcançar dele que ficasse em Coimbra regendo a universidade.

— A ciência — disse ele a Sua Majestade — é o meu único emprego; o Brasil é o meu país.

Tendo fixado residência em Itaguaí, dedicou-se em corpo e alma ao estudo da mente humana. Casou-se com D. Evarista da Costa e Silva, viúva de um juiz de fora, sem encantos físicos, mas anatomicamente perfeita segundo os seus critérios. Logo concebeu o projeto de internar e estudar todos os loucos da província no asilo Casa Verde...`},{id:3,titulo:"A Metamorfose",autor:"Franz Kafka",tipo:"Livro",genero:"Ficção Existencial",disponivel:!0,emprestadoPara:null,imagem:"https://covers.openlibrary.org/b/isbn/9788535900590-L.jpg",descricao:"Gregor Samsa acorda uma manhã transformado em um inseto monstruoso. Uma das narrativas mais marcantes do século XX.",conteudoTexto:`A METAMORFOSE — Franz Kafka

Quando certa manhã Gregor Samsa acordou de sonhos intranquilos, encontrou-se em sua cama metamorfoseado num inseto monstruoso.

Estava deitado sobre suas costas duras como couraça e, ao levantar um pouco a cabeça, viu seu ventre abaulado, marrom, dividido por nervuras arqueadas, no topo do qual a coberta, prestes a deslizar de vez, ainda mal se sustentava. Suas numerosas pernas, lastimavelmente finas em comparação com o volume do resto do corpo, farfalhavam desamparadas diante de seus olhos.

"O que aconteceu comigo?", pensou. Não era um sonho. Seu quarto, um autêntico quarto humano, apenas um pouco pequeno demais, permanecia calmo entre as quatro paredes bem conhecidas...`},{id:4,titulo:"A Cartomante & Outros Contos",autor:"Machado de Assis",tipo:"Conto",genero:"Mistério / Drama",disponivel:!0,emprestadoPara:null,imagem:"https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80",descricao:"Conto sobre destino, amor clandestino, credulidade humana e ironia trágica.",conteudoTexto:`A CARTOMANTE — Machado de Assis

"Hamlet observa a Horácio que há mais cousas no céu e na terra do que sonha a nossa vã filosofia. Era a mesma explicação que dava a bela Rita ao moço Camilo, numa sexta-feira de novembro de 1869, quando este ria dela, por ter ido na véspera consultar uma cartomante."

— Ri-te, ri-te. Os homens são assim; não acreditam em nada; mas olha que eu fui lá e ela adivinhou o motivo da minha visita antes mesmo que eu dissesse uma só palavra!

Camilo pegou-lhe nas mãos e olhou para ela com ternura. Vilela, Camilo e Rita formavam um triângulo marcado pela fatalidade...`},{id:5,titulo:"O Corvo & Poemas Escolhidos",autor:"Edgar Allan Poe",tipo:"Conto",genero:"Terror / Poesia",disponivel:!0,emprestadoPara:null,imagem:"https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=600&q=80",descricao:"Tradução histórica para os poemas góticos de Poe.",conteudoTexto:`O CORVO — Edgar Allan Poe (Trad. Fernando Pessoa)

Numa meia-noite agreste, quando eu lia, lento e triste,
Vagos tomos de esvaída e curiosa lição,
E quase a dormir caía, ouvi de repente um toque,
Como de alguém que batesse de leve na minha porta.
"É alguém", murmurei, "que bate de leve na minha porta;
Apenas isto e mais nada."

E o corvo, na sua postura, não disse mais outra fala,
Como se nessa palavra vertesse a alma toda inteira.
Disse apenas: "Nunca mais."`}],notificacoes:[{id:1,texto:"Bem-vindo à TrocaBook! Você recebeu 150 pontos de boas-vindas.",tempo:"Agora",lida:!1},{id:2,texto:"Mariana Costa respondeu à sua mensagem sobre 'Dom Casmurro'.",tempo:"Há 10 min",lida:!1},{id:3,texto:"Novo encontro agendado no Clube de Clássicos para sexta-feira!",tempo:"Hoje",lida:!1}],usuarios:[{id:100,nome:"Yasmin Silva (Visitante)",email:"yasmin@trocabook.com",senha:"123",cidade:"São Paulo - SP",pontos:180}]};function co(){JSON.parse(localStorage.getItem("trocaBookLivros")||"[]").length<15&&localStorage.setItem("trocaBookLivros",JSON.stringify(I.livros)),JSON.parse(localStorage.getItem("trocaBookPDFs")||"[]").length<4&&localStorage.setItem("trocaBookPDFs",JSON.stringify(I.pdfs)),localStorage.getItem("trocaBookUsuarios")||localStorage.setItem("trocaBookUsuarios",JSON.stringify(I.usuarios)),localStorage.getItem("trocaBookClubes")||localStorage.setItem("trocaBookClubes",JSON.stringify(I.clubes)),localStorage.getItem("trocaBookDiscussoes")||localStorage.setItem("trocaBookDiscussoes",JSON.stringify(I.discussoes)),localStorage.getItem("trocaBookPontosDeTroca")||localStorage.setItem("trocaBookPontosDeTroca",JSON.stringify(I.pontosDeTroca)),localStorage.getItem("trocaBookPontos")||localStorage.setItem("trocaBookPontos","180"),localStorage.getItem("trocaBookClubesMembros")||localStorage.setItem("trocaBookClubesMembros",JSON.stringify([1])),localStorage.getItem("trocaBookNotificacoes")||localStorage.setItem("trocaBookNotificacoes",JSON.stringify(I.notificacoes))}co();function g(){return JSON.parse(localStorage.getItem("trocaBookLivros"))||[]}function ao(e){localStorage.setItem("trocaBookLivros",JSON.stringify(e))}function E(){return JSON.parse(localStorage.getItem("trocaBookPDFs"))||[]}function K(e){localStorage.setItem("trocaBookPDFs",JSON.stringify(e))}function X(){return JSON.parse(localStorage.getItem("trocaBookUsuarios"))||[]}function uo(e){localStorage.setItem("trocaBookUsuarios",JSON.stringify(e))}function P(){return JSON.parse(localStorage.getItem("trocaBookClubes"))||[]}function F(e){localStorage.setItem("trocaBookClubes",JSON.stringify(e))}function H(){return JSON.parse(localStorage.getItem("trocaBookDiscussoes"))||[]}function W(e){localStorage.setItem("trocaBookDiscussoes",JSON.stringify(e))}function mo(){return JSON.parse(localStorage.getItem("trocaBookPontosDeTroca"))||[]}function Y(){return JSON.parse(localStorage.getItem("trocaBookNotificacoes"))||[]}function to(e){localStorage.setItem("trocaBookNotificacoes",JSON.stringify(e))}function u(){return JSON.parse(localStorage.getItem("trocaBookUsuarioLogado"))||null}function s(e){return e?String(e).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;"):""}function l(e){const o=document.getElementById("toast");o.innerHTML=e,o.classList.add("show"),window.toastTimeout&&clearTimeout(window.toastTimeout),window.toastTimeout=setTimeout(()=>{o.classList.remove("show")},3600)}function f(e){d();const o=document.getElementById(e);o&&o.classList.add("active")}function d(){document.querySelectorAll(".modal").forEach(e=>{e.classList.remove("active")})}function m(){d(),f("modalLogin")}function po(){d(),f("modalCadastro")}function go(){if(!u()){m(),l("Faça login para publicar livros no catálogo.");return}f("modalCadastroLivro")}document.addEventListener("click",function(e){e.target.classList.contains("modal")&&d()});function vo(){document.getElementById("notificationsDropdown").classList.toggle("show"),k()}function k(){const e=Y(),o=document.getElementById("notificationsList"),a=document.getElementById("notificationCount"),t=e.filter(r=>!r.lida).length;if(a&&(a.textContent=t,a.style.display=t>0?"flex":"none"),e.length===0){o.innerHTML='<p style="font-size: 12px; color: var(--texto-muted); text-align: center; padding: 10px;">Nenhuma notificação recente.</p>';return}o.innerHTML=e.map(r=>`
        <div class="notification-item ${r.lida?"":"unread"}">
            ${s(r.texto)}
            <small>${s(r.tempo)}</small>
        </div>
    `).join("")}function bo(){let e=Y();e=e.map(o=>({...o,lida:!0})),to(e),k(),l("Notificações marcadas como lidas.")}function fo(e){const o=document.getElementById("btnClearHeaderSearch");o&&(o.style.display=e.trim().length>0?"flex":"none");const a=document.getElementById("buscaTitulo");a&&(a.value=e),A()}function ho(){document.getElementById("headerGlobalSearch").value="",document.getElementById("btnClearHeaderSearch").style.display="none",document.getElementById("buscaTitulo").value="",A()}function yo(){const e=document.getElementById("heroSearchInput").value.trim(),o=document.getElementById("heroLocationSelect").value;document.getElementById("buscaTitulo").value=e,document.getElementById("buscaLocal").value=o,document.getElementById("catalogo").scrollIntoView({behavior:"smooth"}),A()}function C(){const e=u(),o=document.getElementById("userHeaderArea"),a=document.getElementById("userBanner");if(e){const t=e.nome.split(" ")[0],r=e.nome.charAt(0).toUpperCase();if(o.innerHTML=`
            <div class="user-dropdown">
                <button class="user-pill" onclick="toggleUserDropdown()">
                    <div class="user-avatar-sm">${r}</div>
                    <span>${s(t)}</span>
                    <small>▼</small>
                </button>
                <div id="userMenuDropdown" class="user-menu-dropdown">
                    <button class="dropdown-item" onclick="abrirModalMeusLivros()">
                        Meus Livros Anunciados
                    </button>
                    <button class="dropdown-item" onclick="abrirModalMeusEmprestimos()">
                        Meus Empréstimos Digitais
                    </button>
                    <button class="dropdown-item" onclick="abrirModalMensagens()">
                        Minhas Mensagens
                    </button>
                    <button class="dropdown-item" onclick="abrirModal('modalPontosAjuda')">
                        Meus Pontos (${V()} pts)
                    </button>
                    <div class="dropdown-divider"></div>
                    <button class="dropdown-item" style="color: var(--vermelho-txt);" onclick="logout()">
                        Sair da Conta
                    </button>
                </div>
            </div>
        `,a){a.style.display="flex",document.getElementById("bannerAvatar").textContent=r,document.getElementById("bannerUserName").textContent=t,document.getElementById("bannerUserPoints").textContent=V();const i=g().filter(c=>c.usuarioId===e.id),n=E().filter(c=>c.emprestadoPara===e.id);document.getElementById("userMyBooksCount").textContent=i.length,document.getElementById("userMyLoansCount").textContent=n.length}}else o.innerHTML=`
            <button id="btnLogin" class="btn-menu" onclick="abrirLogin()">
                Entrar na Conta
            </button>
        `,a&&(a.style.display="none");no(),Z(),k()}function Co(){const e=document.getElementById("userMenuDropdown");e&&e.classList.toggle("show")}document.addEventListener("click",function(e){if(!e.target.closest(".user-dropdown")){const o=document.getElementById("userMenuDropdown");o&&o.classList.remove("show")}if(!e.target.closest(".notifications-wrapper")){const o=document.getElementById("notificationsDropdown");o&&o.classList.remove("show")}});document.getElementById("formLogin").addEventListener("submit",function(e){e.preventDefault();const o=document.getElementById("loginEmail").value.trim(),a=document.getElementById("loginSenha").value,r=X().find(i=>i.email===o&&i.senha===a);if(!r){l("E-mail ou senha incorretos. Tente novamente.");return}localStorage.setItem("trocaBookUsuarioLogado",JSON.stringify(r)),d(),C(),p(5,"Login Diário"),l(`Bem-vindo(a) de volta, ${r.nome}!`)});function xo(){const e={id:100,nome:"Yasmin Silva (Visitante)",email:"yasmin@trocabook.com",cidade:"São Paulo - SP",pontos:220};localStorage.setItem("trocaBookUsuarioLogado",JSON.stringify(e)),d(),C(),l("Conectado como Visitante de Demonstração!")}document.getElementById("formCadastro").addEventListener("submit",function(e){e.preventDefault();const o=document.getElementById("cadNome").value.trim(),a=document.getElementById("cadEmail").value.trim(),t=document.getElementById("cadCidade").value.trim()||"São Paulo - SP",r=document.getElementById("cadSenha").value,i=X();if(i.some(c=>c.email===a)){l("Esse e-mail já está cadastrado no sistema.");return}const n={id:Date.now(),nome:o,email:a,cidade:t,senha:r,pontos:150};i.push(n),uo(i),localStorage.setItem("trocaBookUsuarioLogado",JSON.stringify(n)),d(),C(),p(150,"Criação de Conta"),l(`Conta criada com sucesso! Bem-vindo(a), ${o}! (+150 pts)`),this.reset()});function Lo(){localStorage.removeItem("trocaBookUsuarioLogado"),C(),l("Você saiu da sua conta. Volte sempre!")}let w="todos",x="";function M(e=null){const o=document.getElementById("listaLivros"),a=document.getElementById("catalogoTotalText"),t=document.getElementById("badgeFiltroAtivo");let r=e||g();if(w!=="todos"&&(r=r.filter(i=>i.tipo===w)),x&&(r=r.filter(i=>i.genero&&i.genero.toLowerCase().includes(x.toLowerCase())||i.categoria&&i.categoria.toLowerCase().includes(x.toLowerCase()))),a&&(a.innerHTML=`Exibindo <strong>${r.length}</strong> livro(s) disponível(is)`),t&&(w!=="todos"||x?(t.style.display="inline-block",t.textContent=`Filtro: ${w!=="todos"?w:""} ${x?"("+x+")":""}`):t.style.display="none"),r.length===0){o.innerHTML=`
            <div class="empty-state" style="grid-column: 1 / -1; padding: 60px 20px; text-align: center; background: var(--card-soft); border-radius: 20px;">
                <h3 style="font-size: 22px; color: var(--roxo-dark);">Nenhum livro encontrado</h3>
                <p style="color: var(--texto-secundario); margin-top: 4px;">Tente buscar com outros termos ou selecione uma categoria diferente.</p>
                <button class="btn-primary btn-sm" onclick="limparFiltrosCatalogo()" style="margin-top: 18px;">
                    Ver Todos os Livros
                </button>
            </div>
        `;return}o.innerHTML=r.map(i=>{let n="tag-troca";i.tipo==="Venda"&&(n="tag-venda"),i.tipo==="Doação"&&(n="tag-doacao");let c="";i.tipo==="Venda"?c=`<span class="book-price-tag">R$ ${Number(i.preco||0).toFixed(2).replace(".",",")}</span>`:i.tipo==="Troca"?c='<span class="book-price-tag" style="color: var(--roxo);">Para Troca</span>':c='<span class="book-price-tag" style="color: var(--amarelo-txt);">Gratuito</span>';const v=i.imagem||"https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600";return`
            <article class="book-card-pro" onclick="abrirDetalhesLivro(${i.id})">
                <div class="book-cover-pro">
                    <img src="${v}" alt="Capa de ${i.titulo}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600'">
                    <div class="book-floating-badge">
                        <span class="tag ${n}">${s(i.tipo)}</span>
                    </div>
                </div>

                <div class="book-info-row">
                    <span class="book-genre-badge">${s(i.genero||"Geral")}</span>
                    <span class="book-rating-mini">★ ${i.avaliacao||"4.8"}</span>
                </div>

                <h3>${s(i.titulo)}</h3>
                <p class="book-author-pro">por ${s(i.autor)}</p>

                <div class="book-location-pro">
                    ${s(i.local||"Brasil")}
                </div>

                <div class="book-bottom-bar">
                    ${c}
                    <button class="btn-primary btn-sm" onclick="event.stopPropagation(); abrirDetalhesLivro(${i.id})">
                        Ver Detalhes
                    </button>
                </div>
            </article>
        `}).join("")}function A(){const e=(document.getElementById("buscaTitulo")?document.getElementById("buscaTitulo").value:"").toLowerCase().trim(),o=(document.getElementById("buscaAutor")?document.getElementById("buscaAutor").value:"").toLowerCase().trim(),a=(document.getElementById("buscaLocal")?document.getElementById("buscaLocal").value:"").toLowerCase().trim(),t=document.getElementById("filtroGenero")?document.getElementById("filtroGenero").value:"",i=g().filter(n=>{const c=n.titulo.toLowerCase().includes(e),v=n.autor.toLowerCase().includes(o),h=!a||n.local&&n.local.toLowerCase().includes(a),y=!t||n.genero===t||n.categoria&&n.categoria===t;return c&&v&&h&&y});M(i)}function Eo(e,o){w=e,document.querySelectorAll(".catalog-tab-btn").forEach(a=>a.classList.remove("active")),o&&o.classList.add("active"),A()}function Bo(e,o){x=e,document.querySelectorAll(".categories-scroll .cat-pill").forEach(a=>a.classList.remove("active")),o&&o.classList.add("active"),A()}function Io(){document.getElementById("buscaTitulo")&&(document.getElementById("buscaTitulo").value=""),document.getElementById("buscaAutor")&&(document.getElementById("buscaAutor").value=""),document.getElementById("buscaLocal")&&(document.getElementById("buscaLocal").value=""),document.getElementById("filtroGenero")&&(document.getElementById("filtroGenero").value=""),document.getElementById("headerGlobalSearch")&&(document.getElementById("headerGlobalSearch").value=""),document.getElementById("heroSearchInput")&&(document.getElementById("heroSearchInput").value=""),w="todos",x="",document.querySelectorAll(".catalog-tab-btn").forEach(e=>e.classList.remove("active")),document.querySelector(".catalog-tab-btn[data-tab='todos']")?.classList.add("active"),document.querySelectorAll(".categories-scroll .cat-pill").forEach(e=>e.classList.remove("active")),document.querySelector(".categories-scroll .cat-pill")?.classList.add("active"),M(),l("Filtros redefinidos!")}function wo(e){let o=g();e==="menorPreco"?o.sort((a,t)=>(a.preco||0)-(t.preco||0)):e==="maiorPreco"?o.sort((a,t)=>(t.preco||0)-(a.preco||0)):e==="titulo"?o.sort((a,t)=>a.titulo.localeCompare(t.titulo)):o.sort((a,t)=>t.id-a.id),M(o)}function ro(){const e=document.getElementById("livroTipo").value,o=document.getElementById("campoPrecoWrapper");e==="Venda"?(o.style.display="block",document.getElementById("livroPreco").setAttribute("required","required")):(o.style.display="none",document.getElementById("livroPreco").removeAttribute("required"))}function io(e){const o=g().find(c=>c.id===e);if(!o)return;const a=u(),t=a&&o.usuarioId===a.id;let r="";o.tipo==="Venda"?r=`R$ ${Number(o.preco||0).toFixed(2).replace(".",",")}`:o.tipo==="Troca"?r="Disponível para Troca":r="Doação Gratuita";const i=o.imagem||"https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600",n=document.getElementById("modalDetalhesConteudo");n.innerHTML=`
        <div class="book-details-layout-pro">
            <div class="book-details-cover-pro">
                <img src="${i}" alt="Capa" onerror="this.src='https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600'">
            </div>

            <div class="book-details-info-pro">
                <div style="display: flex; gap: 8px; align-items: center;">
                    <span class="tag ${o.tipo==="Venda"?"tag-venda":o.tipo==="Doação"?"tag-doacao":"tag-troca"}">${o.tipo}</span>
                    <span class="book-genre-badge">${o.genero||"Geral"}</span>
                    <span class="book-rating-mini">★ ${o.avaliacao||"4.8"}</span>
                </div>

                <h2 style="font-size: 26px; color: var(--roxo-dark); margin: 4px 0;">${s(o.titulo)}</h2>
                <p style="color: var(--roxo); font-weight: 700; font-size: 15px;">por ${s(o.autor)}</p>
                <div class="book-details-price-pro">${r}</div>

                <div class="book-details-box-pro">
                    <strong>Localização para Retirada:</strong> ${s(o.local||"Brasil")}<br>
                    <strong>Anunciado por:</strong> ${s(o.usuarioNome||"Membro Verificado")}<br>
                    <strong>Reputação do Leitor:</strong> 5.0 (12 trocas bem-sucedidas)
                </div>

                <div>
                    <label style="font-weight: 700; color: var(--roxo-dark); font-size: 13px;">Sobre o Exemplar:</label>
                    <p style="color: var(--texto-secundario); font-size: 14px; margin-top: 4px; line-height: 1.6;">
                        ${s(o.descricao||"Exemplar em excelente estado disponível na comunidade.")}
                    </p>
                </div>

                <div class="book-details-actions-pro">
                    ${t?`
                        <button class="btn-secondary" style="color: var(--vermelho-txt); border-color: #fca5a5;" onclick="excluirMeuLivro(${o.id})">
                            Excluir Meu Anúncio
                        </button>
                    `:`
                        ${o.tipo==="Troca"?`
                            <button class="btn-primary" onclick="abrirModalPropostaTroca(${o.id})">
                                Propor Troca de Livro
                            </button>
                        `:o.tipo==="Venda"?`
                            <button class="btn-primary" onclick="solicitarCompra(${o.id})">
                                Comprar por ${r}
                            </button>
                        `:`
                            <button class="btn-primary" onclick="solicitarDoacao(${o.id})">
                                Solicitar Doação Gratuita
                            </button>
                        `}

                        <button class="btn-secondary" onclick="iniciarChatComLeitor('${s(o.usuarioNome||"Mariana Costa")}', '${s(o.titulo)}')">
                            Chat com o Anunciante
                        </button>
                    `}
                    <button class="btn-secondary" onclick="centralizarLivroNoMapa(${o.lat||-23.55}, ${o.lng||-46.63})">
                        Localizar no Mapa
                    </button>
                </div>
            </div>
        </div>
    `,f("modalDetalhesLivro")}function So(e){const o=g().find(a=>a.titulo.toLowerCase()===e.toLowerCase());o&&io(o.id)}function Po(e){if(!u()){m(),l("Entre na sua conta para enviar propostas de troca.");return}const a=g().find(t=>t.id===e);a&&(document.getElementById("propostaLivroAlvo").textContent=`Você está propondo uma troca por: "${a.titulo}" de ${a.autor}.`,f("modalPropostaTroca"))}function Mo(e){e.preventDefault();const o=document.getElementById("propostaLivroOferecido").value.trim();d(),p(15,"Proposta de Troca"),l(`Proposta enviada! Você ofereceu <strong>"${o}"</strong> em troca. (+15 pts)`),document.getElementById("formPropostaTroca").reset()}function Ao(e){if(!u()){m();return}const a=g().find(t=>t.id===e);d(),p(15,"Compra Segura"),l(`Pedido de compra gerado para <strong>"${a.titulo}"</strong>! O anunciante entrará em contato. (+15 pts)`)}function To(e){if(!u()){m();return}const a=g().find(t=>t.id===e);d(),p(15,"Solicitação de Doação"),l(`Pedido de doação registrado para <strong>"${a.titulo}"</strong>! (+15 pts)`)}function Do(e,o){const a=u();if(!a){m(),l("Faça login para conversar com os membros.");return}document.getElementById("chatRecipientName").textContent=e,document.getElementById("chatRecipientAvatar").textContent=e.charAt(0).toUpperCase();const t=document.getElementById("chatMessagesBody");t.innerHTML=`
        <div class="chat-bubble received">
            <strong>${e}</strong>
            <p>Olá, ${a.nome.split(" ")[0]}! Vi seu interesse em "${o}". O exemplar está disponível e posso entregar nesta semana! Como prefere combinar?</p>
            <small>Hoje às 10:30</small>
        </div>
    `,f("modalMensagens")}function $o(){if(!u()){m();return}f("modalMensagens")}function ko(e){e.preventDefault();const o=document.getElementById("chatInputField"),a=o.value.trim();if(!a)return;const t=document.getElementById("chatMessagesBody");t.innerHTML+=`
        <div class="chat-bubble sent">
            <strong>Você</strong>
            <p>${s(a)}</p>
            <small>Agora</small>
        </div>
    `,o.value="",t.scrollTop=t.scrollHeight,setTimeout(()=>{t.innerHTML+=`
            <div class="chat-bubble received">
                <strong>Anunciante</strong>
                <p>Combinado! Perfeito, podemos nos encontrar no ponto indicado. Até breve!</p>
                <small>Agora mesmo</small>
            </div>
        `,t.scrollTop=t.scrollHeight},1200)}function No(e){if(!confirm("Tem certeza que deseja remover este livro do catálogo?"))return;let o=g();o=o.filter(a=>a.id!==e),ao(o),d(),M(),C(),U(),l("Livro removido do catálogo com sucesso.")}document.getElementById("formLivro").addEventListener("submit",function(e){e.preventDefault();const o=u();if(!o){d(),m(),l("Faça login para cadastrar um livro.");return}const a=document.getElementById("livroTitulo").value.trim(),t=document.getElementById("livroAutor").value.trim(),r=document.getElementById("livroGenero").value,i=document.getElementById("livroTipo").value,n=document.getElementById("livroPreco").value,c=document.getElementById("livroLocal").value.trim(),v=document.getElementById("livroDescricao").value.trim(),h=document.getElementById("livroImagemURL")?document.getElementById("livroImagemURL").value.trim():"",y=document.getElementById("livroImagem").files[0],B=-23.5505+(Math.random()-.5)*.12,S=-46.6333+(Math.random()-.5)*.12,_=function(N=""){const O=g(),lo={id:Date.now(),titulo:a,autor:t,genero:r,categoria:r,tipo:i,preco:i==="Venda"?Number(n||0):0,local:c,lat:B,lng:S,descricao:v,imagem:N||h||"https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600",avaliacao:5,usuarioId:o.id,usuarioNome:o.nome,dataCadastro:new Date().toISOString().split("T")[0]};O.unshift(lo),ao(O),M(),C(),U(),p(30,"Publicação de Livro"),d(),l(`<strong>"${a}"</strong> foi publicado com sucesso no catálogo! (+30 pts)`),document.getElementById("formLivro").reset(),ro()};if(y){const N=new FileReader;N.onload=function(O){_(O.target.result)},N.readAsDataURL(y)}else _(h)});function j(){return JSON.parse(localStorage.getItem("trocaBookClubesMembros"))||[]}function Q(e){localStorage.setItem("trocaBookClubesMembros",JSON.stringify(e))}function R(){const e=document.getElementById("listaClubes"),o=P(),a=j();e.innerHTML=o.map(t=>{const r=a.includes(t.id);return`
            <article class="club-card-pro ${t.destaque?"destaque":""}">
                <div class="club-top-bar">
                    <span class="club-avatar-icon">CLUBE</span>
                    <span class="club-status-badge ${t.status==="ABERTO"?"aberto":""}">${t.status}</span>
                </div>

                <h3>${s(t.nome)}</h3>
                <p>${s(t.descricao)}</p>

                <div class="club-schedule-box">
                    <strong>${t.membros} leitores participando</strong><br>
                    ${s(t.encontro)}<br>
                    ${t.leituraAtual?`<em>Lendo: ${s(t.leituraAtual)}</em>`:""}
                </div>

                <div style="display: flex; gap: 8px; margin-top: auto;">
                    <button class="btn-primary full btn-sm" onclick="abrirSalaClube(${t.id})">
                        Acessar Sala do Clube ➔
                    </button>
                    <button class="${r?"btn-secondary":"btn-ghost"} btn-sm" onclick="alternarClube(${t.id})">
                        ${r?"Membro":"Participar"}
                    </button>
                </div>
            </article>
        `}).join("")}function so(e){const o=P().find(r=>r.id===e);if(!o)return;const a=document.getElementById("modalSalaClubeConteudo"),t=(o.mensagensChat||[]).map(r=>`
        <div class="club-chat-msg">
            <strong>${s(r.autor)} • <span style="font-weight: 400; color: var(--texto-muted);">${s(r.tempo)}</span></strong>
            <p>${s(r.texto)}</p>
        </div>
    `).join("");a.innerHTML=`
        <div class="club-room-header">
            <span class="tag tag-troca">Sala Virtual do Clube</span>
            <h2 style="font-size: 26px; color: var(--roxo-dark); margin: 6px 0 4px;">${s(o.nome)}</h2>
            <p style="color: var(--texto-secundario); font-size: 14px;">${s(o.descricao)}</p>
        </div>

        <div class="club-room-grid">
            <div class="club-room-section">
                <h4 style="font-size: 16px; color: var(--roxo-dark); margin-bottom: 8px;">📖 Leitura Atual do Clube</h4>
                <div style="background: white; border: 1.5px solid var(--borda-fina); border-radius: 12px; padding: 14px; margin-bottom: 14px;">
                    <strong style="color: var(--roxo); font-size: 15px;">${s(o.leituraAtual||"Em votação")}</strong>
                    <p style="font-size: 12.5px; color: var(--texto-secundario); margin-top: 4px;">${s(o.progressoLeitura||"Progresso: Metade concluída")}</p>
                </div>

                <h4 style="font-size: 15px; color: var(--roxo-dark); margin-bottom: 6px;">📅 Próximo Encontro</h4>
                <p style="font-size: 13px; color: var(--texto-secundario); margin-bottom: 14px;">${s(o.proximoEncontro||o.encontro)}</p>

                <h4 style="font-size: 15px; color: var(--roxo-dark); margin-bottom: 6px;">🗳️ Votação da Próxima Leitura</h4>
                <div style="background: var(--roxo-soft); border-radius: 10px; padding: 10px; font-size: 13px; margin-bottom: 14px;">
                    <span>Votação ativa: <strong>${s(o.votacaoAberta||"Obras do próximo mês")}</strong></span>
                    <button class="btn-secondary btn-sm full" style="margin-top: 8px;" onclick="votarProximoLivro(${o.id})">
                        Votar no Meu Favorito (+10 pts)
                    </button>
                </div>

                <h4 style="font-size: 15px; color: var(--roxo-dark); margin-bottom: 6px;">👥 Leitores Nesta Sala</h4>
                <div class="club-members-avatars">
                    <span class="member-avatar-chip">Mariana Costa</span>
                    <span class="member-avatar-chip">Lucas Andrade</span>
                    <span class="member-avatar-chip">Beatriz Nogueira</span>
                    <span class="member-avatar-chip">+${o.membros-3} outros</span>
                </div>
            </div>

            <div class="club-room-section">
                <h4 style="font-size: 16px; color: var(--roxo-dark);">💬 Chat & Debate do Clube</h4>
                <div class="club-chat-history" id="clubRoomChatHistory">
                    ${t||'<p style="font-size: 12px; color: var(--texto-muted); text-align: center; padding: 20px;">Nenhuma mensagem ainda. Comece a conversa!</p>'}
                </div>

                <form onsubmit="enviarMensagemSalaClube(${o.id}, event)" style="display: flex; gap: 8px;">
                    <input type="text" id="clubRoomInput" placeholder="Envie sua mensagem para o clube..." required style="padding: 9px 12px; font-size: 13px;">
                    <button type="submit" class="btn-primary btn-sm">Enviar</button>
                </form>
            </div>
        </div>
    `,f("modalSalaClube")}function Oo(e,o){o.preventDefault();const a=u();if(!a){m(),l("Faça login para interagir no chat do clube.");return}const r=document.getElementById("clubRoomInput").value.trim();if(!r)return;let i=P();const n=i.find(c=>c.id===e);n&&(n.mensagensChat||(n.mensagensChat=[]),n.mensagensChat.push({autor:a.nome,texto:r,tempo:"Agora"}),F(i),so(e),p(10,"Mensagem no Clube"),l("Mensagem enviada na sala do clube! (+10 pts)"))}function zo(e){if(!u()){m();return}p(10,"Voto Literário no Clube"),l("Voto registrado com sucesso para a próxima leitura coletiva! (+10 pts)")}function qo(e){if(!u()){m(),l("Faça login para participar dos clubes.");return}let a=j(),t=P();const r=t.find(i=>i.id===e);r&&(a.includes(e)?(a=a.filter(i=>i!==e),r.membros=Math.max(1,r.membros-1),Q(a),F(t),R(),l(`Você saiu do clube "${r.nome}".`)):(a.push(e),r.membros+=1,Q(a),F(t),R(),p(20,"Ingresso em Clube"),l(`Bem-vindo(a) ao clube <strong>"${r.nome}"</strong>! (+20 pts)`)))}document.getElementById("formNovoClube").addEventListener("submit",function(e){if(e.preventDefault(),!u()){d(),m(),l("Faça login para criar um clube.");return}const a=document.getElementById("clubeNome").value.trim(),t=document.getElementById("clubeDescricao").value.trim(),r=document.getElementById("clubeEncontro").value.trim()||"A combinar com os membros",i=P(),n={id:Date.now(),nome:a,descricao:t,encontro:r,membros:1,status:"ABERTO",destaque:!1,leituraAtual:"Primeira leitura a definir em votação",mensagensChat:[]};i.unshift(n),F(i);let c=j();c.push(n.id),Q(c),R(),p(40,"Criação de Clube"),d(),l(`Clube <strong>"${a}"</strong> criado com sucesso! (+40 pts)`),this.reset()});function J(){const e=document.getElementById("listaDiscussoes"),o=H();e.innerHTML=o.map(a=>{const t=a.comentarios.map(r=>`
            <div class="comment-item">
                <strong>${s(r.autor)}</strong>
                <small>${s(r.data)}</small>
                <p>${s(r.texto)}</p>
            </div>
        `).join("");return`
            <div class="discussion-box-pro">
                <div class="discussion-user-header">
                    <div class="avatar">${a.autorAvatar||"U"}</div>
                    <div class="discussion-meta">
                        <strong>${s(a.autorNome)}</strong>
                        <small>${s(a.data)}</small>
                    </div>
                </div>

                <div class="discussion-topic-title">
                    ${s(a.tema)}
                </div>

                ${a.detalhe?`<p class="discussion-body-text">${s(a.detalhe)}</p>`:""}

                <div class="discussion-interaction-bar">
                    <button class="btn-like-pill" onclick="curtirDiscussao(${a.id})">
                        Curtir (${a.curtidas})
                    </button>
                    <span style="font-size: 13px; color: var(--texto-secundario);">
                        ${a.comentarios.length} Comentários
                    </span>
                </div>

                <div class="comments-thread">
                    <div class="comments-list-box">
                        ${t}
                    </div>

                    <form class="comment-form-row" onsubmit="enviarComentario(${a.id}, event)">
                        <input type="text" placeholder="Compartilhe sua visão literária..." required id="commentInput_${a.id}">
                        <button type="submit" class="btn-primary btn-sm">Comentar</button>
                    </form>
                </div>
            </div>
        `}).join("")}function Fo(e){const o=H(),a=o.find(t=>t.id===e);a&&(a.curtidas+=1,W(o),J(),p(5,"Interação no Fórum"),l("Curtida registrada com sucesso! (+5 pts)"))}function Ro(e,o){o.preventDefault();const a=u();if(!a){m(),l("Entre na sua conta para comentar.");return}const r=document.getElementById(`commentInput_${e}`).value.trim();if(!r)return;const i=H(),n=i.find(c=>c.id===e);n&&(n.comentarios.push({autor:a.nome,data:"Agora mesmo",texto:r}),W(i),J(),p(10,"Comentário Literário"),l("Comentário publicado no mural! (+10 pts)"))}document.getElementById("formNovaDiscussao").addEventListener("submit",function(e){e.preventDefault();const o=u();if(!o){d(),m(),l("Faça login para iniciar debates.");return}const a=document.getElementById("discTema").value.trim(),t=document.getElementById("discDetalhe").value.trim(),r=H();r.unshift({id:Date.now(),autorNome:o.nome,autorAvatar:o.nome.charAt(0).toUpperCase(),data:"Agora mesmo",tema:a,detalhe:t,curtidas:1,comentarios:[]}),W(r),J(),p(15,"Novo Debate"),d(),l("Novo debate publicado no mural com sucesso! (+15 pts)"),this.reset()});let D="todos";function T(e=null){const o=document.getElementById("listaPDFs");let a=e||E();if(D==="Livro"&&(a=a.filter(r=>r.tipo==="Livro")),D==="Mangá"&&(a=a.filter(r=>r.tipo==="Mangá")),D==="Conto"&&(a=a.filter(r=>r.tipo==="Conto")),D==="disponivel"&&(a=a.filter(r=>r.disponivel!==!1)),a.length===0){o.innerHTML=`
            <div class="empty-state" style="grid-column: 1 / -1; padding: 40px; text-align: center; background: var(--card-soft); border-radius: 18px;">
                <h4>Nenhum arquivo digital encontrado</h4>
                <p style="font-size: 13px; color: var(--texto-secundario);">Tente limpar os filtros digitais.</p>
            </div>
        `;return}const t=u();o.innerHTML=a.map(r=>{const i=r.disponivel!==!1,n=t&&r.emprestadoPara===t.id;return`
            <article class="pdf-card-pro">
                <div class="pdf-cover-thumb">
                    <img src="${r.imagem||"https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600"}" alt="Capa" onerror="this.src='https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600'">
                </div>

                <div class="book-info-row">
                    <span class="book-genre-badge">${s(r.tipo)}</span>
                    <span style="font-size: 11px; color: var(--texto-muted);">${s(r.genero||"Domínio Público")}</span>
                </div>

                <h3 style="font-size: 18px; color: var(--roxo-dark); margin: 6px 0 2px;">${s(r.titulo)}</h3>
                <p style="color: var(--roxo); font-size: 13px; font-weight: 600; margin-bottom: 8px;">por ${s(r.autor)}</p>

                <div class="pdf-status-row">
                    ${i?'<span style="color: var(--verde-txt);">Disponível para empréstimo</span>':n?'<span style="color: var(--roxo);">Emprestado para você</span>':'<span style="color: var(--vermelho-txt);">Emprestado no momento</span>'}
                </div>

                <p style="font-size: 13px; color: var(--texto-secundario); margin-bottom: 12px; line-height: 1.45;">
                    ${s(r.descricao||"Obra digital disponível para leitura comunitária.")}
                </p>

                <div class="pdf-actions-row">
                    ${i?`
                        <button class="btn-primary btn-sm full" onclick="emprestarPDF(${r.id})">
                            Pegar Emprestado
                        </button>
                    `:n?`
                        <button class="btn-secondary btn-sm full" onclick="devolverPDF(${r.id})">
                            Devolver Obra
                        </button>
                    `:`
                        <button class="btn-secondary btn-sm full" disabled style="opacity: 0.5;">
                            Emprestado
                        </button>
                    `}

                    <button class="btn-secondary btn-sm" onclick="abrirLeitorDigital(${r.id})">
                        Ler na Tela
                    </button>
                </div>
            </article>
        `}).join("")}function Vo(e,o){D=e,document.querySelectorAll(".digital-chips .chip-pro").forEach(a=>a.classList.remove("active")),o&&o.classList.add("active"),T()}function Ho(){const e=document.getElementById("buscaPDF").value.toLowerCase().trim(),a=E().filter(t=>t.titulo.toLowerCase().includes(e)||t.autor.toLowerCase().includes(e)||t.genero&&t.genero.toLowerCase().includes(e));T(a)}function jo(e){const o=u();if(!o){m(),l("Faça login para solicitar empréstimos digitais.");return}const a=E(),t=a.find(r=>r.id===e);t&&(t.disponivel=!1,t.emprestadoPara=o.id,K(a),T(),C(),p(15,"Empréstimo Digital"),l(`<strong>"${t.titulo}"</strong> foi emprestado para você por 14 dias! (+15 pts)`))}function Jo(e){const o=E(),a=o.find(t=>t.id===e);a&&(a.disponivel=!0,a.emprestadoPara=null,K(o),T(),C(),p(10,"Devolução Digital"),l(`Obrigado por devolver <strong>"${a.titulo}"</strong> para o acervo! (+10 pts)`))}function Uo(e){const o=E().find(t=>t.id===e);if(!o)return;document.getElementById("readerBookTitle").textContent=o.titulo,document.getElementById("readerBookAuthor").textContent=`por ${o.autor}`;const a=document.getElementById("readerBody");o.conteudoTexto?a.innerHTML=`
            <div style="white-space: pre-line; line-height: 1.85;">
                ${s(o.conteudoTexto)}
            </div>
        `:o.arquivo?a.innerHTML=`
            <iframe src="${o.arquivo}" style="width: 100%; height: 100%; border: none;"></iframe>
        `:a.innerHTML=`
            <p>Arquivo disponível para leitura e download pela comunidade.</p>
        `,f("modalLeitorDigital"),p(10,"Sessão de Leitura Digital")}let G=17;function Go(e){G=Math.max(13,Math.min(28,G+e*2)),document.getElementById("readerBody").style.fontSize=`${G}px`}let z=0;function Qo(){const e=document.getElementById("readerBody");z=(z+1)%3,e.classList.remove("reader-sepia","reader-dark"),z===1&&e.classList.add("reader-sepia"),z===2&&e.classList.add("reader-dark")}document.getElementById("formPDF").addEventListener("submit",function(e){if(e.preventDefault(),!u()){d(),m(),l("Faça login para adicionar e-books.");return}const a=document.getElementById("pdfTitulo").value.trim(),t=document.getElementById("pdfAutor").value.trim(),r=document.getElementById("pdfTipo").value,i=document.getElementById("pdfGenero").value.trim()||"Geral",n=document.getElementById("pdfImagemURL")?document.getElementById("pdfImagemURL").value.trim():"",c=document.getElementById("pdfDescricao").value.trim(),v=document.getElementById("pdfArquivo").files[0];if(!v){l("Selecione um arquivo PDF ou TXT.");return}const h=new FileReader;h.onload=function(y){const B=E(),S={id:Date.now(),titulo:a,autor:t,tipo:r,genero:i,imagem:n||"https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600",descricao:c,disponivel:!0,emprestadoPara:null,arquivo:y.target.result,conteudoTexto:v.type.includes("text")?y.target.result:""};B.unshift(S),K(B),T(),p(25,"Publicação de E-book"),d(),l(`<strong>"${a}"</strong> adicionado ao acervo digital! (+25 pts)`),document.getElementById("formPDF").reset()},v.type.includes("text")?h.readAsText(v):h.readAsDataURL(v)});let b=null,q=[],$="all";function Ko(){!document.getElementById("mapaLeaflet")||typeof L>"u"||(b&&b.remove(),b=L.map("mapaLeaflet",{scrollWheelZoom:!1}).setView([-23.5505,-46.6333],12),L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{attribution:"&copy; OpenStreetMap contributors"}).addTo(b),U())}function oo(e){let o="#6929d6",a="T";return e==="Venda"?(o="#059669",a="$"):e==="Doação"?(o="#d97706",a="D"):e==="Ponto"&&(o="#2563eb",a="P"),L.divIcon({className:"custom-map-pin",html:`
            <div style="
                background: ${o};
                width: 34px;
                height: 34px;
                border-radius: 50% 50% 50% 0;
                transform: rotate(-45deg);
                display: flex;
                align-items: center;
                justify-content: center;
                border: 2.5px solid white;
                box-shadow: 0 6px 14px rgba(0,0,0,0.3);
            ">
                <span style="transform: rotate(45deg); font-size: 14px; font-weight: 800; color: white;">${a}</span>
            </div>
        `,iconSize:[34,34],iconAnchor:[17,34],popupAnchor:[0,-34]})}function U(){if(!b)return;q.forEach(a=>b.removeLayer(a)),q=[];const e=g(),o=mo();e.forEach(a=>{if(!a.lat||!a.lng||$!=="all"&&a.tipo!==$)return;const t=oo(a.tipo),r=L.marker([a.lat,a.lng],{icon:t}).addTo(b),i=`
            <div style="max-width: 200px; padding: 4px;">
                <span class="tag ${a.tipo==="Venda"?"tag-venda":a.tipo==="Doação"?"tag-doacao":"tag-troca"}">${a.tipo}</span>
                <h4 style="margin: 6px 0 2px; font-size: 15px; color: #1f0f3d;">${s(a.titulo)}</h4>
                <p style="font-size: 12px; color: var(--texto-secundario);">por ${s(a.autor)}</p>
                <p style="font-size: 11px; color: var(--texto-muted); margin-bottom: 8px;">${s(a.local)}</p>
                <button class="btn-primary btn-sm full" onclick="abrirDetalhesLivro(${a.id})">
                    Ver Livro
                </button>
            </div>
        `;r.bindPopup(i),q.push(r)}),($==="all"||$==="Ponto")&&o.forEach(a=>{const t=oo("Ponto"),r=L.marker([a.lat,a.lng],{icon:t}).addTo(b),i=`
                <div style="max-width: 220px; padding: 4px;">
                    <span class="tag" style="background: var(--azul-bg); color: var(--azul-txt);">PONTO FIXO</span>
                    <h4 style="margin: 6px 0 2px; font-size: 15px; color: #1f0f3d;">${s(a.nome)}</h4>
                    <p style="font-size: 11.5px; color: var(--texto-secundario); margin-bottom: 4px;">${s(a.descricao)}</p>
                    <p style="font-size: 11px; color: var(--texto-muted);">${s(a.local)}</p>
                </div>
            `;r.bindPopup(i),q.push(r)})}function Xo(e,o){$=e,document.querySelectorAll(".map-filters-strip button").forEach(a=>a.classList.remove("active")),o&&o.classList.add("active"),U()}function Wo(){navigator.geolocation&&b?navigator.geolocation.getCurrentPosition(e=>{const o=e.coords.latitude,a=e.coords.longitude;b.setView([o,a],14);const t=L.divIcon({className:"user-map-pin",html:'<div style="background: #2563eb; width: 22px; height: 22px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 14px rgba(37,99,235,0.8);"></div>',iconSize:[22,22],iconAnchor:[11,11]});L.marker([o,a],{icon:t}).addTo(b).bindPopup("<strong>Sua Localização Atual</strong>").openPopup(),l("Mapa centralizado na sua localização!")},()=>{l("Não foi possível obter o sinal GPS.")}):l("Geolocalização indisponível.")}function Yo(e,o){d(),document.getElementById("mapa").scrollIntoView({behavior:"smooth"}),b&&setTimeout(()=>{b.setView([e,o],15)},500)}function V(){return Number(localStorage.getItem("trocaBookPontos")||180)}function p(e,o=""){let a=V()+e;localStorage.setItem("trocaBookPontos",a),Z();const t=document.getElementById("bannerUserPoints");if(t&&(t.textContent=a),o){let r=Y();r.unshift({id:Date.now(),texto:`Você ganhou +${e} pontos por: ${o}!`,tempo:"Agora",lida:!1}),to(r),k()}}function Z(){const e=V(),o=document.getElementById("userPoints");o&&(o.textContent=e);let a=1,t="Leitor Iniciante",r=0,i=100;e>=1e3?(a=5,t="Mestre Literário",r=1e3,i=2500):e>=500?(a=4,t="Devorador de Livros",r=500,i=1e3):e>=300?(a=3,t="Leitor Entusiasta",r=300,i=500):e>=100&&(a=2,t="Leitor Curioso",r=100,i=300);const n=Math.min(100,Math.max(0,Math.round((e-r)/(i-r)*100))),c=document.getElementById("userLevelBadge"),v=document.getElementById("userLevelName"),h=document.getElementById("userLevelNext"),y=document.getElementById("levelProgressBar"),B=document.getElementById("levelProgressText"),S=document.getElementById("bannerUserBadge");c&&(c.textContent=`Nível ${a}`),v&&(v.textContent=t),h&&(h.textContent=`Faltam ${Math.max(0,i-e)} pts para o Nível ${a+1}`),y&&(y.style.width=`${n}%`),B&&(B.textContent=`${e} / ${i} pontos`),S&&(S.textContent=`Nível ${a} • ${t}`),Zo(e)}function Zo(e){const o=document.getElementById("achievementsList");if(!o)return;const a=[{nome:"Boas-vindas",desc:"Criou sua conta na TrocaBook",desbloqueado:!0},{nome:"Estante Aberta",desc:"Publicou livro no catálogo",desbloqueado:g().length>0},{nome:"Membro de Clube",desc:"Ingressou em um clube de leitura",desbloqueado:j().length>0},{nome:"Voz Ativa",desc:"Participou do mural de discussões",desbloqueado:e>=170},{nome:"Leitor Exemplar",desc:"Acumulou mais de 300 pontos",desbloqueado:e>=300}];o.innerHTML=a.map(t=>`
        <div class="achievement-item-row ${t.desbloqueado?"":"locked"}">
            <div>
                <strong>${t.nome} ${t.desbloqueado?"(Concluído)":"(Bloqueado)"}</strong>
                <small>${t.desc}</small>
            </div>
        </div>
    `).join("")}function _o(){const e=u();if(!e){m();return}const o=g().filter(t=>t.usuarioId===e.id),a=document.getElementById("meusLivrosContainer");o.length===0?a.innerHTML=`
            <div class="empty-state" style="text-align: center; padding: 40px; background: var(--card-soft); border-radius: 16px;">
                <h3>Você ainda não cadastrou livros</h3>
                <p style="color: var(--texto-secundario); font-size: 13px;">Dê nova vida aos livros guardados na estante!</p>
                <button class="btn-primary btn-sm" onclick="abrirModalCadastroLivro()" style="margin-top: 14px;">
                    + Cadastrar Meu Primeiro Livro
                </button>
            </div>
        `:a.innerHTML=o.map(t=>`
            <div class="meu-livro-card-row">
                <div>
                    <h4>${s(t.titulo)}</h4>
                    <p>por ${s(t.autor)} • <span class="tag tag-troca">${t.tipo}</span></p>
                </div>
                <div style="display: flex; gap: 8px;">
                    <button class="btn-secondary btn-sm" onclick="abrirDetalhesLivro(${t.id})">Ver</button>
                    <button class="btn-secondary btn-sm" style="color: var(--vermelho-txt); border-color: #fca5a5;" onclick="excluirMeuLivro(${t.id})">Excluir</button>
                </div>
            </div>
        `).join(""),f("modalMeusLivros")}function oe(){const e=u();if(!e){m();return}const o=E().filter(t=>t.emprestadoPara===e.id),a=document.getElementById("meusEmprestimosContainer");o.length===0?a.innerHTML=`
            <div class="empty-state" style="text-align: center; padding: 40px; background: var(--card-soft); border-radius: 16px;">
                <h3>Nenhum empréstimo ativo no momento</h3>
                <p style="color: var(--texto-secundario); font-size: 13px;">Visite a Biblioteca Digital e pegue clássicos para ler!</p>
                <button class="btn-primary btn-sm" onclick="fecharModais(); document.getElementById('pdfs').scrollIntoView({behavior: 'smooth'});" style="margin-top: 14px;">
                    Explorar Biblioteca Digital
                </button>
            </div>
        `:a.innerHTML=o.map(t=>`
            <div class="meu-livro-card-row">
                <div>
                    <h4>${s(t.titulo)}</h4>
                    <p>por ${s(t.autor)} • ${t.tipo}</p>
                </div>
                <div style="display: flex; gap: 8px;">
                    <button class="btn-primary btn-sm" onclick="abrirLeitorDigital(${t.id})">Ler Agora</button>
                    <button class="btn-secondary btn-sm" onclick="devolverPDF(${t.id}); abrirModalMeusEmprestimos();">Devolver</button>
                </div>
            </div>
        `).join(""),f("modalMeusEmprestimos")}function no(){const e=g(),o=X(),a=P(),t=document.getElementById("statTotalLivros"),r=document.getElementById("statTotalLeitores"),i=document.getElementById("statTotalClubes");t&&(t.textContent=`${e.length}+`),r&&(r.textContent=`${Math.max(o.length*15,1800)}+`),i&&(i.textContent=`${a.length}`)}window.abrirModal=f;window.fecharModais=d;window.abrirLogin=m;window.trocarParaCadastro=po;window.abrirModalCadastroLivro=go;window.entrarComoVisitante=xo;window.logout=Lo;window.toggleUserDropdown=Co;window.toggleNotificacoes=vo;window.limparNotificacoes=bo;window.sincronizarBuscaHeader=fo;window.limparBuscaHeader=ho;window.buscarPeloHero=yo;window.filtrarLivros=A;window.filtrarAbaCatalogo=Eo;window.filtrarCategoriaRapida=Bo;window.limparFiltrosCatalogo=Io;window.ordenarLivros=wo;window.ajustarCampoPreco=ro;window.abrirDetalhesLivro=io;window.abrirDetalhesLivroPorTitulo=So;window.abrirModalPropostaTroca=Po;window.enviarPropostaTroca=Mo;window.solicitarCompra=Ao;window.solicitarDoacao=To;window.iniciarChatComLeitor=Do;window.abrirModalMensagens=$o;window.enviarMensagemChat=ko;window.excluirMeuLivro=No;window.alternarClube=qo;window.abrirSalaClube=so;window.enviarMensagemSalaClube=Oo;window.votarProximoLivro=zo;window.curtirDiscussao=Fo;window.enviarComentario=Ro;window.filtrarTipoPDF=Vo;window.filtrarPDFs=Ho;window.emprestarPDF=jo;window.devolverPDF=Jo;window.abrirLeitorDigital=Uo;window.alterarTamanhoFonteReader=Go;window.alternarTemaReader=Qo;window.filtrarMapa=Xo;window.centralizarMinhaLocalizacao=Wo;window.centralizarLivroNoMapa=Yo;window.abrirModalMeusLivros=_o;window.abrirModalMeusEmprestimos=oe;function eo(){C(),M(),R(),J(),T(),no(),Z(),k(),setTimeout(()=>{Ko()},450),console.log("TrocaBook v2.5.0 carregado com sucesso!")}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",eo):eo();
