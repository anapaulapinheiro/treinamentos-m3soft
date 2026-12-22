
/* ========================================
   CADASTRO DOS MÓDULOS
   ======================================== */

const modulos = {

    fiscal: {
        nome: "Fiscal",
        descricao: "Treinamentos e procedimentos fiscais.",
        submodulos: [
            {
                id: "nfe",
                nome: "NF-e",
                descricao: "Nota Fiscal Eletrônica",
                icone: "file-text"
            },
            {
                id: "nfce",
                nome: "NFC-e",
                descricao: "Nota Fiscal de Consumidor Eletrônica",
                icone: "file-text"
            },
            {
                id: "nfse",
                nome: "NFS-e",
                descricao: "Nota Fiscal de Serviço Eletrônica",
                icone: "file-text"
            }
        ]
    },

    transporte: {
        nome: "CT-e e MDF-e",
        descricao: "Documentos fiscais de transporte.",
        submodulos: [
            {
                id: "cte",
                nome: "CT-e",
                descricao: "Conhecimento de Transporte Eletrônico",
                icone: "truck"
            },
            {
                id: "mdfe",
                nome: "MDF-e",
                descricao: "Manifesto Eletrônico de Documentos Fiscais",
                icone: "file-text"
            }
        ]
    },

    "reforma-tributaria": {
        nome: "Reforma Tributária",
        descricao: "Legislação, alterações e adequações do ERP."
    },

    financeiro: {
        nome: "Financeiro",
        descricao: "Treinamentos sobre a gestão financeira."
    },

    estoque: {
        nome: "Estoque",
        descricao: "Controle e movimentação de mercadorias."
    },

    "vendas-pdv": {
        nome: "Vendas e PDV",
        descricao: "Treinamentos sobre vendas e ponto de venda."
    },

    cadastros: {
        nome: "Cadastros",
        descricao: "Cadastros e informações do sistema."
    },

    relatorios: {
        nome: "Relatórios",
        descricao: "Emissão e interpretação de relatórios."
    },

    demander: {
        nome: "Demander",
        descricao: "Treinamentos e procedimentos de integração."
    },

    configuracoes: {
        nome: "Configurações",
        descricao: "Configurações gerais do sistema."
    },

    parametrizacao: {
        nome: "Parametrização do Sistema",
        descricao: "Parâmetros e regras de funcionamento do ERP."
    },

    sql: {
        nome: "SQL e Banco de Dados",
        descricao: "Consultas, scripts e procedimentos técnicos."
    },

    suporte: {
        nome: "Suporte técnico",
        descricao: "Soluções e procedimentos de suporte."
    },

    complementares: {
        nome: "Módulos Complementares",
        descricao: "Funcionalidades específicas do ERP.",
        submodulos: [
            {
                id: "comandas",
                nome: "Comandas",
                descricao: "Gerenciamento de comandas.",
                icone: "clipboard-list"
            },
            {
                id: "ordem-servico",
                nome: "Ordem de Serviço",
                descricao: "Gerenciamento de ordens de serviço.",
                icone: "wrench"
            }
        ]
    }

};

/* ========================================
   CADASTRO DOS CONTEÚDOS
   ======================================== */

const conteudos = [

    /* VÍDEO DE NF-e */

    {
        id: "nfe-video-01",
        modulo: "fiscal",
        submodulo: "nfe",
        tipo: "video",
        titulo: "Emissão de NF-e",
        descricao: "Aprenda a realizar a emissão de NF-e no sistema.",
        youtubeId: "Ol_z93BboN0",

        palavrasChave: [
            "nota fiscal",
            "emissão",
            "transmissão",
            "nfe",
            "nf-e"
        ]
    },

    /* PDF DE DEMONSTRAÇÃO */

    {
        id: "nfe-pdf-01",
        modulo: "fiscal",
        submodulo: "nfe",
        tipo: "pdf",
        titulo: "PDF de demonstração",
        descricao: "Documento temporário para testar o visualizador de PDF.",
        arquivo: "documentos/rosary.pdf",

        palavrasChave: [
            "pdf",
            "documento",
            "demonstração"
        ]
    },

    /* ARTIGO EM PREPARAÇÃO */

    {
        id: "nfe-artigo-01",
        modulo: "fiscal",
        submodulo: "nfe",
        tipo: "artigo",
        titulo: "Principais rejeições da NF-e",
        descricao: "Exemplo de artigo de suporte."
    },

    /* ARTIGO DE MDF-e */

    {
        id: "mdfe-artigo-01",
        modulo: "transporte",
        submodulo: "mdfe",
        tipo: "artigo",

        titulo: "Código de Município diverge da UF de descarga do MDF-e",

        descricao: "Como identificar a divergência entre o município e a UF de descarga.",

        autor: "Ana Paula Pinheiro",

        atualizado: "22/12/2026",

        palavrasChave: [
            "mdfe",
            "mdf-e",
            "rejeição",
            "município",
            "ibge",
            "uf",
            "descarga",
            "descarregamento",
            "destino",
            "transmissão",
            "erro"
        ],

        blocos: [

            {
                tipo: "titulo",
                texto: "1. Identificação do problema"
            },

            {
                tipo: "texto",
                texto: "Ao transmitir o MDF-e, o sistema apresenta a rejeição: Código de Município diverge da UF de descarga do MDF-e."
            },

            {
                tipo: "imagem",
                arquivo: "imagens/artigos/rejeicao-mdfe.webp",
                legenda: "Mensagem de rejeição apresentada pelo sistema."
            },

            {
                tipo: "titulo",
                texto: "2. Possível causa"
            },

            {
                tipo: "texto",
                texto: "O município de descarregamento informado pode não pertencer à UF de descarga declarada no MDF-e."
            },

            {
                tipo: "titulo",
                texto: "3. Procedimento sugerido"
            },

            {
                tipo: "lista",
                itens: [
                    "Acesse o MDF-e rejeitado.",
                    "Confira a UF de descarga informada.",
                    "Verifique os municípios de descarregamento.",
                    "Identifique e corrija as informações divergentes.",
                    "Realize uma nova transmissão."
                ]
            },

            {
                tipo: "titulo",
                texto: "4. Observações importantes"
            },

            {
                tipo: "aviso",
                texto: "Procedimento preliminar. A solução deve ser validada no ERP antes da publicação definitiva deste artigo."
            }

        ]
    }

];

/* ========================================
   TIPOS DE CONTEÚDO
   ======================================== */

const iconesTipos = {
    video: "play-circle",
    pdf: "file-text",
    artigo: "book-open"
};

const nomesTipos = {
    video: "Vídeo",
    pdf: "PDF",
    artigo: "Artigo"
};

/* ========================================
   FUNÇÕES AUXILIARES
   ======================================== */

function carregarIcones() {

    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }

}

function normalizar(texto) {

    return String(texto ?? "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();

}

/* PROTEGER TEXTOS EXIBIDOS NO HTML */

function escaparHTML(texto) {

    return String(texto ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

}

/* GERAR ENDEREÇO DOS MÓDULOS */

function urlModulo(modulo, submodulo = "") {

    const parametros = new URLSearchParams();

    parametros.set("modulo", modulo);

    if (submodulo) {
        parametros.set("submodulo", submodulo);
    }

    return "modulo.html?" + parametros.toString();

}

/* VERIFICAR DISPONIBILIDADE DO CONTEÚDO */

function conteudoDisponivel(item) {

    switch (item.tipo) {

        case "video":
            return Boolean(item.youtubeId);

        case "pdf":
            return Boolean(item.arquivo);

        case "artigo":
            return Boolean(item.blocos?.length);

        default:
            return false;

    }

}

/* ========================================
   IDENTIFICAR MÓDULO E SUBMÓDULO
   ======================================== */

function caminhoConteudo(item) {

    const modulo = modulos[item.modulo];

    if (!modulo) return "";

    const submodulo = modulo.submodulos?.find(
        sub => sub.id === item.submodulo
    );

    return submodulo
        ? modulo.nome + " / " + submodulo.nome
        : modulo.nome;

}

/* ========================================
   TEXTO PESQUISÁVEL DOS CONTEÚDOS
   ======================================== */

function textoPesquisa(item) {

    const partes = [

        item.titulo,
        item.descricao,
        item.autor,
        caminhoConteudo(item),
        nomesTipos[item.tipo]

    ];

    /* PALAVRAS-CHAVE */

    if (item.palavrasChave) {

        partes.push(...item.palavrasChave);

    }

    /* CONTEÚDO DOS ARTIGOS */

    if (item.blocos) {

        item.blocos.forEach(bloco => {

            partes.push(bloco.texto);
            partes.push(bloco.legenda);

            if (bloco.itens) {

                partes.push(...bloco.itens);

            }

        });

    }

    return normalizar(partes.join(" "));

}

/* ========================================
   PESQUISA POR MÚLTIPLAS PALAVRAS
   ======================================== */

function correspondePesquisa(texto, termo) {

    const textoNormalizado = normalizar(texto);

    const palavras = normalizar(termo)
        .split(/\s+/)
        .filter(Boolean);

    return palavras.every(palavra =>

        textoNormalizado.includes(palavra)

    );

}

/* ========================================
   GERAR CARTÃO DE CONTEÚDO
   ======================================== */

function gerarCartaoConteudo(item, exibirCaminho = false) {

    const caminho = exibirCaminho
        ? escaparHTML(caminhoConteudo(item)) + " | "
        : "";

    return `

        <a
            class="conteudo-item"
            href="conteudo.html?id=${encodeURIComponent(item.id)}">

            <div class="conteudo-icone">

                <i data-lucide="${iconesTipos[item.tipo]}"></i>

            </div>

            <div class="conteudo-info">

                <h3>
                    ${escaparHTML(item.titulo)}
                </h3>

                <p>
                    ${escaparHTML(item.descricao)}
                </p>

                <div class="conteudo-meta">

                    ${caminho}

                    ${nomesTipos[item.tipo]}

                    ${
                        conteudoDisponivel(item)
                            ? ""
                            : " | Em preparação"
                    }

                </div>

            </div>

            <i
                data-lucide="chevron-right"
                class="conteudo-seta">
            </i>

        </a>

    `;

}

/* ========================================
   PÁGINA INICIAL E PESQUISA GLOBAL
   ======================================== */

function iniciarPaginaInicial() {

    const lista = document.getElementById("lista-modulos");

    if (!lista) return;

    const cartoes = lista.querySelectorAll("[data-modulo]");

    const pesquisa = document.getElementById(
        "campo-pesquisa"
    );

    const tituloSecao = document.querySelector(
        ".titulo-secao"
    );

    const tituloOriginal = tituloSecao.textContent;

    pesquisa.placeholder =
        "Buscar treinamentos, erros e soluções...";

    /* CRIAR ÁREA DE RESULTADOS */

    const areaResultados = document.createElement("section");

    areaResultados.id = "resultados-pesquisa";

    areaResultados.className = "lista-conteudos";

    areaResultados.hidden = true;

    areaResultados.setAttribute("aria-live", "polite");

    lista.insertAdjacentElement(
        "afterend",
        areaResultados
    );

    /* NAVEGAÇÃO DOS MÓDULOS */

    cartoes.forEach(cartao => {

        const destino = urlModulo(cartao.dataset.modulo);

        cartao.setAttribute("tabindex", "0");

        cartao.setAttribute("role", "link");

        cartao.addEventListener("click", () => {

            window.location.href = destino;

        });

        cartao.addEventListener("keydown", evento => {

            if (
                evento.key === "Enter" ||
                evento.key === " "
            ) {

                evento.preventDefault();

                window.location.href = destino;

            }

        });

    });

    /* ========================================
       EXECUTAR PESQUISA GLOBAL
       ======================================== */

    function pesquisar() {

        const termo = normalizar(pesquisa.value);

        /* RESTAURAR PÁGINA INICIAL */

        if (!termo) {

            lista.hidden = false;

            areaResultados.hidden = true;

            areaResultados.innerHTML = "";

            tituloSecao.textContent = tituloOriginal;

            return;

        }

        /* OCULTAR MÓDULOS DURANTE A PESQUISA */

        lista.hidden = true;

        areaResultados.hidden = false;

        /* SEPARAR PALAVRAS */

        const palavras = termo
            .split(/\s+/)
            .filter(Boolean);

        /* PESQUISAR TODOS OS CONTEÚDOS */

        const resultados = conteudos.filter(item => {

            if (!conteudoDisponivel(item)) {

                return false;

            }

            return correspondePesquisa(
                textoPesquisa(item),
                termo
            );

        });

        /* PRIORIZAR RESULTADOS PELO TÍTULO */

        resultados.sort((a, b) => {

            const tituloA = normalizar(a.titulo);

            const tituloB = normalizar(b.titulo);

            const pontosA = palavras.filter(
                palavra => tituloA.includes(palavra)
            ).length;

            const pontosB = palavras.filter(
                palavra => tituloB.includes(palavra)
            ).length;

            return pontosB - pontosA;

        });

        /* ATUALIZAR TÍTULO */

        tituloSecao.textContent =
            "Resultados da pesquisa (" +
            resultados.length + ")";

        /* NENHUM RESULTADO */

        if (resultados.length === 0) {

            areaResultados.innerHTML = `

                <div class="mensagem-vazia">

                    <i data-lucide="search"></i>

                    <h3>Nenhum conteúdo encontrado</h3>

                    <p>
                        Não encontramos treinamentos
                        relacionados à sua pesquisa.
                    </p>

                    <p>
                        Tente utilizar outras palavras
                        ou parte da mensagem de erro.
                    </p>

                </div>

            `;

            carregarIcones();

            return;

        }

        /* EXIBIR RESULTADOS */

        areaResultados.innerHTML = resultados.map(item =>

            gerarCartaoConteudo(item, true)

        ).join("");

        carregarIcones();

    }

    /* PESQUISAR ENQUANTO DIGITA */

    pesquisa.addEventListener("input", pesquisar);

    /* LIMPAR PESQUISA COM A TECLA ESC */

    pesquisa.addEventListener("keydown", evento => {

        if (evento.key === "Escape") {

            pesquisa.value = "";

            pesquisar();

        }

    });

    pesquisar();

}

/* ========================================
   PÁGINA DOS MÓDULOS
   ======================================== */

function iniciarPaginaModulo() {

    const titulo = document.getElementById("titulo-modulo");

    if (!titulo) return;

    const parametros = new URLSearchParams(
        window.location.search
    );

    const moduloId = parametros.get("modulo");

    const submoduloId = parametros.get("submodulo");

    const modulo = Object.hasOwn(modulos, moduloId)
        ? modulos[moduloId]
        : null;

    if (!modulo) {

        window.location.replace("index.html");

        return;

    }

    const submodulo = modulo.submodulos?.find(
        item => item.id === submoduloId
    );

    if (submoduloId && !submodulo) {

        window.location.replace(urlModulo(moduloId));

        return;

    }

    const nomeAtual = submodulo
        ? submodulo.nome
        : modulo.nome;

    titulo.textContent = nomeAtual;

    document.getElementById("descricao-modulo").textContent =
        submodulo ? submodulo.descricao : modulo.descricao;

    document.title = nomeAtual + " | M3Soft";

    /* CAMINHO DE NAVEGAÇÃO */

    const navegacao = document.getElementById("navegacao");

    navegacao.innerHTML = `

        <a href="index.html">Início</a>

        <i data-lucide="chevron-right"></i>

        ${
            submodulo
                ? `
                    <a href="${urlModulo(moduloId)}">
                        ${escaparHTML(modulo.nome)}
                    </a>

                    <i data-lucide="chevron-right"></i>

                    <span>
                        ${escaparHTML(submodulo.nome)}
                    </span>
                `
                : `
                    <span>
                        ${escaparHTML(modulo.nome)}
                    </span>
                `
        }

    `;

    /* BOTÃO VOLTAR */

    document.getElementById("botao-voltar").href =
        submodulo
            ? urlModulo(moduloId)
            : "index.html";

    /* DECISÃO DE NAVEGAÇÃO */

    if (modulo.submodulos?.length && !submodulo) {

        exibirSubmodulos(
            moduloId,
            modulo.submodulos
        );

    } else {

        exibirConteudos(
            moduloId,
            submoduloId
        );

    }

}

/* ========================================
   EXIBIÇÃO DOS SUBMÓDULOS
   ======================================== */

function exibirSubmodulos(moduloId, submodulos) {

    const secao = document.getElementById(
        "secao-submodulos"
    );

    const lista = document.getElementById(
        "lista-submodulos"
    );

    const pesquisa = document.getElementById(
        "campo-pesquisa"
    );

    const mensagem = document.getElementById(
        "mensagem-vazia"
    );

    secao.hidden = false;

    pesquisa.placeholder = "Buscar submódulos...";

    function renderizar() {

        const termo = normalizar(pesquisa.value);

        const resultados = submodulos.filter(item =>

            correspondePesquisa(
                item.nome + " " + item.descricao,
                termo
            )

        );

        lista.innerHTML = resultados.map(item => `

            <a
                class="modulo"
                href="${urlModulo(moduloId, item.id)}">

                <i
                    data-lucide="${item.icone}"
                    class="icone">
                </i>

                <h3>
                    ${escaparHTML(item.nome)}
                </h3>

                <p>Ver treinamentos</p>

            </a>

        `).join("");

        mensagem.hidden = resultados.length > 0;

        document.getElementById("titulo-mensagem").textContent =
            "Nenhum submódulo encontrado";

        document.getElementById("descricao-mensagem").textContent =
            "Tente pesquisar utilizando outro termo.";

        carregarIcones();

    }

    pesquisa.addEventListener("input", renderizar);

    renderizar();

}

/* ========================================
   EXIBIÇÃO DOS CONTEÚDOS
   ======================================== */

function exibirConteudos(moduloId, submoduloId) {

    const secao = document.getElementById(
        "secao-conteudos"
    );

    const lista = document.getElementById(
        "lista-conteudos"
    );

    const pesquisa = document.getElementById(
        "campo-pesquisa"
    );

    const mensagem = document.getElementById(
        "mensagem-vazia"
    );

    const filtros = document.querySelectorAll(".filtro");

    let tipoSelecionado = "todos";

    secao.hidden = false;

    pesquisa.placeholder = "Buscar treinamentos...";

    function renderizar() {

        const termo = normalizar(pesquisa.value);

        const resultados = conteudos.filter(item => {

            const mesmoModulo =
                item.modulo === moduloId;

            const mesmoSubmodulo =
                (item.submodulo || null) === submoduloId;

            const mesmoTipo =
                tipoSelecionado === "todos" ||
                item.tipo === tipoSelecionado;

            const corresponde =
                correspondePesquisa(
                    textoPesquisa(item),
                    termo
                );

            return mesmoModulo &&
                   mesmoSubmodulo &&
                   mesmoTipo &&
                   corresponde;

        });

        lista.innerHTML = resultados.map(item =>

            gerarCartaoConteudo(item)

        ).join("");

        mensagem.hidden = resultados.length > 0;

        document.getElementById("titulo-mensagem").textContent =
            "Nenhum conteúdo encontrado";

        document.getElementById("descricao-mensagem").textContent =
            termo || tipoSelecionado !== "todos"
                ? "Tente utilizar outro termo ou filtro."
                : "Novos treinamentos serão disponibilizados em breve.";

        carregarIcones();

    }

    /* FILTROS POR TIPO */

    filtros.forEach(botao => {

        botao.addEventListener("click", () => {

            filtros.forEach(item => {

                item.classList.remove("ativo");

                item.setAttribute(
                    "aria-pressed",
                    "false"
                );

            });

            botao.classList.add("ativo");

            botao.setAttribute(
                "aria-pressed",
                "true"
            );

            tipoSelecionado = botao.dataset.tipo;

            renderizar();

        });

    });

    pesquisa.addEventListener("input", renderizar);

    renderizar();

}

/* ========================================
   RENDERIZAÇÃO DOS BLOCOS DE ARTIGOS
   ======================================== */

function renderizarBloco(bloco) {

    switch (bloco.tipo) {

        /* TÍTULOS */

        case "titulo":

            return `

                <h3>
                    ${escaparHTML(bloco.texto)}
                </h3>

            `;

        /* TEXTOS */

        case "texto":

            return `

                <p>
                    ${escaparHTML(bloco.texto)}
                </p>

            `;

        /* IMAGENS */

        case "imagem":

            return `

                <figure class="artigo-imagem">

                    <a
                        href="${escaparHTML(bloco.arquivo)}"
                        target="_blank"
                        rel="noopener noreferrer">

                        <img
                            src="${escaparHTML(bloco.arquivo)}"
                            alt="${escaparHTML(bloco.legenda)}"
                            loading="lazy">

                    </a>

                    <figcaption>

                        ${escaparHTML(bloco.legenda)}

                    </figcaption>

                    <span class="imagem-dica">

                        Clique na imagem para ampliar

                    </span>

                </figure>

            `;

        /* LISTAS NUMERADAS */

        case "lista":

            return `

                <ol>

                    ${bloco.itens.map(item => `

                        <li>
                            ${escaparHTML(item)}
                        </li>

                    `).join("")}

                </ol>

            `;

        /* AVISOS */

        case "aviso":

            return `

                <div class="artigo-aviso">

                    <i data-lucide="alert-triangle"></i>

                    <p>
                        ${escaparHTML(bloco.texto)}
                    </p>

                </div>

            `;

        default:

            return "";

    }

}

/* ========================================
   VISUALIZAÇÃO DOS TREINAMENTOS
   ======================================== */

function iniciarPaginaConteudo() {

    const titulo = document.getElementById(
        "titulo-conteudo"
    );

    if (!titulo) return;

    const parametros = new URLSearchParams(
        window.location.search
    );

    const conteudoId = parametros.get("id");

    const conteudo = conteudos.find(
        item => item.id === conteudoId
    );

    if (!conteudo) {

        window.location.replace("index.html");

        return;

    }

    const modulo = modulos[conteudo.modulo];

    if (!modulo) {

        window.location.replace("index.html");

        return;

    }

    const submodulo = modulo.submodulos?.find(
        item => item.id === conteudo.submodulo
    );

    const visualizador = document.getElementById(
        "visualizador-conteudo"
    );

    const tipos = {

        video: "TREINAMENTO EM VÍDEO",

        pdf: "DOCUMENTO PDF",

        artigo: "ARTIGO DE SUPORTE"

    };

    /* TÍTULO E DESCRIÇÃO */

    titulo.textContent = conteudo.titulo;

    document.title = conteudo.titulo + " | M3Soft";

    document.getElementById("descricao-conteudo").textContent =
        conteudo.descricao;

    document.getElementById("tipo-conteudo").textContent =
        tipos[conteudo.tipo];

    /* BOTÃO VOLTAR */

    document.getElementById("voltar-conteudo").href =
        urlModulo(
            conteudo.modulo,
            conteudo.submodulo
        );

    /* CAMINHO DE NAVEGAÇÃO */

    document.getElementById("navegacao-conteudo").innerHTML = `

        <a href="index.html">Início</a>

        <i data-lucide="chevron-right"></i>

        <a href="${urlModulo(conteudo.modulo)}">

            ${escaparHTML(modulo.nome)}

        </a>

        ${
            submodulo
                ? `
                    <i data-lucide="chevron-right"></i>

                    <a href="${urlModulo(
                        conteudo.modulo,
                        conteudo.submodulo
                    )}">

                        ${escaparHTML(submodulo.nome)}

                    </a>
                `
                : ""
        }

        <i data-lucide="chevron-right"></i>

        <span>
            ${escaparHTML(conteudo.titulo)}
        </span>

    `;

    /* ========================================
       VISUALIZADOR DE VÍDEO
       ======================================== */

    if (conteudo.tipo === "video" && conteudo.youtubeId) {

        visualizador.innerHTML = `

            <div class="video-container">

                <iframe
                    src="https://www.youtube.com/embed/${conteudo.youtubeId}"
                    title="${escaparHTML(conteudo.titulo)}"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerpolicy="strict-origin-when-cross-origin"
                    allowfullscreen>
                </iframe>

            </div>

            <a
                class="botao-acao"
                href="https://www.youtube.com/watch?v=${conteudo.youtubeId}"
                target="_blank"
                rel="noopener noreferrer">

                <i data-lucide="external-link"></i>

                Assistir no YouTube

            </a>

        `;

    }

    /* ========================================
       VISUALIZADOR DE PDF
       ======================================== */

    else if (
        conteudo.tipo === "pdf" &&
        conteudo.arquivo
    ) {

        visualizador.innerHTML = `

            <div class="pdf-container">

                <iframe
                    src="${escaparHTML(conteudo.arquivo)}"
                    title="${escaparHTML(conteudo.titulo)}">
                </iframe>

            </div>

            <a
                class="botao-acao"
                href="${escaparHTML(conteudo.arquivo)}"
                download>

                <i data-lucide="download"></i>

                Baixar PDF

            </a>

            <a
                class="botao-acao"
                href="${escaparHTML(conteudo.arquivo)}"
                target="_blank"
                rel="noopener noreferrer">

                <i data-lucide="external-link"></i>

                Abrir em nova aba

            </a>

        `;

    }

    /* ========================================
       VISUALIZADOR DE ARTIGOS
       ======================================== */

    else if (
        conteudo.tipo === "artigo" &&
        conteudo.blocos?.length
    ) {

        visualizador.innerHTML = `

            <article class="artigo">

                <div class="artigo-meta">

                    <span>

                        <i data-lucide="user"></i>

                        Autor:
                        ${escaparHTML(
                            conteudo.autor || "Não informado"
                        )}

                    </span>

                    <span>

                        <i data-lucide="calendar"></i>

                        Atualizado em:
                        ${escaparHTML(
                            conteudo.atualizado || "Não informado"
                        )}

                    </span>

                </div>

                <div class="artigo-corpo">

                    ${conteudo.blocos.map(
                        renderizarBloco
                    ).join("")}

                </div>

            </article>

        `;

    }

    /* ========================================
       CONTEÚDO EM PREPARAÇÃO
       ======================================== */

    else {

        visualizador.innerHTML = `

            <div class="mensagem-vazia">

                <i data-lucide="file-text"></i>

                <h3>Conteúdo em preparação</h3>

                <p>
                    Este treinamento será disponibilizado em breve.
                </p>

            </div>

        `;

    }

    carregarIcones();

}

/* ========================================
   INICIALIZAÇÃO DA PLATAFORMA
   ======================================== */

document.addEventListener("DOMContentLoaded", () => {

    iniciarPaginaInicial();

    iniciarPaginaModulo();

    iniciarPaginaConteudo();

    carregarIcones();

});
