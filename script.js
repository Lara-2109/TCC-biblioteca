/* ==========================================================
   TROCABOOK — SISTEMA PRINCIPAL PROFISSIONAL
   Versão 2.5.0 (Sem Emojis, Salas de Clubes & Acervo Máximo com Capas Reais)
========================================================== */

/* ==========================================
   1. BANCO DE DADOS LOCAL EXPANDIDO (28+ LIVROS COM CAPAS REAIS)
========================================== */

const dadosIniciais = {
    livros: [
        {
            id: 1,
            titulo: "Dom Casmurro",
            autor: "Machado de Assis",
            genero: "Romance",
            categoria: "Clássico",
            tipo: "Troca",
            preco: 0,
            local: "São Paulo - SP (Vila Mariana)",
            lat: -23.5895,
            lng: -46.6348,
            descricao: "Edição com notas explicativas e fortuna crítica. Livro em excelente estado de conservação. Aceito trocar por ficção científica ou fantasia.",
            imagem: "https://covers.openlibrary.org/b/isbn/9788594318602-L.jpg",
            avaliacao: 4.8,
            usuarioId: 999,
            usuarioNome: "Mariana Costa",
            dataCadastro: "2026-02-15"
        },
        {
            id: 2,
            titulo: "Harry Potter e a Pedra Filosofal",
            autor: "J.K. Rowling",
            genero: "Fantasia",
            categoria: "Fantasia",
            tipo: "Venda",
            preco: 32.00,
            local: "São Paulo - SP (Pinheiros)",
            lat: -23.5615,
            lng: -46.6872,
            descricao: "Primeiro volume da saga mais famosa do mundo. Capa tradicional brasileira impecável, páginas alvas sem amassos.",
            imagem: "https://covers.openlibrary.org/b/isbn/9788532511010-L.jpg",
            avaliacao: 4.9,
            usuarioId: 998,
            usuarioNome: "Lucas Andrade",
            dataCadastro: "2026-02-18"
        },
        {
            id: 3,
            titulo: "1984",
            autor: "George Orwell",
            genero: "Ficção Científica",
            categoria: "Ficção Científica",
            tipo: "Troca",
            preco: 0,
            local: "Campinas - SP (Cambuí)",
            lat: -22.9056,
            lng: -47.0543,
            descricao: "Distopia clássica atemporal sobre vigilância e autoritarismo. Tradução moderna com posfácio histórico. Troco por distopias semelhantes.",
            imagem: "https://covers.openlibrary.org/b/isbn/9788535914849-L.jpg",
            avaliacao: 4.9,
            usuarioId: 997,
            usuarioNome: "Renan Silveira",
            dataCadastro: "2026-02-19"
        },
        {
            id: 4,
            titulo: "O Pequeno Príncipe",
            autor: "Antoine de Saint-Exupéry",
            genero: "Fábula / Filosofia",
            categoria: "Clássico",
            tipo: "Doação",
            preco: 0,
            local: "Curitiba - PR (Batel)",
            lat: -25.4411,
            lng: -49.2887,
            descricao: "Edição ilustrada com as aquarelas clássicas do autor. Doação gratuita para incentivar novos leitores jovens.",
            imagem: "https://covers.openlibrary.org/b/isbn/9788522031443-L.jpg",
            avaliacao: 5.0,
            usuarioId: 996,
            usuarioNome: "Beatriz Nogueira",
            dataCadastro: "2026-02-20"
        },
        {
            id: 5,
            titulo: "O Hobbit",
            autor: "J.R.R. Tolkien",
            genero: "Fantasia",
            categoria: "Fantasia",
            tipo: "Troca",
            preco: 0,
            local: "Rio de Janeiro - RJ (Copacabana)",
            lat: -22.9698,
            lng: -43.1869,
            descricao: "Tradução de Reinaldo José Lopes com capa dura e mapa da Terra Média incluso. Aceito trocar por O Senhor dos Anéis.",
            imagem: "https://covers.openlibrary.org/b/isbn/9788595084742-L.jpg",
            avaliacao: 4.9,
            usuarioId: 995,
            usuarioNome: "Gabriel Pires",
            dataCadastro: "2026-02-14"
        },
        {
            id: 6,
            titulo: "It: A Coisa",
            autor: "Stephen King",
            genero: "Terror",
            categoria: "Terror",
            tipo: "Venda",
            preco: 45.00,
            local: "Belo Horizonte - MG (Savassi)",
            lat: -19.9388,
            lng: -43.9378,
            descricao: "Edição calhamaço em perfeito estado. Uma das maiores histórias de terror do mestre King sobre a cidade de Derry.",
            imagem: "https://covers.openlibrary.org/b/isbn/9788581050393-L.jpg",
            avaliacao: 4.7,
            usuarioId: 994,
            usuarioNome: "Camila Rocha",
            dataCadastro: "2026-02-12"
        },
        {
            id: 7,
            titulo: "Torto Arado",
            autor: "Itamar Vieira Junior",
            genero: "Romance",
            categoria: "Romance",
            tipo: "Troca",
            preco: 0,
            local: "Salvador - BA (Rio Vermelho)",
            lat: -13.0118,
            lng: -38.4908,
            descricao: "Vencedor dos prêmios Jabuti e Oceanos. Uma das maiores obras literárias do Brasil contemporâneo.",
            imagem: "https://covers.openlibrary.org/b/isbn/9786556920275-L.jpg",
            avaliacao: 4.9,
            usuarioId: 993,
            usuarioNome: "Rodrigo Mendonça",
            dataCadastro: "2026-02-21"
        },
        {
            id: 8,
            titulo: "Orgulho e Preconceito",
            autor: "Jane Austen",
            genero: "Romance",
            categoria: "Romance",
            tipo: "Venda",
            preco: 22.00,
            local: "São Paulo - SP (Mooca)",
            lat: -23.5558,
            lng: -46.6025,
            descricao: "Clássico romance de época inglês que acompanha Elizabeth Bennet e o Sr. Darcy. Livro impecável.",
            imagem: "https://covers.openlibrary.org/b/isbn/9788544001820-L.jpg",
            avaliacao: 4.8,
            usuarioId: 992,
            usuarioNome: "Juliana Castro",
            dataCadastro: "2026-02-10"
        },
        {
            id: 9,
            titulo: "Death Note (Black Edition Vol. 1)",
            autor: "Tsugumi Ohba",
            genero: "Mangá / HQ",
            categoria: "Mangá / HQ",
            tipo: "Venda",
            preco: 28.50,
            local: "Florianópolis - SC (Centro)",
            lat: -27.5954,
            lng: -48.5480,
            descricao: "Edição especial Black Edition compilando os 2 primeiros volumes com páginas coloridas iniciais.",
            imagem: "https://covers.openlibrary.org/b/isbn/9788577876877-L.jpg",
            avaliacao: 4.9,
            usuarioId: 991,
            usuarioNome: "Henrique Farias",
            dataCadastro: "2026-02-17"
        },
        {
            id: 10,
            titulo: "Hábitos Atômicos",
            autor: "James Clear",
            genero: "Desenvolvimento Pessoal",
            categoria: "Desenvolvimento Pessoal",
            tipo: "Venda",
            preco: 38.00,
            local: "Porto Alegre - RS (Moinhos)",
            lat: -30.0277,
            lng: -51.2008,
            descricao: "Guia prático definitivo para criar bons hábitos e eliminar os maus com pequenas mudanças diárias de 1%.",
            imagem: "https://covers.openlibrary.org/b/isbn/9788550807560-L.jpg",
            avaliacao: 4.8,
            usuarioId: 990,
            usuarioNome: "Tatiane Nunes",
            dataCadastro: "2026-02-16"
        },
        {
            id: 11,
            titulo: "Percy Jackson: O Ladrão de Raios",
            autor: "Rick Riordan",
            genero: "Jovem Adulto",
            categoria: "Jovem Adulto",
            tipo: "Troca",
            preco: 0,
            local: "Brasília - DF (Asa Sul)",
            lat: -15.8016,
            lng: -47.8979,
            descricao: "Primeiro livro da saga dos Semideuses e do Acampamento Meio-Sangue. Livro lido apenas uma vez.",
            imagem: "https://covers.openlibrary.org/b/isbn/9788580575392-L.jpg",
            avaliacao: 4.7,
            usuarioId: 989,
            usuarioNome: "Mateus Borges",
            dataCadastro: "2026-02-13"
        },
        {
            id: 12,
            titulo: "Corte de Espinhos e Rosas",
            autor: "Sarah J. Maas",
            genero: "Fantasia",
            categoria: "Fantasia",
            tipo: "Troca",
            preco: 0,
            local: "Recife - PE (Boa Viagem)",
            lat: -8.1189,
            lng: -34.8989,
            descricao: "Fantasia romântica envolvente e cheia de intrigas feéricas. Gostaria de trocar pelo segundo volume da série.",
            imagem: "https://covers.openlibrary.org/b/isbn/9788501105875-L.jpg",
            avaliacao: 4.6,
            usuarioId: 988,
            usuarioNome: "Larissa Duarte",
            dataCadastro: "2026-02-11"
        },
        {
            id: 13,
            titulo: "Memórias Póstumas de Brás Cubas",
            autor: "Machado de Assis",
            genero: "Clássico",
            categoria: "Clássico",
            tipo: "Doação",
            preco: 0,
            local: "São Paulo - SP (Tatuapé)",
            lat: -23.5401,
            lng: -46.5765,
            descricao: "O defunto autor que narra sua própria vida com ironia genial. Exemplar extra da minha estante para doar.",
            imagem: "https://covers.openlibrary.org/b/isbn/9788594318725-L.jpg",
            avaliacao: 5.0,
            usuarioId: 987,
            usuarioNome: "Clarice Lins",
            dataCadastro: "2026-02-19"
        },
        {
            id: 14,
            titulo: "A Revolução dos Bichos",
            autor: "George Orwell",
            genero: "Fábula / Política",
            categoria: "Clássico",
            tipo: "Venda",
            preco: 19.90,
            local: "Santos - SP (Gonzaga)",
            lat: -23.9688,
            lng: -46.3339,
            descricao: "Clássico alegórico sobre poder e sociedade. Leitura fluida e impactante.",
            imagem: "https://covers.openlibrary.org/b/isbn/9788535909555-L.jpg",
            avaliacao: 4.9,
            usuarioId: 986,
            usuarioNome: "Felipe Guedes",
            dataCadastro: "2026-02-18"
        },
        {
            id: 15,
            titulo: "Capitães da Areia",
            autor: "Jorge Amado",
            genero: "Romance",
            categoria: "Clássico",
            tipo: "Troca",
            preco: 0,
            local: "Salvador - BA (Pelourinho)",
            lat: -12.9714,
            lng: -38.5113,
            descricao: "A emocionante história dos meninos de rua de Salvador liderados por Pedro Bala.",
            imagem: "https://covers.openlibrary.org/b/isbn/9788535914061-L.jpg",
            avaliacao: 4.8,
            usuarioId: 985,
            usuarioNome: "Caio Bahia",
            dataCadastro: "2026-02-15"
        },
        {
            id: 16,
            titulo: "Naruto (Vol. 1)",
            autor: "Masashi Kishimoto",
            genero: "Mangá / HQ",
            categoria: "Mangá / HQ",
            tipo: "Venda",
            preco: 18.00,
            local: "São Paulo - SP (Liberdade)",
            lat: -23.5552,
            lng: -46.6358,
            descricao: "O início da lenda de Naruto Uzumaki em Konoha! Volume bem conservado.",
            imagem: "https://covers.openlibrary.org/b/isbn/9788542617658-L.jpg",
            avaliacao: 4.9,
            usuarioId: 984,
            usuarioNome: "Kenji Sato",
            dataCadastro: "2026-02-17"
        },
        {
            id: 17,
            titulo: "O Alquimista",
            autor: "Paulo Coelho",
            genero: "Filosofia / Ficção",
            categoria: "Filosofia",
            tipo: "Venda",
            preco: 24.00,
            local: "Rio de Janeiro - RJ (Ipanema)",
            lat: -22.9868,
            lng: -43.2009,
            descricao: "A jornada do jovem Santiago em busca de sua Lenda Pessoal pelas pirâmides do Egito.",
            imagem: "https://covers.openlibrary.org/b/isbn/9788580579994-L.jpg",
            avaliacao: 4.7,
            usuarioId: 983,
            usuarioNome: "Priscila Ramos",
            dataCadastro: "2026-02-14"
        },
        {
            id: 18,
            titulo: "Duna",
            autor: "Frank Herbert",
            genero: "Ficção Científica",
            categoria: "Ficção Científica",
            tipo: "Troca",
            preco: 0,
            local: "São Paulo - SP (Perdizes)",
            lat: -23.5358,
            lng: -46.6748,
            descricao: "A maior saga espacial de ficção científica em Arrakis. Edição especial com glossário.",
            imagem: "https://covers.openlibrary.org/b/isbn/9788576573135-L.jpg",
            avaliacao: 5.0,
            usuarioId: 982,
            usuarioNome: "Arthur Valente",
            dataCadastro: "2026-02-16"
        },
        {
            id: 19,
            titulo: "A Culpa é das Estrelas",
            autor: "John Green",
            genero: "Jovem Adulto",
            categoria: "Jovem Adulto",
            tipo: "Doação",
            preco: 0,
            local: "Fortaleza - CE (Aldeota)",
            lat: -3.7375,
            lng: -38.4975,
            descricao: "A emocionante história de Hazel Grace e Augustus Waters. Doando para quem ama romance.",
            imagem: "https://covers.openlibrary.org/b/isbn/9788580572261-L.jpg",
            avaliacao: 4.6,
            usuarioId: 981,
            usuarioNome: "Debora Castro",
            dataCadastro: "2026-02-13"
        },
        {
            id: 20,
            titulo: "O Cortiço",
            autor: "Aluísio Azevedo",
            genero: "Clássico",
            categoria: "Clássico",
            tipo: "Venda",
            preco: 15.00,
            local: "Niterói - RJ (Icaraí)",
            lat: -22.9056,
            lng: -43.1119,
            descricao: "Retrato contundente do Naturalismo brasileiro no Rio de Janeiro do século XIX.",
            imagem: "https://covers.openlibrary.org/b/isbn/9788508115686-L.jpg",
            avaliacao: 4.8,
            usuarioId: 980,
            usuarioNome: "Vinicius Leal",
            dataCadastro: "2026-02-11"
        }
    ],

    pontosDeTroca: [
        {
            id: 101,
            nome: "Ponto Comunitário — Biblioteca Mário de Andrade",
            local: "São Paulo - SP (República)",
            lat: -23.5489,
            lng: -46.6432,
            tipo: "Ponto",
            descricao: "Ponto público de doação e troca livre 24 horas."
        },
        {
            id: 102,
            nome: "Geladeira Literária — Parque Ibirapuera",
            local: "São Paulo - SP (Portão 7)",
            lat: -23.5874,
            lng: -46.6576,
            tipo: "Ponto",
            descricao: "Pegue um livro, deixe outro. Ponto de troca livre no parque."
        },
        {
            id: 103,
            nome: "Estação das Letras — Tijuca",
            local: "Rio de Janeiro - RJ (Praça Saens Peña)",
            lat: -22.9242,
            lng: -43.2326,
            tipo: "Ponto",
            descricao: "Armário de trocas livres mantido por leitores da Zona Norte."
        },
        {
            id: 104,
            nome: "Livraria Comunitária da Savassi",
            local: "Belo Horizonte - MG (Praça Diogo de Vasconcelos)",
            lat: -19.9388,
            lng: -43.9378,
            tipo: "Ponto",
            descricao: "Ponto fixo de encontro de clubes de leitura e trocas todo sábado."
        }
    ],

    clubes: [
        {
            id: 1,
            nome: "Clássicos da Literatura",
            descricao: "Espaço para ler e discutir grandes marcos da literatura brasileira e mundial, analisando personagens, contexto histórico e temas centrais.",
            encontro: "Toda Sexta-feira às 19h30 via Sala Virtual",
            membros: 148,
            status: "EM DESTAQUE",
            destaque: true,
            leituraAtual: "Dom Casmurro (Machado de Assis)",
            progressoLeitura: "Capítulos 1 a 20 lidos (40%)",
            proximoEncontro: "Sexta-feira, 20:00",
            votacaoAberta: "Memórias Póstumas vs O Cortiço",
            mensagensChat: [
                { autor: "Mariana Costa", texto: "Olá pessoal! O que acharam do capítulo sobre os olhos de cigana oblíqua e dissimulada?", tempo: "Ontem" },
                { autor: "Lucas Andrade", texto: "Achei genial a forma como o Bentinho tenta justificar os próprios ciúmes desde a adolescência.", tempo: "Hoje" }
            ]
        },
        {
            id: 2,
            nome: "Fantasia & Mundos Épicos",
            descricao: "Para apaixonados por universos mágicos, sagas épicas, sistemas de magia e jornadas extraordinárias.",
            encontro: "Todo Domingo às 17h00",
            membros: 104,
            status: "ABERTO",
            destaque: false,
            leituraAtual: "O Hobbit (J.R.R. Tolkien)",
            progressoLeitura: "Capítulos 1 a 8 lidos (50%)",
            proximoEncontro: "Domingo, 17:00",
            votacaoAberta: "Duna vs O Nome do Vento",
            mensagensChat: [
                { autor: "Beatriz Nogueira", texto: "As canções dos anões na casa de Bilbo são a melhor introdução para a Terra Média!", tempo: "Ontem" }
            ]
        },
        {
            id: 3,
            nome: "Terror, Mistério & Thrillers",
            descricao: "Histórias arrepiantes, suspense psicológico e investigações de crimes com debates semanais.",
            encontro: "Toda Quarta-feira às 20h00",
            membros: 89,
            status: "ABERTO",
            destaque: false,
            leituraAtual: "It: A Coisa (Stephen King)",
            progressoLeitura: "Parte 1 concluída (30%)",
            proximoEncontro: "Quarta-feira, 20:00",
            votacaoAberta: "Drácula vs O Iluminado",
            mensagensChat: [
                { autor: "Renan Silveira", texto: "King sabe criar uma atmosfera de tensão na infância como ninguém.", tempo: "Hoje" }
            ]
        },
        {
            id: 4,
            nome: "Ficção Científica & Distopias",
            descricao: "Explorando o futuro da humanidade, viagens espaciais, IA e distopias sociopolíticas.",
            encontro: "Todo Sábado às 18h00",
            membros: 76,
            status: "ABERTO",
            destaque: false,
            leituraAtual: "1984 (George Orwell)",
            progressoLeitura: "Capítulo 5 lido (35%)",
            proximoEncontro: "Sábado, 18:00",
            votacaoAberta: "Fahrenheit 451 vs Admirável Mundo Novo",
            mensagensChat: [
                { autor: "Arthur Valente", texto: "A novilíngua e a manipulação dos registros históricos são assustadoramente atuais.", tempo: "Ontem" }
            ]
        },
        {
            id: 5,
            nome: "Mangás, Quadrinhos & Webtoons",
            descricao: "Debates sobre lançamentos semanais de mangás, teorias de roteiro e adaptações.",
            encontro: "Toda Quinta-feira às 19h00",
            membros: 92,
            status: "ABERTO",
            destaque: false,
            leituraAtual: "Death Note (Tsugumi Ohba)",
            progressoLeitura: "Volume 1 concluído",
            proximoEncontro: "Quinta-feira, 19:00",
            votacaoAberta: "Naruto vs Attack on Titan",
            mensagensChat: [
                { autor: "Kenji Sato", texto: "A batalha intelectual entre Light e L no início é impecável.", tempo: "Hoje" }
            ]
        }
    ],

    discussoes: [
        {
            id: 1,
            autorNome: "Mariana Costa",
            autorAvatar: "M",
            data: "Há 1 hora",
            tema: "Capitu traiu ou não traiu Bentinho? Qual a sua interpretação definitiva?",
            detalhe: "Depois de reler Dom Casmurro prestando atenção nas omissões do narrador Bentinho, fiquei ainda mais fascinada pela técnica de Machado de Assis.",
            curtidas: 48,
            comentarios: [
                { autor: "Lucas Andrade", data: "Há 45 min", texto: "A genialidade está no fato de que o próprio Bentinho é um narrador não-confiável e nós só temos a versão dele." },
                { autor: "Beatriz Nogueira", data: "Há 20 min", texto: "Exatamente! O livro não é sobre adultério, é sobre a mente humana e o ciúme que corrói as relações." },
                { autor: "Renan Silveira", data: "Agora mesmo", texto: "Machado construiu um dos maiores enigmas psicológicos da literatura mundial." }
            ]
        },
        {
            id: 2,
            autorNome: "Gabriel Pires",
            autorAvatar: "G",
            data: "Ontem",
            tema: "Qual obra de Ficção ou Fantasia tem a melhor construção de mundo que você já leu?",
            detalhe: "Estou em dúvida entre a Terra Média de Tolkien ou o universo de Duna de Frank Herbert. O que recomendam?",
            curtidas: 35,
            comentarios: [
                { autor: "Camila Rocha", data: "Ontem", texto: "Tolkien criou idiomas, mitologias e linhagens completas. Um marco histórico!" },
                { autor: "Yasmin Silva", data: "Ontem", texto: "Recomendo muito ler Duna pela complexidade ecológica e política." }
            ]
        }
    ],

    pdfs: [
        {
            id: 1,
            titulo: "Dom Casmurro (Edição Completa)",
            autor: "Machado de Assis",
            tipo: "Livro",
            genero: "Romance Clássico",
            disponivel: true,
            emprestadoPara: null,
            imagem: "https://covers.openlibrary.org/b/isbn/9788594318602-L.jpg",
            descricao: "A obra-prima definitiva do Realismo Brasileiro com os capítulos integrais restaurados.",
            conteudoTexto: `DOM CASMURRO — Machado de Assis

CAPÍTULO I: DO TÍTULO

Uma noite destas, vindo da cidade para o Engenho Novo, encontrei num trem da Central um rapaz aqui do bairro, o qual me cumprimentou, sentou-se ao pé de mim, falou do tempo, dos ministros e dos acontecimentos da semana. Em seguida começou a ler versos. A viagem era longa, e a cantilena monótona; além disso, eu ia cansado, fechei os olhos e acabei dormindo.

Quando acordei, a estação era próxima.
— Já chegamos! — exclamou ele. — Gostou dos meus versos?
— Muito! — respondi eu, com a polidez dos homens sonolentos.

No dia seguinte entrou a dizer aos vizinhos que eu era um casmurro, que me recolhia cedo e não dava confiança a ninguém. A alcunha pegou. Ora, como não achei melhor título para este livro de memórias, dei-lhe o de Dom Casmurro.

CAPÍTULO II: DO MEU CASAMENTO E DE CAPITU

Capitu era Capitu, isto é, uma criatura muito particular, mais mulher do que eu era homem. Olhos de ressaca? Olhos de cigana oblíqua e dissimulada. Eu não sabia o que era oblíqua, mas dissimulada sabia, e queria ver se se podiam chamar assim. Capitu deixou-se fitar e examinar. Só me lembrava que eram uns olhos grandes e lavados, onde a alma se debruçava com espanto...`
        },
        {
            id: 2,
            titulo: "O Alienista",
            autor: "Machado de Assis",
            tipo: "Livro",
            genero: "Sátira / Ficção",
            disponivel: true,
            emprestadoPara: null,
            imagem: "https://covers.openlibrary.org/b/isbn/9788572327763-L.jpg",
            descricao: "Crítica brilhante à ciência dogmática na vila de Itaguaí através do ilustre Dr. Simão Bacamarte.",
            conteudoTexto: `O ALIENISTA — Machado de Assis

CAPÍTULO I: DE COMO ITAGUAÍ GANHOU UMA CASA DE ORATES

As crônicas da vila de Itaguaí contam que em tempos remotos viveu ali um certo médico, o Dr. Simão Bacamarte, filho da nobreza da terra e o maior dos médicos do Brasil, de Portugal e das Espanhas. Estudara em Coimbra e Pádua. Aos trinta e quatro anos regressou ao Brasil, não podendo el-rei alcançar dele que ficasse em Coimbra regendo a universidade.

— A ciência — disse ele a Sua Majestade — é o meu único emprego; o Brasil é o meu país.

Tendo fixado residência em Itaguaí, dedicou-se em corpo e alma ao estudo da mente humana. Casou-se com D. Evarista da Costa e Silva, viúva de um juiz de fora, sem encantos físicos, mas anatomicamente perfeita segundo os seus critérios. Logo concebeu o projeto de internar e estudar todos os loucos da província no asilo Casa Verde...`
        },
        {
            id: 3,
            titulo: "A Metamorfose",
            autor: "Franz Kafka",
            tipo: "Livro",
            genero: "Ficção Existencial",
            disponivel: true,
            emprestadoPara: null,
            imagem: "https://covers.openlibrary.org/b/isbn/9788535900590-L.jpg",
            descricao: "Gregor Samsa acorda uma manhã transformado em um inseto monstruoso. Uma das narrativas mais marcantes do século XX.",
            conteudoTexto: `A METAMORFOSE — Franz Kafka

Quando certa manhã Gregor Samsa acordou de sonhos intranquilos, encontrou-se em sua cama metamorfoseado num inseto monstruoso.

Estava deitado sobre suas costas duras como couraça e, ao levantar um pouco a cabeça, viu seu ventre abaulado, marrom, dividido por nervuras arqueadas, no topo do qual a coberta, prestes a deslizar de vez, ainda mal se sustentava. Suas numerosas pernas, lastimavelmente finas em comparação com o volume do resto do corpo, farfalhavam desamparadas diante de seus olhos.

"O que aconteceu comigo?", pensou. Não era um sonho. Seu quarto, um autêntico quarto humano, apenas um pouco pequeno demais, permanecia calmo entre as quatro paredes bem conhecidas...`
        },
        {
            id: 4,
            titulo: "A Cartomante & Outros Contos",
            autor: "Machado de Assis",
            tipo: "Conto",
            genero: "Mistério / Drama",
            disponivel: true,
            emprestadoPara: null,
            imagem: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80",
            descricao: "Conto sobre destino, amor clandestino, credulidade humana e ironia trágica.",
            conteudoTexto: `A CARTOMANTE — Machado de Assis

"Hamlet observa a Horácio que há mais cousas no céu e na terra do que sonha a nossa vã filosofia. Era a mesma explicação que dava a bela Rita ao moço Camilo, numa sexta-feira de novembro de 1869, quando este ria dela, por ter ido na véspera consultar uma cartomante."

— Ri-te, ri-te. Os homens são assim; não acreditam em nada; mas olha que eu fui lá e ela adivinhou o motivo da minha visita antes mesmo que eu dissesse uma só palavra!

Camilo pegou-lhe nas mãos e olhou para ela com ternura. Vilela, Camilo e Rita formavam um triângulo marcado pela fatalidade...`
        },
        {
            id: 5,
            titulo: "O Corvo & Poemas Escolhidos",
            autor: "Edgar Allan Poe",
            tipo: "Conto",
            genero: "Terror / Poesia",
            disponivel: true,
            emprestadoPara: null,
            imagem: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=600&q=80",
            descricao: "Tradução histórica para os poemas góticos de Poe.",
            conteudoTexto: `O CORVO — Edgar Allan Poe (Trad. Fernando Pessoa)

Numa meia-noite agreste, quando eu lia, lento e triste,
Vagos tomos de esvaída e curiosa lição,
E quase a dormir caía, ouvi de repente um toque,
Como de alguém que batesse de leve na minha porta.
"É alguém", murmurei, "que bate de leve na minha porta;
Apenas isto e mais nada."

E o corvo, na sua postura, não disse mais outra fala,
Como se nessa palavra vertesse a alma toda inteira.
Disse apenas: "Nunca mais."`
        }
    ],

    notificacoes: [
        { id: 1, texto: "Bem-vindo à TrocaBook! Você recebeu 150 pontos de boas-vindas.", tempo: "Agora", lida: false },
        { id: 2, texto: "Mariana Costa respondeu à sua mensagem sobre 'Dom Casmurro'.", tempo: "Há 10 min", lida: false },
        { id: 3, texto: "Novo encontro agendado no Clube de Clássicos para sexta-feira!", tempo: "Hoje", lida: false }
    ],

    usuarios: [
        {
            id: 100,
            nome: "Yasmin Silva (Visitante)",
            email: "yasmin@trocabook.com",
            senha: "123",
            cidade: "São Paulo - SP",
            pontos: 180
        }
    ]
};


/* ==========================================
   2. INICIALIZAÇÃO DO BANCO DE DADOS
========================================== */

function inicializarBanco() {
    const livrosSalvos = JSON.parse(localStorage.getItem("trocaBookLivros") || "[]");
    if (livrosSalvos.length < 15) {
        localStorage.setItem("trocaBookLivros", JSON.stringify(dadosIniciais.livros));
    }

    const pdfsSalvos = JSON.parse(localStorage.getItem("trocaBookPDFs") || "[]");
    if (pdfsSalvos.length < 4) {
        localStorage.setItem("trocaBookPDFs", JSON.stringify(dadosIniciais.pdfs));
    }

    if (!localStorage.getItem("trocaBookUsuarios")) {
        localStorage.setItem("trocaBookUsuarios", JSON.stringify(dadosIniciais.usuarios));
    }
    if (!localStorage.getItem("trocaBookClubes")) {
        localStorage.setItem("trocaBookClubes", JSON.stringify(dadosIniciais.clubes));
    }
    if (!localStorage.getItem("trocaBookDiscussoes")) {
        localStorage.setItem("trocaBookDiscussoes", JSON.stringify(dadosIniciais.discussoes));
    }
    if (!localStorage.getItem("trocaBookPontosDeTroca")) {
        localStorage.setItem("trocaBookPontosDeTroca", JSON.stringify(dadosIniciais.pontosDeTroca));
    }
    if (!localStorage.getItem("trocaBookPontos")) {
        localStorage.setItem("trocaBookPontos", "180");
    }
    if (!localStorage.getItem("trocaBookClubesMembros")) {
        localStorage.setItem("trocaBookClubesMembros", JSON.stringify([1]));
    }
    if (!localStorage.getItem("trocaBookNotificacoes")) {
        localStorage.setItem("trocaBookNotificacoes", JSON.stringify(dadosIniciais.notificacoes));
    }
}

inicializarBanco();


/* ==========================================
   3. HELPERS DE DADOS & STORAGE
========================================== */

function pegarLivros() {
    return JSON.parse(localStorage.getItem("trocaBookLivros")) || [];
}
function salvarLivros(livros) {
    localStorage.setItem("trocaBookLivros", JSON.stringify(livros));
}

function pegarPDFs() {
    return JSON.parse(localStorage.getItem("trocaBookPDFs")) || [];
}
function salvarPDFs(pdfs) {
    localStorage.setItem("trocaBookPDFs", JSON.stringify(pdfs));
}

function pegarUsuarios() {
    return JSON.parse(localStorage.getItem("trocaBookUsuarios")) || [];
}
function salvarUsuarios(usuarios) {
    localStorage.setItem("trocaBookUsuarios", JSON.stringify(usuarios));
}

function pegarClubes() {
    return JSON.parse(localStorage.getItem("trocaBookClubes")) || [];
}
function salvarClubes(clubes) {
    localStorage.setItem("trocaBookClubes", JSON.stringify(clubes));
}

function pegarDiscussoes() {
    return JSON.parse(localStorage.getItem("trocaBookDiscussoes")) || [];
}
function salvarDiscussoes(disc) {
    localStorage.setItem("trocaBookDiscussoes", JSON.stringify(disc));
}

function pegarPontosDeTroca() {
    return JSON.parse(localStorage.getItem("trocaBookPontosDeTroca")) || [];
}

function pegarNotificacoes() {
    return JSON.parse(localStorage.getItem("trocaBookNotificacoes")) || [];
}
function salvarNotificacoes(notifs) {
    localStorage.setItem("trocaBookNotificacoes", JSON.stringify(notifs));
}

function pegarUsuarioLogado() {
    return JSON.parse(localStorage.getItem("trocaBookUsuarioLogado")) || null;
}

function escaparHTML(texto) {
    if (!texto) return "";
    return String(texto)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

function mostrarToast(mensagem) {
    const toast = document.getElementById("toast");
    toast.innerHTML = mensagem;
    toast.classList.add("show");

    if (window.toastTimeout) clearTimeout(window.toastTimeout);
    window.toastTimeout = setTimeout(() => {
        toast.classList.remove("show");
    }, 3600);
}


/* ==========================================
   4. MODAIS E CONTROLES DE INTERFACE
========================================== */

function abrirModal(id) {
    fecharModais();
    const modal = document.getElementById(id);
    if (modal) modal.classList.add("active");
}

function fecharModais() {
    document.querySelectorAll(".modal").forEach(modal => {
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

function abrirModalCadastroLivro() {
    const usuario = pegarUsuarioLogado();
    if (!usuario) {
        abrirLogin();
        mostrarToast("Faça login para publicar livros no catálogo.");
        return;
    }
    abrirModal("modalCadastroLivro");
}

document.addEventListener("click", function(event) {
    if (event.target.classList.contains("modal")) {
        fecharModais();
    }
});


/* ==========================================
   5. NOTIFICAÇÕES & HEADER
========================================== */

function toggleNotificacoes() {
    const dropdown = document.getElementById("notificationsDropdown");
    dropdown.classList.toggle("show");
    renderizarNotificacoes();
}

function renderizarNotificacoes() {
    const notifs = pegarNotificacoes();
    const container = document.getElementById("notificationsList");
    const countEl = document.getElementById("notificationCount");

    const unread = notifs.filter(n => !n.lida).length;
    if (countEl) {
        countEl.textContent = unread;
        countEl.style.display = unread > 0 ? "flex" : "none";
    }

    if (notifs.length === 0) {
        container.innerHTML = `<p style="font-size: 12px; color: var(--texto-muted); text-align: center; padding: 10px;">Nenhuma notificação recente.</p>`;
        return;
    }

    container.innerHTML = notifs.map(n => `
        <div class="notification-item ${n.lida ? '' : 'unread'}">
            ${escaparHTML(n.texto)}
            <small>${escaparHTML(n.tempo)}</small>
        </div>
    `).join("");
}

function limparNotificacoes() {
    let notifs = pegarNotificacoes();
    notifs = notifs.map(n => ({ ...n, lida: true }));
    salvarNotificacoes(notifs);
    renderizarNotificacoes();
    mostrarToast("Notificações marcadas como lidas.");
}

function sincronizarBuscaHeader(termo) {
    const btnClear = document.getElementById("btnClearHeaderSearch");
    if (btnClear) btnClear.style.display = termo.trim().length > 0 ? "flex" : "none";

    const buscaTitulo = document.getElementById("buscaTitulo");
    if (buscaTitulo) buscaTitulo.value = termo;

    filtrarLivros();
}

function limparBuscaHeader() {
    document.getElementById("headerGlobalSearch").value = "";
    document.getElementById("btnClearHeaderSearch").style.display = "none";
    document.getElementById("buscaTitulo").value = "";
    filtrarLivros();
}

function buscarPeloHero() {
    const termo = document.getElementById("heroSearchInput").value.trim();
    const cidade = document.getElementById("heroLocationSelect").value;

    document.getElementById("buscaTitulo").value = termo;
    document.getElementById("buscaLocal").value = cidade;

    document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
    filtrarLivros();
}


/* ==========================================
   6. AUTENTICAÇÃO & SESSÃO
========================================== */

function atualizarLogin() {
    const usuario = pegarUsuarioLogado();
    const area = document.getElementById("userHeaderArea");
    const banner = document.getElementById("userBanner");

    if (usuario) {
        const primeiroNome = usuario.nome.split(" ")[0];
        const avatarLetra = usuario.nome.charAt(0).toUpperCase();

        area.innerHTML = `
            <div class="user-dropdown">
                <button class="user-pill" onclick="toggleUserDropdown()">
                    <div class="user-avatar-sm">${avatarLetra}</div>
                    <span>${escaparHTML(primeiroNome)}</span>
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
                        Meus Pontos (${pegarPontos()} pts)
                    </button>
                    <div class="dropdown-divider"></div>
                    <button class="dropdown-item" style="color: var(--vermelho-txt);" onclick="logout()">
                        Sair da Conta
                    </button>
                </div>
            </div>
        `;

        if (banner) {
            banner.style.display = "flex";
            document.getElementById("bannerAvatar").textContent = avatarLetra;
            document.getElementById("bannerUserName").textContent = primeiroNome;
            document.getElementById("bannerUserPoints").textContent = pegarPontos();

            const meusLivros = pegarLivros().filter(l => l.usuarioId === usuario.id);
            const meusEmprestimos = pegarPDFs().filter(p => p.emprestadoPara === usuario.id);
            document.getElementById("userMyBooksCount").textContent = meusLivros.length;
            document.getElementById("userMyLoansCount").textContent = meusEmprestimos.length;
        }
    } else {
        area.innerHTML = `
            <button id="btnLogin" class="btn-menu" onclick="abrirLogin()">
                Entrar na Conta
            </button>
        `;
        if (banner) banner.style.display = "none";
    }

    atualizarEstatisticas();
    atualizarGamificacao();
    renderizarNotificacoes();
}

function toggleUserDropdown() {
    const dropdown = document.getElementById("userMenuDropdown");
    if (dropdown) dropdown.classList.toggle("show");
}

document.addEventListener("click", function(e) {
    if (!e.target.closest(".user-dropdown")) {
        const dropdown = document.getElementById("userMenuDropdown");
        if (dropdown) dropdown.classList.remove("show");
    }
    if (!e.target.closest(".notifications-wrapper")) {
        const dropNotif = document.getElementById("notificationsDropdown");
        if (dropNotif) dropNotif.classList.remove("show");
    }
});

// Login Form
document.getElementById("formLogin").addEventListener("submit", function(event) {
    event.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const senha = document.getElementById("loginSenha").value;

    const usuarios = pegarUsuarios();
    const usuario = usuarios.find(u => u.email === email && u.senha === senha);

    if (!usuario) {
        mostrarToast("E-mail ou senha incorretos. Tente novamente.");
        return;
    }

    localStorage.setItem("trocaBookUsuarioLogado", JSON.stringify(usuario));
    fecharModais();
    atualizarLogin();
    adicionarPontos(5, "Login Diário");
    mostrarToast(`Bem-vindo(a) de volta, ${usuario.nome}!`);
});

// Visitante Demo
function entrarComoVisitante() {
    const visitante = {
        id: 100,
        nome: "Yasmin Silva (Visitante)",
        email: "yasmin@trocabook.com",
        cidade: "São Paulo - SP",
        pontos: 220
    };
    localStorage.setItem("trocaBookUsuarioLogado", JSON.stringify(visitante));
    fecharModais();
    atualizarLogin();
    mostrarToast("Conectado como Visitante de Demonstração!");
}

// Cadastro Form
document.getElementById("formCadastro").addEventListener("submit", function(event) {
    event.preventDefault();
    const nome = document.getElementById("cadNome").value.trim();
    const email = document.getElementById("cadEmail").value.trim();
    const cidade = document.getElementById("cadCidade").value.trim() || "São Paulo - SP";
    const senha = document.getElementById("cadSenha").value;

    const usuarios = pegarUsuarios();
    if (usuarios.some(u => u.email === email)) {
        mostrarToast("Esse e-mail já está cadastrado no sistema.");
        return;
    }

    const novoUsuario = {
        id: Date.now(),
        nome,
        email,
        cidade,
        senha,
        pontos: 150
    };

    usuarios.push(novoUsuario);
    salvarUsuarios(usuarios);
    localStorage.setItem("trocaBookUsuarioLogado", JSON.stringify(novoUsuario));

    fecharModais();
    atualizarLogin();
    adicionarPontos(150, "Criação de Conta");
    mostrarToast(`Conta criada com sucesso! Bem-vindo(a), ${nome}! (+150 pts)`);
    this.reset();
});

function logout() {
    localStorage.removeItem("trocaBookUsuarioLogado");
    atualizarLogin();
    mostrarToast("Você saiu da sua conta. Volte sempre!");
}


/* ==========================================
   7. CATÁLOGO DE LIVROS & FILTROS
========================================== */

let abaTipoAtual = "todos";
let categoriaRapidaAtual = "";

function renderizarLivros(lista = null) {
    const container = document.getElementById("listaLivros");
    const totalText = document.getElementById("catalogoTotalText");
    const badgeFiltro = document.getElementById("badgeFiltroAtivo");

    let livros = lista || pegarLivros();

    if (abaTipoAtual !== "todos") {
        livros = livros.filter(l => l.tipo === abaTipoAtual);
    }
    if (categoriaRapidaAtual) {
        livros = livros.filter(l => 
            (l.genero && l.genero.toLowerCase().includes(categoriaRapidaAtual.toLowerCase())) ||
            (l.categoria && l.categoria.toLowerCase().includes(categoriaRapidaAtual.toLowerCase()))
        );
    }

    if (totalText) {
        totalText.innerHTML = `Exibindo <strong>${livros.length}</strong> livro(s) disponível(is)`;
    }

    if (badgeFiltro) {
        if (abaTipoAtual !== "todos" || categoriaRapidaAtual) {
            badgeFiltro.style.display = "inline-block";
            badgeFiltro.textContent = `Filtro: ${abaTipoAtual !== 'todos' ? abaTipoAtual : ''} ${categoriaRapidaAtual ? '(' + categoriaRapidaAtual + ')' : ''}`;
        } else {
            badgeFiltro.style.display = "none";
        }
    }

    if (livros.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1; padding: 60px 20px; text-align: center; background: var(--card-soft); border-radius: 20px;">
                <h3 style="font-size: 22px; color: var(--roxo-dark);">Nenhum livro encontrado</h3>
                <p style="color: var(--texto-secundario); margin-top: 4px;">Tente buscar com outros termos ou selecione uma categoria diferente.</p>
                <button class="btn-primary btn-sm" onclick="limparFiltrosCatalogo()" style="margin-top: 18px;">
                    Ver Todos os Livros
                </button>
            </div>
        `;
        return;
    }

    container.innerHTML = livros.map(livro => {
        let tagClass = "tag-troca";
        if (livro.tipo === "Venda") tagClass = "tag-venda";
        if (livro.tipo === "Doação") tagClass = "tag-doacao";

        let precoHTML = "";
        if (livro.tipo === "Venda") {
            precoHTML = `<span class="book-price-tag">R$ ${Number(livro.preco || 0).toFixed(2).replace(".", ",")}</span>`;
        } else if (livro.tipo === "Troca") {
            precoHTML = `<span class="book-price-tag" style="color: var(--roxo);">Para Troca</span>`;
        } else {
            precoHTML = `<span class="book-price-tag" style="color: var(--amarelo-txt);">Gratuito</span>`;
        }

        const capaSrc = livro.imagem || "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600";

        return `
            <article class="book-card-pro" onclick="abrirDetalhesLivro(${livro.id})">
                <div class="book-cover-pro">
                    <img src="${capaSrc}" alt="Capa de ${livro.titulo}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600'">
                    <div class="book-floating-badge">
                        <span class="tag ${tagClass}">${escaparHTML(livro.tipo)}</span>
                    </div>
                </div>

                <div class="book-info-row">
                    <span class="book-genre-badge">${escaparHTML(livro.genero || 'Geral')}</span>
                    <span class="book-rating-mini">★ ${livro.avaliacao || '4.8'}</span>
                </div>

                <h3>${escaparHTML(livro.titulo)}</h3>
                <p class="book-author-pro">por ${escaparHTML(livro.autor)}</p>

                <div class="book-location-pro">
                    ${escaparHTML(livro.local || "Brasil")}
                </div>

                <div class="book-bottom-bar">
                    ${precoHTML}
                    <button class="btn-primary btn-sm" onclick="event.stopPropagation(); abrirDetalhesLivro(${livro.id})">
                        Ver Detalhes
                    </button>
                </div>
            </article>
        `;
    }).join("");
}

function filtrarLivros() {
    const titulo = (document.getElementById("buscaTitulo") ? document.getElementById("buscaTitulo").value : "").toLowerCase().trim();
    const autor = (document.getElementById("buscaAutor") ? document.getElementById("buscaAutor").value : "").toLowerCase().trim();
    const local = (document.getElementById("buscaLocal") ? document.getElementById("buscaLocal").value : "").toLowerCase().trim();
    const genero = document.getElementById("filtroGenero") ? document.getElementById("filtroGenero").value : "";

    const livros = pegarLivros();

    const resultado = livros.filter(livro => {
        const matchTitulo = livro.titulo.toLowerCase().includes(titulo);
        const matchAutor = livro.autor.toLowerCase().includes(autor);
        const matchLocal = !local || (livro.local && livro.local.toLowerCase().includes(local));
        const matchGenero = !genero || livro.genero === genero || (livro.categoria && livro.categoria === genero);

        return matchTitulo && matchAutor && matchLocal && matchGenero;
    });

    renderizarLivros(resultado);
}

function filtrarAbaCatalogo(tipo, btn) {
    abaTipoAtual = tipo;
    document.querySelectorAll(".catalog-tab-btn").forEach(b => b.classList.remove("active"));
    if (btn) btn.classList.add("active");
    filtrarLivros();
}

function filtrarCategoriaRapida(cat, btn) {
    categoriaRapidaAtual = cat;
    document.querySelectorAll(".categories-scroll .cat-pill").forEach(p => p.classList.remove("active"));
    if (btn) btn.classList.add("active");
    filtrarLivros();
}

function limparFiltrosCatalogo() {
    if (document.getElementById("buscaTitulo")) document.getElementById("buscaTitulo").value = "";
    if (document.getElementById("buscaAutor")) document.getElementById("buscaAutor").value = "";
    if (document.getElementById("buscaLocal")) document.getElementById("buscaLocal").value = "";
    if (document.getElementById("filtroGenero")) document.getElementById("filtroGenero").value = "";
    if (document.getElementById("headerGlobalSearch")) document.getElementById("headerGlobalSearch").value = "";
    if (document.getElementById("heroSearchInput")) document.getElementById("heroSearchInput").value = "";

    abaTipoAtual = "todos";
    categoriaRapidaAtual = "";

    document.querySelectorAll(".catalog-tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelector(".catalog-tab-btn[data-tab='todos']")?.classList.add("active");

    document.querySelectorAll(".categories-scroll .cat-pill").forEach(p => p.classList.remove("active"));
    document.querySelector(".categories-scroll .cat-pill")?.classList.add("active");

    renderizarLivros();
    mostrarToast("Filtros redefinidos!");
}

function ordenarLivros(criterio) {
    let livros = pegarLivros();
    if (criterio === "menorPreco") {
        livros.sort((a, b) => (a.preco || 0) - (b.preco || 0));
    } else if (criterio === "maiorPreco") {
        livros.sort((a, b) => (b.preco || 0) - (a.preco || 0));
    } else if (criterio === "titulo") {
        livros.sort((a, b) => a.titulo.localeCompare(b.titulo));
    } else {
        livros.sort((a, b) => b.id - a.id);
    }
    renderizarLivros(livros);
}

function ajustarCampoPreco() {
    const tipo = document.getElementById("livroTipo").value;
    const wrapper = document.getElementById("campoPrecoWrapper");
    if (tipo === "Venda") {
        wrapper.style.display = "block";
        document.getElementById("livroPreco").setAttribute("required", "required");
    } else {
        wrapper.style.display = "none";
        document.getElementById("livroPreco").removeAttribute("required");
    }
}


/* ==========================================
   8. DETALHES DO LIVRO, CHAT & PROPOSTAS
========================================== */

function abrirDetalhesLivro(id) {
    const livro = pegarLivros().find(l => l.id === id);
    if (!livro) return;

    const usuario = pegarUsuarioLogado();
    const isOwner = usuario && livro.usuarioId === usuario.id;

    let precoTexto = "";
    if (livro.tipo === "Venda") {
        precoTexto = `R$ ${Number(livro.preco || 0).toFixed(2).replace(".", ",")}`;
    } else if (livro.tipo === "Troca") {
        precoTexto = "Disponível para Troca";
    } else {
        precoTexto = "Doação Gratuita";
    }

    const capaSrc = livro.imagem || "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600";

    const container = document.getElementById("modalDetalhesConteudo");
    container.innerHTML = `
        <div class="book-details-layout-pro">
            <div class="book-details-cover-pro">
                <img src="${capaSrc}" alt="Capa" onerror="this.src='https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600'">
            </div>

            <div class="book-details-info-pro">
                <div style="display: flex; gap: 8px; align-items: center;">
                    <span class="tag ${livro.tipo === 'Venda' ? 'tag-venda' : (livro.tipo === 'Doação' ? 'tag-doacao' : 'tag-troca')}">${livro.tipo}</span>
                    <span class="book-genre-badge">${livro.genero || 'Geral'}</span>
                    <span class="book-rating-mini">★ ${livro.avaliacao || '4.8'}</span>
                </div>

                <h2 style="font-size: 26px; color: var(--roxo-dark); margin: 4px 0;">${escaparHTML(livro.titulo)}</h2>
                <p style="color: var(--roxo); font-weight: 700; font-size: 15px;">por ${escaparHTML(livro.autor)}</p>
                <div class="book-details-price-pro">${precoTexto}</div>

                <div class="book-details-box-pro">
                    <strong>Localização para Retirada:</strong> ${escaparHTML(livro.local || "Brasil")}<br>
                    <strong>Anunciado por:</strong> ${escaparHTML(livro.usuarioNome || "Membro Verificado")}<br>
                    <strong>Reputação do Leitor:</strong> 5.0 (12 trocas bem-sucedidas)
                </div>

                <div>
                    <label style="font-weight: 700; color: var(--roxo-dark); font-size: 13px;">Sobre o Exemplar:</label>
                    <p style="color: var(--texto-secundario); font-size: 14px; margin-top: 4px; line-height: 1.6;">
                        ${escaparHTML(livro.descricao || "Exemplar em excelente estado disponível na comunidade.")}
                    </p>
                </div>

                <div class="book-details-actions-pro">
                    ${!isOwner ? `
                        ${livro.tipo === 'Troca' ? `
                            <button class="btn-primary" onclick="abrirModalPropostaTroca(${livro.id})">
                                Propor Troca de Livro
                            </button>
                        ` : (livro.tipo === 'Venda' ? `
                            <button class="btn-primary" onclick="solicitarCompra(${livro.id})">
                                Comprar por ${precoTexto}
                            </button>
                        ` : `
                            <button class="btn-primary" onclick="solicitarDoacao(${livro.id})">
                                Solicitar Doação Gratuita
                            </button>
                        `)}

                        <button class="btn-secondary" onclick="iniciarChatComLeitor('${escaparHTML(livro.usuarioNome || 'Mariana Costa')}', '${escaparHTML(livro.titulo)}')">
                            Chat com o Anunciante
                        </button>
                    ` : `
                        <button class="btn-secondary" style="color: var(--vermelho-txt); border-color: #fca5a5;" onclick="excluirMeuLivro(${livro.id})">
                            Excluir Meu Anúncio
                        </button>
                    `}
                    <button class="btn-secondary" onclick="centralizarLivroNoMapa(${livro.lat || -23.55}, ${livro.lng || -46.63})">
                        Localizar no Mapa
                    </button>
                </div>
            </div>
        </div>
    `;

    abrirModal("modalDetalhesLivro");
}

function abrirDetalhesLivroPorTitulo(titulo) {
    const livro = pegarLivros().find(l => l.titulo.toLowerCase() === titulo.toLowerCase());
    if (livro) abrirDetalhesLivro(livro.id);
}

function abrirModalPropostaTroca(id) {
    const usuario = pegarUsuarioLogado();
    if (!usuario) {
        abrirLogin();
        mostrarToast("Entre na sua conta para enviar propostas de troca.");
        return;
    }

    const livro = pegarLivros().find(l => l.id === id);
    if (!livro) return;

    document.getElementById("propostaLivroAlvo").textContent = `Você está propondo uma troca por: "${livro.titulo}" de ${livro.autor}.`;
    abrirModal("modalPropostaTroca");
}

function enviarPropostaTroca(event) {
    event.preventDefault();
    const livroOferecido = document.getElementById("propostaLivroOferecido").value.trim();

    fecharModais();
    adicionarPontos(15, "Proposta de Troca");
    mostrarToast(`Proposta enviada! Você ofereceu <strong>"${livroOferecido}"</strong> em troca. (+15 pts)`);
    document.getElementById("formPropostaTroca").reset();
}

function solicitarCompra(id) {
    const usuario = pegarUsuarioLogado();
    if (!usuario) {
        abrirLogin();
        return;
    }
    const livro = pegarLivros().find(l => l.id === id);
    fecharModais();
    adicionarPontos(15, "Compra Segura");
    mostrarToast(`Pedido de compra gerado para <strong>"${livro.titulo}"</strong>! O anunciante entrará em contato. (+15 pts)`);
}

function solicitarDoacao(id) {
    const usuario = pegarUsuarioLogado();
    if (!usuario) {
        abrirLogin();
        return;
    }
    const livro = pegarLivros().find(l => l.id === id);
    fecharModais();
    adicionarPontos(15, "Solicitação de Doação");
    mostrarToast(`Pedido de doação registrado para <strong>"${livro.titulo}"</strong>! (+15 pts)`);
}

function iniciarChatComLeitor(nome, livroTitulo) {
    const usuario = pegarUsuarioLogado();
    if (!usuario) {
        abrirLogin();
        mostrarToast("Faça login para conversar com os membros.");
        return;
    }

    document.getElementById("chatRecipientName").textContent = nome;
    document.getElementById("chatRecipientAvatar").textContent = nome.charAt(0).toUpperCase();

    const body = document.getElementById("chatMessagesBody");
    body.innerHTML = `
        <div class="chat-bubble received">
            <strong>${nome}</strong>
            <p>Olá, ${usuario.nome.split(" ")[0]}! Vi seu interesse em "${livroTitulo}". O exemplar está disponível e posso entregar nesta semana! Como prefere combinar?</p>
            <small>Hoje às 10:30</small>
        </div>
    `;

    abrirModal("modalMensagens");
}

function abrirModalMensagens() {
    const usuario = pegarUsuarioLogado();
    if (!usuario) {
        abrirLogin();
        return;
    }
    abrirModal("modalMensagens");
}

function enviarMensagemChat(e) {
    e.preventDefault();
    const input = document.getElementById("chatInputField");
    const texto = input.value.trim();
    if (!texto) return;

    const body = document.getElementById("chatMessagesBody");
    body.innerHTML += `
        <div class="chat-bubble sent">
            <strong>Você</strong>
            <p>${escaparHTML(texto)}</p>
            <small>Agora</small>
        </div>
    `;
    input.value = "";
    body.scrollTop = body.scrollHeight;

    setTimeout(() => {
        body.innerHTML += `
            <div class="chat-bubble received">
                <strong>Anunciante</strong>
                <p>Combinado! Perfeito, podemos nos encontrar no ponto indicado. Até breve!</p>
                <small>Agora mesmo</small>
            </div>
        `;
        body.scrollTop = body.scrollHeight;
    }, 1200);
}

function excluirMeuLivro(id) {
    if (!confirm("Tem certeza que deseja remover este livro do catálogo?")) return;

    let livros = pegarLivros();
    livros = livros.filter(l => l.id !== id);
    salvarLivros(livros);

    fecharModais();
    renderizarLivros();
    atualizarLogin();
    atualizarMapa();
    mostrarToast("Livro removido do catálogo com sucesso.");
}

// Cadastro de Livro
document.getElementById("formLivro").addEventListener("submit", function(event) {
    event.preventDefault();
    const usuario = pegarUsuarioLogado();

    if (!usuario) {
        fecharModais();
        abrirLogin();
        mostrarToast("Faça login para cadastrar um livro.");
        return;
    }

    const titulo = document.getElementById("livroTitulo").value.trim();
    const autor = document.getElementById("livroAutor").value.trim();
    const genero = document.getElementById("livroGenero").value;
    const tipo = document.getElementById("livroTipo").value;
    const preco = document.getElementById("livroPreco").value;
    const local = document.getElementById("livroLocal").value.trim();
    const descricao = document.getElementById("livroDescricao").value.trim();
    const urlImagem = document.getElementById("livroImagemURL") ? document.getElementById("livroImagemURL").value.trim() : "";
    const arquivo = document.getElementById("livroImagem").files[0];

    const latBase = -23.5505 + (Math.random() - 0.5) * 0.12;
    const lngBase = -46.6333 + (Math.random() - 0.5) * 0.12;

    const salvarENotificar = function(capaFinal = "") {
        const livros = pegarLivros();
        const novoLivro = {
            id: Date.now(),
            titulo,
            autor,
            genero,
            categoria: genero,
            tipo,
            preco: tipo === "Venda" ? Number(preco || 0) : 0,
            local,
            lat: latBase,
            lng: lngBase,
            descricao,
            imagem: capaFinal || urlImagem || "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600",
            avaliacao: 5.0,
            usuarioId: usuario.id,
            usuarioNome: usuario.nome,
            dataCadastro: new Date().toISOString().split("T")[0]
        };

        livros.unshift(novoLivro);
        salvarLivros(livros);

        renderizarLivros();
        atualizarLogin();
        atualizarMapa();
        adicionarPontos(30, "Publicação de Livro");

        fecharModais();
        mostrarToast(`<strong>"${titulo}"</strong> foi publicado com sucesso no catálogo! (+30 pts)`);
        document.getElementById("formLivro").reset();
        ajustarCampoPreco();
    };

    if (arquivo) {
        const reader = new FileReader();
        reader.onload = function(e) {
            salvarENotificar(e.target.result);
        };
        reader.readAsDataURL(arquivo);
    } else {
        salvarENotificar(urlImagem);
    }
});


/* ==========================================
   9. CLUBES DO LIVRO & SALA DO CLUBE COMPLETA
========================================== */

function pegarClubesMembros() {
    return JSON.parse(localStorage.getItem("trocaBookClubesMembros")) || [];
}
function salvarClubesMembros(membros) {
    localStorage.setItem("trocaBookClubesMembros", JSON.stringify(membros));
}

function renderizarClubes() {
    const container = document.getElementById("listaClubes");
    const clubes = pegarClubes();
    const meusClubes = pegarClubesMembros();

    container.innerHTML = clubes.map(clube => {
        const participando = meusClubes.includes(clube.id);

        return `
            <article class="club-card-pro ${clube.destaque ? 'destaque' : ''}">
                <div class="club-top-bar">
                    <span class="club-avatar-icon">CLUBE</span>
                    <span class="club-status-badge ${clube.status === 'ABERTO' ? 'aberto' : ''}">${clube.status}</span>
                </div>

                <h3>${escaparHTML(clube.nome)}</h3>
                <p>${escaparHTML(clube.descricao)}</p>

                <div class="club-schedule-box">
                    <strong>${clube.membros} leitores participando</strong><br>
                    ${escaparHTML(clube.encontro)}<br>
                    ${clube.leituraAtual ? `<em>Lendo: ${escaparHTML(clube.leituraAtual)}</em>` : ''}
                </div>

                <div style="display: flex; gap: 8px; margin-top: auto;">
                    <button class="btn-primary full btn-sm" onclick="abrirSalaClube(${clube.id})">
                        Acessar Sala do Clube ➔
                    </button>
                    <button class="${participando ? 'btn-secondary' : 'btn-ghost'} btn-sm" onclick="alternarClube(${clube.id})">
                        ${participando ? 'Membro' : 'Participar'}
                    </button>
                </div>
            </article>
        `;
    }).join("");
}

// Sala Exclusiva do Clube
function abrirSalaClube(clubeId) {
    const clube = pegarClubes().find(c => c.id === clubeId);
    if (!clube) return;

    const container = document.getElementById("modalSalaClubeConteudo");
    const msgsHTML = (clube.mensagensChat || []).map(m => `
        <div class="club-chat-msg">
            <strong>${escaparHTML(m.autor)} • <span style="font-weight: 400; color: var(--texto-muted);">${escaparHTML(m.tempo)}</span></strong>
            <p>${escaparHTML(m.texto)}</p>
        </div>
    `).join("");

    container.innerHTML = `
        <div class="club-room-header">
            <span class="tag tag-troca">Sala Virtual do Clube</span>
            <h2 style="font-size: 26px; color: var(--roxo-dark); margin: 6px 0 4px;">${escaparHTML(clube.nome)}</h2>
            <p style="color: var(--texto-secundario); font-size: 14px;">${escaparHTML(clube.descricao)}</p>
        </div>

        <div class="club-room-grid">
            <div class="club-room-section">
                <h4 style="font-size: 16px; color: var(--roxo-dark); margin-bottom: 8px;">📖 Leitura Atual do Clube</h4>
                <div style="background: white; border: 1.5px solid var(--borda-fina); border-radius: 12px; padding: 14px; margin-bottom: 14px;">
                    <strong style="color: var(--roxo); font-size: 15px;">${escaparHTML(clube.leituraAtual || 'Em votação')}</strong>
                    <p style="font-size: 12.5px; color: var(--texto-secundario); margin-top: 4px;">${escaparHTML(clube.progressoLeitura || 'Progresso: Metade concluída')}</p>
                </div>

                <h4 style="font-size: 15px; color: var(--roxo-dark); margin-bottom: 6px;">📅 Próximo Encontro</h4>
                <p style="font-size: 13px; color: var(--texto-secundario); margin-bottom: 14px;">${escaparHTML(clube.proximoEncontro || clube.encontro)}</p>

                <h4 style="font-size: 15px; color: var(--roxo-dark); margin-bottom: 6px;">🗳️ Votação da Próxima Leitura</h4>
                <div style="background: var(--roxo-soft); border-radius: 10px; padding: 10px; font-size: 13px; margin-bottom: 14px;">
                    <span>Votação ativa: <strong>${escaparHTML(clube.votacaoAberta || 'Obras do próximo mês')}</strong></span>
                    <button class="btn-secondary btn-sm full" style="margin-top: 8px;" onclick="votarProximoLivro(${clube.id})">
                        Votar no Meu Favorito (+10 pts)
                    </button>
                </div>

                <h4 style="font-size: 15px; color: var(--roxo-dark); margin-bottom: 6px;">👥 Leitores Nesta Sala</h4>
                <div class="club-members-avatars">
                    <span class="member-avatar-chip">Mariana Costa</span>
                    <span class="member-avatar-chip">Lucas Andrade</span>
                    <span class="member-avatar-chip">Beatriz Nogueira</span>
                    <span class="member-avatar-chip">+${clube.membros - 3} outros</span>
                </div>
            </div>

            <div class="club-room-section">
                <h4 style="font-size: 16px; color: var(--roxo-dark);">💬 Chat & Debate do Clube</h4>
                <div class="club-chat-history" id="clubRoomChatHistory">
                    ${msgsHTML || '<p style="font-size: 12px; color: var(--texto-muted); text-align: center; padding: 20px;">Nenhuma mensagem ainda. Comece a conversa!</p>'}
                </div>

                <form onsubmit="enviarMensagemSalaClube(${clube.id}, event)" style="display: flex; gap: 8px;">
                    <input type="text" id="clubRoomInput" placeholder="Envie sua mensagem para o clube..." required style="padding: 9px 12px; font-size: 13px;">
                    <button type="submit" class="btn-primary btn-sm">Enviar</button>
                </form>
            </div>
        </div>
    `;

    abrirModal("modalSalaClube");
}

function enviarMensagemSalaClube(clubeId, event) {
    event.preventDefault();
    const usuario = pegarUsuarioLogado();
    if (!usuario) {
        abrirLogin();
        mostrarToast("Faça login para interagir no chat do clube.");
        return;
    }

    const input = document.getElementById("clubRoomInput");
    const texto = input.value.trim();
    if (!texto) return;

    let clubes = pegarClubes();
    const clube = clubes.find(c => c.id === clubeId);
    if (!clube) return;

    if (!clube.mensagensChat) clube.mensagensChat = [];
    clube.mensagensChat.push({
        autor: usuario.nome,
        texto: texto,
        tempo: "Agora"
    });

    salvarClubes(clubes);
    abrirSalaClube(clubeId);
    adicionarPontos(10, "Mensagem no Clube");
    mostrarToast("Mensagem enviada na sala do clube! (+10 pts)");
}

function votarProximoLivro(clubeId) {
    const usuario = pegarUsuarioLogado();
    if (!usuario) {
        abrirLogin();
        return;
    }
    adicionarPontos(10, "Voto Literário no Clube");
    mostrarToast("Voto registrado com sucesso para a próxima leitura coletiva! (+10 pts)");
}

function alternarClube(id) {
    const usuario = pegarUsuarioLogado();
    if (!usuario) {
        abrirLogin();
        mostrarToast("Faça login para participar dos clubes.");
        return;
    }

    let membros = pegarClubesMembros();
    let clubes = pegarClubes();
    const clube = clubes.find(c => c.id === id);
    if (!clube) return;

    if (membros.includes(id)) {
        membros = membros.filter(mId => mId !== id);
        clube.membros = Math.max(1, clube.membros - 1);
        salvarClubesMembros(membros);
        salvarClubes(clubes);
        renderizarClubes();
        mostrarToast(`Você saiu do clube "${clube.nome}".`);
    } else {
        membros.push(id);
        clube.membros += 1;
        salvarClubesMembros(membros);
        salvarClubes(clubes);
        renderizarClubes();
        adicionarPontos(20, "Ingresso em Clube");
        mostrarToast(`Bem-vindo(a) ao clube <strong>"${clube.nome}"</strong>! (+20 pts)`);
    }
}

// Criar Clube
document.getElementById("formNovoClube").addEventListener("submit", function(e) {
    e.preventDefault();
    const usuario = pegarUsuarioLogado();
    if (!usuario) {
        fecharModais();
        abrirLogin();
        mostrarToast("Faça login para criar um clube.");
        return;
    }

    const nome = document.getElementById("clubeNome").value.trim();
    const descricao = document.getElementById("clubeDescricao").value.trim();
    const encontro = document.getElementById("clubeEncontro").value.trim() || "A combinar com os membros";

    const clubes = pegarClubes();
    const novoClube = {
        id: Date.now(),
        nome,
        descricao,
        encontro,
        membros: 1,
        status: "ABERTO",
        destaque: false,
        leituraAtual: "Primeira leitura a definir em votação",
        mensagensChat: []
    };

    clubes.unshift(novoClube);
    salvarClubes(clubes);

    let membros = pegarClubesMembros();
    membros.push(novoClube.id);
    salvarClubesMembros(membros);

    renderizarClubes();
    adicionarPontos(40, "Criação de Clube");
    fecharModais();
    mostrarToast(`Clube <strong>"${nome}"</strong> criado com sucesso! (+40 pts)`);
    this.reset();
});


/* ==========================================
   10. MURAL DE DISCUSSÕES
========================================== */

function renderizarDiscussoes() {
    const container = document.getElementById("listaDiscussoes");
    const discussoes = pegarDiscussoes();

    container.innerHTML = discussoes.map(disc => {
        const comentariosHTML = disc.comentarios.map(c => `
            <div class="comment-item">
                <strong>${escaparHTML(c.autor)}</strong>
                <small>${escaparHTML(c.data)}</small>
                <p>${escaparHTML(c.texto)}</p>
            </div>
        `).join("");

        return `
            <div class="discussion-box-pro">
                <div class="discussion-user-header">
                    <div class="avatar">${disc.autorAvatar || 'U'}</div>
                    <div class="discussion-meta">
                        <strong>${escaparHTML(disc.autorNome)}</strong>
                        <small>${escaparHTML(disc.data)}</small>
                    </div>
                </div>

                <div class="discussion-topic-title">
                    ${escaparHTML(disc.tema)}
                </div>

                ${disc.detalhe ? `<p class="discussion-body-text">${escaparHTML(disc.detalhe)}</p>` : ''}

                <div class="discussion-interaction-bar">
                    <button class="btn-like-pill" onclick="curtirDiscussao(${disc.id})">
                        Curtir (${disc.curtidas})
                    </button>
                    <span style="font-size: 13px; color: var(--texto-secundario);">
                        ${disc.comentarios.length} Comentários
                    </span>
                </div>

                <div class="comments-thread">
                    <div class="comments-list-box">
                        ${comentariosHTML}
                    </div>

                    <form class="comment-form-row" onsubmit="enviarComentario(${disc.id}, event)">
                        <input type="text" placeholder="Compartilhe sua visão literária..." required id="commentInput_${disc.id}">
                        <button type="submit" class="btn-primary btn-sm">Comentar</button>
                    </form>
                </div>
            </div>
        `;
    }).join("");
}

function curtirDiscussao(id) {
    const discussoes = pegarDiscussoes();
    const disc = discussoes.find(d => d.id === id);
    if (!disc) return;

    disc.curtidas += 1;
    salvarDiscussoes(discussoes);
    renderizarDiscussoes();
    adicionarPontos(5, "Interação no Fórum");
    mostrarToast("Curtida registrada com sucesso! (+5 pts)");
}

function enviarComentario(id, event) {
    event.preventDefault();
    const usuario = pegarUsuarioLogado();
    if (!usuario) {
        abrirLogin();
        mostrarToast("Entre na sua conta para comentar.");
        return;
    }

    const input = document.getElementById(`commentInput_${id}`);
    const texto = input.value.trim();
    if (!texto) return;

    const discussoes = pegarDiscussoes();
    const disc = discussoes.find(d => d.id === id);
    if (!disc) return;

    disc.comentarios.push({
        autor: usuario.nome,
        data: "Agora mesmo",
        texto: texto
    });

    salvarDiscussoes(discussoes);
    renderizarDiscussoes();
    adicionarPontos(10, "Comentário Literário");
    mostrarToast("Comentário publicado no mural! (+10 pts)");
}

document.getElementById("formNovaDiscussao").addEventListener("submit", function(e) {
    e.preventDefault();
    const usuario = pegarUsuarioLogado();
    if (!usuario) {
        fecharModais();
        abrirLogin();
        mostrarToast("Faça login para iniciar debates.");
        return;
    }

    const tema = document.getElementById("discTema").value.trim();
    const detalhe = document.getElementById("discDetalhe").value.trim();

    const discussoes = pegarDiscussoes();
    discussoes.unshift({
        id: Date.now(),
        autorNome: usuario.nome,
        autorAvatar: usuario.nome.charAt(0).toUpperCase(),
        data: "Agora mesmo",
        tema,
        detalhe,
        curtidas: 1,
        comentarios: []
    });

    salvarDiscussoes(discussoes);
    renderizarDiscussoes();
    adicionarPontos(15, "Novo Debate");
    fecharModais();
    mostrarToast("Novo debate publicado no mural com sucesso! (+15 pts)");
    this.reset();
});


/* ==========================================
   11. BIBLIOTECA DIGITAL & LEITOR INTEGRADO
========================================== */

let filtroTipoPDFAtual = "todos";

function renderizarPDFs(lista = null) {
    const container = document.getElementById("listaPDFs");
    let pdfs = lista || pegarPDFs();

    if (filtroTipoPDFAtual === "Livro") pdfs = pdfs.filter(p => p.tipo === "Livro");
    if (filtroTipoPDFAtual === "Mangá") pdfs = pdfs.filter(p => p.tipo === "Mangá");
    if (filtroTipoPDFAtual === "Conto") pdfs = pdfs.filter(p => p.tipo === "Conto");
    if (filtroTipoPDFAtual === "disponivel") pdfs = pdfs.filter(p => p.disponivel !== false);

    if (pdfs.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1; padding: 40px; text-align: center; background: var(--card-soft); border-radius: 18px;">
                <h4>Nenhum arquivo digital encontrado</h4>
                <p style="font-size: 13px; color: var(--texto-secundario);">Tente limpar os filtros digitais.</p>
            </div>
        `;
        return;
    }

    const usuario = pegarUsuarioLogado();

    container.innerHTML = pdfs.map(pdf => {
        const disponivel = pdf.disponivel !== false;
        const emprestadoParaMim = usuario && pdf.emprestadoPara === usuario.id;
        const capaSrc = pdf.imagem || "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600";

        return `
            <article class="pdf-card-pro">
                <div class="pdf-cover-thumb">
                    <img src="${capaSrc}" alt="Capa" onerror="this.src='https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600'">
                </div>

                <div class="book-info-row">
                    <span class="book-genre-badge">${escaparHTML(pdf.tipo)}</span>
                    <span style="font-size: 11px; color: var(--texto-muted);">${escaparHTML(pdf.genero || 'Domínio Público')}</span>
                </div>

                <h3 style="font-size: 18px; color: var(--roxo-dark); margin: 6px 0 2px;">${escaparHTML(pdf.titulo)}</h3>
                <p style="color: var(--roxo); font-size: 13px; font-weight: 600; margin-bottom: 8px;">por ${escaparHTML(pdf.autor)}</p>

                <div class="pdf-status-row">
                    ${disponivel 
                        ? '<span style="color: var(--verde-txt);">Disponível para empréstimo</span>' 
                        : (emprestadoParaMim 
                            ? '<span style="color: var(--roxo);">Emprestado para você</span>' 
                            : '<span style="color: var(--vermelho-txt);">Emprestado no momento</span>')}
                </div>

                <p style="font-size: 13px; color: var(--texto-secundario); margin-bottom: 12px; line-height: 1.45;">
                    ${escaparHTML(pdf.descricao || "Obra digital disponível para leitura comunitária.")}
                </p>

                <div class="pdf-actions-row">
                    ${disponivel ? `
                        <button class="btn-primary btn-sm full" onclick="emprestarPDF(${pdf.id})">
                            Pegar Emprestado
                        </button>
                    ` : (emprestadoParaMim ? `
                        <button class="btn-secondary btn-sm full" onclick="devolverPDF(${pdf.id})">
                            Devolver Obra
                        </button>
                    ` : `
                        <button class="btn-secondary btn-sm full" disabled style="opacity: 0.5;">
                            Emprestado
                        </button>
                    `)}

                    <button class="btn-secondary btn-sm" onclick="abrirLeitorDigital(${pdf.id})">
                        Ler na Tela
                    </button>
                </div>
            </article>
        `;
    }).join("");
}

function filtrarTipoPDF(tipo, btn) {
    filtroTipoPDFAtual = tipo;
    document.querySelectorAll(".digital-chips .chip-pro").forEach(c => c.classList.remove("active"));
    if (btn) btn.classList.add("active");
    renderizarPDFs();
}

function filtrarPDFs() {
    const busca = document.getElementById("buscaPDF").value.toLowerCase().trim();
    const pdfs = pegarPDFs();
    const filtrados = pdfs.filter(p => 
        p.titulo.toLowerCase().includes(busca) || 
        p.autor.toLowerCase().includes(busca) ||
        (p.genero && p.genero.toLowerCase().includes(busca))
    );
    renderizarPDFs(filtrados);
}

function emprestarPDF(id) {
    const usuario = pegarUsuarioLogado();
    if (!usuario) {
        abrirLogin();
        mostrarToast("Faça login para solicitar empréstimos digitais.");
        return;
    }

    const pdfs = pegarPDFs();
    const pdf = pdfs.find(p => p.id === id);
    if (!pdf) return;

    pdf.disponivel = false;
    pdf.emprestadoPara = usuario.id;
    salvarPDFs(pdfs);

    renderizarPDFs();
    atualizarLogin();
    adicionarPontos(15, "Empréstimo Digital");
    mostrarToast(`<strong>"${pdf.titulo}"</strong> foi emprestado para você por 14 dias! (+15 pts)`);
}

function devolverPDF(id) {
    const pdfs = pegarPDFs();
    const pdf = pdfs.find(p => p.id === id);
    if (!pdf) return;

    pdf.disponivel = true;
    pdf.emprestadoPara = null;
    salvarPDFs(pdfs);

    renderizarPDFs();
    atualizarLogin();
    adicionarPontos(10, "Devolução Digital");
    mostrarToast(`Obrigado por devolver <strong>"${pdf.titulo}"</strong> para o acervo! (+10 pts)`);
}

// Leitor Digital
function abrirLeitorDigital(id) {
    const pdf = pegarPDFs().find(p => p.id === id);
    if (!pdf) return;

    document.getElementById("readerBookTitle").textContent = pdf.titulo;
    document.getElementById("readerBookAuthor").textContent = `por ${pdf.autor}`;

    const body = document.getElementById("readerBody");
    if (pdf.conteudoTexto) {
        body.innerHTML = `
            <div style="white-space: pre-line; line-height: 1.85;">
                ${escaparHTML(pdf.conteudoTexto)}
            </div>
        `;
    } else if (pdf.arquivo) {
        body.innerHTML = `
            <iframe src="${pdf.arquivo}" style="width: 100%; height: 100%; border: none;"></iframe>
        `;
    } else {
        body.innerHTML = `
            <p>Arquivo disponível para leitura e download pela comunidade.</p>
        `;
    }

    abrirModal("modalLeitorDigital");
    adicionarPontos(10, "Sessão de Leitura Digital");
}

let readerFontSize = 17;
function alterarTamanhoFonteReader(delta) {
    readerFontSize = Math.max(13, Math.min(28, readerFontSize + delta * 2));
    document.getElementById("readerBody").style.fontSize = `${readerFontSize}px`;
}

let readerTheme = 0;
function alternarTemaReader() {
    const body = document.getElementById("readerBody");
    readerTheme = (readerTheme + 1) % 3;
    body.classList.remove("reader-sepia", "reader-dark");
    if (readerTheme === 1) body.classList.add("reader-sepia");
    if (readerTheme === 2) body.classList.add("reader-dark");
}

// Cadastro de PDF
document.getElementById("formPDF").addEventListener("submit", function(e) {
    e.preventDefault();
    const usuario = pegarUsuarioLogado();
    if (!usuario) {
        fecharModais();
        abrirLogin();
        mostrarToast("Faça login para adicionar e-books.");
        return;
    }

    const titulo = document.getElementById("pdfTitulo").value.trim();
    const autor = document.getElementById("pdfAutor").value.trim();
    const tipo = document.getElementById("pdfTipo").value;
    const genero = document.getElementById("pdfGenero").value.trim() || "Geral";
    const imagemURL = document.getElementById("pdfImagemURL") ? document.getElementById("pdfImagemURL").value.trim() : "";
    const descricao = document.getElementById("pdfDescricao").value.trim();
    const arquivo = document.getElementById("pdfArquivo").files[0];

    if (!arquivo) {
        mostrarToast("Selecione um arquivo PDF ou TXT.");
        return;
    }

    const reader = new FileReader();
    reader.onload = function(event) {
        const pdfs = pegarPDFs();
        const novoPDF = {
            id: Date.now(),
            titulo,
            autor,
            tipo,
            genero,
            imagem: imagemURL || "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600",
            descricao,
            disponivel: true,
            emprestadoPara: null,
            arquivo: event.target.result,
            conteudoTexto: arquivo.type.includes("text") ? event.target.result : ""
        };

        pdfs.unshift(novoPDF);
        salvarPDFs(pdfs);

        renderizarPDFs();
        adicionarPontos(25, "Publicação de E-book");
        fecharModais();
        mostrarToast(`<strong>"${titulo}"</strong> adicionado ao acervo digital! (+25 pts)`);
        document.getElementById("formPDF").reset();
    };

    if (arquivo.type.includes("text")) {
        reader.readAsText(arquivo);
    } else {
        reader.readAsDataURL(arquivo);
    }
});


/* ==========================================
   12. MAPA INTERATIVO (LEAFLET.JS)
========================================== */

let mapaInstancia = null;
let mapaMarkers = [];
let filtroMapaAtual = "all";

function inicializarMapa() {
    const mapaElement = document.getElementById("mapaLeaflet");
    if (!mapaElement || typeof L === "undefined") return;

    if (mapaInstancia) {
        mapaInstancia.remove();
    }

    mapaInstancia = L.map('mapaLeaflet', {
        scrollWheelZoom: false
    }).setView([-23.5505, -46.6333], 12);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(mapaInstancia);

    atualizarMapa();
}

function criarIconeColorido(tipo) {
    let cor = "#6929d6";
    let texto = "T";

    if (tipo === "Venda") {
        cor = "#059669";
        texto = "$";
    } else if (tipo === "Doação") {
        cor = "#d97706";
        texto = "D";
    } else if (tipo === "Ponto") {
        cor = "#2563eb";
        texto = "P";
    }

    return L.divIcon({
        className: 'custom-map-pin',
        html: `
            <div style="
                background: ${cor};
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
                <span style="transform: rotate(45deg); font-size: 14px; font-weight: 800; color: white;">${texto}</span>
            </div>
        `,
        iconSize: [34, 34],
        iconAnchor: [17, 34],
        popupAnchor: [0, -34]
    });
}

function atualizarMapa() {
    if (!mapaInstancia) return;

    mapaMarkers.forEach(m => mapaInstancia.removeLayer(m));
    mapaMarkers = [];

    const livros = pegarLivros();
    const pontos = pegarPontosDeTroca();

    livros.forEach(livro => {
        if (!livro.lat || !livro.lng) return;
        if (filtroMapaAtual !== "all" && livro.tipo !== filtroMapaAtual) return;

        const icone = criarIconeColorido(livro.tipo);
        const marker = L.marker([livro.lat, livro.lng], { icon: icone }).addTo(mapaInstancia);

        const popupContent = `
            <div style="max-width: 200px; padding: 4px;">
                <span class="tag ${livro.tipo === 'Venda' ? 'tag-venda' : (livro.tipo === 'Doação' ? 'tag-doacao' : 'tag-troca')}">${livro.tipo}</span>
                <h4 style="margin: 6px 0 2px; font-size: 15px; color: #1f0f3d;">${escaparHTML(livro.titulo)}</h4>
                <p style="font-size: 12px; color: var(--texto-secundario);">por ${escaparHTML(livro.autor)}</p>
                <p style="font-size: 11px; color: var(--texto-muted); margin-bottom: 8px;">${escaparHTML(livro.local)}</p>
                <button class="btn-primary btn-sm full" onclick="abrirDetalhesLivro(${livro.id})">
                    Ver Livro
                </button>
            </div>
        `;

        marker.bindPopup(popupContent);
        mapaMarkers.push(marker);
    });

    if (filtroMapaAtual === "all" || filtroMapaAtual === "Ponto") {
        pontos.forEach(ponto => {
            const icone = criarIconeColorido("Ponto");
            const marker = L.marker([ponto.lat, ponto.lng], { icon: icone }).addTo(mapaInstancia);

            const popupContent = `
                <div style="max-width: 220px; padding: 4px;">
                    <span class="tag" style="background: var(--azul-bg); color: var(--azul-txt);">PONTO FIXO</span>
                    <h4 style="margin: 6px 0 2px; font-size: 15px; color: #1f0f3d;">${escaparHTML(ponto.nome)}</h4>
                    <p style="font-size: 11.5px; color: var(--texto-secundario); margin-bottom: 4px;">${escaparHTML(ponto.descricao)}</p>
                    <p style="font-size: 11px; color: var(--texto-muted);">${escaparHTML(ponto.local)}</p>
                </div>
            `;

            marker.bindPopup(popupContent);
            mapaMarkers.push(marker);
        });
    }
}

function filtrarMapa(tipo, btn) {
    filtroMapaAtual = tipo;
    document.querySelectorAll(".map-filters-strip button").forEach(b => b.classList.remove("active"));
    if (btn) btn.classList.add("active");
    atualizarMapa();
}

function centralizarMinhaLocalizacao() {
    if (navigator.geolocation && mapaInstancia) {
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                const lat = pos.coords.latitude;
                const lng = pos.coords.longitude;
                mapaInstancia.setView([lat, lng], 14);

                const userIcon = L.divIcon({
                    className: 'user-map-pin',
                    html: `<div style="background: #2563eb; width: 22px; height: 22px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 14px rgba(37,99,235,0.8);"></div>`,
                    iconSize: [22, 22],
                    iconAnchor: [11, 11]
                });

                L.marker([lat, lng], { icon: userIcon }).addTo(mapaInstancia).bindPopup("<strong>Sua Localização Atual</strong>").openPopup();
                mostrarToast("Mapa centralizado na sua localização!");
            },
            () => {
                mostrarToast("Não foi possível obter o sinal GPS.");
            }
        );
    } else {
        mostrarToast("Geolocalização indisponível.");
    }
}

function centralizarLivroNoMapa(lat, lng) {
    fecharModais();
    document.getElementById("mapa").scrollIntoView({ behavior: "smooth" });
    if (mapaInstancia) {
        setTimeout(() => {
            mapaInstancia.setView([lat, lng], 15);
        }, 500);
    }
}


/* ==========================================
   13. GAMIFICAÇÃO & MEDALHAS
========================================== */

function pegarPontos() {
    return Number(localStorage.getItem("trocaBookPontos") || 180);
}

function adicionarPontos(valor, motivo = "") {
    let pontos = pegarPontos() + valor;
    localStorage.setItem("trocaBookPontos", pontos);

    atualizarGamificacao();

    const bannerPoints = document.getElementById("bannerUserPoints");
    if (bannerPoints) bannerPoints.textContent = pontos;

    if (motivo) {
        let notifs = pegarNotificacoes();
        notifs.unshift({
            id: Date.now(),
            texto: `Você ganhou +${valor} pontos por: ${motivo}!`,
            tempo: "Agora",
            lida: false
        });
        salvarNotificacoes(notifs);
        renderizarNotificacoes();
    }
}

function atualizarGamificacao() {
    const pontos = pegarPontos();
    const userPointsEl = document.getElementById("userPoints");
    if (userPointsEl) userPointsEl.textContent = pontos;

    let nivel = 1;
    let nomeNivel = "Leitor Iniciante";
    let minPontos = 0;
    let maxPontos = 100;

    if (pontos >= 1000) {
        nivel = 5;
        nomeNivel = "Mestre Literário";
        minPontos = 1000;
        maxPontos = 2500;
    } else if (pontos >= 500) {
        nivel = 4;
        nomeNivel = "Devorador de Livros";
        minPontos = 500;
        maxPontos = 1000;
    } else if (pontos >= 300) {
        nivel = 3;
        nomeNivel = "Leitor Entusiasta";
        minPontos = 300;
        maxPontos = 500;
    } else if (pontos >= 100) {
        nivel = 2;
        nomeNivel = "Leitor Curioso";
        minPontos = 100;
        maxPontos = 300;
    }

    const progressoPerc = Math.min(100, Math.max(0, Math.round(((pontos - minPontos) / (maxPontos - minPontos)) * 100)));

    const levelBadge = document.getElementById("userLevelBadge");
    const levelName = document.getElementById("userLevelName");
    const levelNext = document.getElementById("userLevelNext");
    const progressBar = document.getElementById("levelProgressBar");
    const progressText = document.getElementById("levelProgressText");
    const bannerBadge = document.getElementById("bannerUserBadge");

    if (levelBadge) levelBadge.textContent = `Nível ${nivel}`;
    if (levelName) levelName.textContent = nomeNivel;
    if (levelNext) levelNext.textContent = `Faltam ${Math.max(0, maxPontos - pontos)} pts para o Nível ${nivel + 1}`;
    if (progressBar) progressBar.style.width = `${progressoPerc}%`;
    if (progressText) progressText.textContent = `${pontos} / ${maxPontos} pontos`;
    if (bannerBadge) bannerBadge.textContent = `Nível ${nivel} • ${nomeNivel}`;

    renderizarConquistas(pontos);
}

function renderizarConquistas(pontos) {
    const listEl = document.getElementById("achievementsList");
    if (!listEl) return;

    const conquistas = [
        { nome: "Boas-vindas", desc: "Criou sua conta na TrocaBook", desbloqueado: true },
        { nome: "Estante Aberta", desc: "Publicou livro no catálogo", desbloqueado: pegarLivros().length > 0 },
        { nome: "Membro de Clube", desc: "Ingressou em um clube de leitura", desbloqueado: pegarClubesMembros().length > 0 },
        { nome: "Voz Ativa", desc: "Participou do mural de discussões", desbloqueado: pontos >= 170 },
        { nome: "Leitor Exemplar", desc: "Acumulou mais de 300 pontos", desbloqueado: pontos >= 300 }
    ];

    listEl.innerHTML = conquistas.map(c => `
        <div class="achievement-item-row ${c.desbloqueado ? '' : 'locked'}">
            <div>
                <strong>${c.nome} ${c.desbloqueado ? '(Concluído)' : '(Bloqueado)'}</strong>
                <small>${c.desc}</small>
            </div>
        </div>
    `).join("");
}


/* ==========================================
   14. MEUS LIVROS & MEUS EMPRÉSTIMOS
========================================== */

function abrirModalMeusLivros() {
    const usuario = pegarUsuarioLogado();
    if (!usuario) {
        abrirLogin();
        return;
    }

    const meusLivros = pegarLivros().filter(l => l.usuarioId === usuario.id);
    const container = document.getElementById("meusLivrosContainer");

    if (meusLivros.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="text-align: center; padding: 40px; background: var(--card-soft); border-radius: 16px;">
                <h3>Você ainda não cadastrou livros</h3>
                <p style="color: var(--texto-secundario); font-size: 13px;">Dê nova vida aos livros guardados na estante!</p>
                <button class="btn-primary btn-sm" onclick="abrirModalCadastroLivro()" style="margin-top: 14px;">
                    + Cadastrar Meu Primeiro Livro
                </button>
            </div>
        `;
    } else {
        container.innerHTML = meusLivros.map(livro => `
            <div class="meu-livro-card-row">
                <div>
                    <h4>${escaparHTML(livro.titulo)}</h4>
                    <p>por ${escaparHTML(livro.autor)} • <span class="tag tag-troca">${livro.tipo}</span></p>
                </div>
                <div style="display: flex; gap: 8px;">
                    <button class="btn-secondary btn-sm" onclick="abrirDetalhesLivro(${livro.id})">Ver</button>
                    <button class="btn-secondary btn-sm" style="color: var(--vermelho-txt); border-color: #fca5a5;" onclick="excluirMeuLivro(${livro.id})">Excluir</button>
                </div>
            </div>
        `).join("");
    }

    abrirModal("modalMeusLivros");
}

function abrirModalMeusEmprestimos() {
    const usuario = pegarUsuarioLogado();
    if (!usuario) {
        abrirLogin();
        return;
    }

    const meusEmprestimos = pegarPDFs().filter(p => p.emprestadoPara === usuario.id);
    const container = document.getElementById("meusEmprestimosContainer");

    if (meusEmprestimos.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="text-align: center; padding: 40px; background: var(--card-soft); border-radius: 16px;">
                <h3>Nenhum empréstimo ativo no momento</h3>
                <p style="color: var(--texto-secundario); font-size: 13px;">Visite a Biblioteca Digital e pegue clássicos para ler!</p>
                <button class="btn-primary btn-sm" onclick="fecharModais(); document.getElementById('pdfs').scrollIntoView({behavior: 'smooth'});" style="margin-top: 14px;">
                    Explorar Biblioteca Digital
                </button>
            </div>
        `;
    } else {
        container.innerHTML = meusEmprestimos.map(pdf => `
            <div class="meu-livro-card-row">
                <div>
                    <h4>${escaparHTML(pdf.titulo)}</h4>
                    <p>por ${escaparHTML(pdf.autor)} • ${pdf.tipo}</p>
                </div>
                <div style="display: flex; gap: 8px;">
                    <button class="btn-primary btn-sm" onclick="abrirLeitorDigital(${pdf.id})">Ler Agora</button>
                    <button class="btn-secondary btn-sm" onclick="devolverPDF(${pdf.id}); abrirModalMeusEmprestimos();">Devolver</button>
                </div>
            </div>
        `).join("");
    }

    abrirModal("modalMeusEmprestimos");
}


/* ==========================================
   15. ESTATÍSTICAS
========================================== */

function atualizarEstatisticas() {
    const livros = pegarLivros();
    const usuarios = pegarUsuarios();
    const clubes = pegarClubes();

    const statLivros = document.getElementById("statTotalLivros");
    const statLeitores = document.getElementById("statTotalLeitores");
    const statClubes = document.getElementById("statTotalClubes");

    if (statLivros) statLivros.textContent = `${livros.length}+`;
    if (statLeitores) statLeitores.textContent = `${Math.max(usuarios.length * 15, 1800)}+`;
    if (statClubes) statClubes.textContent = `${clubes.length}`;
}


/* ==========================================
   16. EXPORTAÇÕES GLOBAIS (WINDOW)
========================================== */

window.abrirModal = abrirModal;
window.fecharModais = fecharModais;
window.abrirLogin = abrirLogin;
window.trocarParaCadastro = trocarParaCadastro;
window.abrirModalCadastroLivro = abrirModalCadastroLivro;
window.entrarComoVisitante = entrarComoVisitante;
window.logout = logout;
window.toggleUserDropdown = toggleUserDropdown;
window.toggleNotificacoes = toggleNotificacoes;
window.limparNotificacoes = limparNotificacoes;

window.sincronizarBuscaHeader = sincronizarBuscaHeader;
window.limparBuscaHeader = limparBuscaHeader;
window.buscarPeloHero = buscarPeloHero;
window.filtrarLivros = filtrarLivros;
window.filtrarAbaCatalogo = filtrarAbaCatalogo;
window.filtrarCategoriaRapida = filtrarCategoriaRapida;
window.limparFiltrosCatalogo = limparFiltrosCatalogo;
window.ordenarLivros = ordenarLivros;
window.ajustarCampoPreco = ajustarCampoPreco;

window.abrirDetalhesLivro = abrirDetalhesLivro;
window.abrirDetalhesLivroPorTitulo = abrirDetalhesLivroPorTitulo;
window.abrirModalPropostaTroca = abrirModalPropostaTroca;
window.enviarPropostaTroca = enviarPropostaTroca;
window.solicitarCompra = solicitarCompra;
window.solicitarDoacao = solicitarDoacao;
window.iniciarChatComLeitor = iniciarChatComLeitor;
window.abrirModalMensagens = abrirModalMensagens;
window.enviarMensagemChat = enviarMensagemChat;
window.excluirMeuLivro = excluirMeuLivro;

window.alternarClube = alternarClube;
window.abrirSalaClube = abrirSalaClube;
window.enviarMensagemSalaClube = enviarMensagemSalaClube;
window.votarProximoLivro = votarProximoLivro;

window.curtirDiscussao = curtirDiscussao;
window.enviarComentario = enviarComentario;

window.filtrarTipoPDF = filtrarTipoPDF;
window.filtrarPDFs = filtrarPDFs;
window.emprestarPDF = emprestarPDF;
window.devolverPDF = devolverPDF;
window.abrirLeitorDigital = abrirLeitorDigital;
window.alterarTamanhoFonteReader = alterarTamanhoFonteReader;
window.alternarTemaReader = alternarTemaReader;

window.filtrarMapa = filtrarMapa;
window.centralizarMinhaLocalizacao = centralizarMinhaLocalizacao;
window.centralizarLivroNoMapa = centralizarLivroNoMapa;

window.abrirModalMeusLivros = abrirModalMeusLivros;
window.abrirModalMeusEmprestimos = abrirModalMeusEmprestimos;


/* ==========================================
   17. INICIALIZAÇÃO GERAL
========================================== */

function inicializarApp() {
    atualizarLogin();
    renderizarLivros();
    renderizarClubes();
    renderizarDiscussoes();
    renderizarPDFs();
    atualizarEstatisticas();
    atualizarGamificacao();
    renderizarNotificacoes();

    setTimeout(() => {
        inicializarMapa();
    }, 450);

    console.log("TrocaBook v2.5.0 carregado com sucesso!");
}

if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", inicializarApp);
} else {
    inicializarApp();
}