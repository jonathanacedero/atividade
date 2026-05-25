// ===============================================
// EXPLICAÇÃO BÁSICA DO QUE VAMOS FAZER:
// ===============================================
// Este arquivo JavaScript controla toda a galeria de gatos
// Ele vai: mostrar gatos, colorir, filtrar e fazer buscas
// 
// CONCEITOS IMPORTANTES:
// - Array/Lista: é como um cesto de gatos 🧺
// - Objeto: é cada gato individual 🐱
// - map(): pega cada gato e faz algo com ele
// - filter(): escolhe apenas alguns gatos
// - reduce(): calcula uma coisa somando tudo

/*
╔════════════════════════════════════════════════════════════════════════╗
║           GALERIA DE GATOS - EXPLICAÇÃO SUPER SIMPLES 🐱             ║
╚════════════════════════════════════════════════════════════════════════╝

O QUE VAI ACONTECER:
===================

1️⃣  ATIVIDADE 1: Criar uma div com id "gatos"
    👉 Já existe no HTML (index.html)
    👉 É tipo uma caixa vazia que vai receber os gatos

2️⃣  ATIVIDADE 2: Mostrar cada gato com imagem e raça
    👉 Usamos MAP para transformar cada gato em um "cartão"
    👉 Tipo assim: Gato Persa → <img> + <nome>

3️⃣  ATIVIDADE 3: Clicar em um gato = mostrar alerta
    👉 Origem, ano de reconhecimento e temperamento
    👉 onClick = addEventListener + alert

4️⃣  ATIVIDADE 4: Botão para pintar vermelho
    👉 Gatos que SOLTAM PELO ficam vermelhos
    👉 Usamos a propriedade CSS: background-color

5️⃣  ATIVIDADE 5: Botão para pintar azul
    👉 Gatos dos ESTADOS UNIDOS ficam azuis

6️⃣  ATIVIDADE 6: Digitar e filtrar (roxo)
    👉 Campo de texto + botão FILTRAR
    👉 Procura em: raça, origem, temperamento
    👉 toLowerCase() = ignora maiúsculas/minúsculas
    👉 includes() = verifica se contém o texto

7️⃣  ATIVIDADE 7: Gatos após 2000
    👉 FILTER: pega só gatos de depois de 2000
    👉 Resultado no CONSOLE (F12)

8️⃣  ATIVIDADE 8: Média de anos
    👉 REDUCE: soma todos os anos e divide
    👉 Resultado no CONSOLE

9️⃣  ATIVIDADE 9: Não-EUA sem pelo
    👉 FILTER: gatos que NÃO são EUA E NÃO soltam pelo
    👉 Resultado no CONSOLE

🔟 ATIVIDADE 10: Prompt (opcional)
    👉 Pergunta qual gato quer ver
    👉 Redireciona para a imagem

═══════════════════════════════════════════════════════════════════════════

MÉTODOS USADOS (sem IF, FOR, SWITCH):
=====================================

MAP:    Transforma cada coisa em outra coisa
        catCatalog.map(gato => gato.raca)
        
FILTER: Escolhe só as coisas que passam no teste
        catCatalog.filter(gato => gato.soltaPelo)
        
REDUCE: Soma/acumula tudo
        catCatalog.reduce((soma, gato) => soma + gato.ano, 0)
        
FIND:   Acha A PRIMEIRA coisa que passou no teste
        catCatalog.find(gato => gato.raca === 'Persa')
        
FOREACH: Pega cada coisa e faz algo
         array.forEach(item => item.addEventListener(...))

═══════════════════════════════════════════════════════════════════════════
*/

// CATÁLOGO COM TODOS OS GATOS
const catCatalog = [
    {
        raca: 'Persa',
        origem: 'Irã',
        anoReconhecimento: 1871,
        soltaPelo: true,
        temperamento: 'Calmo, afetuoso e silencioso',
        imagem: '/gatos/persian.jpg'
    },
    {
        raca: 'Siamês',
        origem: 'Tailândia',
        anoReconhecimento: 1878,
        soltaPelo: true,
        temperamento: 'Brincalhão, vocal e inteligente',
        imagem: '/gatos/siamese.jpg'
    },
    {
        raca: 'Maine Coon',
        origem: 'Estados Unidos',
        anoReconhecimento: 1976,
        soltaPelo: true,
        temperamento: 'Gentil, amigável e gigante',
        imagem: '/gatos/maine_coon.jpg'
    },
    {
        raca: 'Sphynx',
        origem: 'Canadá',
        anoReconhecimento: 2005,
        soltaPelo: false,
        temperamento: 'Extrovertido, enérgico e apegado',
        imagem: '/gatos/sphynx.jpg'
    },
    {
        raca: 'Bengal',
        origem: 'Estados Unidos',
        anoReconhecimento: 1983,
        soltaPelo: true,
        temperamento: 'Ativo, curioso e independente',
        imagem: '/gatos/bengal.jpg'
    },
    {
        raca: 'Ragdoll',
        origem: 'Estados Unidos',
        anoReconhecimento: 1960,
        soltaPelo: true,
        temperamento: 'Dócil, tranquilo e carinhoso',
        imagem: '/gatos/ragdoll.jpg'
    },
    {
        raca: 'British Shorthair',
        origem: 'Reino Unido',
        anoReconhecimento: 1870,
        soltaPelo: true,
        temperamento: 'Sossegado, leal e paciente',
        imagem: '/gatos/british_shorthair.jpg'
    },
    {
        raca: 'Scottish Fold',
        origem: 'Escócia',
        anoReconhecimento: 1966,
        soltaPelo: true,
        temperamento: 'Amoroso, companheiro e adaptável',
        imagem: '/gatos/scottish_fold.jpg'
    },
    {
        raca: 'American Curl',
        origem: 'Estados Unidos',
        anoReconhecimento: 1986,
        soltaPelo: true,
        temperamento: 'Orelhas curvadas, interativo e alegre',
        imagem: '/gatos/american_curl.jpg'
    },
    {
        raca: 'Exótico',
        origem: 'Estados Unidos',
        anoReconhecimento: 1966,
        soltaPelo: true,
        temperamento: 'Preguiçoso, brincalhão e afetuoso',
        imagem: '/gatos/exotic_shorthair.jpg'
    },
    {
        raca: 'Munchkin',
        origem: 'Estados Unidos',
        anoReconhecimento: 2003,
        soltaPelo: true,
        temperamento: 'Pernas curtas, veloz e muito dócil',
        imagem: '/gatos/munchkin.jpg'
    },
    {
        raca: 'Devon Rex',
        origem: 'Reino Unido',
        anoReconhecimento: 1979,
        soltaPelo: false,
        temperamento: 'Travesso, palhaço e apegado',
        imagem: '/gatos/devon_rex.jpg'
    },
    {
        raca: 'Abissínio',
        origem: 'Etiópia',
        anoReconhecimento: 1882,
        soltaPelo: true,
        temperamento: 'Super ativo, atlético e expressivo',
        imagem: '/gatos/abyssinian.jpg'
    },
    {
        raca: 'Ocicat',
        origem: 'Estados Unidos',
        anoReconhecimento: 1987,
        soltaPelo: true,
        temperamento: 'Aparência selvagem, sociável e treinável',
        imagem: '/gatos/ocicat.jpg'
    },
    {
        raca: 'Egyptian Mau',
        origem: 'Egito',
        anoReconhecimento: 1956,
        soltaPelo: true,
        temperamento: 'Rápido, leal e independente',
        imagem: '/gatos/egyptian_mau.jpg'
    },
    {
        raca: 'Savannah',
        origem: 'Estados Unidos',
        anoReconhecimento: 2001,
        soltaPelo: true,
        temperamento: 'Extremamente alto, ativo e inteligente',
        imagem: '/gatos/savannah.jpg'
    },
    {
        raca: 'Toyger',
        origem: 'Estados Unidos',
        anoReconhecimento: 2007,
        soltaPelo: true,
        temperamento: 'Parece um tigre, amigável e focado',
        imagem: '/gatos/toyger.jpg'
    },
    {
        raca: 'Burmese',
        origem: 'Mianmar',
        anoReconhecimento: 1936,
        soltaPelo: true,
        temperamento: 'Sociável, brincalhão e confiante',
        imagem: '/gatos/burmese.jpg'
    },
    {
        raca: 'Birmanês',
        origem: 'França',
        anoReconhecimento: 1925,
        soltaPelo: true,
        temperamento: 'Doce, gentil e curioso',
        imagem: '/gatos/birman.jpg'
    },
    {
        raca: 'Singapura',
        origem: 'Singapura',
        anoReconhecimento: 1982,
        soltaPelo: true,
        temperamento: 'Pequeno, curioso e muito ativo',
        imagem: '/gatos/singapura.jpg'
    },
    {
        raca: 'Korat',
        origem: 'Tailândia',
        anoReconhecimento: 1965,
        soltaPelo: true,
        temperamento: 'Observador, apegado ao dono e calmo',
        imagem: '/gatos/korat.jpg'
    },
    {
        raca: 'Bobtail Japonês',
        origem: 'Japão',
        anoReconhecimento: 1976,
        soltaPelo: true,
        temperamento: 'Rabo curto, expressivo e ativo',
        imagem: '/gatos/japanese_bobtail.jpg'
    },
    {
        raca: 'Russian Blue',
        origem: 'Rússia',
        anoReconhecimento: 1912,
        soltaPelo: true,
        temperamento: 'Tímido, inteligente e reservado',
        imagem: '/gatos/russian_blue.jpg'
    },
    {
        raca: 'Norueguês da Floresta',
        origem: 'Noruega',
        anoReconhecimento: 1977,
        soltaPelo: true,
        temperamento: 'Independente, amigável e robusto',
        imagem: '/gatos/norwegian_forest_cat.jpg'
    },
    {
        raca: 'Chartreux',
        origem: 'França',
        anoReconhecimento: 1928,
        soltaPelo: true,
        temperamento: 'Gentil, silencioso e excelente caçador',
        imagem: '/gatos/chartreux.jpg'
    },
    {
        raca: 'Siberiano',
        origem: 'Rússia',
        anoReconhecimento: 1990,
        soltaPelo: true,
        temperamento: 'Pelagem tripla, brincalhão e hipoalergênico',
        imagem: '/gatos/siberian.jpg'
    },
    {
        raca: 'Bombaim',
        origem: 'Estados Unidos',
        anoReconhecimento: 1970,
        soltaPelo: true,
        temperamento: 'Alerta, amigável e miado baixo',
        imagem: '/gatos/bombay.jpg'
    },
    {
        raca: 'Manx',
        origem: 'Ilha de Man',
        anoReconhecimento: 1920,
        soltaPelo: true,
        temperamento: 'Sem cauda, brincalhão e inteligente',
        imagem: '/gatos/manx.jpg'
    },
    {
        raca: 'Turco de Van',
        origem: 'Turquia',
        anoReconhecimento: 1969,
        soltaPelo: true,
        temperamento: 'Gosta de água, energético e inteligente',
        imagem: '/gatos/turkish_van.jpg'
    },
    {
        raca: 'Havana Brown',
        origem: 'Reino Unido',
        anoReconhecimento: 1958,
        soltaPelo: true,
        temperamento: 'Exigente por atenção, brincalhão e dócil',
        imagem: '/gatos/havana_brown.jpg'
    }
];

// ===============================================
// PASSO 1: PEGAR OS ELEMENTOS DO HTML
// ===============================================
// Aqui estamos procurando as caixas na página (getElementById)

const gatosContainer = document.getElementById('gatos');
// ATIVIDADE 1: Este é o div onde vão aparecer os gatos

const btnShed = document.getElementById('btnShed');
// ATIVIDADE 4: Botão para colorir de vermelho

const btnUSA = document.getElementById('btnUSA');
// ATIVIDADE 5: Botão para colorir de azul

// ATIVIDADE 6: Botão e campo de filtro
const btnFiltrar = document.getElementById('btnFiltrar');
const campoFiltro = document.getElementById('campoFiltro');

// ===============================================
// ATIVIDADE 2 e 3: CRIAR E EXIBIR CARDS DOS GATOS
// ===============================================

const criarCard = (gato, index) => `
    <article class="gato-item" data-index="${index}">
        <img src="${gato.imagem}" alt="${gato.raca}">
        <div class="info">
            <h2>${gato.raca}</h2>
        </div>
    </article>
`;

const exibirGatos = () => {
    // Transforma cada gato em HTML
    gatosContainer.innerHTML = catCatalog.map(criarCard).join('');
    
    // Adiciona clique em cada gato
    // ATIVIDADE 3: Mostra alerta com origem, ano e temperamento
    Array.from(gatosContainer.querySelectorAll('.gato-item')).forEach(item => {
        const gato = catCatalog[Number(item.dataset.index)];
        item.addEventListener('click', () =>
            alert(`Origem: ${gato.origem}\nAno de reconhecimento: ${gato.anoReconhecimento}\nTemperamento: ${gato.temperamento}`)
        );
    });
};

// ===============================================
// ATIVIDADE 4 e 5: PINTAR GATOS COM CORES
// ===============================================

const limparCores = () => {
    Array.from(gatosContainer.querySelectorAll('.gato-item'))
        .map(item => item.classList.remove('vermelho', 'azul', 'roxo'));
};

const pintarGatos = (cor, teste) => {
    limparCores();
    Array.from(gatosContainer.querySelectorAll('.gato-item'))
        .map((item, index) => 
            teste(catCatalog[index]) && item.classList.add(cor)
        );
};

// ATIVIDADE 4: Pintar de vermelho gatos que soltam pelo
btnShed.addEventListener('click', () => 
    pintarGatos('vermelho', gato => gato.soltaPelo)
);

// ATIVIDADE 5: Pintar de azul gatos dos EUA
btnUSA.addEventListener('click', () => 
    pintarGatos('azul', gato => gato.origem === 'Estados Unidos')
);

// ===============================================
// ATIVIDADE 6: FILTRAR POR TEXTO
// ===============================================

btnFiltrar.addEventListener('click', () => {
    const termoBusca = campoFiltro.value.toLowerCase().trim();
    limparCores();
    
    termoBusca && Array.from(gatosContainer.querySelectorAll('.gato-item'))
        .map((item, index) => {
            const gato = catCatalog[index];
            const textoDoGato = [gato.raca, gato.origem, gato.temperamento]
                .join(' ')
                .toLowerCase();
            
            return textoDoGato.includes(termoBusca) && item.classList.add('roxo');
        });
});

// ===============================================
// ATIVIDADE 7: GATOS RECONHECIDOS APÓS 2000
// ===============================================
// Ver no console (F12 -> Console)

const gatosApos2000 = catCatalog.filter(gato => gato.anoReconhecimento > 2000);
console.log('Gatos reconhecidos após 2000:', gatosApos2000);

// ===============================================
// ATIVIDADE 8: MÉDIA DOS ANOS DE RECONHECIMENTO
// ===============================================

const mediaAnos = catCatalog.reduce((soma, gato) => 
    soma + gato.anoReconhecimento, 0) / catCatalog.length;
console.log('Média de anos:', mediaAnos.toFixed(2));

// ===============================================
// ATIVIDADE 9: GATOS NÃO-USA QUE NÃO SOLTAM PELO
// ===============================================

const gatosNaoUSASemPelo = catCatalog.filter(gato => 
    gato.origem !== 'Estados Unidos' && !gato.soltaPelo
);
console.log('Gatos não-USA sem pelo:', gatosNaoUSASemPelo);

// ===============================================
// ATIVIDADE 10: PERGUNTAR QUAL GATO VER
// ===============================================
// Descomente para testar

// const nomeGato = prompt('Qual gato quer ver?');
// nomeGato && [\n    catCatalog.find(g => g.raca.toLowerCase() === nomeGato.toLowerCase())\n]\n.filter(g => g)\n.map(g => window.location.href = g.imagem);

// ===============================================
// INICIAR PÁGINA
// ===============================================

exibirGatos();
