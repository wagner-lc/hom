// ========================================
// GATMAN 2.0 — CABEÇALHO GLOBAL
// ========================================
// chama ao carregar o DOM
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('login')) {
        iniciarLoginGatman();
        return;
    }
    if (document.body.matches('.pagina-institucional, .pagina-privacidade')) {
        iniciarInstitucionalGatman();
        return;
    }
    if (sessionStorage.getItem('gatman-transicao-entrada') === '1') {
        sessionStorage.removeItem('gatman-transicao-entrada');
        document.body.classList.add('gatman-site-entrando');
        window.setTimeout(() => document.body.classList.remove('gatman-site-entrando'), 900);
    }
    headerGat();
    iniciarTemaHeader();
    mostrarClimaComFrase();
});

function iniciarInstitucionalGatman() {
    if (document.documentElement.dataset.gatmanInstitucionalInicializado === 'true') return;
    document.documentElement.dataset.gatmanInstitucionalInicializado = 'true';

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', evento => {
            const id = decodeURIComponent(link.getAttribute('href').slice(1));
            const destino = document.getElementById(id);
            if (!destino) return;
            evento.preventDefault();
            destino.scrollIntoView({
                behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
                block: 'start'
            });
            history.pushState(null, '', `#${encodeURIComponent(id)}`);
        });
    });
}

function iniciarLoginGatman() {
    const formulario = document.getElementById('login');
    if (!formulario) return;

    const aviso = document.getElementById('loginErro');
    const erroLogin = new URLSearchParams(window.location.search).get('erro');
    if (aviso && erroLogin) {
        aviso.textContent = erroLogin === 'servico'
            ? 'Não foi possível iniciar a sessão. Tente novamente mais tarde.'
            : 'Utilizador ou senha inválidos.';
        aviso.hidden = false;
    }

    const transicao = document.getElementById('transicao');
    const cartao = document.getElementById('cartao-login');
    const saudacao = document.getElementById('saudacao');
    if (saudacao) {
        const hora = new Date().getHours();
        saudacao.textContent = hora < 12 ? 'Bom dia' : hora < 19 ? 'Boa tarde' : 'Boa noite';
    }
    if (transicao) {
        transicao.classList.add('ativa');
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            transicao.classList.add('mostrar-gato', 'mostrar-login');
        } else {
            window.setTimeout(() => transicao.classList.add('mostrar-gato'), 900);
            window.setTimeout(() => transicao.classList.add('mostrar-login'), 1800);
        }
    }
    if (erroLogin && cartao) {
        window.setTimeout(() => {
            cartao.classList.remove('tremer');
            void cartao.offsetWidth;
            cartao.classList.add('tremer');
        }, 1100);
    }

    const campoSenha = document.getElementById('senha');
    const botaoVerSenha = document.getElementById('ver-senha');
    const avisoCaps = document.getElementById('aviso-caps');
    if (campoSenha && botaoVerSenha) {
        botaoVerSenha.addEventListener('click', () => {
            const mostrar = campoSenha.type === 'password';
            campoSenha.type = mostrar ? 'text' : 'password';
            botaoVerSenha.setAttribute('aria-label', mostrar ? 'Ocultar senha' : 'Mostrar senha');
        });
    }
    if (campoSenha && avisoCaps) {
        ['keydown', 'keyup'].forEach(evento => campoSenha.addEventListener(evento, e => {
            avisoCaps.classList.toggle('visivel', Boolean(e.getModifierState && e.getModifierState('CapsLock')));
        }));
        campoSenha.addEventListener('blur', () => avisoCaps.classList.remove('visivel'));
    }
    if (aviso) formulario.addEventListener('input', () => { aviso.hidden = true; });

    formulario.addEventListener('submit', async evento => {
        evento.preventDefault();
        const botao = formulario.querySelector('button[type="submit"]');
        if (!botao || formulario.dataset.processando === 'true') return;
        formulario.dataset.processando = 'true';
        botao.disabled = true;
        botao.innerHTML = '<span class="login-spinner" aria-hidden="true"></span> Entrando...';
        formulario.classList.add('login-enviando');
        try {
            const resposta = await fetch(formulario.action, {
                method: 'POST',
                body: new FormData(formulario),
                credentials: 'same-origin',
                headers: { Accept: 'application/json' }
            });
            const resultado = await resposta.json();
            if (!resposta.ok || resultado.ok !== true) {
                const mensagem = resultado.erro === 'servico'
                    ? 'Não foi possível iniciar a sessão. Tente novamente mais tarde.'
                    : 'Utilizador ou senha inválidos.';
                throw new Error(mensagem);
            }
            const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            if (reduzirMovimento || !transicao) {
                sessionStorage.setItem('gatman-transicao-entrada', '1');
                window.location.assign('index.php');
                return;
            }
            transicao.classList.add('saindo');
            window.setTimeout(() => transicao.classList.add('saindo-gato'), 700);
            window.setTimeout(() => transicao.classList.add('saindo-final'), 1500);
            window.setTimeout(() => {
                sessionStorage.setItem('gatman-transicao-entrada', '1');
                window.location.assign('index.php');
            }, 2000);
        } catch (erro) {
            if (aviso) {
                aviso.textContent = erro.message || 'Não foi possível ligar ao servidor.';
                aviso.hidden = false;
            }
            formulario.dataset.processando = 'false';
            formulario.classList.remove('login-enviando');
            botao.disabled = false;
            botao.textContent = 'Entrar no GatMan';
            if (cartao) {
                cartao.classList.remove('tremer');
                void cartao.offsetWidth;
                cartao.classList.add('tremer');
            }
        }
    });

    const estado = document.getElementById('estadoSistema');
    if (!estado) return;

    const atualizarEstadoSistema = async () => {
        const controlador = new AbortController();
        const timeout = window.setTimeout(() => controlador.abort(), 5000);
        try {
            const resposta = await fetch('php/estado_sistema.php', {
                cache: 'no-store',
                credentials: 'same-origin',
                signal: controlador.signal
            });
            const resultado = await resposta.json();
            const versao = document.getElementById('loginVersaoSistema');
            if (versao && resultado.versao) versao.textContent = `Versão ${resultado.versao}`;
            if (!resposta.ok || resultado.online !== true) throw new Error('Sistema indisponível');
            estado.dataset.estado = 'online';
            estado.querySelector('.login-status-texto').textContent = 'Sistema online';
        } catch (_) {
            estado.dataset.estado = 'offline';
            estado.querySelector('.login-status-texto').textContent = 'Sistema offline';
        } finally {
            window.clearTimeout(timeout);
        }
    };

    atualizarEstadoSistema();
    window.setInterval(atualizarEstadoSistema, 30000);
}

// HEADER GATMAN 2.0
function headerGat() {
    const container = document.getElementById("headerGat");

    if (!container) return;

    container.innerHTML = `
        <div class="header-identidade">
            <img src="favicon.png" alt="Logo do GatMan">

            <div class="header-titulos">
                <div class="headerName">
                    <span class="gat">Gat</span><span class="man">Man</span>
                </div>

                <span class="header-subtitulo">
                    Gestão de manutenção hoteleira
                </span>
            </div>
        </div>

        <div class="header-acoes">
            <div class="header-clima" id="climaHeader" title="Carregando previsão do tempo...">
                <i class="fa-solid fa-cloud-sun"></i>
                <span>--°</span>
            </div>

            <button
                type="button"
                id="toggleTemaHeader"
                class="header-botao"
                title="Alterar tema"
                aria-label="Alterar tema claro ou escuro"
            >
                <i class="fa-solid fa-moon"></i>
            </button>

            <div class="header-tradutor-slot" aria-hidden="true"></div>

            <div class="header-notificacoes-slot" id="headerNotificacoesSlot" aria-label="Notificações"></div>
        </div>
    `;
}

// BOTÃO DE TEMA DO HEADER

function iniciarTemaHeader() {
    const botao = document.getElementById("toggleTemaHeader");

    if (!botao) {
        console.warn("Botão de tema do header não encontrado.");
        return;
    }

    function atualizarIcone() {
        const temaEscuro = document.body.classList.contains("dark-mode");
        const icone = botao.querySelector("i");

        if (icone) {
            icone.className = temaEscuro
                ? "fa-solid fa-sun"
                : "fa-solid fa-moon";
        }

        botao.title = temaEscuro
            ? "Ativar tema claro"
            : "Ativar tema escuro";

        botao.setAttribute("aria-label", botao.title);
    }

    botao.onclick = async function () {
        document.body.classList.toggle("dark-mode");

        const tema = document.body.classList.contains("dark-mode")
            ? "dark"
            : "light";

        document.body.dataset.theme = tema;

        atualizarIcone();

        try {
            const resposta = await fetch("php/salvar_config.php", {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                body: new URLSearchParams({ theme: tema })
            });

            const resultado = await resposta.json();

            if (!resposta.ok || resultado.status !== "ok") {
                throw new Error(
                    resultado.mensagem || "Erro ao salvar o tema."
                );
            }
        } catch (erro) {
            console.error("Erro ao salvar o tema:", erro);
        }
    };

    atualizarIcone();
}

if (!document.getElementById('login')) iniciarTemaHeader();


// ========================================
// GATMAN 2.0 — CARREGAR PALETA GLOBAL
// ========================================

async function carregarPaletaGatman() {
    try {
        const resposta = await fetch("php/carregar_config.php");
        const dados = await resposta.json();

        if (!resposta.ok || dados.status !== "ok") {
            throw new Error(
                dados.mensagem || "Erro ao carregar a paleta."
            );
        }

        const paletasPermitidas = [
            "verde",
            "azul",
            "vermelho",
            "roxo",
            "laranja",
            "cinza",
            "amarelo"
        ];

        const paleta = paletasPermitidas.includes(dados.color_palette)
            ? dados.color_palette
            : "verde";

        document.body.dataset.palette = paleta;

    } catch (erro) {
        console.error("Erro ao carregar a paleta:", erro);
        document.body.dataset.palette = "verde";
    }
}

if (!document.getElementById('login')) carregarPaletaGatman();

document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("btnToggleMenus");
  const elements = [".mobile-nav", ".top-bar", ".mini-form", ".seletor", ".main-form"];

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const isHidden = document.body.classList.toggle("menu-oculto");

      // alterna visibilidade dos menus
      elements.forEach(selector => {
        document.querySelectorAll(selector).forEach(el => {
          el.classList.toggle("oculto", isHidden);
        });
      });

      // 🔧 corrige o espaço em branco abaixo do conteúdo
      document.querySelectorAll("main > section").forEach(section => {
        section.style.marginBottom = isHidden ? "-9rem" : "0";
      });
    });
  }
});


//Atualiza a data e hora com saudação dinâmica
function dataAtual() {
    const now = new Date();

    const formattedDate = now.toLocaleDateString("pt-BR", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    const formattedTime = now.toLocaleTimeString("pt-BR");

    const hour = now.getHours();
    let saudacao = "";

    if (hour >= 6 && hour < 13) {
        saudacao = "Bom dia";
    } else if (hour >= 13 && hour < 19) {
        saudacao = "Boa tarde";
    } else {
        saudacao = "Boa noite";
    }

    const saudacaoCompleta = nomeUsuario
        ? `${saudacao} ${nomeUsuario}! Hoje é ${formattedDate} - ${formattedTime}`
        : `${saudacao}! Hoje é ${formattedDate} - ${formattedTime}`;

    if (document.body?.classList.contains("pagina-home")) {
        const saudacaoHome = document.getElementById("saudacaoHome");
        const dataHome = document.getElementById("dataAtual");
        if (saudacaoHome) saudacaoHome.textContent = `${saudacao}${nomeUsuario ? `, ${nomeUsuario}` : ""}! 👋`;
        if (dataHome) dataHome.textContent = formattedDate.charAt(0).toLocaleUpperCase("pt-BR") + formattedDate.slice(1);
        return;
    }

    const dataAtualEl = document.getElementById("dataAtual");
    if (dataAtualEl) dataAtualEl.textContent = saudacaoCompleta;
}

if (document.getElementById("dataAtual") || document.getElementById("saudacaoHome")) {
    setInterval(dataAtual, 1000);
    dataAtual();
}


//Temperatura e previsão
function mostrarClimaComFrase() {
    const apiKey = "1bb68855253f8adb058593cada006f69";

    function obterFrase(temp, clima) {
        if (clima.includes("rain")) return `Não esqueça o guarda-chuva. Previsão: ${temp}°C. ☔`;
        if (clima.includes("clear")) return `Hoje está ${temp}°C. Tenha um ótimo dia! 🙂`;
        if (temp < 15) return `Não esqueça uma blusa. Previsão: ${temp}°C. 🧥`;
        if (temp >= 25) return `Beba água ao longo do dia. Previsão: ${temp}°C. 🔥`;
        return `Hoje está ${temp}°C. Tenha um ótimo dia! 🙂`;
    }

    function buscarClimaPorCoords(lat, lon) {
        const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&lang=pt`;

        fetch(url)
        .then(resp => {
            if (!resp.ok) throw new Error("Erro ao buscar clima");
            return resp.json();
        })
        .then(data => {
            const temp = Math.round(data.main.temp);
            const cidade = data.name;
            const clima = data.weather[0].main.toLowerCase(); // ex: "clear", "rain", "clouds"
            const frase = obterFrase(temp, clima);

            const fraseHome = document.getElementById("fraseTempoHome");
            if (fraseHome) fraseHome.textContent = frase;


            const el = document.getElementById("climaHeader");

            if (el) {
                let iconeClima = "fa-cloud-sun";

                if (clima.includes("rain")) {
                    iconeClima = "fa-cloud-rain";
                } else if (clima.includes("cloud")) {
                    iconeClima = "fa-cloud";
                } else if (clima.includes("clear")) {
                    iconeClima = "fa-sun";
                } else if (clima.includes("snow")) {
                    iconeClima = "fa-snowflake";
                }

                const iconeTempoHome = document.getElementById("iconeTempoHome");
                if (iconeTempoHome) iconeTempoHome.className = `fa-solid ${iconeClima}`;

                el.innerHTML = `
                    <i class="fa-solid ${iconeClima}"></i>
                    <span>${temp}°</span>
                `;

                el.title = `${cidade}: ${frase}`;
            }

        })
        .catch(err => {
            const el = document.getElementById("climaHeader");
            const fraseHome = document.getElementById("fraseTempoHome");
            if (fraseHome) fraseHome.textContent = "Não foi possível obter a previsão do tempo.";

            if (el) {
                el.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i><span>--°</span>`;
                el.title = "Não foi possível obter o clima.";
            }
        });
    }

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
        position => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            buscarClimaPorCoords(lat, lon);
        },
        error => {
            //console.warn("Geolocalização negada, usando fallback.");
            // Fallback: usa cidade padrão
            buscarClimaPorCoords(-23.55, -46.63); // São Paulo
        }
        );
    } else {
        console.warn("Geolocalização não suportada, usando fallback.");
        buscarClimaPorCoords(-23.55, -46.63);
    }
    }


    //Alternar data/clima
    const dataEl = document.getElementById('dataAtual');
    const climaEl = document.getElementById('clima');
    let mostrandoData = true;

// ========================================
// GATMAN 2.0 — MENU LATERAL E AVISOS
// ========================================
function menuNav() {
    const container = document.getElementById('menuNav');

    /*Retirados -  <li><a href="painel.php">Home</a></li> <li><a href="index.php">Tarefas</a></li>
    */
    let html = `
        <ul>
            <li><a href="index.php"><i class="fa-solid fa-house"></i> Início</a></li>
            <li><a href="manutencoes.php"><i class="fa-solid fa-screwdriver-wrench"></i> Manutenções</a></li>
            <li><a href="inspecao.php"><i class="fa-solid fa-clipboard-check"></i> Inspeções</a></li>
            <li><a href="#"><i class="fa-solid fa-bed"></i> Status</a>
                <ul>
                    <li><a href="quartos.php"><i class="fa-solid fa-list-check"></i>Geral</a>
                    <li><a href="#"><i class="fa-solid fa-hotel"></i><i class="fa-solid fa-building"></i>Térreo</a>
                        <ul>
                            <li><a href="quartos.php?quarto=1"><i class="fa-solid fa-bell-concierge"></i>Recepção</a></li>
                            <li><a href="quartos.php?quarto=2"><i class="fa-solid fa-users"></i>Back Office</a></li>
                            <li><a href="quartos.php?quarto=3"><i class="fa-solid fa-broom"></i>Ofício Housekeeping</a></li>
                            <li><a href="quartos.php?quarto=4"><i class="fa-solid fa-server"></i>Servidores</a></li>
                            <li><a href="quartos.php?quarto=5"><i class="fa-solid fa-couch"></i>Waiting Room</a></li>
                            <li><a href="quartos.php?quarto=6"><i class="fa-solid fa-briefcase"></i>Escritório gerência</a></li>
                            <li><a href="quartos.php?quarto=7"><i class="fa-solid fa-person-walking-arrow-right"></i>Escada Emergência</a></li>
                            <li><a href="quartos.php?quarto=8"><i class="fa-solid fa-restroom"></i>C/B clientes Feminino</a></li>
                            <li><a href="quartos.php?quarto=9"><i class="fa-solid fa-restroom"></i>C/B clientes Masculino</a></li>
                            <li><a href="quartos.php?quarto=10"><i class="fa-solid fa-restroom"></i>C/B clientes Handicap</a></li>
                        </ul>
                    </li>

                    <li><a href="#"><i class="fa-solid fa-hotel"></i><i class="fa-solid fa-building"></i>1º Andar</a>
                        <ul>
                            <li><a href="quartos.php?quarto=101"><i class="fa-solid fa-door-closed"></i>101</a></li>
                            <li><a href="quartos.php?quarto=102"><i class="fa-solid fa-door-closed"></i>102</a></li>
                            <li><a href="quartos.php?quarto=103"><i class="fa-solid fa-door-closed"></i>103</a></li>
                            <li><a href="quartos.php?quarto=104"><i class="fa-solid fa-door-closed"></i>104</a></li>
                            <li><a href="quartos.php?quarto=105"><i class="fa-solid fa-door-closed"></i>105</a></li>
                            <li><a href="quartos.php?quarto=113"><i class="fa-solid fa-door-open"></i>113 - Gat 2</a></li>
                            <li><a href="quartos.php?quarto=114"><i class="fa-solid fa-door-open"></i>114 - Gat 2</a></li>
                            <li><a href="quartos.php?quarto=115"><i class="fa-solid fa-door-open"></i>115 - Gat 2</a></li>
                            <li><a href="quartos.php?quarto=116"><i class="fa-solid fa-door-open"></i>116 - Gat 2</a></li>
                            <li><a href="quartos.php?quarto=117"><i class="fa-solid fa-door-open"></i>117 - Gat 2</a></li>
                            <li><a href="quartos.php?quarto=11"><i class="fa-solid fa-utensils"></i>Copa suja</a></li>
                            <li><a href="quartos.php?quarto=12"><i class="fa-solid fa-utensils"></i>Copa limpa</a></li>
                            <li><a href="quartos.php?quarto=13"><i class="fa-solid fa-server"></i>Bastidor da Malagata</a></li>
                            <li><a href="quartos.php?quarto=14"><i class="fa-solid fa-people-roof"></i>Malagata</a></li>
                            <li><a href="quartos.php?quarto=15"><i class="fa-solid fa-utensils"></i>Área de Pequeno almoço</a></li>
                            <li><a href="quartos.php?quarto=16"><i class="fa-solid fa-broom"></i>Ofício Housekeeping</a></li>
                            <li><a href="quartos.php?quarto=17"><i class="fa-solid fa-couch"></i>Room Room</a></li>
                        </ul>
                    </li>

                    <li><a href="#"><i class="fa-solid fa-hotel"></i><i class="fa-solid fa-building"></i>2º Andar</a>
                        <ul>
                            <li><a href="quartos.php?quarto=201"><i class="fa-solid fa-door-closed"></i>201</a></li>
                            <li><a href="quartos.php?quarto=202"><i class="fa-solid fa-door-closed"></i>202</a></li>
                            <li><a href="quartos.php?quarto=203"><i class="fa-solid fa-door-closed"></i>203</a></li>
                            <li><a href="quartos.php?quarto=204"><i class="fa-solid fa-door-closed"></i>204</a></li>
                            <li><a href="quartos.php?quarto=205"><i class="fa-solid fa-door-closed"></i>205</a></li>
                            <li><a href="quartos.php?quarto=206"><i class="fa-solid fa-door-closed"></i>206</a></li>
                            <li><a href="quartos.php?quarto=207"><i class="fa-solid fa-door-closed"></i>207</a></li>
                            <li><a href="quartos.php?quarto=208"><i class="fa-solid fa-door-closed"></i>208</a></li>
                            <li><a href="quartos.php?quarto=209"><i class="fa-solid fa-door-closed"></i>209</a></li>
                            <li><a href="quartos.php?quarto=210"><i class="fa-solid fa-door-closed"></i>210</a></li>
                            <li><a href="quartos.php?quarto=211"><i class="fa-solid fa-door-closed"></i>211</a></li>
                            <li><a href="quartos.php?quarto=212"><i class="fa-solid fa-door-closed"></i>212</a></li>
                            <li><a href="quartos.php?quarto=213"><i class="fa-solid fa-door-open"></i>213 - Gat 2</a></li>
                            <li><a href="quartos.php?quarto=214"><i class="fa-solid fa-door-open"></i>214 - Gat 2</a></li>
                            <li><a href="quartos.php?quarto=215"><i class="fa-solid fa-door-open"></i>215 - Gat 2</a></li>
                            <li><a href="quartos.php?quarto=216"><i class="fa-solid fa-door-open"></i>216 - Gat 2</a></li>
                            <li><a href="quartos.php?quarto=217"><i class="fa-solid fa-door-open"></i>217 - Gat 2</a></li>
                            <li><a href="quartos.php?quarto=21"><i class="fa-solid fa-restroom"></i>Vestiário feminino</a></li>
                            <li><a href="quartos.php?quarto=22"><i class="fa-solid fa-restroom"></i>Vestiário masculino</a></li>
                            <li><a href="quartos.php?quarto=23"><i class="fa-solid fa-utensils"></i>Refeitório - Gat 2</a></li>
                        </ul>
                    </li>

                    <li><a href="#"><i class="fa-solid fa-hotel"></i><i class="fa-solid fa-building"></i>3º Andar</a>
                        <ul>
                            <li><a href="quartos.php?quarto=301"><i class="fa-solid fa-door-closed"></i>301</a></li>
                            <li><a href="quartos.php?quarto=302"><i class="fa-solid fa-door-closed"></i>302</a></li>
                            <li><a href="quartos.php?quarto=303"><i class="fa-solid fa-door-closed"></i>303</a></li>
                            <li><a href="quartos.php?quarto=304"><i class="fa-solid fa-door-closed"></i>304</a></li>
                            <li><a href="quartos.php?quarto=305"><i class="fa-solid fa-door-closed"></i>305</a></li>
                            <li><a href="quartos.php?quarto=306"><i class="fa-solid fa-door-closed"></i>306</a></li>
                            <li><a href="quartos.php?quarto=307"><i class="fa-solid fa-door-closed"></i>307</a></li>
                            <li><a href="quartos.php?quarto=308"><i class="fa-solid fa-door-closed"></i>308</a></li>
                            <li><a href="quartos.php?quarto=309"><i class="fa-solid fa-door-closed"></i>309</a></li>
                            <li><a href="quartos.php?quarto=310"><i class="fa-solid fa-door-closed"></i>310</a></li>
                            <li><a href="quartos.php?quarto=311"><i class="fa-solid fa-door-closed"></i>311</a></li>
                            <li><a href="quartos.php?quarto=312"><i class="fa-solid fa-door-closed"></i>312</a></li>
                            <li><a href="quartos.php?quarto=31"><i class="fa-solid fa-broom"></i>Ofício Housekeeping</a></li>
                            <li><a href="quartos.php?quarto=32"><i class="fa-solid fa-boxes-stacked"></i>Armazém</a></li>
                            <li><a href="quartos.php?quarto=33"><i class="fa-solid fa-screwdriver-wrench"></i>Área Técnica - Gat 2</a></li>
                        </ul>
                    </li>

                    <li><a href="#"><i class="fa-solid fa-hotel"></i>4º Andar</a>
                        <ul>
                            <li><a href="quartos.php?quarto=401"><i class="fa-solid fa-door-closed"></i>401</a></li>
                            <li><a href="quartos.php?quarto=402"><i class="fa-solid fa-door-closed"></i>402</a></li>
                            <li><a href="quartos.php?quarto=403"><i class="fa-solid fa-door-closed"></i>403</a></li>
                            <li><a href="quartos.php?quarto=404"><i class="fa-solid fa-door-closed"></i>404</a></li>
                            <li><a href="quartos.php?quarto=405"><i class="fa-solid fa-door-closed"></i>405</a></li>
                            <li><a href="quartos.php?quarto=406"><i class="fa-solid fa-door-closed"></i>406</a></li>
                            <li><a href="quartos.php?quarto=407"><i class="fa-solid fa-door-closed"></i>407</a></li>
                            <li><a href="quartos.php?quarto=408"><i class="fa-solid fa-door-closed"></i>408</a></li>
                            <li><a href="quartos.php?quarto=409"><i class="fa-solid fa-door-closed"></i>409</a></li>
                            <li><a href="quartos.php?quarto=410"><i class="fa-solid fa-door-closed"></i>410</a></li>
                            <li><a href="quartos.php?quarto=411"><i class="fa-solid fa-door-closed"></i>411</a></li>
                            <li><a href="quartos.php?quarto=412"><i class="fa-solid fa-door-closed"></i>412</a></li>
                            <li><a href="quartos.php?quarto=41"><i class="fa-solid fa-screwdriver-wrench"></i>Ofício Manutenção</a></li>
                            <li><a href="quartos.php?quarto=42"><i class="fa-solid fa-broom"></i>Ofício Housekeeping</a></li>
                        </ul>
                    </li>

                    <li><a href="#"><i class="fa-solid fa-hotel"></i>5º Andar</a>
                        <ul>
                            <li><a href="quartos.php?quarto=501"><i class="fa-solid fa-door-closed"></i>501</a></li>
                            <li><a href="quartos.php?quarto=502"><i class="fa-solid fa-door-closed"></i>502</a></li>
                            <li><a href="quartos.php?quarto=503"><i class="fa-solid fa-door-closed"></i>503</a></li>
                            <li><a href="quartos.php?quarto=504"><i class="fa-solid fa-door-closed"></i>504</a></li>
                            <li><a href="quartos.php?quarto=505"><i class="fa-solid fa-door-closed"></i>505</a></li>
                            <li><a href="quartos.php?quarto=506"><i class="fa-solid fa-door-closed"></i>506</a></li>
                            <li><a href="quartos.php?quarto=507"><i class="fa-solid fa-door-closed"></i>507</a></li>
                            <li><a href="quartos.php?quarto=508"><i class="fa-solid fa-door-closed"></i>508</a></li>
                            <li><a href="quartos.php?quarto=509"><i class="fa-solid fa-door-closed"></i>509</a></li>
                            <li><a href="quartos.php?quarto=510"><i class="fa-solid fa-door-closed"></i>510</a></li>
                            <li><a href="quartos.php?quarto=511"><i class="fa-solid fa-door-closed"></i>511</a></li>
                            <li><a href="quartos.php?quarto=512"><i class="fa-solid fa-door-closed"></i>512</a></li>
                            <li><a href="quartos.php?quarto=51"><i class="fa-solid fa-soap"></i>Lavanderia</a></li>
                            <li><a href="quartos.php?quarto=52"><i class="fa-solid fa-briefcase"></i>Ofício Housekeeping chefia</a></li>
                        </ul>
                    </li>

                    <li><a href="#"><i class="fa-solid fa-hotel"></i>6º Andar</a>
                        <ul>
                            <li><a href="quartos.php?quarto=601"><i class="fa-solid fa-door-closed"></i>601</a></li>
                            <li><a href="quartos.php?quarto=602"><i class="fa-solid fa-door-closed"></i>602</a></li>
                            <li><a href="quartos.php?quarto=603"><i class="fa-solid fa-door-closed"></i>603</a></li>
                            <li><a href="quartos.php?quarto=604"><i class="fa-solid fa-door-closed"></i>604</a></li>
                            <li><a href="quartos.php?quarto=605"><i class="fa-solid fa-door-closed"></i>605</a></li>
                            <li><a href="quartos.php?quarto=606"><i class="fa-solid fa-door-closed"></i>606</a></li>
                            <li><a href="quartos.php?quarto=607"><i class="fa-solid fa-door-closed"></i>607</a></li>
                            <li><a href="quartos.php?quarto=608"><i class="fa-solid fa-door-closed"></i>608</a></li>
                            <li><a href="quartos.php?quarto=61"><i class="fa-solid fa-screwdriver-wrench"></i>Área Técnica</a></li>
                            <li><a href="quartos.php?quarto=62"><i class="fa-solid fa-broom"></i>Ofício Housekeeping</a></li>
                        </ul>
                    </li>
                </ul>
            </li>
            <li><a href="#"><i class="fa-solid fa-clipboard-list"></i> Apontamentos</a>
                <ul>
                    <li><a href="apontamentos.php"><i class="fa-solid fa-table-cells-large"></i>Visão geral</a></li>
                    <li><a href="legionella.php"><i class="fa-solid fa-bacteria"></i></i>Medidas de prevenção a Legionella</a></li>
                    <li><a href="gas.php"><i class="fa-solid fa-fire-flame-curved"></i>Leitura de gás</a></li>
                    <li><a href="filtros_hvac.php"><i class="fa-solid fa-wind"></i>Manutenção de filtros HVAC</a></li>
                    <li><a href="elevadores.php"><i class="fa-solid fa-elevator"></i>Manutenção de elevadores</a></li>
                    <li><a href="pragas.php"><i class="fa-solid fa-bug"></i>Controle de pragas</a></li>
                    <li><a href="maquinas.php"><i class="fa-solid fa-gears"></i>Inspeção de máquinas</a></li>
                    <li><a href="seguranca.php"><i class="fa-solid fa-shield-halved"></i>Segurança</a></li>
                </ul>
            </li>
            <li><a href="galeria.php"><i class="fas fa-image"></i> Galeria</a></li>
            <li><a href="config.php"><i class="fa-solid fa-gear"></i><span> Configurações</span></a></li>
            <li class="menu-lembretes-item">
                <button type="button" id="menuLembretesBotao" data-notificacao="lembretes" class="menu-lembretes-trigger" aria-label="Lembretes" aria-expanded="false" aria-controls="menuNotificacoesPainel">
                    <span class="menu-lembretes-icone"><i class="fa-solid fa-bell" aria-hidden="true"></i><span id="menuLembretesContagem" class="menu-lembretes-contagem" hidden>0</span></span>
                    <span>Lembretes</span>
                </button></li>
            <li class="menu-lembretes-item menu-recados-item" id="menuRecadosItem" hidden><button type="button" id="menuRecadosBotao" data-notificacao="recados" class="menu-lembretes-trigger" aria-label="Recados" aria-expanded="false" aria-controls="menuNotificacoesPainel"><span class="menu-lembretes-icone"><i class="fa-solid fa-message" aria-hidden="true"></i><span id="menuRecadosContagem" class="menu-lembretes-contagem" hidden>0</span></span><span>Recados</span></button></li>
            <li class="menu-lembretes-item menu-novidades-item" id="menuNovidadesItem" hidden><button type="button" id="menuNovidadesBotao" data-notificacao="novidades" class="menu-lembretes-trigger" aria-label="Novidades" aria-expanded="false" aria-controls="menuNotificacoesPainel"><span class="menu-lembretes-icone"><i class="fa-solid fa-star" aria-hidden="true"></i><span id="menuNovidadesContagem" class="menu-lembretes-contagem" hidden>0</span></span><span>Novidades</span></button></li>
        </ul>
        <section id="menuNotificacoesPainel" class="menu-notificacoes-painel" hidden aria-live="polite"><header><strong id="menuNotificacoesTitulo">Avisos</strong><button type="button" id="fecharMenuNotificacoes" aria-label="Fechar avisos">×</button></header><div id="menuNotificacoesConteudo"></div></section>
    `;
    /*if (nomeUsuario === "Wagner Cardoso") {
    html += `<li><a href="teste.php">🔑 Teste</a></li>`;
    }*/
    container.innerHTML = html;
    container.querySelectorAll('li').forEach(itemMenu => {
        const painelSubmenu = itemMenu.querySelector(':scope > ul');
        if (!painelSubmenu) return;
        const ajustarPainel = () => requestAnimationFrame(() => {
            const rectItem = itemMenu.getBoundingClientRect();
            const alturaCabecalho = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--gm-header-height')) || 64;
            const espacoAbaixo = Math.max(120, window.innerHeight - rectItem.top - 10);
            const espacoAcima = Math.max(120, rectItem.bottom - alturaCabecalho - 10);
            const precisaSubir = painelSubmenu.scrollHeight > espacoAbaixo && espacoAcima > espacoAbaixo;
            itemMenu.classList.toggle('menu-submenu-acima', precisaSubir);
            painelSubmenu.style.maxHeight = `${Math.min(painelSubmenu.scrollHeight, precisaSubir ? espacoAcima : espacoAbaixo)}px`;
        });
        itemMenu.addEventListener('mouseenter', ajustarPainel);
        itemMenu.addEventListener('focusin', ajustarPainel);
    });
    const nomeExibicaoMenu = typeof nomeUsuario !== "undefined" ? nomeUsuario : "";
    const identificacaoUsuario = document.createElement("div");
    identificacaoUsuario.className = "menu-usuario-atual";
    identificacaoUsuario.setAttribute("title", nomeExibicaoMenu || "Utilizador");
    const avatarUsuario = document.createElement("span");
    avatarUsuario.className = "menu-usuario-avatar";
    avatarUsuario.textContent = (nomeExibicaoMenu || "U").trim().split(/\s+/).slice(0, 2).map(parte => parte.charAt(0)).join("").toLocaleUpperCase();
    const nomeUsuarioMenu = document.createElement("span");
    nomeUsuarioMenu.className = "menu-usuario-nome";
    nomeUsuarioMenu.textContent = nomeExibicaoMenu || "Utilizador";
    identificacaoUsuario.append(avatarUsuario, nomeUsuarioMenu);
    container.appendChild(identificacaoUsuario);
    document.body.appendChild(document.getElementById("menuNotificacoesPainel"));
    gatmanAtualizarNovidadesMenu();

    /* ========================================
    TEXTO DESLIZANTE — PREPARAÇÃO E MEDIÇÃO
    ======================================== */

    container._observadorTextoMenu?.disconnect();

    container.querySelectorAll('a').forEach(link => {

        // Junta todos os nós de texto, preservando os ícones.
        const textos = Array.from(link.childNodes)
            .filter(no =>
                no.nodeType === Node.TEXT_NODE &&
                no.textContent.trim() !== ''
            );

        textos.forEach(no => {
            const janela = document.createElement('span');
            janela.className = 'menu-texto';

            const movel = document.createElement('span');
            movel.className = 'menu-texto-movel';
            movel.textContent = no.textContent.trim();

            janela.appendChild(movel);
            no.replaceWith(janela);
        });

        // Compatibilidade com o span de Configurações.
        link.querySelectorAll(':scope > span:not(.menu-texto)').forEach(span => {
            const janela = document.createElement('span');
            janela.className = 'menu-texto';

            const movel = document.createElement('span');
            movel.className = 'menu-texto-movel';
            movel.textContent = span.textContent.trim();

            janela.appendChild(movel);
            span.replaceWith(janela);
        });
    });

    function atualizarTextosDeslizantes() {

        container.querySelectorAll('a > .menu-texto').forEach(janela => {

            const movel = janela.querySelector('.menu-texto-movel');
            if (!movel) return;

            janela.classList.remove('texto-deslizante-ativo');
            movel.style.animation = 'none';

            const larguraJanela = janela.clientWidth;
            const larguraTexto = movel.scrollWidth;

            if (larguraJanela > 0 && larguraTexto > larguraJanela + 3) {

                const distancia = larguraJanela - larguraTexto;

                janela.style.setProperty(
                    '--menu-deslocamento-texto',
                    `${distancia}px`
                );

                janela.classList.add('texto-deslizante-ativo');

            } else {

                janela.classList.remove('texto-deslizante-ativo');
                janela.style.removeProperty('--menu-deslocamento-texto');
            }

            movel.style.removeProperty('animation');
        });
    }

    if ('ResizeObserver' in window) {

        const observador = new ResizeObserver(() => {
            atualizarTextosDeslizantes();
        });

        observador.observe(container);

        container.querySelectorAll('.menu-texto').forEach(janela => {
            observador.observe(janela);
        });

        container._observadorTextoMenu = observador;
    }

    window.addEventListener('resize', atualizarTextosDeslizantes);

    requestAnimationFrame(() => {
        requestAnimationFrame(atualizarTextosDeslizantes);
    });

}

// ========================================
// GATMAN 2.0 — LEMBRETES E RECADOS
// ========================================

const gatmanLembretesMenu = new Map();
const gatmanTimersMenu = new Map();
const gatmanAudioMenu = new Audio("sons/lembrete.wav");
gatmanAudioMenu.preload = "none";
gatmanAudioMenu.volume = 0.72;
let gatmanSonsLembreteHabilitados = false;
let gatmanPreferenciaSomCarregada = false;
const gatmanPreferenciaSomPromise = fetch("php/carregar_config.php", { headers: { Accept: "application/json" } })
    .then(resposta => resposta.json())
    .then(dados => {
        if (dados?.status === "ok") {
            gatmanDefinirSomLembrete(dados.sounds_enabled !== false && dados.sounds_enabled !== 0 && dados.sounds_enabled !== "0");
        }
        return gatmanSonsLembreteHabilitados;
    })
    .catch(() => false)
    .finally(() => { gatmanPreferenciaSomCarregada = true; });
let gatmanContextoAudioMenu = null;
let gatmanTituloOriginal = document.title;
let gatmanTituloPisca = null;
let gatmanTituloVisivel = false;
let gatmanLembretesContagemAtual = 0;

function gatmanDataLembrete(valor) {
    if (!valor) return null;
    const partes = String(valor).trim().replace("T", " ").match(/^(\d{4})-(\d{2})-(\d{2})(?:\s+(\d{2}):(\d{2})(?::(\d{2}))?)?/);
    if (!partes) return null;
    const data = new Date(Number(partes[1]), Number(partes[2]) - 1, Number(partes[3]), Number(partes[4] || 0), Number(partes[5] || 0), Number(partes[6] || 0));
    return Number.isNaN(data.getTime()) ? null : data;
}

function gatmanEscaparLembrete(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, caractere => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    })[caractere]);
}

function gatmanDataHoraLembrete(valor) {
    const data = gatmanDataLembrete(valor);
    if (!data) return "Horário indisponível";
    return `${String(data.getDate()).padStart(2, "0")}-${String(data.getMonth() + 1).padStart(2, "0")}-${data.getFullYear()} ${String(data.getHours()).padStart(2, "0")}:${String(data.getMinutes()).padStart(2, "0")}`;
}

function gatmanRenderizarNotificacao(tipo) {
    const painel=document.getElementById("menuNotificacoesPainel"), conteudo=document.getElementById("menuNotificacoesConteudo"), titulo=document.getElementById("menuNotificacoesTitulo");
    if(!painel||!conteudo||!titulo)return;
    const nomes={lembretes:"Lembretes",recados:"Recados",novidades:"Novidades"}; titulo.textContent=nomes[tipo]||"Avisos";
    const itens=tipo==="novidades" ? (gatmanNovidadeEstaPendente() ? [GATMAN_NOVIDADES] : []) : [...gatmanLembretesMenu.values()].filter(i=>i.tocando&&(tipo==="recados"?i.tipo==="recado":i.tipo!=="recado"));
    if(tipo==="novidades") conteudo.innerHTML=itens.length?itens.map(n=>`<article class="menu-lembrete-card menu-novidade-card"><div class="menu-lembrete-topo"><span><i class="fa-solid fa-sparkles" aria-hidden="true"></i> Versão ${gatmanEscaparLembrete(n.versao)}</span><button type="button" data-marcar-novidade="${gatmanEscaparLembrete(n.versao)}" aria-label="Marcar novidades como lidas">×</button></div><strong class="menu-lembrete-local">${gatmanEscaparLembrete(n.titulo)}</strong><div class="menu-novidades-itens">${(Array.isArray(n.itens)?n.itens:[]).map(atualizacao=>`<div class="menu-novidade-item"><p class="menu-lembrete-problema">${gatmanEscaparLembrete(atualizacao.mensagem||"")}</p>${atualizacao.link?`<a class="menu-novidade-link" href="${gatmanEscaparLembrete(atualizacao.link)}">${gatmanEscaparLembrete(atualizacao.textoLink||"Abrir")} <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>`:""}</div>`).join("")}</div></article>`).join(""):'<div class="menu-lembretes-vazio">Não há novidades por ler.</div>';
    else conteudo.innerHTML=itens.length?itens.map(item=>{const r=item.manutencao, recado=tipo==="recados";return `<article class="menu-lembrete-card" data-menu-lembrete="${gatmanEscaparLembrete(item.chave)}"><div class="menu-lembrete-topo"><span><i class="fa-solid ${recado?"fa-message":"fa-bell"}"></i> ${recado?"Recado":"Lembrete de manutenção"}</span><time>${gatmanEscaparLembrete(gatmanDataHoraLembrete(r.lembrete_proximo||r.lembrete))}</time></div><strong class="menu-lembrete-local">${gatmanEscaparLembrete(r.local||"")}</strong><p class="menu-lembrete-problema">${gatmanEscaparLembrete(recado?r.recado:r.problema)}</p><div class="menu-lembrete-acoes"><button type="button" data-acao-lembrete="resolvido" data-chave-lembrete="${gatmanEscaparLembrete(item.chave)}"><i class="fa-solid fa-check"></i> ${recado?"Lido":"Resolvido"}</button><button type="button" data-acao-lembrete="adiar5" data-chave-lembrete="${gatmanEscaparLembrete(item.chave)}">5 min</button><button type="button" data-acao-lembrete="amanha" data-chave-lembrete="${gatmanEscaparLembrete(item.chave)}">Amanhã</button></div></article>`}).join(""):`<div class="menu-lembretes-vazio">Não há ${tipo==="recados"?"recados":"lembretes"} a apresentar.</div>`;
    if(window.innerWidth<=768){conteudo.insertAdjacentHTML("afterbegin",`<nav class="notificacoes-abas">${["lembretes","recados","novidades"].map(t=>`<button type="button" class="${t===tipo?"ativo":""}" data-notificacao="${t}">${nomes[t]}</button>`).join("")}</nav>`)}
    painel.hidden=false; painel.classList.add("aberto");
    document.querySelectorAll("[data-notificacao]").forEach(b=>b.setAttribute("aria-expanded",String(b.dataset.notificacao===tipo)));
    document.getElementById("mobileNotificacoesBotao")?.setAttribute("aria-expanded","true");
    window.gatmanCategoriaNotificacaoAberta=tipo;
}

function gatmanAtualizarContadorLembretes() {
    const botao=document.getElementById("menuLembretesBotao"), contador=document.getElementById("menuLembretesContagem"), itemMenu=botao?.closest(".menu-lembretes-item");
    if(!botao||!contador||!itemMenu)return;
    const quantidade=[...gatmanLembretesMenu.values()].filter(i=>i.tocando&&i.tipo!=="recado").length;
    contador.textContent=quantidade>99?"99+":String(quantidade); contador.hidden=!quantidade; itemMenu.hidden=!quantidade; itemMenu.classList.toggle("tem-lembretes",!!quantidade); botao.classList.toggle("tem-lembrete",!!quantidade);
    gatmanAtualizarContadorRecados(); gatmanAtualizarTituloLembretes(quantidade+[...gatmanLembretesMenu.values()].filter(i=>i.tocando&&i.tipo==="recado").length); gatmanAtualizarBotaoMobileNotificacoes();
    if(window.gatmanCategoriaNotificacaoAberta==="lembretes")gatmanRenderizarNotificacao("lembretes");
}

function gatmanAtualizarContadorRecados() {
    const item=document.getElementById("menuRecadosItem"), botao=document.getElementById("menuRecadosBotao"), contador=document.getElementById("menuRecadosContagem"); if(!item||!botao||!contador)return;
    const quantidade=[...gatmanLembretesMenu.values()].filter(i=>i.tipo==="recado"&&i.tocando).length;
    item.hidden=!quantidade; contador.textContent=quantidade>99?"99+":String(quantidade); contador.hidden=!quantidade; item.classList.toggle("tem-lembretes",!!quantidade); botao.classList.toggle("tem-lembrete",!!quantidade);
    if(window.gatmanCategoriaNotificacaoAberta==="recados")gatmanRenderizarNotificacao("recados");
}

function gatmanAtualizarBotaoMobileNotificacoes() {
    const botao=document.getElementById("mobileNotificacoesBotao"); if(!botao)return;
    const total=[...gatmanLembretesMenu.values()].filter(i=>i.tocando).length+(gatmanNovidadeEstaPendente()?1:0);
    botao.hidden=!total; botao.classList.toggle("tem-avisos",!!total);
    document.getElementById("headerNotificacoesSlot")?.classList.toggle("tem-avisos",!!total);
}
function gatmanFecharPainelNotificacoes() {
    const painel=document.getElementById("menuNotificacoesPainel"); if(painel){painel.hidden=true; painel.classList.remove("aberto");} window.gatmanCategoriaNotificacaoAberta=null; document.querySelectorAll("[data-notificacao]").forEach(b=>b.setAttribute("aria-expanded","false"));
}
function gatmanAtualizarTituloLembretes(quantidade) {
    gatmanLembretesContagemAtual = quantidade;
    if (gatmanTituloOriginal !== document.title && !document.title.startsWith("🔔")) gatmanTituloOriginal = document.title;
    if (quantidade > 0 && !document.hasFocus()) {
        if (!gatmanTituloPisca) {
            gatmanTituloVisivel = false;
            gatmanTituloPisca = setInterval(() => {
                gatmanTituloVisivel = !gatmanTituloVisivel;
                const atual = gatmanLembretesContagemAtual;
                document.title = gatmanTituloVisivel ? `🔔 ${atual} lembrete${atual === 1 ? "" : "s"} | ${gatmanTituloOriginal}` : gatmanTituloOriginal;
            }, 900);
        }
        return;
    }
    if (gatmanTituloPisca) clearInterval(gatmanTituloPisca);
    gatmanTituloPisca = null;
    document.title = gatmanTituloOriginal;
}

function gatmanTocarSomLembrete() {
    const reproduzir = () => {
        if (!gatmanPreferenciaSomCarregada || !gatmanSonsLembreteHabilitados) return;
        try {
            gatmanAudioMenu.currentTime = 0;
            const reproducao = gatmanAudioMenu.play();
            if (reproducao?.catch) reproducao.catch(gatmanTocarSomSintetizado);
        } catch (erro) {
            gatmanTocarSomSintetizado();
        }
    };

    if (!gatmanPreferenciaSomCarregada) {
        gatmanPreferenciaSomPromise.then(reproduzir);
        return;
    }
    reproduzir();
}

function gatmanDefinirSomLembrete(habilitado) {
    gatmanSonsLembreteHabilitados = Boolean(habilitado);
    if (!gatmanSonsLembreteHabilitados) {
        gatmanAudioMenu.pause();
        gatmanAudioMenu.currentTime = 0;
    }
}

window.gatmanDefinirSomLembrete = gatmanDefinirSomLembrete;

function gatmanTocarSomSintetizado() {
    if (!gatmanSonsLembreteHabilitados) return;
    const AudioContextClasse = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClasse) return;
    try {
        gatmanContextoAudioMenu ||= new AudioContextClasse();
        gatmanContextoAudioMenu.resume().then(() => {
            [0, 0.22, 0.44].forEach((atraso, indice) => {
                const inicio = gatmanContextoAudioMenu.currentTime + atraso;
                const oscilador = gatmanContextoAudioMenu.createOscillator();
                const volume = gatmanContextoAudioMenu.createGain();
                oscilador.type = "sine";
                oscilador.frequency.value = indice === 1 ? 740 : 880;
                volume.gain.setValueAtTime(0.0001, inicio);
                volume.gain.exponentialRampToValueAtTime(0.14, inicio + 0.025);
                volume.gain.exponentialRampToValueAtTime(0.0001, inicio + 0.18);
                oscilador.connect(volume);
                volume.connect(gatmanContextoAudioMenu.destination);
                oscilador.start(inicio);
                oscilador.stop(inicio + 0.19);
            });
        }).catch(() => {});
    } catch (erro) {
        console.warn("Não foi possível reproduzir o som do lembrete.", erro);
    }
}

function gatmanLimparTimerLembrete(id) {
    const timers = gatmanTimersMenu.get(String(id));
    if (timers) {
        clearTimeout(timers.alerta);
        clearTimeout(timers.expiracao);
    }
    gatmanTimersMenu.delete(String(id));
}

function gatmanMarcarLembreteTocando(id) {
    const estado = gatmanLembretesMenu.get(String(id));
    if (!estado || estado.tocando) return;
    estado.tocando = true;
    const expiraEm = estado.alvo + 24 * 60 * 60 * 1000;
    estado.expiracao = setTimeout(() => gatmanAcionarLembrete(id, "ignorado"), Math.max(0, expiraEm - Date.now()));
    gatmanTimersMenu.set(String(id), { expiracao: estado.expiracao });
    gatmanAtualizarContadorLembretes();
    gatmanTocarSomLembrete();
}

function gatmanAgendarLembreteMenu(manutencao) {
    const tipo = manutencao.tipo_lembrete || "manutencao";
    const id = String(manutencao.id);
    const chave = `${tipo}:${id}`;
    const valorAlvo = manutencao.lembrete_proximo || manutencao.lembrete;
    const alvo = gatmanDataLembrete(valorAlvo);
    if (!alvo) return;
    const timestamp = alvo.getTime();
    const existente = gatmanLembretesMenu.get(chave);
    if (existente && existente.alvo === timestamp) {
        existente.manutencao = manutencao;
        return;
    }

    gatmanLimparTimerLembrete(chave);
    const estado = { manutencao, id, tipo, chave, alvo: timestamp, tocando: false, alerta: null, expiracao: null };
    gatmanLembretesMenu.set(chave, estado);
    if (timestamp + 24 * 60 * 60 * 1000 <= Date.now()) {
        gatmanAcionarLembrete(chave, "ignorado");
        return;
    }
    if (timestamp <= Date.now()) {
        gatmanMarcarLembreteTocando(chave);
        return;
    }

    const aguardar = () => {
        const restante = timestamp - Date.now();
        if (restante > 0) {
            estado.alerta = setTimeout(aguardar, Math.min(restante, 2147480000));
            gatmanTimersMenu.set(chave, { alerta: estado.alerta });
            return;
        }
        gatmanMarcarLembreteTocando(chave);
    };
    aguardar();
}

function atualizarLembretesMenu(lista, tipoFonte = null) {
    const lembretes = Array.isArray(lista) ? lista : [];
    const idsAtivos = new Set(lembretes.filter(item => item.lembrete && Number(item.lembrete_silenciado) !== 1).map(item => `${item.tipo_lembrete || "manutencao"}:${item.id}`));
    for (const id of gatmanLembretesMenu.keys()) {
        const existente = gatmanLembretesMenu.get(id);
        if ((!tipoFonte || existente?.tipo === tipoFonte) && !idsAtivos.has(id)) {
            gatmanLimparTimerLembrete(id);
            gatmanLembretesMenu.delete(id);
        }
    }
    lembretes.forEach(item => {
        if (!item.lembrete || Number(item.lembrete_silenciado) === 1) return;
        gatmanAgendarLembreteMenu(item);
    });
    gatmanAtualizarContadorLembretes();
}
window.atualizarLembretesMenu = atualizarLembretesMenu;

async function gatmanAcionarLembrete(id, acao) {
    const chave = String(id);
    const estado = gatmanLembretesMenu.get(chave);
    const cartao = estado ? document.querySelector(`[data-menu-lembrete="${CSS.escape(chave)}"]`) : null;
    const botoes = cartao?.querySelectorAll("button") || [];
    botoes.forEach(botao => { botao.disabled = true; });
    try {
        const resposta = await fetch("php/atualizar_lembrete.php", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({ id: String(estado?.id || ""), tipo: estado?.tipo || "manutencao", acao })
        });
        const resultado = await resposta.json();
        if (!resposta.ok || !resultado.sucesso) throw new Error(resultado.erro || "Não foi possível atualizar o lembrete.");
        gatmanLimparTimerLembrete(chave);
        gatmanLembretesMenu.delete(chave);

        if (acao === "adiar5" || acao === "amanha") {
            const atualizado = { ...(estado?.manutencao || {}), ...(resultado.manutencao || {}) };
            atualizado.tipo_lembrete = estado?.tipo || "manutencao";
            gatmanAgendarLembreteMenu(atualizado);
        }
        gatmanAtualizarContadorLembretes();
        if (typeof window.exibirManutencoes === "function") window.exibirManutencoes();
        if (estado?.tipo === "recado" && typeof window.carregarRecadosHome === "function") window.carregarRecadosHome();
    } catch (erro) {
        console.error("Erro ao atualizar lembrete:", erro);
        botoes.forEach(botao => { botao.disabled = false; });
        if (acao === "ignorado") setTimeout(() => gatmanAcionarLembrete(chave, acao), 30000);
        if (typeof mostrarMensagem === "function") mostrarMensagem(erro.message || "Falha ao atualizar lembrete.", "error");
    }
}

async function gatmanBuscarLembretesMenu() {
    try {
        const resposta = await fetch("php/lembretes_ativos.php", { headers: { "Accept": "application/json" } });
        const dados = await resposta.json();
        if (!resposta.ok || !dados.sucesso) throw new Error(dados.erro || "Falha ao consultar lembretes.");
        atualizarLembretesMenu(dados.lembretes);
    } catch (erro) {
        console.warn("Não foi possível atualizar os lembretes do menu.", erro);
    }
}

function iniciarLembretesMenu() {
    const menu = document.getElementById("menuNav");
    const botao = document.getElementById("menuLembretesBotao");
    if (!menu || !botao || menu.dataset.lembretesIniciados === "1") return;
    menu.dataset.lembretesIniciados = "1";

    document.addEventListener("click", evento => {
        const acao=evento.target.closest("[data-acao-lembrete]");
        if(acao){evento.preventDefault();evento.stopPropagation();gatmanAcionarLembrete(acao.dataset.chaveLembrete,acao.dataset.acaoLembrete);return;}
        const novidade=evento.target.closest("[data-marcar-novidade]");
        if(novidade){localStorage.setItem(`gatman-novidade-${novidade.dataset.marcarNovidade}`,"visto");gatmanAtualizarNovidadesMenu();return;}
        const aba=evento.target.closest("[data-notificacao]");
        if(aba){evento.preventDefault();const tipo=aba.dataset.notificacao;if(aba.id==="mobileNotificacoesBotao"){if(window.gatmanCategoriaNotificacaoAberta)gatmanFecharPainelNotificacoes();else gatmanRenderizarNotificacao("lembretes");}else if(window.gatmanCategoriaNotificacaoAberta===tipo&&!evento.target.closest(".notificacoes-abas"))gatmanFecharPainelNotificacoes();else gatmanRenderizarNotificacao(tipo);return;}
        if(evento.target.closest("#fecharMenuNotificacoes")){gatmanFecharPainelNotificacoes();return;}
        if(!evento.target.closest("#menuNotificacoesPainel")&&!evento.target.closest(".menu-lembretes-item")&&!evento.target.closest("#mobileNotificacoesBotao"))gatmanFecharPainelNotificacoes();
    });

    const liberarAudio = () => {
        if (!gatmanPreferenciaSomCarregada || !gatmanSonsLembreteHabilitados) return;
        gatmanAudioMenu.muted = true;
        gatmanAudioMenu.play().then(() => {
            gatmanAudioMenu.pause();
            gatmanAudioMenu.currentTime = 0;
            gatmanAudioMenu.muted = false;
        }).catch(() => { gatmanAudioMenu.muted = false; });
        if (gatmanContextoAudioMenu?.state === "suspended") gatmanContextoAudioMenu.resume().catch(() => {});
    };
    document.addEventListener("pointerdown", liberarAudio, { once: true, passive: true });
    document.addEventListener("keydown", liberarAudio, { once: true });
    window.addEventListener("focus", () => gatmanAtualizarTituloLembretes([...gatmanLembretesMenu.values()].filter(item => item.tocando).length));
    window.addEventListener("blur", () => gatmanAtualizarTituloLembretes([...gatmanLembretesMenu.values()].filter(item => item.tocando).length));

    gatmanBuscarLembretesMenu();
    setInterval(gatmanBuscarLembretesMenu, 60000);
}

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('login')) return;
    // O menu é estático; não precisa consultar obter_nivel.php nem ser
    // reconstruído quando a página já o montou.
    const menu = document.getElementById('menuNav');
    if (menu && !menu.children.length) menuNav();
    iniciarPadronizacaoIconesTabelas();
    iniciarLembretesMenu();

    const main = document.getElementById('main');
    const pathname = window.location.pathname;
    const isIndex = pathname.endsWith('/index.php') || pathname === '/' || pathname.endsWith('/');
    const scriptCommon = [...document.scripts].find(script => /(?:^|\/)common\.js(?:\?|$)/.test(script.src));
    const appBasePath = scriptCommon
        ? new URL('../', scriptCommon.src).pathname
        : pathname.replace(/[^/]*$/, '');

    const params = new URLSearchParams(window.location.search);
    const quartoId = params.get('quarto');

    // Se estiver na quartos.php com parâmetro, carrega quartos.php dinamicamente
    if (quartoId && isIndex && main) {
        fetch(`${appBasePath}quartos.php`)
            .then(res => res.text())
            .then(html => {
                main.innerHTML = html;

                const script = document.createElement('script');
                script.src = `${appBasePath}js/quartos.js`;
                script.onload = () => {
                    if (typeof inicializarQuartos === 'function') {
                        inicializarQuartos(quartoId);
                    }
                };
                document.body.appendChild(script);
            })
            .catch(err => console.error('Erro ao carregar quartos.php:', err));
    }

    // quartos.php já inclui seu próprio js/quartos.js; não injetar novamente.
});

function padronizarIconesAcoesTabela(raiz = document) {
    const botoes = [...(raiz.matches?.('.acoes-tabela .dt-button') ? [raiz] : []), ...(raiz.querySelectorAll?.('.acoes-tabela .dt-button') || [])];
    botoes.forEach(botao => {
        let tipo = '';
        if (botao.classList.contains('btn-filtros-datatables') || botao.id === 'alternarFiltrosDiario') tipo = 'filtro';
        else if (botao.classList.contains('buttons-print') || botao.id === 'imprimirDiario') tipo = 'impressao';
        else if (botao.classList.contains('buttons-excel') || botao.id === 'exportarDiario') tipo = 'excel';
        if (!tipo || botao.dataset.iconeGatman === tipo) return;

        if (tipo === 'impressao') {
            botao.innerHTML = '<svg class="icone-acao-tabela" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5h-2M6 14h12v7H6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
        } else {
            const icone = tipo === 'filtro' ? 'fa-filter' : 'fa-file-excel';
            botao.innerHTML = `<i class="fa-solid ${icone} icone-acao-tabela" aria-hidden="true"></i>`;
        }
        botao.dataset.iconeGatman = tipo;
    });
}

function iniciarPadronizacaoIconesTabelas() {
    padronizarIconesAcoesTabela();
    if (window.observadorIconesAcoesGatman) return;
    window.observadorIconesAcoesGatman = new MutationObserver(mudancas => {
        mudancas.forEach(mudanca => mudanca.addedNodes.forEach(no => {
            if (no.nodeType === Node.ELEMENT_NODE) padronizarIconesAcoesTabela(no);
        }));
    });
    window.observadorIconesAcoesGatman.observe(document.body, { childList: true, subtree: true });
}

// ========================================
// GATMAN 2.0 — NAVEGAÇÃO MOBILE
// ========================================

// --- MENU INFERIOR (apenas no mobile) ---
function mobileNav() {
    if (window.innerWidth > 768) return; // só mostra em telas pequenas
    if (document.querySelector(".mobile-nav")) return; // já existe

    const nav = document.createElement("nav");
    nav.className = "mobile-nav";

    const paginaAtual = window.location.pathname.split("/").pop().split("?")[0].toLowerCase();

    function isActive(page) {
        return paginaAtual === page.toLowerCase() ? "active" : "";
    }

    // Detecta se a página atual é uma das de apontamentos
    const apontPages = ["apontamentos.php", "legionella.php", "gas.php", "filtros_hvac.php", "elevadores.php", "pragas.php", "maquinas.php", "sensor_incendio.php", "seguranca.php", "seguranca_central.php", "seguranca_extintores.php", "seguranca_protecao.php"];
    const isApontamentoActive = apontPages.some(p => paginaAtual === p);

    nav.innerHTML = `
        <a href="index.php" class="${isActive("index.php")}">
        <i class="fa-solid fa-house"></i><span>Início</span>
        </a>
        <a href="manutencoes.php" class="${isActive("manutencoes.php")}">
        <i class="fa-solid fa-screwdriver-wrench"></i><span>Manutenções</span>
        </a>
        <a href="inspecao.php" class="${isActive("inspecao.php")}">
        <i class="fa-solid fa-clipboard-check"></i><span>Inspeções</span>
        </a>
        <a href="quartos.php" class="${isActive("quartos.php")}">
        <i class="fa-solid fa-bed"></i><span>Status</span>
        </a>
        <div class="apontamentos-menu ${isApontamentoActive ? "pagina-ativa" : ""}">
        <button id="apontBtn" type="button" aria-controls="painelApontamentosMobile" aria-expanded="false">
            <i class="fa-solid fa-clipboard-list"></i>
            <span>Apontamentos</span>
        </button>

        <div class="apontamentos-dropdown" id="painelApontamentosMobile">
            <a href="apontamentos.php" class="${isActive("apontamentos.php")}">Visão geral</a>
            <a href="legionella.php" class="${isActive("legionella.php")}">Medidas de prevenção a Legionella</a>
            <a href="gas.php" class="${isActive("gas.php")}">Leitura de gás</a>
            <a href="filtros_hvac.php" class="${isActive("filtros_hvac.php")}">Manutenção de filtros HVAC</a>
            <a href="elevadores.php" class="${isActive("elevadores.php")}">Manutenção de elevadores</a>
            <a href="pragas.php" class="${isActive("pragas.php")}">Controle de pragas</a>
            <a href="maquinas.php" class="${isActive("maquinas.php")}">Inspeção de máquinas</a>
            <a href="seguranca.php" class="${isActive("seguranca.php")}">Segurança</a>
        </div>
        </div>
        <a href="galeria.php"class="${isActive("galeria.php")}">
        <i class="fas fa-image"></i><span>Galeria</span></a>
        <a href="config.php"class="${isActive("config.php")}">
        <i class="fa-solid fa-gear"></i><span>Config</span>
        </a>
    `;

    document.body.appendChild(nav);

    const avisosMobile=document.createElement("button");
    avisosMobile.type="button"; avisosMobile.id="mobileNotificacoesBotao"; avisosMobile.className="mobile-notificacoes-botao header-avisos-botao"; avisosMobile.dataset.notificacao="lembretes"; avisosMobile.setAttribute("aria-label","Abrir avisos"); avisosMobile.setAttribute("aria-controls","menuNotificacoesPainel");
    avisosMobile.innerHTML='<i class="fa-solid fa-bell" aria-hidden="true"></i>'; avisosMobile.hidden=true; (document.getElementById("headerNotificacoesSlot") || document.body).appendChild(avisosMobile); gatmanAtualizarBotaoMobileNotificacoes();

    const toggleFull = document.createElement("button");
    toggleFull.type = "button";
    toggleFull.id = "toggleFull";
    toggleFull.className = "toggle-full-mobile";
    toggleFull.setAttribute("aria-label", "Expandir tabela para tela cheia");
    toggleFull.setAttribute("aria-pressed", "false");
    toggleFull.title = "Expandir tabela para tela cheia";
    toggleFull.innerHTML = '<i class="fa-solid fa-expand" aria-hidden="true"></i>';
    document.body.appendChild(toggleFull);

    const agendarAjusteTabelas = () => requestAnimationFrame(() => { ajustarTabelasMobile(); ajustarToggleFullAlinhado(); });
    toggleFull.addEventListener("click", () => {
        const ativo = document.body.classList.toggle("mobile-table-fullscreen");
        if (ativo) { toggleFull.style.removeProperty("top"); toggleFull.style.removeProperty("bottom"); }
        toggleFull.setAttribute("aria-pressed", String(ativo));
        toggleFull.setAttribute("aria-label", ativo ? "Sair da tela cheia da tabela" : "Expandir tabela para tela cheia");
        toggleFull.title = ativo ? "Sair da tela cheia" : "Expandir tabela para tela cheia";
        toggleFull.innerHTML = `<i class="fa-solid ${ativo ? "fa-compress" : "fa-expand"}" aria-hidden="true"></i>`;
        agendarAjusteTabelas();
        setTimeout(() => {
            if (window.DataTable) {
                window.DataTable.tables({ visible: true, api: true }).columns.adjust().draw(false);
            }
        }, 240);
    });

    window.addEventListener("resize", agendarAjusteTabelas, { passive: true });
    window.addEventListener("scroll", agendarAjusteTabelas, { passive: true });
    const observadorTabelas = new MutationObserver(agendarAjusteTabelas);
    observadorTabelas.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["hidden"]
    });
    agendarAjusteTabelas();
}

function ajustarToggleFullAlinhado() {
    const toggle=document.getElementById("toggleFull"); if(!toggle||window.innerWidth>768)return;
    const btnTopo = document.getElementById("btnTopo");
    if (document.body.classList.contains("mobile-table-fullscreen")) { toggle.style.removeProperty("top"); toggle.style.removeProperty("bottom"); btnTopo?.style.removeProperty("top"); btnTopo?.style.removeProperty("bottom"); return; }
    const botoes=[...document.querySelectorAll("#btnNovoManutencao, #btnNovoInspecao, #btnNovo, .barra-acoes .btn-novo")];
    const novo=botoes.find(botao=>botao.getClientRects().length&&getComputedStyle(botao).visibility!=="hidden");
    if(!novo){toggle.style.removeProperty("top");toggle.style.removeProperty("bottom");}
    else {
        const caixa=novo.getBoundingClientRect();
        toggle.style.top = `${Math.round(caixa.top + (caixa.height - 44) / 2)}px`; toggle.style.bottom = "auto";
    }
    // O botão de voltar ao topo fica sempre logo abaixo do tela cheia.
    if (btnTopo && toggle.getClientRects().length) {
        const caixaToggle = toggle.getBoundingClientRect();
        const top = Math.min(caixaToggle.bottom + 8, window.innerHeight - 54);
        btnTopo.style.top = `${Math.max(8, Math.round(top))}px`;
        btnTopo.style.bottom = "auto";
        btnTopo.style.right = "10px";
    }
}

function ajustarTabelasMobile() {
    if (document.body.classList.contains("mobile-table-fullscreen")) return;
    const containers = document.querySelectorAll(".tabela-container, .table-container, .historico-container, .relatorio-tabela-wrap");
    if (window.innerWidth > 768) {
        containers.forEach(container => {
            container.style.removeProperty("height");
            container.style.removeProperty("max-height");
            container.style.removeProperty("min-height");
        });
        return;
    }
    const menu = document.querySelector(".mobile-nav");
    const limiteInferior = (menu ? menu.getBoundingClientRect().top : window.innerHeight - 82);
    containers.forEach(container => {
        if (container.getClientRects().length === 0) return;
        const altura = Math.floor(limiteInferior - container.getBoundingClientRect().top);
        if (altura > 0) {
            container.style.height = `${altura}px`;
            container.style.maxHeight = `${altura}px`;
            container.style.minHeight = "0px";
        } else {
            container.style.removeProperty("height");
            container.style.removeProperty("max-height");
            container.style.removeProperty("min-height");
        }
    });
}


document.addEventListener("DOMContentLoaded", () => {
    mobileNav();

    const apontBtn = document.getElementById("apontBtn");
    if (apontBtn) {
        const apontMenu = apontBtn.parentElement;

        apontBtn.addEventListener("click", () => {
        const aberto = apontMenu.classList.toggle("show");
        apontBtn.classList.toggle("active", aberto);
        apontBtn.setAttribute("aria-expanded", String(aberto));
        });

        // Fecha dropdown se clicar fora
        document.addEventListener("click", (e) => {
        if (!apontMenu.contains(e.target)) {
            apontMenu.classList.remove("show");
            apontBtn.setAttribute("aria-expanded", "false");
            // se não for página de apontamento, remove ativo também
            const paginaAtual = window.location.pathname.split("/").pop().split("?")[0].toLowerCase();
            const apontPages = ["apontamentos.php", "legionella.php", "gas.php", "filtros_hvac.php", "elevadores.php", "pragas.php", "maquinas.php", "sensor_incendio.php", "seguranca.php", "seguranca_central.php", "seguranca_extintores.php", "seguranca_protecao.php"];
            const isApontamentoActive = apontPages.some(p => paginaAtual === p);
            if (!isApontamentoActive) {
            apontBtn.classList.remove("active");
            }
        }
        });
    }
    });

//------------Campos extras no mini-menu------------------
function toggleCampos() {
  const extras = document.getElementById("camposExtras");
  extras.classList.toggle("ativo");

  if (extras.classList.contains("ativo")) {
    // adiciona listener para fechar ao clicar fora
    document.addEventListener("click", fecharFora);
  } else {
    document.removeEventListener("click", fecharFora);
  }
}

function fecharFora(event) {
  const extras = document.getElementById("camposExtras");
  const botao = document.querySelector(".toggle-data");

  // se clicar fora do #camposExtras e não for no botão
  if (!extras.contains(event.target) && !botao.contains(event.target)) {
    extras.classList.remove("ativo");
    document.removeEventListener("click", fecharFora);
  }
}


//--------------------Swipe
// --- Controle de Swipe para abas e páginas ---
let startX = 0;
let endX = 0;

document.addEventListener("touchstart", e => {
  if (!e.changedTouches || !e.changedTouches[0]) return;
  startX = e.changedTouches[0].screenX;
});

document.addEventListener("touchend", e => {
  if (!e.changedTouches || !e.changedTouches[0]) return;
  endX = e.changedTouches[0].screenX;
  handleSwipe();
});

function handleSwipe() {
  const diffX = endX - startX;

  // só considera swipe se mover mais de 50px
  if (Math.abs(diffX) > 50) {
    if (diffX > 0) {
      mudarAbaOuPagina("prev"); // swipe direita
    } else {
      mudarAbaOuPagina("next"); // swipe esquerda
    }
  }
}

function mudarAbaOuPagina(direcao) {
  const abas = document.querySelectorAll(".aba");
  const ativa = document.querySelector(".aba.ativo");

  if (abas.length && ativa) {
    const idx = [...abas].indexOf(ativa);

    if (direcao === "next") {
      if (idx < abas.length - 1) {
        abas[idx].classList.remove("ativo");
        abas[idx + 1].classList.add("ativo");
        animarTrocaAba("next"); // anima pela direção
        return;
      }
    } else {
      if (idx > 0) {
        abas[idx].classList.remove("ativo");
        abas[idx - 1].classList.add("ativo");
        animarTrocaAba("prev"); // anima pela direção
        return;
      }
    }
  }

  // Se não trocou aba (porque já estava no limite), troca página
  irParaPagina(direcao);
}

function irParaPagina(direcao) {
  const links = document.querySelectorAll(".menu a");
  const ativo = document.querySelector(".menu a.ativo");

  if (!links.length || !ativo) return;

  const idx = [...links].indexOf(ativo);

  if (direcao === "next" && idx < links.length - 1) {
    window.location.href = links[idx + 1].href;
  } else if (direcao === "prev" && idx > 0) {
    window.location.href = links[idx - 1].href;
  }
}
// Mapas
const mapaTipos = {
    corretiva: "Corretiva",
    preventiva: "Preventiva"
};

const mapaLocais = {
    gat1: "Gat 1 - Geral",
    gat2: "Gat 2 - Geral",
    corredores: "Corredores",
    recepcao: "Recepção",
    back: "Back Office",
    oficio_0: "Ofício Housekeeping",
    servidores: "Servidores",
    elevador: "Elevador",
    waiting_room: "Waiting Room",
    escritorio: "Escritório Gerência",
    escada: "Escada Principal",
    escada_emergencia: "Escada Emergência",
    casas_banho: "C/B Clientes",
    bastidor_malagata: "Bastidor da Malagata",
    malagata: "Malagata",
    elevador_gat2: "Elevador - Gat 2",
    garagem: "Garagem - Malagata/Gat 2",

    // 1º andar
    "1andar": "1º Andar",
    101: "101",
    102: "102",
    103: "103",
    104: "104",
    105: "105",
    113: "113 - Gat 2",
    114: "114 - Gat 2",
    115: "115 - Gat 2",
    116: "116 - Gat 2",
    117: "117 - Gat 2",
    pequeno_almoco: "Área de Pequeno Almoço",
    oficio_1: "Ofício Housekeeping",
    room_room: "Room Room",
    terracogat1: "Terraço",
    corredor_gat2: "Corredor - Gat 2",
    terracogat2: "Terraço - Gat 2",
    escada_emergencia_Gat2: "Escada Emergência Gat 2",
    gat1Elevador: "Elevador Gat 1",
    gat2Elevador: "Elevador Gat 2",

    // 2º andar
    "2andar": "2º Andar",
    201: "201",
    202: "202",
    203: "203",
    204: "204",
    205: "205",
    206: "206",
    207: "207",
    208: "208",
    209: "209",
    210: "210",
    211: "211",
    212: "212",
    213: "213 - Gat 2",
    214: "214 - Gat 2",
    215: "215 - Gat 2",
    216: "216 - Gat 2",
    217: "217 - Gat 2",
    vestiario_feminino: "Vestiário Feminino",
    vestiario_masculino: "Vestiário Masculino",
    refeitorio: "Refeitório - Gat 2",

    // 3º andar
    "3andar": "3º Andar",
    301: "301",
    302: "302",
    303: "303",
    304: "304",
    305: "305",
    306: "306",
    307: "307",
    308: "308",
    309: "309",
    310: "310",
    311: "311",
    312: "312",
    oficio_3: "Ofício Housekeeping",
    armazem: "Armazém",
    area_tecnica_gat2: "Área Técnica - Gat 2",

    // 4º andar
    "4andar": "4º Andar",
    401: "401",
    402: "402",
    403: "403",
    404: "404",
    405: "405",
    406: "406",
    407: "407",
    408: "408",
    409: "409",
    410: "410",
    411: "411",
    412: "412",
    oficio_manutencao: "Ofício Manutenção",
    oficio_4: "Ofício Housekeeping",

    // 5º andar
    "5andar": "5º Andar",
    501: "501",
    502: "502",
    503: "503",
    504: "504",
    505: "505",
    506: "506",
    507: "507",
    508: "508",
    509: "509",
    510: "510",
    511: "511",
    512: "512",
    lavanderia: "Lavanderia",
    oficio_chefia: "Ofício Housekeeping Chefia",

    // 6º andar
    "6andar": "6º Andar",
    601: "601",
    602: "602",
    603: "603",
    604: "604",
    605: "605",
    606: "606",
    607: "607",
    608: "608",
    area_tecnica: "Área Técnica",
    oficio_6: "Ofício Housekeeping"
};

//Toasty

function mostrarMensagem(texto, tipo = "success") {
    const toast = document.getElementById("mensagemStatus");
    if (!toast) return;

    if (!toast._posicaoOriginal) toast._posicaoOriginal = { parent: toast.parentNode, next: toast.nextSibling };
    const slotMobile = window.matchMedia("(max-width: 768px)").matches ? document.getElementById("headerNotificacoesSlot") : null;
    if (slotMobile) {
        const botaoAvisos = document.getElementById("mobileNotificacoesBotao");
        slotMobile.appendChild(toast);
        slotMobile.classList.add("tem-toast");
        toast.classList.add("header-toast-mobile");
    } else if (toast._posicaoOriginal?.parent && toast.parentNode !== toast._posicaoOriginal.parent) {
        const original = toast._posicaoOriginal;
        original.parent.insertBefore(toast, original.next?.parentNode === original.parent ? original.next : null);
        document.getElementById("headerNotificacoesSlot")?.classList.remove("tem-toast");
        toast.classList.remove("header-toast-mobile");
    }
    // Evita que timers anteriores interfiram em uma nova mensagem.
    if (toast._toastTimers) {
        toast._toastTimers.forEach(clearTimeout);
    }

    toast._toastTimers = [];

    const agendar = (callback, tempo) => {
        const timer = setTimeout(callback, tempo);
        toast._toastTimers.push(timer);
    };

    // Normaliza o tipo recebido.
    tipo = tipo === "error" ? "error" : tipo;

    // Reinicia o toast.
    toast.className = `toast ${tipo}`;
    if (slotMobile) toast.classList.add("header-toast-mobile");
    toast.replaceChildren();

    // Ícone e anel de progresso.
    const icone = document.createElement("div");
    icone.className = "save-icon";

    icone.innerHTML = `
        <svg class="save-ring" viewBox="0 0 58 58"
             aria-hidden="true">
            <circle
                class="save-ring-track"
                cx="29"
                cy="29"
                r="25">
            </circle>

            <circle
                class="save-ring-progress"
                cx="29"
                cy="29"
                r="25">
            </circle>
        </svg>

        <span class="save-symbol" aria-hidden="true">💾</span>
    `;

    // Texto seguro: não interpreta HTML recebido.
    const mensagem = document.createElement("span");
    mensagem.className = "save-text";
    mensagem.textContent = texto;

    toast.append(icone, mensagem);

    // Mostra o toast.
    toast.style.display = "flex";

    // Permite ao navegador registrar o estado inicial do anel.
    void toast.offsetWidth;

    requestAnimationFrame(() => {
        toast.classList.add("show");
    });

    // Conclui o anel e revela a mensagem.
    agendar(() => {
        toast.classList.add("done");
    }, 1200);

    // Esconde o toast após a exibição.
    agendar(() => {
        toast.classList.remove("show", "done");

        agendar(() => {
            toast.style.display = "none";
            if (toast.classList.contains("header-toast-mobile")) {
                const original = toast._posicaoOriginal;
                if (original?.parent) original.parent.insertBefore(toast, original.next?.parentNode === original.parent ? original.next : null);
                toast.classList.remove("header-toast-mobile");
                document.getElementById("headerNotificacoesSlot")?.classList.remove("tem-toast");
            }
        }, 300);
    }, 4500);
}



//Botão UP
    document.addEventListener('DOMContentLoaded', function() {
    // Cria o botão se não existir
    if (!document.getElementById('btnTopo')) {
        const btn = document.createElement('button');
        btn.id = 'btnTopo';
        btn.title = 'Voltar ao topo';
        btn.innerHTML = '↑';
        btn.className = 'btn-topo'; // Usamos classe para estilização
        document.body.appendChild(btn);
    }

    const btnTopo = document.getElementById('btnTopo');

    // Controle de visibilidade
    function toggleBtn() {
        const shouldShow = window.pageYOffset > 300;
        btnTopo.classList.toggle('visible', shouldShow);
        btnTopo.classList.toggle('hidden', !shouldShow);
    }

    // Scroll suave
    btnTopo.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
        top: 0,
        behavior: 'smooth'
        });
    });

    // Event listeners reforçados
    window.addEventListener('scroll', toggleBtn, {passive: true});
    window.addEventListener('resize', toggleBtn);
    window.addEventListener('orientationchange', toggleBtn);

    // Inicialização
    toggleBtn();

    });

//Compressão de imagens
    (function () {
    const DEFAULTS = {
        maxDim: 800,         // maior largura/altura permitida
        quality: 0.8,        // qualidade do JPEG (0..1)
        forceJpeg: true,     // converte tudo para JPEG
        onlyIfBiggerThanKB: 200 // só comprime se o arquivo for maior que X KB
    };

    // Chame isto uma vez por página (ver passo 2):
    window.ativarOtimizacaoDeImagens = function (opts = {}) {
        const cfg = { ...DEFAULTS, ...opts };

        document.addEventListener('change', async (e) => {
        const input = e.target;
        if (!(input instanceof HTMLInputElement)) return;
        if (input.type !== 'file') return;
        if (!input.files || input.files.length === 0) return;

        const origFiles = Array.from(input.files);
        const dt = new DataTransfer();

        for (const file of origFiles) {
            if (!file.type.startsWith('image/')) {
            // não é imagem, mantém como está
            dt.items.add(file);
            continue;
            }
            const novo = await otimizarArquivoImagem(file, cfg);
            dt.items.add(novo);
        }

        input.files = dt.files;
        });
    };

    async function otimizarArquivoImagem(file, cfg) {
        // evita trabalho para arquivos pequenos
        if (file.size / 1024 <= cfg.onlyIfBiggerThanKB) {
        console.log(`[IMG] ${file.name} passou sem compressão (arquivo pequeno: ${Math.round(file.size/1024)}KB).`);
        return file;
        }

        const img = await carregarImagem(file);
        const { w, h } = calcularNovoTamanho(img.width, img.height, cfg.maxDim);

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);

        // formato de saída
        const mime = cfg.forceJpeg ? 'image/jpeg' : (file.type || 'image/jpeg');
        const blob = await canvasToBlob(canvas, mime, cfg.quality);
        const nomeNovo = cfg.forceJpeg ? file.name.replace(/\.\w+$/, '.jpg') : file.name;
        const saida = new File([blob], nomeNovo, { type: mime, lastModified: Date.now() });

        console.log(`[IMG] ${file.name} ${Math.round(file.size/1024)}KB (${img.width}x${img.height}) → ${saida.name} ${Math.round(saida.size/1024)}KB (${w}x${h})`);

        // só troca se realmente ficou menor
        return saida.size < file.size ? saida : file;
    }

    function calcularNovoTamanho(w, h, max) {
        if (w <= max && h <= max) return { w, h };
        if (w >= h) {
        const r = max / w;
        return { w: Math.round(max), h: Math.round(h * r) };
        } else {
        const r = max / h;
        return { w: Math.round(w * r), h: Math.round(max) };
        }
    }

    function carregarImagem(file) {
        return new Promise((resolve, reject) => {
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
        img.onerror = reject;
        img.src = url;
        });
    }

    function canvasToBlob(canvas, type, quality) {
        return new Promise((resolve) => canvas.toBlob((b) => resolve(b), type, quality));
    }
    })();

// ========================================
// GATMAN 2.0 — NOVIDADES EDITÁVEIS
// ========================================

// Array para ediçao
const GATMAN_NOVIDADES = {
    versao: "2.0.3",
    titulo: "Atualização 2.0.3",

    itens: [
        {
            mensagem: "A impressão de Tipos de filtro HVAC agora inclui o cabeçalho GatMan e uma tabela compacta para acompanhamento manual.",
            link: "filtros_hvac.php",
            textoLink: "Abrir Filtros HVAC"
        },
        {
            mensagem: "No telemóvel, os anexos permitem tirar uma foto com a câmara ou escolher uma imagem da galeria. Os cards de Condições gerais também aceitam fotografias.",
            link: "quartos.php",
            textoLink: "Abrir Status e Locais"
        },
        {
            mensagem: "O modal de nova inspeção foi ajustado e os ambientes no mobile agora crescem para acomodar o subitem selecionado.",
            link: "inspecao.php",
            textoLink: "Abrir Inspeções"
        }
    ]
};

function gatmanNovidadeEstaPendente() {
    const versao = String(GATMAN_NOVIDADES?.versao || "").trim();
    return Boolean(versao && !localStorage.getItem(`gatman-novidade-${versao}`));
}

function gatmanAtualizarNovidadesMenu() {
    const item = document.getElementById("menuNovidadesItem");
    const contador = document.getElementById("menuNovidadesContagem");
    const botao = document.getElementById("menuNovidadesBotao");

    if (!item || !contador || !botao) return;

    const idNovidade = `gatman-novidade-${GATMAN_NOVIDADES.versao}`;

    const temNovidade = !localStorage.getItem(idNovidade);

    item.hidden = !temNovidade;
    contador.textContent = temNovidade ? "1" : "0";
    contador.hidden = !temNovidade;

    item.classList.toggle("tem-lembretes", temNovidade);
    botao.classList.toggle("tem-lembrete", temNovidade);

    gatmanAtualizarBotaoMobileNotificacoes();

    if (window.gatmanCategoriaNotificacaoAberta === "novidades") {
        gatmanRenderizarNotificacao("novidades");
    }
}

document.addEventListener("DOMContentLoaded", gatmanAtualizarNovidadesMenu);

// =====================================================
// ---------------------2.0-----------------------------
// =====================================================

// =====================================================
// DATA GRID - MOTOR GENÉRICO DE TABELAS
// =====================================================

const dataGrid = {

    // Alterações aguardando envio para o PHP
    pendingChanges: [],

    // Histórico usado pelo Ctrl + Z
    history: [],

    // Temporizador do autosave
    debounceTimer: null,

    // Configuração da página atual
    config: null,

    // Seletor da tabela atual
    selector: null,

    // Evita registrar um listener global de desfazer a cada troca/recarga de tabela
    undoListenerInstalled: false,

    isSaving: false,

    init(config) {

        this.config = config;
        this.selector = config.tabela;

        const tabela = document.querySelector(this.selector);

        if (!tabela) {

            console.warn(
                `DataGrid: tabela "${this.selector}" não encontrada.`
            );

            return;
        }

        // =================================================
        // EVENT DELEGATION
        // Funciona também para células criadas
        // posteriormente pelo JavaScript
        // =================================================

        tabela.addEventListener("dblclick", e => {

            console.log("DUPLO CLIQUE NO GRID:", e.target);

            const td = e.target.closest("td.editavel");

            if (!td || !tabela.contains(td)) {
                return;
            }

            td.tabIndex = 0;

            this.editCell(td);

        });


        // =================================================
        // CTRL + Z GLOBAL
        // =================================================

        if (!this.undoListenerInstalled) {
            document.addEventListener("keydown", e => {

            if (
                e.ctrlKey &&
                e.key.toLowerCase() === "z"
            ) {

                e.preventDefault();

                this.undo();

            }

            });
            this.undoListenerInstalled = true;
        }

    },


    // =====================================================
    // EDITAR CÉLULA
    // =====================================================

    editCell(td) {

        // Evita criar dois editores na mesma célula
        if (td.querySelector("input, select")) {
            return;
        }


        const valorOriginal = td.innerText.trim();

        const coluna = this.getColumnName(td);

        const campo = this.config.colunas[coluna];


        // Se a coluna não estiver configurada, não edita
        if (!campo) {
            return;
        }


        let editor;


        // =================================================
        // SELECT
        // =================================================

        if (campo.tipo === "select") {

            editor = this.createSelect(
                campo.opcoes,
                valorOriginal
            );

        }


        // =================================================
        // DATA
        // =================================================

        else if (campo.tipo === "date") {

            editor = document.createElement("input");
            editor.type = "date";
            editor.value = this.formatDateInput(valorOriginal);

        }


        // =================================================
        // NÚMERO
        // =================================================

        else if (campo.tipo === "number") {

            editor = document.createElement("input");

            editor.type = "number";

            editor.step = campo.step || "any";

            editor.value = valorOriginal === "-" ? "" : valorOriginal;

        }


        // =================================================
        // TEXTO
        // =================================================

        else {

            editor = document.createElement("input");

            editor.type = "text";

            editor.value = valorOriginal === "-" ? "" : valorOriginal;

        }


        editor.style.width = "100%";


        // Substitui o texto pelo editor
        td.innerHTML = "";

        td.appendChild(editor);

        editor.focus();


        // =================================================
        // QUANDO TERMINA A EDIÇÃO
        // =================================================

        editor.addEventListener("blur", () => {

            const novoValor = editor.value;


            // Guarda o valor antigo no histórico
            this.saveHistory(td, valorOriginal);


            // Mostra o novo valor na célula
            this.renderCell(td, novoValor);

            if (typeof this.config.onCellSaved === "function") {
                this.config.onCellSaved(td, novoValor, coluna);
            }


            // Marca a linha como modificada
            this.highlightRow(td);


            // ID da linha
            const id = td.parentElement.dataset.id;


            // Adiciona a alteração à fila
            this.pendingChanges.push({

                id: id,

                coluna: coluna,

                valor: novoValor

            });


            // Inicia o autosave
            this.autoSave();
            mostrarMensagem("Célula editada!")

        });


        // =================================================
        // NAVEGAÇÃO PELO TECLADO
        // =================================================

        editor.addEventListener("keydown", e => {


            // ENTER = linha abaixo

            if (e.key === "Enter") {

                e.preventDefault();

                editor.blur();

                this.navigate(td, "down");

            }


            // TAB = célula à direita

            if (e.key === "Tab") {

                e.preventDefault();

                editor.blur();


                if (e.shiftKey) {

                    this.navigate(td, "left");

                } else {

                    this.navigate(td, "right");

                }

            }


            // SETA PARA BAIXO

            if (e.key === "ArrowDown") {

                e.preventDefault();

                editor.blur();

                this.navigate(td, "down");

            }


            // SETA PARA CIMA

            if (e.key === "ArrowUp") {

                e.preventDefault();

                editor.blur();

                this.navigate(td, "up");

            }


            // SETA PARA DIREITA

            if (e.key === "ArrowRight") {

                e.preventDefault();

                editor.blur();

                this.navigate(td, "right");

            }


            // SETA PARA ESQUERDA

            if (e.key === "ArrowLeft") {

                e.preventDefault();

                editor.blur();

                this.navigate(td, "left");

            }


            // ESC = cancela a edição

            if (e.key === "Escape") {

                td.innerText = valorOriginal;

            }

        });

    },


    // =====================================================
    // NAVEGAÇÃO ENTRE CÉLULAS
    // =====================================================

    navigate(td, direcao) {

        const tr = td.parentElement;

        const table = td.closest("table");


        const rowIndex = tr.rowIndex;

        const colIndex = td.cellIndex;


        let target;


        if (direcao === "down") {

            target = table.rows[rowIndex + 1]?.cells[colIndex];

        }


        if (direcao === "up") {

            target = table.rows[rowIndex - 1]?.cells[colIndex];

        }


        if (direcao === "right") {

            target = td.nextElementSibling;

        }


        if (direcao === "left") {

            target = td.previousElementSibling;

        }


        if (
            target &&
            target.classList.contains("editavel")
        ) {

            this.editCell(target);

        }

    },


    // =====================================================
    // HISTÓRICO
    // =====================================================

    saveHistory(td, oldValue) {

        this.history.push({

            cell: td,

            value: oldValue

        });



    },



    // =====================================================
    // DESCOBRIR O NOME DA COLUNA
    // =====================================================

    getColumnName(td) {

        return td.dataset.coluna || null;

    },


    // =====================================================
    // AUTOSAVE
    // =====================================================

    autoSave() {

        clearTimeout(this.debounceTimer);

        this.debounceTimer = setTimeout(() => {
            this.processPendingChanges();
        }, 1200);

    },

    async processPendingChanges() {

        // Evita dois envios simultâneos
        if (this.isSaving || this.pendingChanges.length === 0) {
            return;
        }

        this.isSaving = true;

        // Separa as alterações deste envio
        const lista = this.pendingChanges.splice(0);

        let sucesso = false;

        try {

            sucesso = await this.salvarAlteracoes(lista);

        } finally {

            this.isSaving = false;

            if (!sucesso) {

                // Devolve as alterações que não foram salvas
                this.pendingChanges.unshift(...lista);

            } else if (this.pendingChanges.length > 0) {

                // Processa alterações feitas durante o envio
                this.autoSave();

            }

        }

    },

    // =====================================================
    // ENVIAR ALTERAÇÕES PARA O PHP
    // =====================================================

    async salvarAlteracoes(lista) {

        console.log("ENVIANDO PARA PHP:", lista);

        try {

            const resposta = await fetch(
                this.config.salvar,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        alteracoes: lista
                    })
                }
            );

            const dados = await resposta.json();

            if (!resposta.ok || !dados.success) {

                throw new Error(
                    dados.message || "Erro ao salvar alterações."
                );

            }

            console.log("Alterações salvas com sucesso!");

            mostrarMensagem(
                dados.message || "Alterações salvas com sucesso!",
                "success"
            );

            return true;

        } catch (erro) {

            console.error("ERRO AO SALVAR ALTERAÇÕES:", erro);

            mostrarMensagem(
                erro.message || "Erro ao salvar alterações.",
                "error"
            );

            return false;

        }

    },


    // =====================================================
    // RENDERIZAR CÉLULA
    // =====================================================

    renderCell(td, valor) {

        const coluna = this.getColumnName(td);

        const campo = this.config.colunas[coluna];


        // Datas recebem formatação visual
        if (campo?.tipo === "date") {

            const dataISO = this.formatDateInput(valor);
            td.dataset.order = dataISO;
            valor = formatarDataBR(dataISO);

        }


        td.innerText = valor;


        // Limpa estilos anteriores
        td.style.color = "";

        td.style.fontWeight = "normal";


        // Aplica estilo específico da coluna
        if (campo?.style) {

            campo.style(td, valor);

        }

    },


    // =====================================================
    // DESTACAR LINHA ALTERADA
    // =====================================================

    highlightRow(td) {

        td
            .closest("tr")
            .classList.add("linha-modificada");

    },


    // =====================================================
    // CRIAR SELECT
    // =====================================================

    createSelect(options, selected) {

        const select = document.createElement("select");

        let encontrou = false;

        options.forEach(opcao => {

            const valor = typeof opcao === "object"
                ? opcao.value
                : opcao;

            const texto = typeof opcao === "object"
                ? opcao.label
                : opcao;

            const option = document.createElement("option");
            option.value = valor;
            option.text = texto;
            if (String(valor) === String(selected)) {
                option.selected = true;
                encontrou = true;
            }

            const grupo = typeof opcao === "object" ? String(opcao.group || "").trim() : "";
            if (grupo) {
                let optgroup = [...select.children].find(item => item.tagName === "OPTGROUP" && item.label === grupo);
                if (!optgroup) {
                    optgroup = document.createElement("optgroup");
                    optgroup.label = grupo;
                    select.appendChild(optgroup);
                }
                optgroup.appendChild(option);
            } else {
                select.appendChild(option);
            }

        });

        // Mantém empresas personalizadas já cadastradas
        if (selected && !encontrou) {

            const option = document.createElement("option");

            option.value = selected;
            option.text = selected;
            option.selected = true;

            select.appendChild(option);

        }

        return select;

    },

    // =====================================================
    // CONVERTER DATA VISUAL PARA INPUT DATE
    // =====================================================

    formatDateInput(texto) {

        if (!texto) {
            return "";
        }


        // Formato dd/mm/yyyy
        if (texto.includes("/")) {

            const partes = texto.split("/");

            const dia = partes[0];

            const mes = partes[1];

            const ano = partes[2];


            return `${ano}-${mes}-${dia}`;

        }


        // Formato dd-mm-yyyy
        if (texto.includes("-")) {

            const partes = texto.split("-");


            // Se já estiver no formato yyyy-mm-dd
            if (partes[0].length === 4) {

                return texto;

            }


            const dia = partes[0];

            const mes = partes[1];

            const ano = partes[2];


            return `${ano}-${mes}-${dia}`;

        }


        return texto;

    }

};

// =====================================================
// DATA TABLE - MOTOR DE TABELAS
// =====================================================

function personalizarPlanilhaGatman(xlsx) {
    const ns = "http://schemas.openxmlformats.org/spreadsheetml/2006/main";
    const folha = xlsx?.xl?.worksheets?.["sheet1.xml"];
    const estilos = xlsx?.xl?.["styles.xml"];
    if (!folha || !estilos?.getElementsByTagNameNS) return;
    const celulas = [...folha.getElementsByTagNameNS(ns, "c")];
    if (!celulas.length) return;
    const linhaInicial = folha.getElementsByTagNameNS(ns, "sheetData")[0];
    const linhas = [...linhaInicial.getElementsByTagNameNS(ns, "row")];
    const colunas = celulas.map(celula => celula.getAttribute("r").match(/^[A-Z]+/)?.[0] || "A");
    const ordemColuna = valor => [...valor].reduce((total, letra) => total * 26 + letra.charCodeAt(0) - 64, 0);
    const ultimaColuna = colunas.sort((a, b) => ordemColuna(a) - ordemColuna(b)).at(-1) || "A";
    const ultimoNumero = (elemento, nome) => Number(elemento.getAttribute("count") || elemento.getElementsByTagNameNS(ns, nome).length);
    const atualizarContagem = elemento => elemento.setAttribute("count", String(elemento.getElementsByTagNameNS(ns, elemento.firstElementChild?.localName || "").length));
    const adicionar = (pai, nome, atributos = {}) => {
        const elemento = estilos.createElementNS(ns, nome);
        Object.entries(atributos).forEach(([chave, valor]) => elemento.setAttribute(chave, String(valor)));
        pai.appendChild(elemento);
        return elemento;
    };
    const borders = estilos.getElementsByTagNameNS(ns, "borders")[0];
    const fonts = estilos.getElementsByTagNameNS(ns, "fonts")[0];
    const fills = estilos.getElementsByTagNameNS(ns, "fills")[0];
    const xfs = estilos.getElementsByTagNameNS(ns, "cellXfs")[0];
    if (!borders || !fonts || !fills || !xfs) return;
    const borderId = ultimoNumero(borders, "border");
    const border = adicionar(borders, "border");
    ["left", "right", "top", "bottom"].forEach(lado => {
        const celulaBorda = adicionar(border, lado, { style: "thin" });
        adicionar(celulaBorda, "color", { rgb: "FFCAD5D0" });
    });
    adicionar(border, "diagonal");
    borders.setAttribute("count", String(borders.getElementsByTagNameNS(ns, "border").length));
    const fontId = ultimoNumero(fonts, "font");
    const fontTitulo = adicionar(fonts, "font");
    adicionar(fontTitulo, "b");
    adicionar(fontTitulo, "color", { rgb: "FFFFFFFF" });
    adicionar(fontTitulo, "sz", { val: "14" });
    fonts.setAttribute("count", String(fonts.getElementsByTagNameNS(ns, "font").length));
    const fontCabecalho = adicionar(fonts, "font");
    adicionar(fontCabecalho, "b");
    adicionar(fontCabecalho, "color", { rgb: "FFFFFFFF" });
    fonts.setAttribute("count", String(fonts.getElementsByTagNameNS(ns, "font").length));
    const fillId = ultimoNumero(fills, "fill");
    const fillTitulo = adicionar(fills, "fill");
    adicionar(adicionar(fillTitulo, "patternFill", { patternType: "solid" }), "fgColor", { rgb: "FF173F35" });
    const fillCabecalho = adicionar(fills, "fill");
    adicionar(adicionar(fillCabecalho, "patternFill", { patternType: "solid" }), "fgColor", { rgb: "FF315C4E" });
    fills.setAttribute("count", String(fills.getElementsByTagNameNS(ns, "fill").length));
    const ids = [
        [fontId, fillId, borderId],
        [fontId + 1, fillId + 1, borderId],
        [0, 0, borderId]
    ].map(([fonte, preenchimento, borda]) => {
        const id = ultimoNumero(xfs, "xf");
        const xf = adicionar(xfs, "xf", { numFmtId: 0, fontId: fonte, fillId: preenchimento, borderId: borda, xfId: 0, applyFont: 1, applyFill: 1, applyBorder: 1, applyAlignment: 1 });
        adicionar(xf, "alignment", { vertical: "center", wrapText: 1 });
        xfs.setAttribute("count", String(xfs.getElementsByTagNameNS(ns, "xf").length));
        return id;
    });
    linhas.forEach((linha, indice) => {
        const estilo = indice === 0 ? ids[0] : indice === 1 ? ids[1] : ids[2];
        [...linha.getElementsByTagNameNS(ns, "c")].forEach(celula => celula.setAttribute("s", String(estilo)));
    });
    const mesclagensAtuais = folha.getElementsByTagNameNS(ns, "mergeCells")[0];
    let mesclagens = mesclagensAtuais;
    if (!mesclagens) {
        mesclagens = folha.createElementNS(ns, "mergeCells");
        const proximoElemento = [...folha.documentElement.children].find(elemento => ["phoneticPr", "conditionalFormatting", "dataValidations", "hyperlinks", "printOptions", "pageMargins", "pageSetup", "headerFooter", "drawing", "legacyDrawing", "extLst"].includes(elemento.localName));
        folha.documentElement.insertBefore(mesclagens, proximoElemento || null);
    }
    if (ultimaColuna !== "A" && ![...mesclagens.getElementsByTagNameNS(ns, "mergeCell")].some(item => item.getAttribute("ref") === `A1:${ultimaColuna}1`)) {
        adicionar(mesclagens, "mergeCell", { ref: `A1:${ultimaColuna}1` });
    }
    mesclagens.setAttribute("count", String(mesclagens.getElementsByTagNameNS(ns, "mergeCell").length));
    const dimensao = folha.getElementsByTagNameNS(ns, "dimension")[0];
    if (dimensao && ultimaColuna !== "A") dimensao.setAttribute("ref", `A1:${ultimaColuna}${linhas.length}`);
}

function tituloExcelGatman(titulo) {
    return `GatMan · ${titulo || "Histórico GatMan"} · GAT Rossio · Manutenção · ${new Date().toLocaleString("pt-BR")}`;
}

async function exportarDadosGatmanExcel({ arquivo, folhas }) {
    if (!window.ExcelJS) {
        if (!window._gatmanCarregandoExcelJS) {
            window._gatmanCarregandoExcelJS = new Promise((resolve, reject) => {
                const script = document.createElement("script");
                script.src = "https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js";
                script.onload = resolve;
                script.onerror = () => reject(new Error("Não foi possível carregar o exportador Excel."));
                document.head.appendChild(script);
            });
        }
        await window._gatmanCarregandoExcelJS;
    }
    const livro = new ExcelJS.Workbook();
    livro.creator = "GatMan";
    livro.created = new Date();
    const borda = { style: "thin", color: { argb: "FFCAD5D0" } };
    for (const definicao of folhas) {
        const planilha = livro.addWorksheet(String(definicao.nome || "Registros").slice(0, 31));
        const dados = Array.isArray(definicao.dados) ? definicao.dados : [];
        const colunas = dados.length ? Object.keys(dados[0]) : (definicao.colunas || []);
        const totalColunas = Math.max(1, colunas.length);
        const adicionarFaixa = (texto, fundo, fonte, altura) => {
            const linha = planilha.addRow([texto]);
            if (totalColunas > 1) planilha.mergeCells(linha.number, 1, linha.number, totalColunas);
            const celula = linha.getCell(1);
            celula.fill = { type: "pattern", pattern: "solid", fgColor: { argb: fundo } };
            celula.font = fonte;
            celula.alignment = { vertical: "middle", wrapText: true };
            linha.height = altura;
            for (let i = 1; i <= totalColunas; i++) linha.getCell(i).border = { top: borda, right: borda, bottom: borda, left: borda };
        };
        adicionarFaixa("GatMan", "FF173F35", { name: "Aptos", size: 16, bold: true, color: { argb: "FFFFFFFF" } }, 30);
        adicionarFaixa(String(definicao.titulo || definicao.nome || "Registros"), "FFE5F0EB", { name: "Aptos", size: 13, bold: true, color: { argb: "FF173F35" } }, 26);
        adicionarFaixa(`GAT Rossio · Manutenção · Gerado em ${new Date().toLocaleString("pt-BR")} · Documento interno`, "FFFFFFFF", { name: "Aptos", size: 9, color: { argb: "FF52645D" } }, 22);
        planilha.addRow([]);
        if (colunas.length) {
            const cabecalho = planilha.addRow(colunas);
            cabecalho.eachCell({ includeEmpty: true }, celula => {
                celula.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF315C4E" } };
                celula.font = { name: "Aptos", bold: true, color: { argb: "FFFFFFFF" } };
                celula.alignment = { vertical: "middle", wrapText: true };
                celula.border = { top: borda, right: borda, bottom: borda, left: borda };
            });
            for (const item of dados) {
                const linha = planilha.addRow(colunas.map(coluna => item[coluna] ?? "—"));
                linha.eachCell({ includeEmpty: true }, celula => {
                    celula.font = { name: "Aptos", size: 10, color: { argb: "FF25352E" } };
                    celula.alignment = { vertical: "top", wrapText: true };
                    celula.border = { top: borda, right: borda, bottom: borda, left: borda };
                });
            }
            planilha.autoFilter = { from: { row: 5, column: 1 }, to: { row: 5, column: totalColunas } };
            planilha.views = [{ state: "frozen", ySplit: 5 }];
            planilha.columns = colunas.map((coluna, indice) => {
                const tamanho = dados.reduce((maximo, item) => Math.max(maximo, String(item[coluna] ?? "").length), String(coluna).length);
                return { key: String(indice), width: Math.min(44, Math.max(14, tamanho + 2)) };
            });
        }
    }
    const conteudo = await livro.xlsx.writeBuffer();
    const url = URL.createObjectURL(new Blob([conteudo], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = arquivo;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const tabelaGatman = {

    iniciar(config) {

        const tabela = new DataTable(config.tabela, {

            order: config.order ?? [[0, "asc"]],

            layout: {
                topStart: null,
                topEnd: null,
                bottomStart: "info",
                bottomEnd: "paging"
            },

            buttons: [

                // FILTROS
                {
                    text: `
                        <span class="icone-botao">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M4 7h16M7 12h10m-7 5h4"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="2"
                                    stroke-linecap="round"/>
                            </svg>
                        </span>
                    `,
                    className: "btn-filtros-datatables",
                    attr: {
                        title: "Filtrar registros"
                    },
                    action: function () {
                        filtrosGatman.alternar();
                    }
                },

                // IMPRESSÃO
                {
                    extend: "print",

                    text: `
                        <span class="icone-botao">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5h-2M6 14h12v7H6z"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="1.8"
                                    stroke-linejoin="round"/>
                            </svg>
                        </span>
                    `,

                    title: config.titulo || "Histórico GatMan",

                    attr: {
                        title: "Imprimir registros"
                    },

                    exportOptions: {
                        columns: ":visible",
                        modifier: {
                            search: "applied"
                        }
                    },

                    customize: function(win) {

                        const doc = win.document;

                        // Estilos da impressão
                        const estilo = doc.createElement("style");
                        const orientacao = config.orientacao || "landscape";

                        estilo.innerHTML = `
                            @page {
                                size: A4 ${orientacao};
                                margin: 8mm 6mm;
                            }

                            body {
                                font-family: Arial, sans-serif;
                                font-size: 7px;
                                color: #222;
                                margin: 0;
                            }

                            /* Cabeçalho */
                            .cabecalho-gatman {
                                width: 100%;
                                margin-bottom: 12px;
                                font-family: Arial, sans-serif;
                            }

                            .cabecalho-topo {
                                display: flex;
                                align-items: center;
                                gap: 12px;
                                padding-bottom: 8px;
                            }

                            .logo-gatman img {
                                width: 48px;
                                height: 48px;
                                object-fit: contain;
                                background: #000;
                                border-radius: 50%;
                            }

                            .identificacao h1 {
                                font-size: 18px;
                                margin: 0 0 3px;
                                text-align: left;
                            }

                            .identificacao h2 {
                                font-size: 12px;
                                margin: 0 0 3px;
                                font-weight: bold;
                            }

                            .identificacao p {
                                font-size: 9px;
                                margin: 0;
                                color: #555;
                            }

                            .cabecalho-info {
                                display: flex;
                                justify-content: space-between;
                                font-size: 8px;
                                color: #555;
                                padding: 5px 0;
                                border-top: 1px solid #999;
                                border-bottom: 2px solid #222;
                            }

                            /* Tabela */
                            /* Identidade visual GatMan */

                            table {
                                width: 100% !important;
                                border-collapse: collapse !important;
                                table-layout: auto !important;
                            }

                            thead {
                                display: table-header-group;
                            }

                            th, td {
                                padding: 4px 3px !important;
                                font-size: 7px !important;
                                white-space: normal !important;
                                overflow-wrap: anywhere !important;
                                vertical-align: middle !important;

                                /* Preserva fundos e cores */
                                -webkit-print-color-adjust: exact !important;
                                print-color-adjust: exact !important;
                            }

                            /* Cabeçalho da tabela */
                            th {
                                color: var(--gm-green);
                                background: var(--gm-green-soft);
                                font-weight: bold !important;
                            }

                            /* Linhas alternadas */
                            tbody tr:nth-child(even) {
                                background: #f0f0f0 !important;
                            }

                            tbody tr:nth-child(odd) {
                                background: #fff !important;
                            }

                            thead th:first-child {
                                border-top-left-radius: 8px;
                            }

                            thead th:last-child {
                                border-top-right-radius: 8px;
                            }

                            thead th + th::before,
                            tbody td + td::before {
                                content: "";

                                position: absolute;
                                left: 0;
                                top: 25%;

                                width: 1px;
                                height: 50%;

                                background: var(--gm-border);
                                pointer-events: none;
                            }

                        `;

                        doc.head.appendChild(estilo);

                        // Remove o título padrão do DataTables
                        const tituloPadrao = doc.querySelector("h1");
                        if (tituloPadrao) tituloPadrao.remove();

                        // Cria o cabeçalho GatMan
                        const cabecalho = doc.createElement("div");
                        cabecalho.className = "cabecalho-gatman";

                        const topo = doc.createElement("div");
                        topo.className = "cabecalho-topo";

                        const logo = doc.createElement("div");
                        logo.className = "logo-gatman";

                        const imagem = doc.createElement("img");
                        imagem.src = new URL("favicon.png", window.location.href).href;
                        imagem.alt = "Logo do GatMan";

                        logo.appendChild(imagem);

                        const identificacao = doc.createElement("div");
                        identificacao.className = "identificacao";

                        const nome = doc.createElement("h1");
                        nome.textContent = "GatMan";

                        const titulo = doc.createElement("h2");
                        titulo.textContent = config.titulo || "Histórico GatMan";

                        const subtitulo = doc.createElement("p");
                        subtitulo.textContent = "GAT Rossio · Manutenção";

                        identificacao.append(nome, titulo, subtitulo);
                        topo.append(logo, identificacao);

                        // Informações do documento
                        const informacoes = doc.createElement("div");
                        informacoes.className = "cabecalho-info";

                        const data = doc.createElement("span");
                        data.textContent = "Gerado em: " +
                            new Date().toLocaleString("pt-PT");

                        const tipo = doc.createElement("span");
                        tipo.textContent = "Documento interno";

                        informacoes.append(data, tipo);

                        cabecalho.append(topo, informacoes);

                        // Insere o cabeçalho antes da tabela
                        const tabela = doc.querySelector("table");

                        if (tabela) {
                            tabela.parentNode.insertBefore(cabecalho, tabela);
                        }
                    }
                },

                // EXCEL
                {
                    extend: "excel",

                    text: `
                        <span class="icone-botao">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <rect x="3" y="3" width="18" height="18" rx="2"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="1.8"/>
                                <path d="M3 9h18M3 15h18M9 3v18"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="1.5"/>
                            </svg>
                        </span>
                    `,

                    title: tituloExcelGatman(config.titulo),

                    attr: {
                        title: "Registros em Excel"
                    },

                    exportOptions: {
                        columns: ":visible",
                        modifier: {
                            search: "applied"
                        }
                    },
                    customize: personalizarPlanilhaGatman
                }

            ]

        });

        // POSICIONAR BOTÕES
        if (config.barraBotoes) {

            tabela
                .buttons()
                .container()
                .appendTo(config.barraBotoes);

        }

        // BUSCA PERSONALIZADA
        if (config.busca) {

            const campoBusca = document.querySelector(config.busca);

            if (campoBusca) {

                campoBusca.addEventListener("input", function() {
                    tabela.search(this.value).draw();
                });

            }

        }

        // FILTROS
        if (config.filtros) {

            const colunas = config.filtros.colunas;

            filtrosGatman.iniciar({

                container: config.filtros.container,
                tabela: tabela,

                filtros: Object.entries(colunas).map(([tipo, coluna]) => ({
                    tipo,
                    coluna
                }))

            });

        }

        return tabela;

    }

};


// =====================================================
// FORMATAR DATA PARA EXIBIÇÃO - BR
// =====================================================

function formatarDataBR(data) {

    if (!data) {
        return "";
    }

    data = String(data).trim();

    // YYYY-MM-DD
    if (
        data.includes("-") &&
        data.split("-")[0].length === 4
    ) {

        const [ano, mes, dia] = data.split("-");

        return `${dia}/${mes}/${ano}`;
    }

    // DD-MM-YYYY
    if (
        data.includes("-") &&
        data.split("-")[0].length === 2
    ) {

        const [dia, mes, ano] = data.split("-");

        return `${dia}/${mes}/${ano}`;
    }

    // DD/MM/YYYY
    if (data.includes("/")) {
        return data;
    }

    return data;
}

// =====================================================
// BREADCRUMB - NAVEGAÇÃO GLOBAL
// =====================================================

const breadcrumbGatman = {

    iniciar(config) {

        const container = document.querySelector(
            config.container || ".breadcrumb-gatman"
        );

        if (!container) {
            console.warn("Breadcrumb GatMan: container não encontrado.");
            return;
        }

        let html = `
            <a href="index.php" class="breadcrumb-inicio">
                <i class="fa-solid fa-home" aria-hidden="true"></i>
            </a>
        `;

        if (config.itens && config.itens.length) {

            config.itens.forEach((item, index) => {

                html += `
                    <span class="breadcrumb-separador">›</span>
                `;

                const ultimo = index === config.itens.length - 1;
                const urlItem = item.url || (item.nome === "Apontamentos" ? "apontamentos.php" : null);

                if (urlItem) {

                    html += `
                        <a href="${urlItem}" class="breadcrumb-link${ultimo ? " breadcrumb-link-atual" : ""}">
                            ${item.nome}
                        </a>
                    `;

                } else if (ultimo) {

                    html += `
                        <span class="breadcrumb-atual">
                            ${item.nome}
                        </span>
                    `;

                } else {

                    html += `
                        <span class="breadcrumb-categoria">
                            ${item.nome}
                        </span>
                    `;

                }

            });

        }

        container.innerHTML = html;

    }

};


// =====================================================
// CARACTERES ESPECIAIS - GLOBAL
// =====================================================
function escaparHTML(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caractere]);
}

// =====================================================
// MODAL - MOTOR GENÉRICO
// =====================================================
const modalGatman = {

elemento: null,

abrir(config) {

    // Fecha o modal anterior, se existir
    if (this.elemento) {
        this.fechar();
    }

    const modal = document.createElement("div");
    modal.className = "modal-gatman";

    modal.innerHTML = `
        <div class="modal-gatman-conteudo">

            <div class="modal-gatman-header">
                <h3>${this.escaparHTML(config.titulo || "Novo registro")}</h3>

                <button
                    type="button"
                    class="modal-gatman-fechar"
                    title="Fechar"
                    aria-label="Fechar modal"
                >×</button>
            </div>

            <div class="modal-gatman-body">

                <form id="formModalGatman">

                    <div class="linha-form">
                        ${this.criarCampos(config.campos || [])}
                    </div>

                    <div class="botoes-form">

                        <button
                            type="button"
                            class="salvar-btn"
                            data-acao="cancelar"
                        >
                            ❌ Cancelar
                        </button>

                        <button
                            type="submit"
                            class="salvar-btn"
                            data-acao="salvar"
                        >
                            💾 Salvar
                        </button>

                    </div>

                </form>

            </div>

        </div>
    `;

    document.body.appendChild(modal);
    this.elemento = modal;

    modal.querySelectorAll('input[type="file"][data-preview]').forEach(input => {
        input.addEventListener("change", () => {
            const id = input.id;
            const preview = modal.querySelector(
                `[data-preview-for="${id}"]`
            );

            if (!preview) return;

            // Libera a URL anterior, caso outra imagem tenha sido escolhida
            if (preview.dataset.urlTemporaria) {
                URL.revokeObjectURL(preview.dataset.urlTemporaria);
                delete preview.dataset.urlTemporaria;
            }

            const arquivo = input.files?.[0];

            if (!arquivo) {
                preview.removeAttribute("src");
                preview.hidden = true;
                return;
            }

            // Evita exibir arquivos que não sejam imagens
            if (!arquivo.type.startsWith("image/")) {
                input.value = "";
                preview.removeAttribute("src");
                preview.hidden = true;
                mostrarMensagem("Selecione um arquivo de imagem.", "erro");
                return;
            }

            const url = URL.createObjectURL(arquivo);

            preview.src = url;
            preview.dataset.urlTemporaria = url;
            preview.hidden = false;
        });
    });

    const form = modal.querySelector("#formModalGatman");
    const botaoSalvar = form.querySelector('[data-acao="salvar"]');
    this.configurarCampoOutro(form);

    // Atualiza os campos condicionais
    const atualizarCondicionais = () => {

        modal.querySelectorAll("[data-condicional]").forEach(campo => {

            const controleId = campo.dataset.campoControle;
            const valorEsperado = campo.dataset.valorControle;
            const controle = form.elements.namedItem(controleId);

            if (!controle) {
                return;
            }

            const visivel = controle.value === valorEsperado;

            campo.hidden = !visivel;

            campo.querySelectorAll("input, select, textarea").forEach(input => {

                if (visivel) {
                    input.required = input.dataset.required === "true";
                } else {
                    input.required = false;
                }

            });

        });

    };


    form.addEventListener("change", () => {
        form.querySelectorAll("[data-condicional]").forEach(campo => {
            const controle = form.querySelector(
                `[name="${campo.dataset.campoControle}"]`
            );

            const deveMostrar =
                controle &&
                controle.value === campo.dataset.valorControle;

            campo.hidden = !deveMostrar;

            const input = campo.querySelector("input, select, textarea");

            if (input) {
                input.required =
                    deveMostrar &&
                    input.dataset.required === "true";

                if (!deveMostrar) {
                    input.value = "";
                }
            }
        });
    });


    // Salvar
    form.addEventListener("submit", async e => {

        e.preventDefault();

        if (botaoSalvar.disabled) {
            return;
        }


        const formularioTemArquivo = form.querySelector('input[type="file"]');

        let dados;

        if (formularioTemArquivo) {

            dados = new FormData(form);

        } else {

            dados = {};

            new FormData(form).forEach((valor, campo) => {
                dados[campo] = valor;
            });

        }


        // =================================================
        // SUBSTITUIR VALOR "OUTRO" PELO TEXTO INFORMADO
        // =================================================

        form.querySelectorAll("[data-campo-outro]").forEach(campo => {

            const idPrincipal = campo.dataset.campoPrincipal;
            const valorOutro = campo.dataset.valorOutro;

            const select = form.elements.namedItem(idPrincipal);

            const input = campo.querySelector("[data-input-outro]");

            if (!select || !input) {
                return;
            }

            if (select.value === valorOutro) {

                const valorPersonalizado = input.value.trim();

                if (dados instanceof FormData) {

                    dados.set(select.name, valorPersonalizado);

                } else {

                    dados[select.name] = valorPersonalizado;

                }

            }

        });


        try {

            await config.salvar(dados);

        } catch (erro) {

            console.error("Erro ao salvar formulário:", erro);

            if (typeof mostrarMensagem === "function") {
                mostrarMensagem("Erro ao salvar. Verifique o console.");
            } else {
                alert("Erro ao salvar. Tente novamente.");
            }

        } finally {

            // O modal pode ter sido fechado durante o salvamento
            if (this.elemento === modal && botaoSalvar.isConnected) {
                botaoSalvar.disabled = false;
            }

        }

    });

    // Botão X
    modal
        .querySelector(".modal-gatman-fechar")
        .addEventListener("click", () => this.fechar());

    // Botão Cancelar
    modal
        .querySelector('[data-acao="cancelar"]')
        .addEventListener("click", () => this.fechar());

    // Clicar fora do conteúdo
    modal.addEventListener("click", e => {

        if (e.target === modal) {
            this.fechar();
        }

    });

    // ESC
    document.addEventListener("keydown", this.fecharComEsc);

},


criarCampos(campos) {

    return campos.map(campo => {

        const id = escaparHTML(campo.id);
        const nome = escaparHTML(campo.nome || campo.id);

        const label = campo.label
            ? `<label for="${id}">${escaparHTML(campo.label)}</label>`
            : "";

        const obrigatorio = campo.required && !campo.mostrarQuando
            ? "required"
            : "";

        const condicional = campo.mostrarQuando
            ? `data-condicional
               data-campo-controle="${escaparHTML(campo.mostrarQuando.campo)}"
               data-valor-controle="${escaparHTML(campo.mostrarQuando.valor)}"
               hidden`
            : "";

        const valor = escaparHTML(campo.value || "");
        const placeholder = escaparHTML(campo.placeholder || "");

        // =================================================
        // CAMPO COMPLEMENTAR "OUTRO"
        // =================================================

        const criarCampoOutro = () => {

            if (!campo.outro) {
                return "";
            }

            const outro = campo.outro;

            const idOutro = `${id}_outro`;

            return `
                <div
                    class="campo-form"
                    data-campo-outro
                    data-campo-principal="${id}"
                    data-valor-outro="${escaparHTML(outro.valor)}"
                    hidden
                >

                    <label for="${idOutro}">
                        ${escaparHTML(outro.label || "Especifique")}
                    </label>

                    <input
                        type="text"
                        id="${idOutro}"
                        data-input-outro="${id}"
                        placeholder="${escaparHTML(outro.placeholder || "Informe outro")}"
                        ${outro.required === false ? "" : "required"}
                    >

                </div>
            `;

        };


        // =================================================
        // TEXTAREA
        // =================================================

        if (campo.tipo === "textarea") {

            return `
                <div class="campo-form" ${condicional}>
                    ${label}

                    <textarea
                        id="${id}"
                        name="${nome}"
                        placeholder="${placeholder}"
                        ${obrigatorio}
                        ${campo.required ? 'data-required="true"' : ""}
                    >${valor}</textarea>

                </div>
            `;

        }


        // =================================================
        // SELECT
        // =================================================

        if (campo.tipo === "select") {
            const opcoesSoltas = [];
            const gruposOpcoes = new Map();

            (campo.opcoes || []).forEach(opcao => {
                const valorOpcao = typeof opcao === "object" ? opcao.value : opcao;
                const textoOpcao = typeof opcao === "object" ? opcao.label : opcao;
                const selecionado = String(valorOpcao) === String(campo.value) ? "selected" : "";
                const htmlOpcao = `<option value="${escaparHTML(valorOpcao)}" ${selecionado}>${escaparHTML(textoOpcao)}</option>`;
                const grupo = typeof opcao === "object" ? String(opcao.group || "").trim() : "";

                if (!grupo) {
                    opcoesSoltas.push(htmlOpcao);
                    return;
                }

                if (!gruposOpcoes.has(grupo)) gruposOpcoes.set(grupo, []);
                gruposOpcoes.get(grupo).push(htmlOpcao);
            });

            const opcoes = [
                ...opcoesSoltas,
                ...[...gruposOpcoes.entries()].map(([grupo, itens], indice) => {
                    const tom = indice % 2 === 0 ? "modal-select-tom-a" : "modal-select-tom-b";
                    return `<optgroup class="${tom}" label="${escaparHTML(grupo)}">${itens.join("")}</optgroup>`;
                })
            ].join("");


            return `
                <div class="campo-form" ${condicional}>

                    ${label}

                    <select
                        id="${id}"
                        name="${nome}"
                        ${obrigatorio}
                        ${campo.required ? 'data-required="true"' : ""}
                    >

                        ${campo.placeholder
                            ? `<option value="">${placeholder}</option>`
                            : ""}

                        ${opcoes}

                    </select>

                    ${criarCampoOutro()}

                </div>
            `;

        }


        // =================================================
        // ARQUIVO
        // =================================================

        if (campo.tipo === "file") {

            const accept = escaparHTML(campo.accept || "image/*");

            return `
                <div class="campo-form campo-arquivo">

                    ${label}

                    <input
                        type="file"
                        id="${id}"
                        name="${nome}"
                        accept="${accept}"
                        data-preview
                        ${obrigatorio}
                        ${campo.required ? 'data-required="true"' : ""}
                    >

                    <img
                        class="modal-gatman-preview"
                        data-preview-for="${id}"
                        alt="Prévia da imagem selecionada"
                        hidden
                    >

                </div>
            `;

        }


        // =================================================
        // CAMPOS COMUNS
        // =================================================

        return `
            <div class="campo-form" ${condicional}>

                ${label}

                <input
                    type="${escaparHTML(campo.tipo || "text")}"
                    id="${id}"
                    name="${nome}"
                    value="${valor}"
                    placeholder="${placeholder}"
                    ${obrigatorio}
                    ${campo.required ? 'data-required="true"' : ""}
                >

            </div>
        `;

    }).join("");

},

// =====================================================
// CONFIGURAR CAMPOS "OUTRO"
// =====================================================

configurarCampoOutro(form) {

    const atualizar = () => {

        form.querySelectorAll("[data-campo-outro]").forEach(campo => {

            const idPrincipal = campo.dataset.campoPrincipal;
            const valorOutro = campo.dataset.valorOutro;

            const select = form.elements.namedItem(idPrincipal);

            const input = campo.querySelector("[data-input-outro]");

            if (!select || !input) {
                return;
            }

            const mostrar = select.value === valorOutro;

            campo.hidden = !mostrar;

            input.required = mostrar;

            if (!mostrar) {
                input.value = "";
            }

        });

    };


    // Mudança nas opções
    form.addEventListener("change", e => {

        if (e.target.matches("select")) {
            atualizar();
        }

    });


    // Estado inicial
    atualizar();

},

escaparHTML(valor) {

    return String(valor).replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caractere]);

},

fechar() {

    if (!this.elemento) {
        return;
    }

    this.elemento.remove();
    this.elemento = null;

    document.removeEventListener(
        "keydown",
        this.fecharComEsc
    );

},

fecharComEsc(e) {

    if (e.key === "Escape") {
        modalGatman.fechar();
    }

}

};


// =====================================================
// SELEÇÃO DE LINHAS - MOTOR GENÉRICO
// =====================================================

const selecaoTabela = {

    tabela: null,
    barraContextual: null,
    contador: null,
    botaoExcluir: null,
    botaoFechar: null,

    linhasSelecionadas: [],

    // Referências dos eventos para permitir removê-los
    eventos: {
        tabela: null,
        excluir: null,
        fechar: null
    },

    init(config) {

        // ==========================================
        // REMOVE EVENTOS DA INICIALIZAÇÃO ANTERIOR
        // ==========================================

        if (this.tabela && this.eventos.tabela) {
            this.tabela.removeEventListener(
                "click",
                this.eventos.tabela
            );
        }

        if (this.botaoExcluir && this.eventos.excluir) {
            this.botaoExcluir.removeEventListener(
                "click",
                this.eventos.excluir
            );
        }

        if (this.botaoFechar && this.eventos.fechar) {
            this.botaoFechar.removeEventListener(
                "click",
                this.eventos.fechar
            );
        }

        // ==========================================
        // CONFIGURA ELEMENTOS
        // ==========================================

        this.tabela = document.querySelector(config.tabela);

        this.barraContextual = document.querySelector(
            config.barraContextual || "#barraContextual"
        );

        this.contador = document.querySelector(
            config.contador || "#contadorSelecionados"
        );

        this.botaoExcluir = document.querySelector(
            config.botaoExcluir || "#btnExcluirSelecionados"
        );

        this.botaoFechar = document.querySelector(
            config.botaoFechar || "#btnFecharContextual"
        );

        this.linhasSelecionadas = [];
        this.aoAtualizarBarra = config.aoAtualizarBarra || null;

        if (!this.tabela) {
            console.warn("Seleção: tabela não encontrada.");
            return;
        }

        // ==========================================
        // EVENTO DA TABELA
        // ==========================================

        this.eventos.tabela = e => {

            const linha = e.target.closest("tbody tr");

            if (!linha || !this.tabela.contains(linha)) {
                return;
            }

            this.alternarSelecao(linha);

        };

        this.tabela.addEventListener(
            "click",
            this.eventos.tabela
        );

        // ==========================================
        // EVENTO EXCLUIR
        // ==========================================

        this.eventos.excluir = () => {

            if (this.linhasSelecionadas.length === 0) {
                return;
            }

            const ids = this.linhasSelecionadas.map(
                linha => linha.dataset.id
            );

            if (typeof config.excluir === "function") {
                config.excluir(ids);
            }

        };

        if (this.botaoExcluir) {
            this.botaoExcluir.addEventListener(
                "click",
                this.eventos.excluir
            );
        }

        // ==========================================
        // EVENTO FECHAR
        // ==========================================

        this.eventos.fechar = () => {
            this.limparSelecao();
        };

        if (this.botaoFechar) {
            this.botaoFechar.addEventListener(
                "click",
                this.eventos.fechar
            );
        }

        this.atualizarBarra();

    },

    // ==========================================
    // ALTERNAR SELEÇÃO
    // ==========================================

    alternarSelecao(linha) {

        const indice =
            this.linhasSelecionadas.indexOf(linha);

        if (indice !== -1) {

            linha.classList.remove("linha-selecionada");

            this.linhasSelecionadas.splice(indice, 1);

        } else {

            linha.classList.add("linha-selecionada");

            this.linhasSelecionadas.push(linha);

        }

        this.atualizarBarra();

    },

    // ==========================================
    // LIMPAR SELEÇÃO
    // ==========================================

    limparSelecao() {

        this.linhasSelecionadas.forEach(linha => {

            linha.classList.remove("linha-selecionada");

        });

        this.linhasSelecionadas = [];

        this.atualizarBarra();

    },

    // ==========================================
    // ATUALIZAR BARRA CONTEXTUAL
    // ==========================================

    atualizarBarra() {

        const quantidade =
            this.linhasSelecionadas.length;

        if (this.contador) {

            this.contador.textContent =
                quantidade === 1
                    ? "1 selecionada"
                    : `${quantidade} selecionadas`;

        }

        if (typeof this.aoAtualizarBarra === "function") this.aoAtualizarBarra(this.linhasSelecionadas);

        if (!this.barraContextual) {
            return;
        }

        if (quantidade > 0) {

            this.barraContextual.classList.add("visivel");

        } else {

            this.barraContextual.classList.remove("visivel");

        }

    }

};


// =====================================================
// EXCLUSÃO GLOBAL DE REGISTROS
// =====================================================

async function excluirRegistros(config) {

    console.log("CONFIG RECEBIDA:", config);
    console.log("IDS RECEBIDOS:", config.ids);
    const {
        ids,
        url,
        mensagem = "registros",
        recarregar = null
    } = config;

    // Normaliza os IDs
    const idsValidos = [...new Set(
        (Array.isArray(ids) ? ids : [ids])
            .map(Number)
            .filter(id => Number.isInteger(id) && id > 0)
    )];

    if (idsValidos.length === 0) {
        mostrarMensagem("Nenhum registro válido selecionado.", "erro");
        return;
    }

    if (!confirm(
        `Deseja realmente excluir ${idsValidos.length} ${mensagem}?`
    )) {
        return;
    }

    try {

        const resposta = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                ids: idsValidos
            })
        });

        const texto = await resposta.text();

        console.log("STATUS HTTP:", resposta.status);
        console.log("RESPOSTA DO PHP:", texto);

        let dados;

        try {
            dados = JSON.parse(texto);
        } catch (erro) {
            throw new Error("O PHP não retornou um JSON válido. Confira o console.");
        }

        console.log("DADOS RECEBIDOS:", dados);

        if (!resposta.ok || !dados.success) {
            throw new Error(
                dados.message || `Erro HTTP ${resposta.status}`
            );
        }

        mostrarMensagem(
            dados.message || "Registros excluídos com sucesso!",
            "sucesso"
        );

        // Atualiza a tabela
        if (typeof recarregar === "function") {
            await recarregar();
        }

        // Limpa a seleção
        selecaoTabela.limparSelecao();

    } catch (erro) {

        console.error("Erro ao excluir registros:", erro);

        mostrarMensagem(
            erro.message || "Erro ao excluir registros.",
            "erro"
        );

    }

}

// =====================================================
// FILTROS
// =====================================================


const filtrosGatman = {

    container: null,
    tabela: null,
    configuracao: [],
    modo: "linhas",
    aberto: false,

    // IDs dos campos
    ids: {
        intervalo: "filtroIntervaloGatman",
        periodo: "filtroPeriodoGatman",
        mes: "filtroMesGatman",
        ano: "filtroAnoGatman",
        tipo: "filtroTipoGatman",
        pressao: "filtroPressaoGatman",
        feito_por: "filtroFeitoPorGatman",
        edificio: "filtroEdificioGatman",
        andar: "filtroAndarGatman",
        central: "filtroCentralGatman",
        local: "filtroLocalGatman",
        manutencao: "filtroManutencaoGatman",
        usuario: "filtroUsuarioGatman",
        modulo: "filtroModuloGatman",
        status: "filtroStatusGatman",
        setor: "filtroSetorGatman",
        anexo: "filtroAnexoGatman"
    },

    iniciar(config) {

        this.container = document.querySelector(
            config.container || "#filtrosGatman"
        );

        this.tabela = config.tabela;
        this.configuracao = config.filtros || [];
        this.modo = config.modo || "linhas";

        if (!this.container) {
            console.warn("Filtros GatMan: container não encontrado.");
            return;
        }

        if (!this.tabela) {
            console.warn("Filtros GatMan: tabela não informada.");
            return;
        }

        this.renderizar();
        this.preencherOpcoes();



    },

    // =====================================================
    // RENDERIZAÇÃO
    // =====================================================

    renderizar() {

        this.container.innerHTML = "";

        if (!this.configuracao.length) return;

        const cabecalho = document.createElement("div");

        cabecalho.className = "filtros-gatman-cabecalho";

        cabecalho.innerHTML = `
            <span class="filtros-gatman-titulo">Filtros</span>

            <button
                type="button"
                class="filtros-gatman-limpar"
                id="limparFiltrosGatman"
            >
                Limpar filtros
            </button>
        `;

        const campos = document.createElement("div");
        campos.className = "filtros-gatman-campos";

        this.configuracao.forEach(filtro => {

            const campo = this.criarFiltro(filtro);

            if (campo) campos.appendChild(campo);

        });

        const acoes = document.createElement("div");

        acoes.className = "filtros-gatman-acoes";

        acoes.innerHTML = `
            <button
                type="button"
                class="btn-filtro-gatman btn-filtro-gatman-cancelar"
                id="cancelarFiltrosGatman"
            >
                Cancelar
            </button>

            <button
                type="button"
                class="btn-filtro-gatman btn-filtro-gatman-aplicar"
                id="aplicarFiltrosGatman"
            >
                Aplicar
            </button>
        `;

        this.container.append(
            cabecalho,
            campos,
            acoes
        );

        this.adicionarEventos();

    },

    // =====================================================
    // CRIAÇÃO DOS CAMPOS
    // =====================================================

    criarFiltro(filtro) {

        const tipo = typeof filtro === "string"
            ? filtro
            : filtro.tipo;

        const id = this.ids[tipo];

        if (!id) {
            console.warn("Filtro GatMan desconhecido:", tipo);
            return null;
        }

        const campo = document.createElement("div");
        campo.className = "filtro-gatman";

        // Intervalo de datas personalizado
        if (tipo === "intervalo") {

            campo.innerHTML = `
                <label>Período personalizado</label>

                <div class="filtro-intervalo-gatman">

                    <div>
                        <label for="filtroDataInicioGatman">De</label>
                        <input
                            type="date"
                            id="filtroDataInicioGatman"
                        >
                    </div>

                    <div>
                        <label for="filtroDataFimGatman">Até</label>
                        <input
                            type="date"
                            id="filtroDataFimGatman"
                        >
                    </div>

                </div>
            `;

            return campo;
        }
        const labels = {
            periodo: "Período",
            mes: "Mês",
            ano: "Ano",
            tipo: "Tipo",
            pressao: "Pressão",
            feito_por: "Feito por",
            edificio: "Edifício",
            andar: "Andar",
            central: "Central",
            local: "Local",
            manutencao: "Manutenção",
            usuario: "Usuário",
            modulo: "Módulo",
            status: "Status",
            setor: "Setor",
            intervalo: "Período personalizado",
            anexo: "Anexos"
        };

        const select = document.createElement("select");
        select.id = id;

        const todos = document.createElement("option");
        todos.value = "";
        todos.textContent = "Todos";

        select.appendChild(todos);

        campo.innerHTML = `
            <label for="${id}">${labels[tipo]}</label>
        `;

        campo.appendChild(select);

        // Períodos fixos
        if (tipo === "periodo") {

            [
                ["hoje", "Hoje"],
                ["semana", "Esta semana"],
                ["mes", "Este mês"],
                ["3meses", "Últimos 3 meses"],
                ["anoAtual", "Este ano"],
                ["anoPassado", "Ano passado"]
            ].forEach(([valor, texto]) => {

                select.add(new Option(texto, valor));

            });

        }

        // Meses fixos
        if (tipo === "mes") {

            [
                "Janeiro", "Fevereiro", "Março",
                "Abril", "Maio", "Junho",
                "Julho", "Agosto", "Setembro",
                "Outubro", "Novembro", "Dezembro"
            ].forEach((mes, indice) => {

                const numero = String(indice + 1).padStart(2, "0");

                select.add(
                    new Option(mes, numero)
                );

            });

        }

        // Opções de anexos
        if (tipo === "anexo") {

            select.add(new Option("Com anexo", "com"));
            select.add(new Option("Sem anexo", "sem"));

        }

        return campo;

    },

    // =====================================================
    // TRATAMENTO DOS VALORES
    // =====================================================

    obterValorLinha(linha, filtro) {

        if (filtro.campo && linha && !Array.isArray(linha)) {
            return linha[filtro.campo];
        }

        return linha?.[filtro.coluna];

    },

    limparHTML(valor) {

        if (valor === null || valor === undefined) {
            return "";
        }

        const elemento = document.createElement("div");
        elemento.innerHTML = String(valor);

        return elemento.textContent.trim();

    },

    obterData(valor) {

        if (!valor) return null;

        const texto = this.limparHTML(valor).trim();

        // DD/MM/AAAA
        let partes = texto.match(
            /^(\d{2})\/(\d{2})\/(\d{4})$/
        );

        if (partes) {

            const data = new Date(
                Number(partes[3]),
                Number(partes[2]) - 1,
                Number(partes[1])
            );

            // Evita datas inválidas, como 31/02
            if (
                data.getDate() !== Number(partes[1]) ||
                data.getMonth() !== Number(partes[2]) - 1
            ) {
                return null;
            }

            data.setHours(0, 0, 0, 0);
            return data;

        }

        // AAAA-MM-DD
        partes = texto.match(
            /^(\d{4})-(\d{2})-(\d{2})/
        );

        if (partes) {

            const data = new Date(
                Number(partes[1]),
                Number(partes[2]) - 1,
                Number(partes[3])
            );

            if (
                data.getDate() !== Number(partes[3]) ||
                data.getMonth() !== Number(partes[2]) - 1
            ) {
                return null;
            }

            data.setHours(0, 0, 0, 0);
            return data;

        }

        return null;

    },

    temAnexo(valor) {

        if (
            valor === null ||
            valor === undefined ||
            valor === false
        ) {
            return false;
        }

        const texto = String(valor).trim();

        if (
            !texto ||
            texto.toLowerCase() === "null" ||
            texto.toLowerCase() === "undefined" ||
            texto === "-" ||
            texto === "—" ||
            typeof valor === "string" && valor.includes("btn-adicionar-foto")
        ) {
            return false;
        }

        // HTML com imagem, link ou botão
        if (/<(img|a|button)\b/i.test(texto)) {
            return true;
        }

        // Caminhos e arquivos
        if (
            /\.(jpg|jpeg|png|gif|webp|pdf)(\?.*)?$/i.test(texto)
        ) {
            return true;
        }

        // Texto que representa ausência de anexo
        if (
            ["nenhum", "sem anexo", "não", "nao"].includes(
                texto.toLowerCase()
            )
        ) {
            return false;
        }

        return true;

    },

    // =====================================================
    // PREENCHIMENTO AUTOMÁTICO DOS SELECTS
    // =====================================================

    preencherOpcoes() {

        if (!this.tabela) return;

        if (this.modo === "colunas") {
            this.preencherOpcoesColunas();
            return;
        }

        const tiposDinamicos = [
            "tipo",
            "pressao",
            "feito_por",
            "edificio",
            "andar",
            "central",
            "local",
            "usuario",
            "modulo",
            "status",
            "manutencao",
            "setor"
        ];

        const linhas = this.tabela
            .rows()
            .data()
            .toArray();

        // Localiza uma configuração que tenha a coluna de data
        const filtroData = this.configuracao.find(filtro => {

            if (typeof filtro === "string") return false;

            return (
                ["periodo", "mes", "ano", "intervalo"].includes(filtro.tipo) &&
                (filtro.coluna !== undefined || filtro.campo !== undefined)
            );

        });

        this.configuracao.forEach(filtro => {

            if (typeof filtro === "string") return;

            const tipo = filtro.tipo;

            if (!tiposDinamicos.includes(tipo) && tipo !== "ano") {
                return;
            }

            const select = this.container.querySelector(
                `#${this.ids[tipo]}`
            );

            if (!select) return;

            const valores = new Set();

            linhas.forEach(linha => {

                let valor;

                if (tipo === "ano") {

                    if (!filtroData) return;

                    const data = this.obterData(
                        this.obterValorLinha(linha, filtroData)
                    );

                    if (data) {
                        valor = String(data.getFullYear());
                    }

                } else {

                    valor = this.obterValorLinha(linha, filtro);

                }

                valor = this.limparHTML(valor);

                if (valor) valores.add(valor);

            });

            Array.from(valores)
                .sort((a, b) => a.localeCompare(b, "pt-BR", {
                    numeric: true
                }))
                .forEach(valor => {

                    select.add(new Option(valor, valor));

                });

        });

    },

    // =====================================================
    // FILTROS POR COLUNAS - HVAC
    // =====================================================

    obterDataCabecalho(indice) {

        const cabecalho = this.tabela
            .column(indice)
            .header();

        const texto = cabecalho.dataset.filtroData || cabecalho.textContent.trim();

        // DD/MM/AAAA
        let partes = texto.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);

        if (partes) {
            return {
                ano: partes[3],
                mes: partes[2]
            };
        }

        // AAAA-MM-DD
        partes = texto.match(/^(\d{4})-(\d{2})-(\d{2})$/);

        if (partes) {
            return {
                ano: partes[1],
                mes: partes[2]
            };
        }

        return null;
    },

    preencherOpcoesColunas() {

        const anos = new Set();

        const total = this.tabela.columns().count();

        for (let i = 1; i < total; i++) {

            const data = this.obterDataCabecalho(i);

            if (data) anos.add(data.ano);
        }

        const selectAno = this.container.querySelector(
            `#${this.ids.ano}`
        );

        if (!selectAno) return;

        [...anos]
            .sort((a, b) => Number(b) - Number(a))
            .forEach(ano => {
                selectAno.add(new Option(ano, ano));
            });
    },

    aplicarColunas() {

        const valores = this.obterValores();

        const anoSelecionado = valores.ano;
        const mesSelecionado = valores.mes;

        const total = this.tabela.columns().count();

        for (let i = 0; i < total; i++) {

            // Local permanece sempre visível
            if (i === 0) {
                this.tabela.column(i).visible(true, false);
                continue;
            }

            const data = this.obterDataCabecalho(i);

            let mostrar = true;

            if (anoSelecionado && (!data || data.ano !== anoSelecionado)) {
                mostrar = false;
            }

            if (mesSelecionado && (!data || data.mes !== mesSelecionado)) {
                mostrar = false;
            }

            this.tabela.column(i).visible(mostrar, false);
        }

        this.tabela.columns.adjust().draw(false);

        console.log("Filtros HVAC:", valores);

        this.fechar();
    },
    // =====================================================
    // EVENTOS
    // =====================================================

    adicionarEventos() {

        this.container
            .querySelector("#limparFiltrosGatman")
            ?.addEventListener("click", () => this.limpar());

        this.container
            .querySelector("#cancelarFiltrosGatman")
            ?.addEventListener("click", () => this.fechar());

        this.container
            .querySelector("#aplicarFiltrosGatman")
            ?.addEventListener("click", () => this.aplicar());

    },

    // =====================================================
    // ABRIR / FECHAR
    // =====================================================

    abrir() {

        if (!this.container) return;

        this.container.classList.add("visivel");
        this.aberto = true;

    },

    fechar() {

        if (!this.container) return;

        this.container.classList.remove("visivel");
        this.aberto = false;

    },

    alternar() {

        this.aberto ? this.fechar() : this.abrir();

    },

    // =====================================================
    // VALORES SELECIONADOS
    // =====================================================

    obterValores() {

        const valores = {};

        if (!this.container) return valores;

        Object.entries(this.ids).forEach(([tipo, id]) => {

            if (tipo === "intervalo") {

                valores.dataInicio =
                    this.container.querySelector("#filtroDataInicioGatman")?.value || "";

                valores.dataFim =
                    this.container.querySelector("#filtroDataFimGatman")?.value || "";

                return;
            }

            const campo = this.container.querySelector(`#${id}`);

            valores[tipo] = campo ? campo.value : "";

        });

        return valores;

    },

    // =====================================================
    // APLICAÇÃO DOS FILTROS
    // =====================================================

    aplicar() {

        if (!this.tabela) return;

        if (this.modo === "colunas") {
            this.aplicarColunas();
            return;
        }
        const valores = this.obterValores();

        const configuracao = this.configuracao;
        const instancia = this;

        this.tabela.search.fixed(
            "filtrosGatman",
            function (searchString, linha) {

                for (const filtro of configuracao) {

                    if (typeof filtro === "string") continue;

                    const tipo = filtro.tipo;
                    const selecionado = valores[tipo];

                    // ---------------------------------
                    // INTERVALO PERSONALIZADO
                    // ---------------------------------

                    if (tipo === "intervalo") {

                        const inicio = valores.dataInicio
                            ? instancia.obterData(valores.dataInicio)
                            : null;

                        const fim = valores.dataFim
                            ? instancia.obterData(valores.dataFim)
                            : null;

                        if (!inicio && !fim) continue;

                        if (inicio && fim && inicio > fim) {
                            return false;
                        }

                        const data = instancia.obterData(
                            instancia.obterValorLinha(linha, filtro)
                        );

                        if (!data) return false;

                        if (inicio && data < inicio) return false;

                        if (fim && data > fim) return false;

                        continue;

                    }
                    if (tipo !== "intervalo" && !selecionado) continue;

                    const valor = instancia.obterValorLinha(
                        linha,
                        filtro
                    );

                    // ---------------------------------
                    // ANEXOS
                    // ---------------------------------

                    if (tipo === "anexo") {

                        const possuiAnexo = instancia.temAnexo(valor);

                        if (
                            selecionado === "com" &&
                            !possuiAnexo
                        ) return false;

                        if (
                            selecionado === "sem" &&
                            possuiAnexo
                        ) return false;

                        continue;

                    }

                    // ---------------------------------
                    // PERÍODO
                    // ---------------------------------

                    if (tipo === "periodo") {

                        const data = instancia.obterData(valor);

                        if (!data) return false;

                        const hoje = new Date();
                        hoje.setHours(0, 0, 0, 0);

                        if (selecionado === "hoje") {

                            if (data.getTime() !== hoje.getTime()) {
                                return false;
                            }

                        }

                        if (selecionado === "semana") {

                            const inicioSemana = new Date(hoje);

                            const dia = inicioSemana.getDay();

                            inicioSemana.setDate(
                                inicioSemana.getDate() -
                                (dia === 0 ? 6 : dia - 1)
                            );

                            if (
                                data < inicioSemana ||
                                data > hoje
                            ) return false;

                        }

                        if (selecionado === "mes") {

                            if (
                                data.getMonth() !== hoje.getMonth() ||
                                data.getFullYear() !== hoje.getFullYear()
                            ) return false;

                        }

                        if (selecionado === "3meses") {

                            const inicio = new Date(hoje);
                            inicio.setMonth(inicio.getMonth() - 3);

                            if (data < inicio || data > hoje) {
                                return false;
                            }

                        }

                        continue;

                    }

                    // ---------------------------------
                    // MÊS
                    // ---------------------------------

                    if (tipo === "mes") {

                        const data = instancia.obterData(valor);

                        if (!data) return false;

                        if (
                            String(data.getMonth() + 1).padStart(2, "0") !==
                            selecionado
                        ) return false;

                        continue;

                    }

                    // ---------------------------------
                    // ANO
                    // ---------------------------------

                    if (tipo === "ano") {

                        const data = instancia.obterData(valor);

                        if (!data) return false;

                        if (
                            String(data.getFullYear()) !== selecionado
                        ) return false;

                        continue;

                    }

                    if (selecionado === "anoAtual") {

                        if (data.getFullYear() !== hoje.getFullYear()) {
                            return false;
                        }

                    }

                    if (selecionado === "anoPassado") {

                        if (data.getFullYear() !== hoje.getFullYear() - 1) {
                            return false;
                        }

                    }
                    // ---------------------------------
                    // FILTROS DE TEXTO
                    // ---------------------------------

                    const textoLinha = instancia
                        .limparHTML(valor)
                        .trim()
                        .toLocaleLowerCase("pt-BR");

                    if (
                        textoLinha !== selecionado
                            .trim()
                            .toLocaleLowerCase("pt-BR")
                    ) return false;

                }

                return true;

            }
        );

        console.log("Filtros GatMan:", valores);

        this.tabela.draw();

        this.fechar();

    },

    // =====================================================
    // LIMPAR FILTROS
    // =====================================================

    limpar() {

        if (!this.container) return;

        this.container
            .querySelectorAll("select, input")
            .forEach(campo => {
                campo.value = "";
            });

        this.aplicar();

    }

};


/* ==========================================================
   GALERIA GLOBAL GATMAN — PhotoSwipe
   ========================================================== */

let lightboxGatman = null;

let estadoGaleriaGatman = {
    registros: [],
    itens: []
};

function normalizarOpcoesGaleriaGatman(opcoes = {}) {

    return {
        admin: opcoes.admin === true,

        onEditar: typeof opcoes.onEditar === "function"
            ? opcoes.onEditar
            : null,

        onSubstituir: typeof opcoes.onSubstituir === "function"
            ? opcoes.onSubstituir
            : null,

        onExcluir: typeof opcoes.onExcluir === "function"
            ? opcoes.onExcluir
            : null
    };

}

function criarAcoesGaleriaGatman(config) {

    async function salvarFoto(blob, registro) {

        const dados = new FormData();

        dados.append("id", registro.id);
        if (registro.campoFoto) {
            dados.append("campoFoto", registro.campoFoto);
        }
        dados.append(
            "foto",
            blob,
            `${config.prefixo}-${registro.id}.jpg`
        );

        const resposta = await fetch(config.substituir, {
            method: "POST",
            body: dados,
            credentials: "same-origin"
        });

        const texto = await resposta.text();

        let resultado;

        try {
            resultado = JSON.parse(texto);
        } catch {
            throw new Error("O servidor retornou uma resposta inválida.");
        }

        if (!resposta.ok || !resultado.sucesso) {
            throw new Error(
                resultado.mensagem || "Não foi possível salvar a foto."
            );
        }

        registro.imagem = resultado.imagem;

        mostrarMensagem(
            resultado.mensagem || "Foto atualizada com sucesso!",
            "sucesso"
        );

        await config.atualizar();
    }


    async function excluirFoto(registro) {

        if (config.admin !== true) {
            mostrarMensagem("Ação não permitida.", "erro");
            return;
        }

        let confirmar = false;

        if (typeof Swal !== "undefined") {

            const resposta = await Swal.fire({
                title: "Excluir foto?",
                text: "A foto será removida permanentemente.",
                icon: "warning",
                showCancelButton: true,
                confirmButtonText: "Excluir",
                cancelButtonText: "Cancelar",
                confirmButtonColor: "#dc3545",
                reverseButtons: true
            });

            confirmar = resposta.isConfirmed;

        } else {

            confirmar = window.confirm(
                "Deseja realmente excluir esta foto?"
            );

        }

        if (!confirmar) return;

        try {

            const dados = new FormData();
            dados.append("id", registro.id);
            if (registro.campoFoto) {
                dados.append("campoFoto", registro.campoFoto);
            }

            const resposta = await fetch(config.excluir, {
                method: "POST",
                body: dados,
                credentials: "same-origin"
            });

            const texto = await resposta.text();

            let resultado;

            try {
                resultado = JSON.parse(texto);
            } catch {
                throw new Error("O servidor retornou uma resposta inválida.");
            }

            if (!resposta.ok || !resultado.sucesso) {
                throw new Error(
                    resultado.mensagem || "Não foi possível excluir a foto."
                );
            }

            mostrarMensagem(
                resultado.mensagem || "Foto excluída com sucesso!",
                "sucesso"
            );

            await config.atualizar();

        } catch (erro) {

            console.error("Erro ao excluir foto:", erro);

            mostrarMensagem(
                erro.message || "Erro ao excluir a foto.",
                "erro"
            );

        }
    }


    return {

        onEditar: (registro) => {

            abrirEditorImagemGatman(
                registro,
                salvarFoto
            );

        },

        onSubstituir: (registro) => {

            selecionarImagemGatman(
                registro,
                salvarFoto
            );

        },

        onExcluir: excluirFoto

    };

}

window.criarAcoesGaleriaGatman = criarAcoesGaleriaGatman;

async function abrirGaleriaGatman(registros, indice, opcoes = {}) {
    if (!Array.isArray(registros) || !registros[indice]?.imagem) {
        console.error("Galeria GatMan: imagem ou índice inválido.", indice);
        return;
    }

    try {
        // Garante o CSS do PhotoSwipe em qualquer página
        if (!document.querySelector("#photoswipe-css-gatman")) {
            const css = document.createElement("link");

            css.id = "photoswipe-css-gatman";
            css.rel = "stylesheet";
            css.href =
                "https://cdn.jsdelivr.net/npm/photoswipe@5.4.4/dist/photoswipe.css";

            document.head.appendChild(css);
        }

        const { default: PhotoSwipeLightbox } = await import(
            "https://cdn.jsdelivr.net/npm/photoswipe@5.4.4/dist/photoswipe-lightbox.esm.min.js"
        );

        const { default: PhotoSwipe } = await import(
            "https://cdn.jsdelivr.net/npm/photoswipe@5.4.4/dist/photoswipe.esm.min.js"
        );

        // Uma foto ausente não deve impedir a abertura das outras imagens.
        const fotosCarregadas = await Promise.all(
            registros.map(async (registro, indiceOriginal) => {
                const img = new Image();

                try {
                    await new Promise((resolve, reject) => {
                        img.onload = resolve;
                        img.onerror = () => reject(
                            new Error(`Falha ao carregar a imagem do registro ${registro.id}`)
                        );

                        img.src = registro.imagem;

                        if (img.complete && img.naturalWidth > 0) resolve();
                    });

                    return {
                        indiceOriginal,
                        registro,
                        item: {
                            src: registro.imagem,
                            width: img.naturalWidth,
                            height: img.naturalHeight,
                            alt: `Foto do registro ${registro.id ?? ""}`
                        }
                    };
                } catch (erro) {
                    console.warn(`Galeria GatMan: foto ausente no registro ${registro.id}.`, erro);
                    return null;
                }
            })
        );

        const fotosValidas = fotosCarregadas.filter(Boolean);
        const indiceGaleria = fotosValidas.findIndex(
            foto => foto.indiceOriginal === indice
        );

        if (indiceGaleria < 0) {
            mostrarMensagem?.("A foto selecionada não está disponível no servidor.", "erro");
            return;
        }

        registros = fotosValidas.map(foto => foto.registro);
        const itens = fotosValidas.map(foto => foto.item);

        // Atualiza os dados da galeria global
        estadoGaleriaGatman = {
            registros,
            itens,
            ...normalizarOpcoesGaleriaGatman(opcoes)
        };

        // Cria a instância somente uma vez
        if (!lightboxGatman) {
            lightboxGatman = new PhotoSwipeLightbox({
                dataSource: [],
                pswpModule: PhotoSwipe,
                showHideAnimationType: "zoom",
                initialZoomLevel: "fit",
                secondaryZoomLevel: 2,
                maxZoomLevel: 4
            });

            // Faixa global de miniaturas
            lightboxGatman.on("uiRegister", () => {

                lightboxGatman.pswp.ui.registerElement({
                    name: "miniaturasGatman",
                    className: "gm-photoswipe-thumbs",
                    appendTo: "root",

                    onInit: (element, galeria) => {
                        const miniaturas = [];

                        estadoGaleriaGatman.itens.forEach((item, i) => {
                            const botao = document.createElement("button");

                            botao.type = "button";
                            botao.className = "gm-photoswipe-thumb";
                            botao.title = `Ver foto ${i + 1}`;
                            botao.setAttribute(
                                "aria-label",
                                `Ver foto ${i + 1}`
                            );

                            const img = document.createElement("img");

                            img.src = item.src;
                            img.alt = `Miniatura ${i + 1}`;
                            img.loading = "lazy";

                            botao.appendChild(img);

                            botao.addEventListener("click", event => {
                                event.preventDefault();
                                event.stopPropagation();
                                galeria.goTo(i);
                            });

                            element.appendChild(botao);
                            miniaturas.push(botao);
                        });

                        function atualizarMiniatura() {
                            miniaturas.forEach((botao, i) => {
                                const ativa = i === galeria.currIndex;

                                botao.classList.toggle("ativa", ativa);

                                if (ativa) {
                                    botao.setAttribute("aria-current", "true");

                                    botao.scrollIntoView({
                                        block: "nearest",
                                        inline: "nearest",
                                        behavior: "smooth"
                                    });
                                } else {
                                    botao.removeAttribute("aria-current");
                                }
                            });
                        }

                        galeria.on("change", atualizarMiniatura);
                        atualizarMiniatura();
                    }
                });
                // Botões de ação da galeria
                lightboxGatman.pswp.ui.registerElement({
                    name: "acoesGatman",
                    className: "gm-photoswipe-acoes",
                    appendTo: "bar",
                    onInit: (element) => {
                        const btnEditar = document.createElement("button");
                        btnEditar.type = "button";
                        btnEditar.className = "gm-photoswipe-btn gm-photoswipe-editar";
                        btnEditar.innerHTML = '<span aria-hidden="true">✎</span> Editar foto';
                        btnEditar.title = "Editar foto";
                        btnEditar.setAttribute("aria-label", "Editar foto");

                        const btnSubstituir = document.createElement("button");

                        btnSubstituir.type = "button";
                        btnSubstituir.className = "gm-photoswipe-btn gm-photoswipe-substituir";
                        btnSubstituir.innerHTML = '<span aria-hidden="true">↻</span> Substituir foto';
                        btnSubstituir.title = "Escolher outra foto";
                        btnSubstituir.setAttribute("aria-label", "Substituir foto");

                        btnSubstituir.addEventListener("click", () => {

                            const indice = lightboxGatman.pswp.currIndex;

                            const registro =
                                estadoGaleriaGatman.registros[indice];

                            const callback =
                                estadoGaleriaGatman.onSubstituir;

                            if (!registro || typeof callback !== "function") return;

                            lightboxGatman.pswp.close();

                            callback(registro, indice);

                        });
                        const btnExcluir = document.createElement("button");
                        btnExcluir.type = "button";
                        btnExcluir.className = "gm-photoswipe-btn gm-photoswipe-excluir";
                        btnExcluir.innerHTML = '<span aria-hidden="true">×</span> Excluir foto';
                        btnExcluir.title = "Excluir foto";
                        btnExcluir.setAttribute("aria-label", "Excluir foto");

                        btnEditar.addEventListener("click", () => {
                            const indice = lightboxGatman.pswp.currIndex;

                            const registro = estadoGaleriaGatman.registros[indice];
                            const callback = estadoGaleriaGatman.onEditar;

                            if (!registro || typeof callback !== "function") return;

                            // Fecha a galeria antes de abrir o editor
                            lightboxGatman.pswp.close();

                            callback(registro, indice);
                        });

                        btnExcluir.addEventListener("click", () => {
                            const registro =
                                estadoGaleriaGatman.registros[
                                    lightboxGatman.pswp.currIndex
                                ];

                            if (typeof estadoGaleriaGatman.onExcluir === "function") {
                                estadoGaleriaGatman.onExcluir(
                                    registro,
                                    lightboxGatman.pswp.currIndex
                                );
                            }
                        });

                        element.append(
                            btnEditar,
                            btnSubstituir,
                            btnExcluir
                        );

                        // Guarda os botões para controlar a visibilidade
                        estadoGaleriaGatman.atualizarBotoes = (admin) => {
                            element.style.display = admin ? "flex" : "none";
                            btnEditar.hidden = typeof estadoGaleriaGatman.onEditar !== "function";
                            btnSubstituir.hidden = typeof estadoGaleriaGatman.onSubstituir !== "function";
                            btnExcluir.hidden = typeof estadoGaleriaGatman.onExcluir !== "function";
                        };

                        estadoGaleriaGatman.atualizarBotoes(
                            estadoGaleriaGatman.admin === true
                        );
                    }
                });
            });

            lightboxGatman.init();
        }

        // Abre a imagem solicitada
        lightboxGatman.loadAndOpen(indiceGaleria, itens);

    } catch (erro) {
        console.error("Erro na galeria global GatMan:", erro);

        if (typeof mostrarMensagem === "function") {
            mostrarMensagem(
                "Não foi possível abrir a galeria de imagens.",
                "erro"
            );
        }
    }
}

// Disponibiliza a função para todos os módulos
window.abrirGaleriaGatman = abrirGaleriaGatman;


/* ==========================================================
   EDITOR GLOBAL DE IMAGENS — GATMAN
   ========================================================== */

let cropperGatman = null;
let registroEditorGatman = null;
let callbackSalvarEditorGatman = null;

async function carregarCropperGatman() {
    if (window.Cropper) return;

    if (!document.querySelector("#cropper-css-gatman")) {
        const css = document.createElement("link");
        css.id = "cropper-css-gatman";
        css.rel = "stylesheet";
        css.href =
            "https://cdnjs.cloudflare.com/ajax/libs/cropperjs/1.6.2/cropper.min.css";

        document.head.appendChild(css);
    }

    await new Promise((resolve, reject) => {
        const existente = document.querySelector("#cropper-js-gatman");

        if (existente) {
            existente.addEventListener("load", resolve, { once: true });
            existente.addEventListener("error", reject, { once: true });

            if (window.Cropper) resolve();
            return;
        }

        const script = document.createElement("script");
        script.id = "cropper-js-gatman";
        script.src =
            "https://cdnjs.cloudflare.com/ajax/libs/cropperjs/1.6.2/cropper.min.js";
        script.onload = resolve;
        script.onerror = () => reject(
            new Error("Não foi possível carregar o Cropper.js.")
        );

        document.head.appendChild(script);
    });
}

function criarModalEditorGatman() {
    if (document.getElementById("gmEditorImagem")) return;

    const modal = document.createElement("div");
    modal.id = "gmEditorImagem";
    modal.className = "gm-editor-overlay";

    modal.innerHTML = `
        <section class="gm-editor-modal" role="dialog"
            aria-modal="true" aria-labelledby="gmEditorTitulo">

            <header class="gm-editor-header">
                <div>
                    <h2 id="gmEditorTitulo">Editar foto</h2>
                    <p>Recorte, gire e ajuste a imagem</p>
                </div>

                <button type="button" id="gmEditorFechar"
                    class="gm-editor-fechar" aria-label="Fechar editor">
                    &times;
                </button>
            </header>

            <div class="gm-editor-area">
                <img id="gmEditorImagemOriginal" src="" alt="Imagem em edição">
            </div>

            <div class="gm-editor-ferramentas">
                <div class="gm-editor-botoes">
                    <button type="button" data-editor-acao="girar-esquerda">
                        ↶ Girar
                    </button>
                    <button type="button" data-editor-acao="girar-direita">
                        ↷ Girar
                    </button>
                    <button type="button" data-editor-acao="zoom-menos">
                        − Zoom
                    </button>
                    <button type="button" data-editor-acao="zoom-mais">
                        + Zoom
                    </button>
                    <button type="button" data-editor-acao="espelhar">
                        ⇄ Espelhar
                    </button>
                    <button type="button" data-editor-acao="resetar">
                        Restaurar
                    </button>
                </div>

                <label class="gm-editor-controle">
                    <span>Brilho <output id="gmEditorBrilhoValor">100%</output></span>
                    <input id="gmEditorBrilho" type="range"
                        min="50" max="150" value="100">
                </label>

                <label class="gm-editor-controle">
                    <span>Contraste <output id="gmEditorContrasteValor">100%</output></span>
                    <input id="gmEditorContraste" type="range"
                        min="50" max="150" value="100">
                </label>
            </div>

            <footer class="gm-editor-footer">
                <button type="button" id="gmEditorCancelar"
                    class="gm-editor-cancelar">
                    Cancelar
                </button>

                <div class="gm-editor-acoes">
                    <button type="button" id="gmEditorRecortar"
                        class="gm-editor-recortar">
                        ✂ Recortar
                    </button>

                    <button type="button" id="gmEditorSalvar"
                        class="gm-editor-salvar">
                        Preparar imagem
                    </button>
                </div>
            </footer>
        </section>
    `;

    document.body.appendChild(modal);

    modal.querySelector("#gmEditorFechar")
        .addEventListener("click", fecharEditorImagemGatman);

    modal.querySelector("#gmEditorCancelar")
        .addEventListener("click", fecharEditorImagemGatman);

    modal.querySelector("#gmEditorRecortar")
        .addEventListener("click", recortarImagemEditorGatman);

    modal.addEventListener("click", event => {
        if (event.target === modal) fecharEditorImagemGatman();
    });

    modal.querySelectorAll("[data-editor-acao]").forEach(botao => {
        botao.addEventListener("click", () => {
            if (!cropperGatman) return;

            switch (botao.dataset.editorAcao) {
                case "girar-esquerda":
                    cropperGatman.rotate(-90);
                    break;

                case "girar-direita":
                    cropperGatman.rotate(90);
                    break;

                case "zoom-menos":
                    cropperGatman.zoom(-0.1);
                    break;

                case "zoom-mais":
                    cropperGatman.zoom(0.1);
                    break;

                case "espelhar":
                    cropperGatman.scaleX(
                        cropperGatman.getData().scaleX === -1 ? 1 : -1
                    );
                    break;

                case "resetar":
                    cropperGatman.reset();
                    modal.querySelector("#gmEditorBrilho").value = 100;
                    modal.querySelector("#gmEditorContraste").value = 100;
                    atualizarAjustesEditorGatman();
                    break;
            }
        });
    });

    modal.querySelector("#gmEditorBrilho")
        .addEventListener("input", atualizarAjustesEditorGatman);

    modal.querySelector("#gmEditorContraste")
        .addEventListener("input", atualizarAjustesEditorGatman);

    modal.querySelector("#gmEditorSalvar")
        .addEventListener("click", prepararImagemEditorGatman);
}

function atualizarAjustesEditorGatman() {
    const modal = document.getElementById("gmEditorImagem");
    if (!modal) return;

    const brilho = Number(modal.querySelector("#gmEditorBrilho").value);
    const contraste = Number(modal.querySelector("#gmEditorContraste").value);

    modal.querySelector("#gmEditorBrilhoValor").textContent = `${brilho}%`;
    modal.querySelector("#gmEditorContrasteValor").textContent = `${contraste}%`;

    modal.querySelectorAll(
        ".cropper-canvas img, .cropper-view-box img"
    ).forEach(img => {
        img.style.filter =
            `brightness(${brilho}%) contrast(${contraste}%)`;
    });
}

async function abrirEditorImagemGatman(registro, aoSalvar, imagemNova = null) {

    // Permite foto existente ou uma nova imagem temporária
    const origemImagem = imagemNova || registro?.imagem;

    if (!registro?.id || !origemImagem) {
        mostrarMensagem?.("Registro ou imagem inválidos.", "erro");
        return;
    }

    try {
        await carregarCropperGatman();
        criarModalEditorGatman();

        registroEditorGatman = registro;

        callbackSalvarEditorGatman =
            typeof aoSalvar === "function" ? aoSalvar : null;

        const modal = document.getElementById("gmEditorImagem");
        const imagem = modal.querySelector("#gmEditorImagemOriginal");

        if (cropperGatman) {
            cropperGatman.destroy();
            cropperGatman = null;
        }

        modal.style.display = "flex";
        document.body.classList.add("gm-editor-aberto");

        imagem.onload = () => {

            cropperGatman = new Cropper(imagem, {
                viewMode: 1,
                dragMode: "move",
                autoCropArea: 0.9,
                responsive: true,
                restore: false,
                guides: true,
                center: true,
                background: false,
                movable: true,
                zoomable: true,
                rotatable: true,
                scalable: true,
                cropBoxMovable: true,
                cropBoxResizable: true,
                toggleDragModeOnDblclick: false
            });

        };

        imagem.onerror = () => {
            mostrarMensagem?.("Não foi possível carregar a foto.", "erro");
            fecharEditorImagemGatman();
        };

        imagem.src = origemImagem;

    } catch (erro) {

        console.error("Erro ao abrir editor:", erro);

        mostrarMensagem?.(
            "Não foi possível carregar o editor de imagens.",
            "erro"
        );

    }
}

/* ==========================================================
   SELETOR GLOBAL DE IMAGENS — GATMAN
   ========================================================== */

function selecionarImagemGatman(registro, aoSalvar) {

    if (!registro?.id) {
        mostrarMensagem?.("Registro inválido.", "erro");
        return;
    }

    const input = document.createElement("input");

    input.type = "file";
    input.accept = "image/jpeg,image/png,image/webp";

    input.addEventListener("change", () => {

        const arquivo = input.files?.[0];

        if (!arquivo) return;

        const tiposPermitidos = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!tiposPermitidos.includes(arquivo.type)) {
            mostrarMensagem?.(
                "Selecione uma imagem JPG, PNG ou WebP.",
                "erro"
            );
            return;
        }

        if (arquivo.size > 10 * 1024 * 1024) {
            mostrarMensagem?.(
                "A imagem não pode ultrapassar 10 MB.",
                "erro"
            );
            return;
        }

        const leitor = new FileReader();

        leitor.onload = () => {

            abrirEditorImagemGatman(
                registro,
                aoSalvar,
                leitor.result
            );

        };

        leitor.onerror = () => {
            mostrarMensagem?.(
                "Não foi possível ler a imagem selecionada.",
                "erro"
            );
        };

        leitor.readAsDataURL(arquivo);

    });

    gatmanSolicitarArquivoImagem(input);
}

/* ==========================================================
   ORIGEM DE IMAGEM NO MOBILE — CÂMERA OU GALERIA
   ========================================================== */

function gatmanSolicitarArquivoImagem(input) {
    if (!input) return;

    const mobile = window.matchMedia?.("(max-width: 768px)").matches;
    if (!mobile) {
        input.click();
        return;
    }

    const anterior = document.getElementById("gmEscolhaOrigemImagem");
    anterior?.remove();

    const dialog = document.createElement("dialog");
    dialog.id = "gmEscolhaOrigemImagem";
    dialog.className = "gm-escolha-imagem";
    dialog.innerHTML = `
        <form method="dialog" class="gm-escolha-imagem-conteudo">
            <h2>Adicionar imagem</h2>
            <p>Escolha de onde deseja obter a imagem.</p>
            <button type="button" data-origem-imagem="camera"><i class="fa-solid fa-camera" aria-hidden="true"></i> Tirar foto</button>
            <button type="button" data-origem-imagem="galeria"><i class="fa-solid fa-images" aria-hidden="true"></i> Escolher da galeria</button>
            <button type="submit" class="gm-escolha-imagem-cancelar">Cancelar</button>
        </form>
    `;
    document.body.appendChild(dialog);

    const fechar = () => {
        if (dialog.open) dialog.close();
        dialog.remove();
    };

    dialog.addEventListener("close", () => dialog.remove(), { once: true });
    dialog.addEventListener("click", event => {
        if (event.target === dialog) fechar();
    });
    dialog.querySelectorAll("[data-origem-imagem]").forEach(botao => {
        botao.addEventListener("click", () => {
            const origem = botao.dataset.origemImagem;
            if (origem === "camera") input.setAttribute("capture", "environment");
            else input.removeAttribute("capture");

            // Evita reabrir este seletor quando acionamos o input por código.
            input.dataset.gmOrigemImagemPronta = "1";
            fechar();
            input.click();
        });
    });
    dialog.showModal();
    dialog.querySelector("[data-origem-imagem='camera']")?.focus();
}

document.addEventListener("click", event => {
    const input = event.target.closest?.('input[type="file"]');
    if (!input || !/(^|,|\s)image\//i.test(input.accept || "")) return;

    if (input.dataset.gmOrigemImagemPronta === "1") {
        delete input.dataset.gmOrigemImagemPronta;
        return;
    }
    if (!window.matchMedia?.("(max-width: 768px)").matches) return;

    event.preventDefault();
    event.stopImmediatePropagation();
    gatmanSolicitarArquivoImagem(input);
}, true);

window.selecionarImagemGatman = selecionarImagemGatman;


function fecharEditorImagemGatman() {
    const modal = document.getElementById("gmEditorImagem");

    if (cropperGatman) {
        cropperGatman.destroy();
        cropperGatman = null;
    }

    if (modal) modal.style.display = "none";

    document.body.classList.remove("gm-editor-aberto");

    registroEditorGatman = null;
    callbackSalvarEditorGatman = null;
}

async function prepararImagemEditorGatman() {
    if (!cropperGatman || !registroEditorGatman) return;

    const modal = document.getElementById("gmEditorImagem");
    const botao = modal.querySelector("#gmEditorSalvar");

    const brilho = Number(modal.querySelector("#gmEditorBrilho").value);
    const contraste = Number(modal.querySelector("#gmEditorContraste").value);

    botao.disabled = true;
    botao.textContent = "Preparando...";

    try {
        const recorte = cropperGatman.getCroppedCanvas({
            maxWidth: 2400,
            maxHeight: 2400,
            imageSmoothingEnabled: true,
            imageSmoothingQuality: "high"
        });

        const resultado = document.createElement("canvas");
        resultado.width = recorte.width;
        resultado.height = recorte.height;

        const contexto = resultado.getContext("2d");
        contexto.filter =
            `brightness(${brilho}%) contrast(${contraste}%)`;

        contexto.drawImage(recorte, 0, 0);

        const blob = await new Promise((resolve, reject) => {
            resultado.toBlob(
                arquivo => arquivo
                    ? resolve(arquivo)
                    : reject(new Error("Falha ao gerar a imagem.")),
                "image/jpeg",
                0.92
            );
        });

        if (!callbackSalvarEditorGatman) {
            console.info("Imagem preparada para salvar:", {
                registro: registroEditorGatman.id,
                tamanho: blob.size,
                tipo: blob.type
            });

            mostrarMensagem?.(
                "Edição pronta. A próxima etapa conectará o salvamento seguro.",
                "info"
            );

            return;
        }

        await callbackSalvarEditorGatman(blob, registroEditorGatman);

        fecharEditorImagemGatman();

    } catch (erro) {
        console.error("Erro ao preparar imagem:", erro);
        mostrarMensagem?.("Não foi possível preparar a imagem.", "erro");
    } finally {
        botao.disabled = false;
        botao.textContent = "Preparar imagem";
    }
}

window.abrirEditorImagemGatman = abrirEditorImagemGatman;
window.fecharEditorImagemGatman = fecharEditorImagemGatman;

function recortarImagemEditorGatman() {
    if (!cropperGatman) return;

    const modal = document.getElementById("gmEditorImagem");
    const imagem = modal.querySelector("#gmEditorImagemOriginal");
    const botao = modal.querySelector("#gmEditorRecortar");

    try {
        const canvas = cropperGatman.getCroppedCanvas({
            maxWidth: 2400,
            maxHeight: 2400,
            imageSmoothingEnabled: true,
            imageSmoothingQuality: "high"
        });

        if (!canvas) {
            throw new Error("Não foi possível gerar o recorte.");
        }

        // Preserva o recorte atual para continuar editando
        const imagemRecortada = canvas.toDataURL("image/png");

        cropperGatman.destroy();
        cropperGatman = null;

        imagem.onload = () => {
            cropperGatman = new Cropper(imagem, {
                viewMode: 1,
                dragMode: "move",
                autoCropArea: 0.9,
                responsive: true,
                background: false,
                movable: true,
                zoomable: true,
                rotatable: true,
                scalable: true,
                cropBoxMovable: true,
                cropBoxResizable: true,
                toggleDragModeOnDblclick: false
            });

            botao.disabled = false;
            botao.textContent = "✂ Recortar";
        };

        botao.disabled = true;
        botao.textContent = "Recortando...";

        imagem.src = imagemRecortada;

    } catch (erro) {
        console.error("Erro ao recortar imagem:", erro);

        mostrarMensagem(
            "Não foi possível recortar a imagem.",
            "erro"
        );

        botao.disabled = false;
        botao.textContent = "✂ Recortar";
    }
}

/* ==========================================================
   SELETOR GLOBAL DE ABAS — GATMAN
   ========================================================== */

const seletorGatman = {

    iniciar(config) {

        const container = typeof config.container === "string"
            ? document.querySelector(config.container)
            : config.container;

        if (!container) return;

        container.classList.add("seletor-gatman");

        container.innerHTML = config.opcoes.map(opcao => `
            <button
                type="button"
                class="seletor-gatman-card"
                data-opcao="${opcao.id}"
                aria-pressed="false"
            >
                <i class="${opcao.icone || "fa-solid fa-circle"}"></i>
                <span>${opcao.label}</span>
            </button>
        `).join("");

        // Guarda a configuração neste seletor
        container.__seletorGatmanConfig = config;

        // Configura o evento apenas uma vez
        if (!container.__seletorGatmanHandler) {

            container.__seletorGatmanHandler = event => {

                const card = event.target.closest(
                    ".seletor-gatman-card"
                );

                if (!card || !container.contains(card)) return;

                this.selecionar(
                    container,
                    card.dataset.opcao,
                    true
                );

            };

            container.addEventListener(
                "click",
                container.__seletorGatmanHandler
            );

        }

        // Define a opção inicial sem executar o callback
        this.selecionar(
            container,
            config.selecionado,
            false
        );

    },


    selecionar(container, id, notificar = true) {

        if (typeof container === "string") {
            container = document.querySelector(container);
        }

        if (!container) return;

        const config = container.__seletorGatmanConfig;

        if (!config) return;

        const opcao = config.opcoes.find(
            item => item.id === id
        );

        if (!opcao) return;

        config.selecionado = id;

        // Atualiza o card ativo
        container.querySelectorAll(
            ".seletor-gatman-card"
        ).forEach(card => {

            const ativo = card.dataset.opcao === id;

            card.classList.toggle("ativo", ativo);
            card.setAttribute("aria-pressed", ativo);

        });

        // Alterna conteúdos, quando configurados
        config.opcoes.forEach(item => {

            if (!item.alvo) return;

            const conteudo = document.querySelector(item.alvo);

            if (conteudo) {
                conteudo.hidden = item.id !== id;
            }

        });

        // Comunica a seleção ao módulo
        if (notificar && typeof config.aoSelecionar === "function") {
            config.aoSelecionar(id, opcao);
        }

        // Atualiza ações vinculadas à seleção
        if (typeof config.aoAtualizarAcoes === "function") {
            config.aoAtualizarAcoes(id, opcao);
        }

    }

};





