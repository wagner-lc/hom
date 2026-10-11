// chama ao carregar o DOM
document.addEventListener('DOMContentLoaded', () => {
    headerGat();
    iniciarTemaHeader();
});

// HEADER GATMAN 2.0
function headerGat() {
    const container = document.getElementById("headerGat");

    if (!container) return;

    container.innerHTML = `
        <div class="header-identidade">
            <img src="favicon.gif" alt="Logo do GatMan">

            <div class="header-titulos">
                <div class="headerName">
                    <span class="gat">Gat</span><span class="man">Man</span>
                </div>

                <span class="header-subtitulo">
                    Gestão e manutenção hoteleira
                </span>
            </div>
        </div>

        <div class="header-acoes">
            <div class="header-clima" id="clima" title="Carregando previsão do tempo...">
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

iniciarTemaHeader();



document.addEventListener("DOMContentLoaded", () => {
    const toggleBtn = document.getElementById("toggleFull");

    toggleBtn.addEventListener("click", () => {
        const icone = toggleBtn.querySelector("i");
        icone.classList.toggle("fa-compress");
        icone.classList.toggle("fa-expand");

        document.querySelectorAll(".mobile-nav, .top-bar, .mini-form, .seletor, .main-form")
            .forEach(el => el.classList.toggle("oculto"));
    });

});

// 🔄 Atualização: corrigido ajuste dinâmico de margin-bottom quando menu é oculto
document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("btnToggleMenus") || document.getElementById("toggleFull");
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

    document.getElementById("dataAtual").textContent = saudacaoCompleta;
}

setInterval(dataAtual, 1000);
dataAtual();


//Temperatura e previsão
    function mostrarClimaComFrase() {
    const apiKey = "1bb68855253f8adb058593cada006f69";

    function obterFrase(temp, clima) {
        if (clima.includes("rain")) return `Não esqueça seu guarda-chuva, porque a previsão hoje em é de ️🌡️${temp}°C. ☔`;
        if (clima.includes("clear")) return `Não esqueça seus óculos de sol, porque a previsão hoje é de 🌡️${temp}°C. 😎`;
        if (temp < 15) return `Não esqueça sua blusa de frio, porque a previsão hoje é de 🌡️${temp}°C. 🧥`;
        if (temp >= 25) return `Beba muita água, porque a previsão hoje é de 🌡️${temp}°C. 🔥`;
        return `Hoje está 🌡️${temp}°C. Tenha um ótimo dia! 🙂`;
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


            const el = document.getElementById("clima");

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

                el.innerHTML = `
                    <i class="fa-solid ${iconeClima}"></i>
                    <span>${temp}°</span>
                `;

                el.title = `${cidade}: ${frase}`;
            }

        })
        .catch(err => {
            console.error("Erro ao obter clima:", err);
            document.getElementById("clima").innerText = "Desculpe! Não foi possível obter o clima 😢";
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

    document.addEventListener("DOMContentLoaded", mostrarClimaComFrase);

    //Alternar data/clima
    const dataEl = document.getElementById('dataAtual');
    const climaEl = document.getElementById('clima');
    let mostrandoData = true;

    function atualizarData() {
        const agora = new Date();
        const formatada = agora.toLocaleString('pt-BR', {
        weekday: 'long',
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
        });
        dataEl.textContent = formatada;
    }

    function alternar() {
        const atual = mostrandoData ? dataEl : climaEl;
        const proximo = mostrandoData ? climaEl : dataEl;

        atual.classList.add('fade-out');

        setTimeout(() => {
        atual.style.display = 'none';
        atual.classList.remove('fade-out');

        proximo.style.display = 'inline';
        proximo.classList.add('fade-out');

        setTimeout(() => {
            proximo.classList.remove('fade-out');
        }, 50); // pequena pausa para o fade-in funcionar

        mostrandoData = !mostrandoData;
        }, 1000); // tempo para o fade-out terminar
    }

    atualizarData();
    setInterval(atualizarData, 60000); // atualiza a data a cada minuto
    setInterval(alternar, 7000); // alterna a cada 5 segundos

//Menu nav com permissões
    function menuNav() {
        const container = document.getElementById('menuNav');
             
        /*Retirados -  <li><a href="painel.php">Home</a></li> <li><a href="index.php">Tarefas</a></li>
        */
        let html = `
            <ul>
                <li><a href="manutencoes.php"><i class="fa-solid fa-screwdriver-wrench"></i> Manutenções</a></li>                
				<li><a href="inspecao.php"><i class="fa-solid fa-clipboard-check"></i> Inspeções</a></li>
                <li><a href="#"><i class="fa-solid fa-bed"></i> Status</a>
                    <ul>
                        <li><a href="quartos.php"><i class="fa-solid fa-list-check"></i>Geral</a>
                        <li><a href="#"><i class="fa-solid fa-hotel"></i><i class="fa-solid fa-building"></i>Térreo</a>
                            <ul>
                                <li><a href="recepcao"><i class="fa-solid fa-bell-concierge"></i>Recepção</a></li>
                                <li><a href="back"><i class="fa-solid fa-users"></i>Back Office</a></li>
                                <li><a href="oficio_0"><i class="fa-solid fa-broom"></i>Ofício Housekeeping</a></li>
                                <li><a href="servidores"><i class="fa-solid fa-server"></i>Servidores</a></li>
                                <li><a href="waiting_room"><i class="fa-solid fa-couch"></i>Waiting Room</a></li>
                                <li><a href="escritorio"><i class="fa-solid fa-briefcase"></i>Escritório gerência</a></li>
                                <li><a href="casas_banho_handcap"><i class="fa-solid fa-restroom"></i>C/B clientes Handcap</a></li>
                                <li><a href="casas_banho_masculina"><i class="fa-solid fa-restroom"></i>C/B clientes Masculino</a></li>
                                <li><a href="casas_banho_feminina"><i class="fa-solid fa-restroom"></i>C/B clientes Feminino</a></li>
                                <li><a href="bastidor_malagata"><i class="fa-solid fa-server"></i>Bastidor da Malagata</a></li>
                                <li><a href="malagata"><i class="fa-solid fa-people-roof"></i>Malagata</a></li>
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
                                <li><a href="copa_suja"><i class="fa-solid fa-utensils"></i>Copa suja</a></li>
                                <li><a href="copa_limpa"><i class="fa-solid fa-utensils"></i>Copa limpa</a></li>
                                <li><a href="pequeno_almoco"><i class="fa-solid fa-utensils"></i>Área de Pequeno almoço</a></li>
                                <li><a href="oficio_1"><i class="fa-solid fa-broom"></i>Ofício Housekeeping</a></li>
                                <li><a href="room_room"><i class="fa-solid fa-couch"></i>Room Room</a></li>
                                <li><a href="terracogat1"><i class="fa-solid fa-umbrella-beach"></i>Terraço</a></li>
                                <li><a href="terracogat2"><i class="fa-solid fa-sun"></i>Terraço - Gat 2</a></li>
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
                                <li><a href="vestiario_feminino"><i class="fa-solid fa-restroom"></i>Vestiário feminino</a></li>
                                <li><a href="vestiario_masculino"><i class="fa-solid fa-restroom"></i>Vestiário masculino</a></li>
                                <li><a href="refeitorio"><i class="fa-solid fa-utensils"></i>Refeitório - Gat 2</a></li>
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
                                <li><a href="armazem"><i class="fa-solid fa-boxes-stacked"></i>Armazém</a></li>
                                <li><a href="oficio_3"><i class="fa-solid fa-broom"></i>Ofício Housekeeping</a></li>
                                <li><a href="area_tecnica_gat2"><i class="fa-solid fa-screwdriver-wrench"></i>Área Técnica - Gat 2</a></li>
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
                                <li><a href="oficio_manutencao"><i class="fa-solid fa-screwdriver-wrench"></i>Ofício Manutenção</a></li>
                                <li><a href="oficio_4"><i class="fa-solid fa-broom"></i>Ofício Housekeeping</a></li>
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
                                <li><a href="lavanderia"><i class="fa-solid fa-soap"></i>Lavanderia</a></li>
                                <li><a href="oficio_chefia"><i class="fa-solid fa-briefcase"></i>Ofício Housekeeping chefia</a></li>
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
                                <li><a href="area_tecnica"><i class="fa-solid fa-screwdriver-wrench"></i>Área Técnica</a></li>
                                <li><a href="oficio_6"><i class="fa-solid fa-broom"></i>Ofício Housekeeping</a></li>
                            </ul>
                        </li>
                    </ul>
                </li>
                <li><a href="#"><i class="fa-solid fa-clipboard-list"></i> Apontamentos</a>
                    <ul>
                        <li><a href="legionella.php"><i class="fa-solid fa-shield-heart"></i>Medidas de prevenção a Legionella</a></li>
                        <li><a href="gas.php"><i class="fa-solid fa-fire-flame-simple"></i>Leitura de gás</a></li>
                        <li><a href="filtros_hvac.php"><i class="fa-solid fa-wind"></i>Arciteg - Manutenção de filtros HVAC</a></li>
                        <li><a href="sensor_incendio.php"><i class="fa-solid fa-bell"></i>Synclore - Manutenção de sensores de incêndio</a></li>
        				<li><a href="elevadores.php"><i class="fa-solid fa-elevator"></i>Enor - Manutenção de elevadores</a></li>
						<li><a href="pragas.php"><i class="fa-solid fa-bug"></i>Prev & control - Controle de pragas</a></li>
                        <li><a href="extintores.php"><i class="fa-solid fa-fire-extinguisher"></i>100 Fogo - Inspeção de extintores</a></li>
                        <li><a href="maquinas.php"><i class="fa-solid fa-gears"></i>Inspeção de máquinas</a></li>
                    </ul>
                </li>
                <li><a href="galeria.php"><i class="fas fa-image"></i> Galeria</a></li>
                <li><a href="config.php"><i class="fa-solid fa-gear"></i><span> Configurações</span></a></li>
            </ul>
        `;
        /*if (nomeUsuario === "Wagner Cardoso") {  
        html += `<li><a href="teste.php">🔑 Teste</a></li>`;
        }*/
        container.innerHTML = html; 
    }

        document.addEventListener('DOMContentLoaded', () => {
            let nivelAcesso = 'visitante'; // valor padrão

            fetch('php/obter_nivel.php')
                .then(res => res.json())
                .then(data => {
                    nivelAcesso = data.nivel;
                    menuNav(); // só chama o menu depois de saber o nível
                })
                .catch(err => {
                    console.error("Erro ao obter nível de acesso:", err);
                    menuNav(); // ainda assim chama, com menu mínimo
                });
        //menuNav();

        const main = document.getElementById('main');
        const pathname = window.location.pathname;
        const isIndex = pathname.includes('quartos.php') || pathname === '/';
        const isQuartos = pathname.includes('quartos.php');

        const params = new URLSearchParams(window.location.search);
        const quartoId = params.get('quarto');

        // Se estiver na quartos.php com parâmetro, carrega quartos.php dinamicamente
        if (quartoId && isIndex && main) {
            fetch('/quartos.php')
                .then(res => res.text())
                .then(html => {
                    main.innerHTML = html;

                    const script = document.createElement('script');
                    script.src = '/js/quartos.js';
                    script.onload = () => {
                        if (typeof inicializarQuartos === 'function') {
                            inicializarQuartos(quartoId);
                        }
                    };
                    document.body.appendChild(script);
                })
                .catch(err => console.error('Erro ao carregar quartos.php:', err));
        }

        // Se já estiver na quartos.php, só inicializa diretamente
        if (quartoId && isQuartos) {
            const script = document.createElement('script');
            script.src = '/js/quartos.js';
            script.onload = () => {
                if (typeof inicializarQuartos === 'function') {
                    inicializarQuartos(quartoId);
                }
            };
            document.body.appendChild(script);
        }
    });
                /*<li><a href="em_construcao.php">Manuais</a></li>*/
//Menu hambúrguer
    document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('menuToggle');
    const menu = document.getElementById('menuNav');

    toggleBtn.addEventListener('click', () => {
        menu.classList.toggle('show');

        // Troca o ícone entre hambúrguer e X
        if (menu.classList.contains('show')) {
        toggleBtn.textContent = '✖';
        toggleBtn.classList.add('ativo');
        } else {
        toggleBtn.textContent = '☰';
        toggleBtn.classList.remove('ativo');
        }
    });

    // Fecha o menu ao clicar em qualquer link (em telas pequenas)
    document.querySelectorAll('#menuNav a').forEach(link => {
        link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            menu.classList.remove('show');
            toggleBtn.textContent = '☰';
            toggleBtn.classList.remove('ativo');
        }
        });
    });
    });

// --- MENU INFERIOR (apenas no mobile) ---
    function mobileNav() {
        if (window.innerWidth > 768) return; // só mostra em telas pequenas
        if (document.querySelector(".mobile-nav")) return; // já existe

        const nav = document.createElement("nav");
        nav.className = "mobile-nav";

        const pathname = window.location.pathname;

        function isActive(page) {
            return pathname.includes(page) ? "active" : "";
        }

        // Detecta se a página atual é uma das de apontamentos
        const apontPages = ["legionella.php", "gas.php", "filtros_hvac.php", "sensor_incendio.php"];
        const isApontamentoActive = apontPages.some(p => pathname.includes(p));

        nav.innerHTML = `
            <a href="manutencoes.php" class="${isActive("manutencoes.php")}">
            <i class="fa-solid fa-screwdriver-wrench"></i><span>Manutenções</span>
            </a>
            <a href="inspecao.php" class="${isActive("inspecao.php")}">
            <i class="fa-solid fa-clipboard-check"></i><span>Inspeções</span>
            </a>
            <a href="quartos.php" class="${isActive("quartos.php")}">
            <i class="fa-solid fa-bed"></i><span>Status</span>
            </a>
            <div class="apontamentos-menu ${isApontamentoActive ? "active" : ""}">
            <button id="apontBtn" class="${isApontamentoActive ? "active" : ""}">
                <i class="fa-solid fa-clipboard-list"></i>
                <span>Apontamentos</span>
            </button>

            <div class="apontamentos-dropdown">
                <a href="legionella.php">Legionella</a>
                <a href="gas.php">Gás</a>
                <a href="filtros_hvac.php">Filtros HVAC</a>
                <a href="sensor_incendio.php">Sensores</a>
                <a href="elevadores.php">Elevadores</a>
                <a href="pragas.php">Pragas</a>
                <a href="extintores.php">Extintores</a>
                <a href="maquinas.php">Máquinas</a>
            </div>
            </div>
            <a href="galeria.php"class="${isActive("galeria.php")}">
            <i class="fas fa-image"></i><span>Galeria</span></a>
            <a href="config.php"class="${isActive("config.php")}">
            <i class="fa-solid fa-gear"></i><span>Config</span>
            </a>
        `;

        document.body.appendChild(nav);
    }


    document.addEventListener("DOMContentLoaded", () => {
    mobileNav();

    const apontBtn = document.getElementById("apontBtn");
    if (apontBtn) {
        const apontMenu = apontBtn.parentElement;

        apontBtn.addEventListener("click", () => {
        apontMenu.classList.toggle("show");
        apontBtn.classList.toggle("active"); // liga/desliga o círculo
        });

        // Fecha dropdown se clicar fora
        document.addEventListener("click", (e) => {
        if (!apontMenu.contains(e.target)) {
            apontMenu.classList.remove("show");
            // se não for página de apontamento, remove ativo também
            const pathname = window.location.pathname;
            const apontPages = ["legionella.php", "gas.php", "filtros_hvac.php", "sensor_incendio.php"];
            const isApontamentoActive = apontPages.some(p => pathname.includes(p));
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
/*    function mostrarMensagem(texto, tipo = "success") {
        const toast = document.getElementById('mensagemStatus');
        if (!toast) {
            //console.warn('Elemento #mensagemStatus não encontrado.');
            return;
        }

        toast.className = `toast ${tipo}`;
        toast.innerText = texto;

        // Aparece com animação
        setTimeout(() => {
            toast.classList.add('show');
        }, 10);

        // Some após 5s
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                toast.style.display = 'none';
            }, 500);
        }, 5000);

        toast.style.display = 'block';
    }*/
function mostrarMensagem(texto, tipo = "success") {
    const toast = document.getElementById('mensagemStatus');
    if (!toast) return;

    toast.className = `toast ${tipo}`;
    toast.innerHTML = `
        <div class="save-icon">💾</div>
        <span class="save-text">${texto}</span>
    `;

    toast.style.display = 'flex';

    setTimeout(() => {
        toast.classList.add('show');
    }, 10);

    // quando terminar a borda → expande texto
    setTimeout(() => {
        toast.classList.add('done');
    }, 1700);

    // some depois (mantém seu comportamento)
    setTimeout(() => {
        toast.classList.remove('show', 'done');
        setTimeout(() => {
            toast.style.display = 'none';
        }, 500);
    }, 5000);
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
/*
    function inicializarFiltrosTabela(tabelaId, colunas = {}) {
        const prefix = tabelaId + "_";

        // Evita duplicar filtros se já existirem
        if (document.getElementById(prefix + "filtros")) return;

        const tabela = document.getElementById(tabelaId);
        if (!tabela) {
            console.warn(`Tabela "${tabelaId}" não encontrada.`);
            return;
        }

        // Espera a tabela ser preenchida se estiver vazia
        if (!tabela.querySelector('tbody tr:first-child td')) {
            console.warn('Tabela vazia - tentando novamente em 500ms...');
            setTimeout(() => inicializarFiltrosTabela(tabelaId, colunas), 500);
            return;
        }

        // Painel de filtros (sem criar botão aqui)
        const filtrosDiv = document.createElement("div");
        filtrosDiv.id = prefix + "filtros";
        filtrosDiv.className = "filtros-container";
        filtrosDiv.style.display = "none";
        filtrosDiv.style.marginBottom = "1rem";
        filtrosDiv.style.gap = "0.5rem";
        filtrosDiv.style.alignItems = "center";
        filtrosDiv.style.flexWrap = "wrap";
        filtrosDiv.style.background = "transparent";
        filtrosDiv.innerHTML = `
            <label for="${prefix}filtroMes">Mês:
                <select id="${prefix}filtroMes">
                    <option value="">Todos</option>
                    <option value="01">Janeiro</option>
                    <option value="02">Fevereiro</option>
                    <option value="03">Março</option>
                    <option value="04">Abril</option>
                    <option value="05">Maio</option>
                    <option value="06">Junho</option>
                    <option value="07">Julho</option>
                    <option value="08">Agosto</option>
                    <option value="09">Setembro</option>
                    <option value="10">Outubro</option>
                    <option value="11">Novembro</option>
                    <option value="12">Dezembro</option>
                </select>
            </label>

            <label for="${prefix}filtroAno">Ano:
                <select id="${prefix}filtroAno"><option value="">Todos</option></select>
            </label>

            <label>De:
                <input type="date" id="${prefix}filtroDataInicio">
            </label>

            <label>Até:
                <input type="date" id="${prefix}filtroDataFim">
            </label>

            <span id="${prefix}containerLocal"></span>
            <span id="${prefix}containerUsuario"></span>

            <label for="${prefix}filtroAnexo">Anexo:
                <select id="${prefix}filtroAnexo">
                    <option value="">Todos</option>
                    <option value="com">Com anexo</option>
                    <option value="sem">Sem anexo</option>
                </select>
            </label>

            <button type="button" id="${prefix}btnAplicarFiltros">Filtrar</button>
            <button type="button" id="${prefix}btnLimparFiltros">Limpar</button>
        `;

        // insere o painel antes da tabela
        tabela.insertAdjacentElement("beforebegin", filtrosDiv);

        // Preencher anos (últimos 10)
        const selectAno = document.getElementById(prefix + "filtroAno");
        const anoAtual = new Date().getFullYear();
        for (let a = anoAtual; a >= anoAtual - 10; a--) {
            const opt = document.createElement("option");
            opt.value = String(a);
            opt.textContent = String(a);
            selectAno.appendChild(opt);
        }

        // Parse de datas
        function parseDateUniversal(dateStr) {
            if (!dateStr) return null;
            const [datePart] = dateStr.trim().split(/\s+/);
            const formats = [
                /^(\d{2})\/(\d{2})\/(\d{4})$/,  
                /^(\d{2})-(\d{2})-(\d{4})$/,     
                /^(\d{4})-(\d{2})-(\d{2})$/,     
                /^(\d{2})\/(\d{2})\/(\d{2})$/,   
            ];
            for (const regex of formats) {
                const match = datePart.match(regex);
                if (match) {
                    let day, month, year;
                    if (regex === /^(\d{4})-(\d{2})-(\d{2})$/) {
                        year = parseInt(match[1], 10);
                        month = parseInt(match[2], 10) - 1;
                        day = parseInt(match[3], 10);
                    } else {
                        day = parseInt(match[1], 10);
                        month = parseInt(match[2], 10) - 1;
                        year = parseInt(match[3], 10);
                        if (year < 100) year += 2000;
                    }
                    const date = new Date(year, month, day);
                    if (date.getFullYear() === year && date.getMonth() === month && date.getDate() === day)
                        return date;
                }
            }
            console.warn('Formato de data não reconhecido:', dateStr);
            return null;
        }

        // Cria select Local/Usuário
        function criarSelectOpcoesDaColuna(colIndex, nomeColuna) {
            const valores = new Set();
            tabela.querySelectorAll(`tbody tr td:nth-child(${colIndex + 1})`).forEach(cel => {
                const valor = cel.innerText.trim();
                if (valor && !valor.includes('Selecione')) valores.add(valor);
            });
            const select = document.createElement('select');
            select.id = `${prefix}filtro${nomeColuna}`;
            select.innerHTML = '<option value="">Todos</option>' + Array.from(valores).sort().map(v => `<option value="${v}">${v}</option>`).join('');
            return select;
        }

        if (colunas.local !== undefined) {
            const selLocal = criarSelectOpcoesDaColuna(colunas.local, "Local");
            document.getElementById(`${prefix}containerLocal`).innerHTML = `<label>Local: ${selLocal.outerHTML}</label>`;
        }

        if (colunas.usuario !== undefined) {
            const selUsuario = criarSelectOpcoesDaColuna(colunas.usuario, "Usuario");
            document.getElementById(`${prefix}containerUsuario`).innerHTML = `<label>Usuário: ${selUsuario.outerHTML}</label>`;
        }

        // Aplicar filtros
        function aplicarFiltrosTabela() {
            const mes = document.getElementById(prefix + "filtroMes").value;
            const ano = document.getElementById(prefix + "filtroAno").value;
            const dataInicio = document.getElementById(prefix + "filtroDataInicio").value;
            const dataFim = document.getElementById(prefix + "filtroDataFim").value;
            const minDate = dataInicio ? new Date(dataInicio) : null;
            const maxDate = dataFim ? new Date(dataFim + "T23:59:59") : null;

            Array.from(tabela.querySelectorAll("tbody tr")).forEach(linha => {
                let mostrar = true;

                if (colunas.data !== undefined) {
                    const cel = linha.cells[colunas.data];
                    const dataObj = parseDateUniversal(cel ? cel.textContent.trim() : "");
                    if (dataObj) {
                        if (mes && String(dataObj.getMonth() + 1).padStart(2, "0") !== mes) mostrar = false;
                        if (ano && String(dataObj.getFullYear()) !== ano) mostrar = false;
                        if (minDate && dataObj < minDate) mostrar = false;
                        if (maxDate && dataObj > maxDate) mostrar = false;
                    } else if (mes || ano || minDate || maxDate) mostrar = false;
                }

                if (colunas.local !== undefined) {
                    const filtroLocal = document.getElementById(prefix + "filtroLocal")?.value.toLowerCase() || "";
                    const txtLocal = linha.cells[colunas.local]?.textContent.trim().toLowerCase() || "";
                    if (filtroLocal && txtLocal !== filtroLocal) mostrar = false;
                }

                if (colunas.usuario !== undefined) {
                    const filtroUsuario = document.getElementById(prefix + "filtroUsuario")?.value.toLowerCase() || "";
                    const txtUsuario = linha.cells[colunas.usuario]?.textContent.trim().toLowerCase() || "";
                    if (filtroUsuario && txtUsuario !== filtroUsuario) mostrar = false;
                }

                if (colunas.anexo !== undefined) {
                    const filtroAnexo = document.getElementById(prefix + "filtroAnexo")?.value;
                    const html = linha.cells[colunas.anexo]?.innerHTML || "";
                    const temAnexo = /<(img|a href)/i.test(html);
                    if ((filtroAnexo === "com" && !temAnexo) || (filtroAnexo === "sem" && temAnexo)) mostrar = false;
                }

                linha.style.display = mostrar ? "" : "none";
            });
        }

        // Limpar filtros
        function limparFiltros() {
            Array.from(filtrosDiv.querySelectorAll("select, input")).forEach(el => el.value = "");
            aplicarFiltrosTabela();
        }

        document.getElementById(prefix + "btnAplicarFiltros").addEventListener("click", aplicarFiltrosTabela);
        document.getElementById(prefix + "btnLimparFiltros").addEventListener("click", limparFiltros);

        if (window.innerWidth <= 768) filtrosDiv.style.display = "none";
    }
    // Encontra a TABELA da ABA visível
    function getTabelaVisivel() {
    // pega a tabela dentro da aba ativa
    const ativa = document.querySelector(".tab-pane.active table");
    if (ativa) return ativa;

    // fallback: primeira tabela visível
    const todas = document.querySelectorAll("table");
    for (const t of todas) {
        if (t.offsetParent !== null) return t;
    }
    return null;
    }

    // Mapeia índices de colunas por tabela (ajuste aqui se precisar)
    function mapColunas(tabelaId) {
    // personalize se suas tabelas tiverem índices diferentes por aba
    const porId = {
        // exemplo:
        "manutencoes-pendentes": { data: 0, local: 1, usuario: 5, anexo: 6 },
        "manutencoes-finalizadas": { data: 0, local: 1, usuario: 5, anexo: 6 },
    };
    return porId[tabelaId] || { data: 0, local: 1, usuario: 2, anexo: 3 };
    }

    function criarBotaoFiltrosGlobal() {
    if (document.getElementById("btnToggleFiltrosGlobal")) return; // evita duplicar

    const btnToggle = document.createElement("button");
    btnToggle.type = "button";
    btnToggle.id = "btnToggleFiltrosGlobal";
    btnToggle.classList.add("btn-icon");
    btnToggle.title = "Filtros";
    btnToggle.innerHTML = `<img src="../imagens/upload/filtro.png" alt="Filtros" style="width:20px;height:20px;">`;

    const topbar = document.querySelector(".top-bar");
    if (topbar) {
        topbar.appendChild(btnToggle); 
    } else {
        // se não existir .top-bar ainda, joga no início do body
        document.body.insertAdjacentElement("afterbegin", btnToggle);
    }

    btnToggle.addEventListener("click", () => {
        const tabela = getTabelaVisivel();
        console.log("Tabela visível:", tabela?.id);

        if (!tabela) {
        console.warn("Nenhuma tabela visível encontrada.");
        return;
        }

        // garante que a tabela tenha id
        if (!tabela.id) tabela.id = "tbl_" + Date.now();
        const tabelaId = tabela.id;

        // cria o painel de filtros desta tabela (se ainda não existir)
        if (!document.getElementById(tabelaId + "_filtros")) {
        inicializarFiltrosTabela(tabelaId, mapColunas(tabelaId));
        }

        // esconde painéis de outras tabelas
        document.querySelectorAll(".filtros-container").forEach(div => {
        if (div.id !== tabelaId + "_filtros") div.style.display = "none";
        });

        // alterna o painel da tabela atual
        const painel = document.getElementById(tabelaId + "_filtros");
        if (!painel) {
        console.warn("Painel de filtros não encontrado para:", tabelaId);
        return;
        }
        const visivel = painel.style.display && painel.style.display !== "none";
        painel.style.display = visivel ? "none" : "flex";
    });
    }

    // cria o botão assim que o DOM carregar
    document.addEventListener("DOMContentLoaded", criarBotaoFiltrosGlobal);
*/
//Botões na top-bar
    /**
 * Insere dinamicamente um botão na barra superior (.top-bar)
 * 
 * @param {Object} options 
 * @param {string} options.icone - Caminho do ícone (ex: "/imagens/upload/print.png")
 * @param {string} options.titulo - Texto do tooltip ao passar o mouse
 * @param {Function} options.callback - Função a executar no clique
 * @param {string} [options.posicao="inicio"] - Onde inserir: "inicio", "fim" ou "antesCadastro"
 */
    function inserirBotaoNaTopBar({ icone, titulo, callback, posicao = "inicio" }) {
    const topbar = document.querySelector(".top-bar");
    if (!topbar) {
        console.warn("Nenhuma .top-bar encontrada na página.");
        return;
    }

    const btn = document.createElement("button");
    btn.classList.add("btn-icon");
    btn.title = titulo;
    btn.innerHTML = `<img src="${icone}" alt="${titulo}" style="width:20px;height:20px;vertical-align:middle;">`;

    btn.addEventListener("click", callback);

    if (posicao === "inicio") {
        topbar.insertBefore(btn, topbar.firstChild);
    } else if (posicao === "fim") {
        topbar.appendChild(btn);
    } else if (posicao === "antesCadastro") {
        const btnCadastro = topbar.querySelector("button[onclick*='cadastro']");
        if (btnCadastro) {
        topbar.insertBefore(btn, btnCadastro);
        } else {
        topbar.appendChild(btn); // fallback
        }
    }
    }

//Preview de fotos
    function previewImage(event, imgId, botao) {
        const file = event.target.files[0];
        if (!file) return;

        const imgEl = document.getElementById(imgId);
        if (!imgEl) {
            console.warn(`previewImage: elemento #${imgId} não encontrado`);
            return;
        }

        const reader = new FileReader();
        reader.onload = function() {
            imgEl.src = reader.result;
        };
        reader.readAsDataURL(file);

        const button = document.getElementById(botao);
        button.style.display = "flex";
    }
//Remover Preview/Review de fotos
function removerPreview(input, preview, botao) {

    document.getElementById(input).value = "";

    document.getElementById(preview).src = "";

    const button = document.getElementById(botao);

    button.value = "1";
    button.style.display = "none";
}

//Lightbox de fotos
    function ativarLightbox() {
        let imagens = [];
        let imagemAtual = 0;

        const overlay = document.getElementById('lightboxOverlay');
        const mainImg = document.getElementById('lightboxImage');
        const thumbsContainer = document.getElementById('lightboxThumbs');
        const counter = document.getElementById('lightboxCounter');

        const updateContador = () => {
            counter.textContent = `Imagem ${imagemAtual + 1} de ${imagens.length}`;
        };

        const mostrarImagem = (indice) => {
            const src = imagens[indice].src;
            mainImg.src = src;
            imagemAtual = indice;
            updateContador();

            thumbsContainer.innerHTML = '';
            imagens.forEach((img, i) => {
                const thumb = document.createElement('img');
                thumb.src = img.src;
                thumb.style.height = '60px';
                thumb.style.cursor = 'pointer';
                thumb.style.border = i === imagemAtual ? '2px solid white' : '2px solid transparent';
                thumb.style.opacity = i === imagemAtual ? '1' : '0.6';

                thumb.addEventListener('click', e => {
                    e.stopPropagation();
                    mostrarImagem(i);
                });

                thumbsContainer.appendChild(thumb);
            });
        };

        const abrirLightbox = (index) => {
            document.body.style.overflow = 'hidden'; // trava scroll
            overlay.style.display = 'flex';
            mostrarImagem(index);
        };

        const fecharLightbox = () => {
            overlay.style.display = 'none';
            document.body.style.overflow = ''; // destrava scroll
        };

        // Clique na imagem para abrir
        document.addEventListener('click', function (e) {
            const img = e.target;
            if (img.tagName === 'IMG' && img.classList.contains('thumb-img')) {
                e.preventDefault();
                imagens = Array.from(document.querySelectorAll('img.thumb-img'));
                imagemAtual = imagens.indexOf(img);
                abrirLightbox(imagemAtual);
            }
        });


        // Navegação por botões
        document.getElementById('lightboxPrev').addEventListener('click', e => {
            e.stopPropagation();
            imagemAtual = (imagemAtual - 1 + imagens.length) % imagens.length;
            mostrarImagem(imagemAtual);
        });

        document.getElementById('lightboxNext').addEventListener('click', e => {
            e.stopPropagation();
            imagemAtual = (imagemAtual + 1) % imagens.length;
            mostrarImagem(imagemAtual);
        });

        document.getElementById('lightboxClose').addEventListener('click', e => {
            e.stopPropagation();
            fecharLightbox();
        });

        // Teclado
        document.addEventListener('keydown', e => {
            if (overlay.style.display === 'flex') {
                if (e.key === 'ArrowLeft') {
                    imagemAtual = (imagemAtual - 1 + imagens.length) % imagens.length;
                    mostrarImagem(imagemAtual);
                    e.preventDefault();
                } else if (e.key === 'ArrowRight') {
                    imagemAtual = (imagemAtual + 1) % imagens.length;
                    mostrarImagem(imagemAtual);
                    e.preventDefault();
                } else if (e.key === 'Escape') {
                    fecharLightbox();
                    e.preventDefault();
                }
            }
        });

        // Evita fechar ao clicar dentro
        overlay.addEventListener('click', e => {
            if (e.target === overlay) {
                fecharLightbox();
            }
        });

        // Suporte a swipe (arrastar) no mobile
        let touchStartX = 0;
        let touchEndX = 0;

        mainImg.addEventListener('touchstart', e => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        mainImg.addEventListener('touchend', e => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipeGesture();
        }, { passive: true });

        function handleSwipeGesture() {
            const distancia = touchEndX - touchStartX;
            const limite = 50; // mínimo de pixels para considerar um swipe

            if (distancia > limite) {
                // Swipe para direita (imagem anterior)
                imagemAtual = (imagemAtual - 1 + imagens.length) % imagens.length;
                mostrarImagem(imagemAtual);
            } else if (distancia < -limite) {
                // Swipe para esquerda (próxima imagem)
                imagemAtual = (imagemAtual + 1) % imagens.length;
                mostrarImagem(imagemAtual);
            }
        }

    }

//Imprimir
function imprimirTabelaVisivel() {
    const abaAtiva =
        document.querySelector("div[id][style*='display: block']") ||
        document.querySelector("div.aba-ativa") ||
        document.querySelector("[data-aba-ativa='true']");

    if (!abaAtiva) {
        alert("Nenhuma aba ativa encontrada!");
        return;
    }

    const tabelas = abaAtiva.querySelectorAll("table");
    if (tabelas.length === 0) {
        alert("Nenhuma tabela encontrada na aba ativa!");
        return;
    }

    // ------------ SEPARA TABELAS POR ORIENTAÇÃO ------------
    const grupoPortrait = [];
    const grupoLandscape = [];

    tabelas.forEach(tabela => {
        const orient = tabela.getAttribute("data-orientacao") || "portrait";

        if (orient.toLowerCase() === "landscape") {
            grupoLandscape.push(tabela);
        } else {
            grupoPortrait.push(tabela);
        }
    });

    // imprime cada grupo separadamente
    if (grupoPortrait.length > 0) {
        imprimirGrupo(grupoPortrait, "portrait");
    }
    if (grupoLandscape.length > 0) {
        imprimirGrupo(grupoLandscape, "landscape");
    }

    function imprimirGrupo(listaTabelas, orientacao) {
        const estilos = `
            <style>
                @page {
                    size: A4 ${orientacao};
                    margin: 15mm;
                }
                html {
                    zoom: 0.55;
                }

                body {
                    font-family: Arial, sans-serif;
                    margin: 0;
                    padding: 0;
                }
                .bloco-tabela {
                    page-break-inside: avoid;
                    margin-bottom: 25px;
                }
                h2 {
                    margin: 0 8px 8px 0;
                    font-size: 15px;
                    text-align: center;
                    border: solid black;
                    background: black;
                    color: white;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin: 0;
                }
                th, td {
                    border: 0.5px solid black;
                    padding: 0.5px;
                    text-align: center;
                }
                th {
                    background-color: black;
                    color: white;
                }
            </style>
        `;

        let conteudo = "";
        listaTabelas.forEach((tabela, index) => {
            const titulo = tabela.getAttribute("data-titulo") || `Tabela ${index + 1}`;
            conteudo += `
                <div class="bloco-tabela">
                    <h2>${titulo}</h2>
                    ${tabela.outerHTML}
                </div>
            `;
        });

        const janela = window.open("", "_blank");
        janela.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>GatMan — Impressão</title>
                ${estilos}
            </head>
            <body>${conteudo}</body>
            </html>
        `);
        janela.document.close();

        janela.onload = () => {
            setTimeout(() => janela.print(), 150);
        };
    }
}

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

// Tradutor

function googleTranslateElementInit() {
  new google.translate.TranslateElement(
    {
      pageLanguage: 'pt',
      includedLanguages: 'pt,en,es',
      layout: google.translate.TranslateElement.InlineLayout.SIMPLE
    },
    'google_translate_element'
  );
}

// Toast novidade

const TOASTS = [
    {
    id: "v8-extintores",
    mensagem: `
      <p>Página <strong>Inspeção de extintores de incêndio🧯🧯🧯</strong> adicionada!</p><br>
      <p>Acesse em: <strong>Apontamentos &gt; 100 Fogo - Inspeção de extintores</strong></p>
      <div class="gatman-toast-footer">
            <a href="extintores.php" class="gatman-toast-ok" style= "margin-right: 1rem">Mostre-me</a>
	  </div>
    `
  }
];

function criarToast(id, mensagem) {
  const div = document.createElement("div");
  div.className = "gatman-toast";
  div.innerHTML = `
    <div class="gatman-toast-header">
        <span class="gatman-toast-title" style="margin-left: 1rem;">✨ Novidade! ✨</span>
        <button class="gatman-toast-close" onclick="fecharToast('${id}', this)">✕</button>
    </div>
    <div class="gatman-toast-body">${mensagem}</div>

  `;
  return div;
}

function fecharToast(id, el) {
  const toast = el.closest(".gatman-toast");
  toast.remove();
  localStorage.setItem(`gatman-toast-${id}`, "visto");
}

function mostrarToasts() {
  const container = document.getElementById("gatman-toast-container");
  TOASTS.forEach(t => {
    if (!localStorage.getItem(`gatman-toast-${t.id}`)) {
      container.appendChild(criarToast(t.id, t.mensagem));
    }
  });
}

// mostra todos os toasts ainda não vistos
window.addEventListener("load", () => setTimeout(mostrarToasts, 1500));

/* -----------------------------Galeria/Lightbox------------------------ */
const modal = document.getElementById ("modalGaleria");
let imagens = [];
let indiceAtual = 0;

function criarMiniatura(imagem) {
    if (!imagem) {
        return "Sem anexo";
    }else {
        return` 
        <img src="${imagem}" class="thumb-img">`;
    }
 /*!imagem = não existe imagem*/
}

function abrirImagem(indice) {

    const imagemModal = document.getElementById("imagemGaleria");

    modal.style.display = (modal) ? "block" : "none";
    imagemModal.src = imagens[indice].imagem; //<- Atribuição, similar a document.getElementById("editData").value = json.dados.data; .value = .src;
    indiceAtual = indice;
    imagemModal.style.opacity = 0;

    setTimeout(() => {
        imagemModal.style.opacity = 1;
    }, 280);

    //Miniaturas
    const miniaturas = document.getElementById("miniaturasGaleria");

    miniaturas.innerHTML = imagens.map((img, i)=>{

        return `
            <img
                src="${img.imagem}"
                class="thumb-img ${i==indiceAtual ? "ativa" : ""}"
                onclick="abrirImagem(${i})">
        `;

    }).join("");

    //Seta só aparece quando tem mais de 1 imagem
    if(imagens.length<=1){

        document.getElementById("btnAnterior").style.display="none";

        document.getElementById("btnProximo").style.display="none";

    }else{

        document.getElementById("btnAnterior").style.display="block";

        document.getElementById("btnProximo").style.display="block";

    }

}

function fecharImagem(event) {

    if (event && event.target.id !== "modalGaleria") {
        return;
    }

    modal.style.display = "none";
}
function trocarImagem(direcao) {

    indiceAtual += direcao;

    if (indiceAtual >= imagens.length) {
        indiceAtual = 0;
    }

    if (indiceAtual < 0) {
        indiceAtual = imagens.length - 1;
    }
    abrirImagem(indiceAtual);

    console.log("indice", indiceAtual);

}
/* Esc fecha a página */
document.addEventListener("keydown", function(event){

    if(modal.style.display !== "block") return;

    if(event.key === "Escape"){
        fecharImagem();
    }

});
/* ← → Movimenta galeria */
document.addEventListener("keydown", function(event){

    if(modal.style.display !== "block") return;

    if(event.key === "ArrowRight"){
        trocarImagem(1);
    }

    if(event.key === "ArrowLeft"){
        trocarImagem(-1);
    }

});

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

        document.addEventListener("keydown", e => {

            if (
                e.ctrlKey &&
                e.key.toLowerCase() === "z"
            ) {

                e.preventDefault();

                this.undo();

            }

        });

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
        // TEXTO
        // =================================================

        else {

            editor = document.createElement("input");

            editor.type = "text";

            editor.value = valorOriginal;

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

            if (this.pendingChanges.length === 0) {
                return;
            }


            this.salvarAlteracoes(
                this.pendingChanges
            );


            this.pendingChanges = [];


            console.log(
                "AUTOSAVE SQL ENVIADO"
            );

        }, 1200);

    },


    // =====================================================
    // ENVIAR ALTERAÇÕES PARA O PHP
    // =====================================================

    async salvarAlteracoes(lista) {

        console.log(
            "ENVIANDO PARA PHP:",
            lista
        );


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


            const texto = await resposta.text();


            console.log(
                "RESPOSTA RAW:",
                texto
            );


            const dados = JSON.parse(texto);


            console.log(
                "JSON:",
                dados
            );


            if (!resposta.ok) {

                console.error(
                    "Erro HTTP:",
                    resposta.status
                );

                return;

            }


            if (!dados.sucesso) {

                console.error(
                    "Erro retornado pelo PHP:",
                    dados.mensagem
                );

                return;

            }


            console.log(
                "Alterações salvas com sucesso!"
            );

        } catch (erro) {

            console.error(
                "ERRO AO SALVAR ALTERAÇÕES:",
                erro
            );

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

            valor = formatarDataBR(valor);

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


        options.forEach(opcao => {

            const option = document.createElement("option");

            option.value = opcao;

            option.text = opcao;


            if (opcao === selected) {

                option.selected = true;

            }


            select.appendChild(option);

        });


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
// MOSTRAR SEÇÃO
// =====================================================

function mostrarSecao(secao, configuracao) {

    // Esconde todas as seções
    Object.values(configuracao.secoes).forEach(id => {

        const elemento = document.getElementById(id);

        if (elemento) {
            elemento.style.display = "none";
        }

    });


    // Mostra a seção escolhida
    const idSecao = configuracao.secoes[secao];

    const elementoAtivo = document.getElementById(idSecao);

    if (elementoAtivo) {
        elementoAtivo.style.display = "block";
    }


    // Remove active de todos os botões
    const botoes = document.querySelectorAll(
        configuracao.botoes || ".top-bar button"
    );

    botoes.forEach(btn => {
        btn.classList.remove("active");
    });


    // Descobre qual botão corresponde à seção
    const indice = Object.keys(configuracao.secoes).indexOf(secao);

    if (indice >= 0 && botoes[indice]) {
        botoes[indice].classList.add("active");
    }


    // Executa função específica da seção, se existir
    if (
        configuracao.aoMostrar &&
        typeof configuracao.aoMostrar[secao] === "function"
    ) {

        configuracao.aoMostrar[secao]();

    }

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
            <a href="${config.inicioUrl || "index.php"}" class="breadcrumb-inicio">
                🏠
            </a>
        `;

        if (config.itens && config.itens.length) {

            config.itens.forEach((item, index) => {

                html += `
                    <span class="breadcrumb-separador">›</span>
                `;

                const ultimo = index === config.itens.length - 1;

                if (ultimo || !item.url) {

                    html += `
                        <span class="breadcrumb-atual">
                            ${item.nome}
                        </span>
                    `;

                } else {

                    html += `
                        <a href="${item.url}" class="breadcrumb-link">
                            ${item.nome}
                        </a>
                    `;

                }

            });

        }

        container.innerHTML = html;

    }

};
// =====================================================
// MODAL - MOTOR GENÉRICO
// =====================================================

const modalGatman = {

    elemento: null,

    abrir(config) {

        // Se já existir um modal, remove
        if (this.elemento) {
            this.fechar();
        }

        // Cria o modal
        const modal = document.createElement("div");

        modal.className = "modal-gatman";

        modal.innerHTML = `
            <div class="modal-gatman-conteudo">

                <div class="modal-gatman-header">
                    <h3>${config.titulo || "Novo registro"}</h3>

                    <button
                        type="button"
                        class="modal-gatman-fechar"
                        title="Fechar"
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

        const form = modal.querySelector("#formModalGatman");

        form.addEventListener("submit", e => {

            e.preventDefault();

            const dados = {};

            new FormData(form).forEach((valor, campo) => {

                dados[campo] = valor;

            });

            if (typeof config.salvar === "function") {

                config.salvar(dados);

            }

        });
        // Botão X
        modal
            .querySelector(".modal-gatman-fechar")
            .addEventListener("click", () => {
                this.fechar();
            });

        // Botão Cancelar
        modal
            .querySelector('[data-acao="cancelar"]')
            .addEventListener("click", () => {
                this.fechar();
            });

        // Clicar fora do conteúdo fecha
        modal.addEventListener("click", e => {

            if (e.target === modal) {
                this.fechar();
            }

        });

        // ESC fecha
        document.addEventListener(
            "keydown",
            this.fecharComEsc
        );

    },

    criarCampos(campos) {

        return campos.map(campo => {

            let input = "";

            if (campo.tipo === "textarea") {

                input = `
                    <textarea
                        id="${campo.id}"
                        name="${campo.id}"
                        placeholder="${campo.placeholder || ""}"
                    ></textarea>
                `;

            } else {

                input = `
                    <input
                        type="${campo.tipo || "text"}"
                        id="${campo.id}"
                        name="${campo.id}"
                        placeholder="${campo.placeholder || ""}"
                    >
                `;

            }

            return `
                <div class="campo-form">

                    <label for="${campo.id}">
                        ${campo.label}
                    </label>

                    ${input}

                </div>
            `;

        }).join("");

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
// EXCLUIR DADOS
// =====================================================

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

    init(config) {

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

        if (!this.tabela) {
            console.warn("Seleção: tabela não encontrada.");
            return;
        }

        /*
         * Event delegation:
         * o listener fica na tabela, não nas linhas.
         */

        this.tabela.addEventListener("click", e => {

            const linha = e.target.closest("tbody tr");

            if (!linha || !this.tabela.contains(linha)) {
                return;
            }

            this.alternarSelecao(linha);

        });

        if (this.botaoExcluir) {

            this.botaoExcluir.addEventListener("click", () => {

                if (this.linhasSelecionadas.length === 0) {
                    return;
                }

                const ids = this.linhasSelecionadas.map(
                    linha => linha.dataset.id
                );

                if (typeof config.excluir === "function") {

                    config.excluir(ids);

                }

            });

        }

        if (this.botaoFechar) {

            this.botaoFechar.addEventListener("click", () => {

                this.limparSelecao();

            });

        }

        this.atualizarBarra();

    },

    alternarSelecao(linha) {

        const indice =
            this.linhasSelecionadas.indexOf(linha);

        if (indice !== -1) {

            linha.classList.remove("linha-selecionada");

            this.linhasSelecionadas.splice(
                indice,
                1
            );

        } else {

            linha.classList.add("linha-selecionada");

            this.linhasSelecionadas.push(linha);

        }

        this.atualizarBarra();

    },

    limparSelecao() {

        this.linhasSelecionadas.forEach(linha => {

            linha.classList.remove(
                "linha-selecionada"
            );

        });

        this.linhasSelecionadas = [];

        this.atualizarBarra();

    },

    atualizarBarra() {

        const quantidade =
            this.linhasSelecionadas.length;

        if (this.contador) {

            this.contador.textContent =
                quantidade === 1
                    ? "1 selecionada"
                    : `${quantidade} selecionadas`;

        }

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
// FILTROS
// =====================================================

const filtrosGatman = {

    container: null,
    tabela: null,
    configuracao: [],
    aberto: false,

    iniciar(config) {

        this.container = document.querySelector(
            config.container || "#filtrosGatman"
        );

        this.tabela = config.tabela;
        this.configuracao = config.filtros || [];

        if (!this.container) {

            console.warn(
                "Filtros GatMan: container não encontrado."
            );

            return;
        }

        this.renderizar();

        this.preencherOpcoes();

    },


    renderizar() {

        this.container.innerHTML = "";

        if (this.configuracao.length === 0) {
            return;
        }


        const cabecalho = document.createElement("div");

        cabecalho.className = "filtros-gatman-cabecalho";

        cabecalho.innerHTML = `
            <span class="filtros-gatman-titulo">
                Filtros
            </span>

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

            const campo =
                this.criarFiltro(filtro);

            if (campo) {
                campos.appendChild(campo);
            }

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


        this.container.appendChild(cabecalho);
        this.container.appendChild(campos);
        this.container.appendChild(acoes);


        this.adicionarEventos();

    },


    criarFiltro(filtro) {

        const tipo =
            typeof filtro === "string"
                ? filtro
                : filtro.tipo;


        const campo =
            document.createElement("div");

        campo.className =
            "filtro-gatman";


        switch (tipo) {

            case "mes":

                campo.innerHTML = `
                    <label for="filtroMesGatman">
                        Mês
                    </label>

                    <select id="filtroMesGatman">
                        <option value="">Todos</option>
                        <option value="01">Janeiro</option>
                        <option value="02">Fevereiro</option>
                        <option value="03">Março</option>
                        <option value="04">Abril</option>
                        <option value="05">Maio</option>
                        <option value="06">Junho</option>
                        <option value="07">Julho</option>
                        <option value="08">Agosto</option>
                        <option value="09">Setembro</option>
                        <option value="10">Outubro</option>
                        <option value="11">Novembro</option>
                        <option value="12">Dezembro</option>
                    </select>
                `;

                break;


            case "ano":

                campo.innerHTML = `
                    <label for="filtroAnoGatman">
                        Ano
                    </label>

                    <select id="filtroAnoGatman">
                        <option value="">Todos</option>
                        <option value="2026">2026</option>
                        <option value="2025">2025</option>
                        <option value="2024">2024</option>
                    </select>
                `;

                break;


            case "periodo":

                campo.innerHTML = `
                    <label for="filtroPeriodoGatman">
                        Período
                    </label>

                    <select id="filtroPeriodoGatman">
                        <option value="">Todos</option>
                        <option value="hoje">Hoje</option>
                        <option value="semana">Esta semana</option>
                        <option value="mes">Este mês</option>
                        <option value="3meses">Últimos 3 meses</option>
                    </select>
                `;

                break;


            case "usuario":

                campo.innerHTML = `
                    <label for="filtroUsuarioGatman">
                        Usuário
                    </label>

                    <select id="filtroUsuarioGatman">
                        <option value="">Todos</option>
                    </select>
                `;

                break;


            case "status":

                campo.innerHTML = `
                    <label for="filtroStatusGatman">
                        Status
                    </label>

                    <select id="filtroStatusGatman">
                        <option value="">Todos</option>
                    </select>
                `;

                break;


            case "local":

                campo.innerHTML = `
                    <label for="filtroLocalGatman">
                        Local
                    </label>

                    <select id="filtroLocalGatman">
                        <option value="">Todos</option>
                    </select>
                `;

                break;


            case "setor":

                campo.innerHTML = `
                    <label for="filtroSetorGatman">
                        Setor
                    </label>

                    <select id="filtroSetorGatman">
                        <option value="">Todos</option>
                    </select>
                `;

                break;


            default:

                console.warn(
                    "Filtro GatMan desconhecido:",
                    tipo
                );

                return null;

        }


        return campo;

    },

    preencherOpcoes() {

        if (!this.tabela) {
            return;
        }

        this.configuracao.forEach(filtro => {

            const tipo =
                typeof filtro === "string"
                    ? filtro
                    : filtro.tipo;

            if (tipo !== "usuario") {
                return;
            }

            const coluna =
                typeof filtro === "object"
                    ? filtro.coluna
                    : null;

            if (coluna === null) {
                return;
            }

            const select =
                this.container.querySelector(
                    "#filtroUsuarioGatman"
                );

            if (!select) {
                return;
            }

            const usuarios = new Set();

            this.tabela
                .rows()
                .every(function () {

                    const dados =
                        this.data();

                    const usuario =
                        dados[coluna];

                    if (
                        usuario !== undefined &&
                        usuario !== null &&
                        String(usuario).trim() !== ""
                    ) {

                        usuarios.add(
                            String(usuario).trim()
                        );

                    }

                });

            Array.from(usuarios)
                .sort()
                .forEach(usuario => {

                    const option =
                        document.createElement("option");

                    option.value = usuario;
                    option.textContent = usuario;

                    select.appendChild(option);

                });

        });

    },

    adicionarEventos() {

        const limpar = this.container.querySelector(
            "#limparFiltrosGatman"
        );

        const cancelar = this.container.querySelector(
            "#cancelarFiltrosGatman"
        );

        const aplicar = this.container.querySelector(
            "#aplicarFiltrosGatman"
        );


        if (limpar) {

            limpar.addEventListener("click", () => {

                this.limpar();

            });

        }


        if (cancelar) {

            cancelar.addEventListener("click", () => {

                this.fechar();

            });

        }


        if (aplicar) {

            aplicar.addEventListener("click", () => {

                this.aplicar();

            });

        }

    },


    abrir() {

        if (!this.container) {
            return;
        }

        this.container.classList.add(
            "visivel"
        );

        this.aberto = true;

    },


    fechar() {

        if (!this.container) {
            return;
        }

        this.container.classList.remove(
            "visivel"
        );

        this.aberto = false;

    },


    alternar() {

        if (this.aberto) {

            this.fechar();

        } else {

            this.abrir();

        }

    },


    limpar() {

        if (!this.container) {
            return;
        }

        this.container
            .querySelectorAll("select, input")
            .forEach(campo => {
                campo.value = "";
            });

        this.aplicar();

    },


    aplicar() {

        if (!this.tabela) {
            return;
        }


        const valores =
            this.obterValores();


        console.log(
            "Filtros GatMan:",
            valores
        );


        /* =====================================================
        LOCALIZA A CONFIGURAÇÃO DO FILTRO DE PERÍODO
        ===================================================== */

        const filtroPeriodo =
            this.configuracao.find(filtro => {

                if (typeof filtro === "string") {
                    return filtro === "periodo";
                }

                return filtro.tipo === "periodo";

            });


        /* =====================================================
        COLUNA DA DATA
        ===================================================== */

        const colunaData =
            filtroPeriodo &&
            typeof filtroPeriodo === "object"
                ? filtroPeriodo.coluna
                : 0;


        /* =====================================================
        VALOR SELECIONADO
        ===================================================== */

        const periodo =
            valores.filtroPeriodoGatman || "";


        /* =====================================================
        APLICA O FILTRO AO DATATABLES
        ===================================================== */

        this.tabela.search.fixed(
            "filtroPeriodo",
            function (searchString, rowData) {

                /* ---------------------------------------------
                SEM FILTRO
                --------------------------------------------- */

                if (!periodo) {
                    return true;
                }


                /* ---------------------------------------------
                DATA DA LINHA
                --------------------------------------------- */

                const dataTexto =
                    rowData[colunaData];


                if (!dataTexto) {
                    return false;
                }


                /* ---------------------------------------------
                CONVERTE A DATA
                --------------------------------------------- */

                const partes =
                    String(dataTexto).trim().split("/");

                if (partes.length !== 3) {
                    return false;
                }

                const dia =
                    Number(partes[0]);

                const mes =
                    Number(partes[1]) - 1;

                const ano =
                    Number(partes[2]);

                const dataLinha =
                    new Date(
                        ano,
                        mes,
                        dia
                    );


                dataLinha.setHours(
                    0,
                    0,
                    0,
                    0
                );


                /* ---------------------------------------------
                DATA DE HOJE
                --------------------------------------------- */

                const hoje =
                    new Date();


                hoje.setHours(
                    0,
                    0,
                    0,
                    0
                );


                /* ---------------------------------------------
                HOJE
                --------------------------------------------- */

                if (periodo === "hoje") {

                    return (
                        dataLinha.getTime() ===
                        hoje.getTime()
                    );

                }


                /* ---------------------------------------------
                ESTA SEMANA
                --------------------------------------------- */

                if (periodo === "semana") {

                    const inicioSemana =
                        new Date(hoje);


                    const diaSemana =
                        inicioSemana.getDay();


                    const diferenca =
                        diaSemana === 0
                            ? 6
                            : diaSemana - 1;


                    inicioSemana.setDate(
                        inicioSemana.getDate() -
                        diferenca
                    );


                    inicioSemana.setHours(
                        0,
                        0,
                        0,
                        0
                    );


                    return (
                        dataLinha >= inicioSemana &&
                        dataLinha <= hoje
                    );

                }


                /* ---------------------------------------------
                ESTE MÊS
                --------------------------------------------- */

                if (periodo === "mes") {

                    return (
                        dataLinha.getMonth() ===
                        hoje.getMonth()

                        &&

                        dataLinha.getFullYear() ===
                        hoje.getFullYear()
                    );

                }


                /* ---------------------------------------------
                ÚLTIMOS 3 MESES
                --------------------------------------------- */

                if (periodo === "3meses") {

                    const inicio =
                        new Date(hoje);


                    inicio.setMonth(
                        inicio.getMonth() - 3
                    );


                    inicio.setHours(
                        0,
                        0,
                        0,
                        0
                    );


                    return (
                        dataLinha >= inicio &&
                        dataLinha <= hoje
                    );

                }


                return true;

            }
        );

        const filtroUsuario =
            this.configuracao.find(filtro => {

                if (typeof filtro === "string") {
                    return filtro === "usuario";
                }

                return filtro.tipo === "usuario";

            });

        const colunaUsuario =
            filtroUsuario &&
            typeof filtroUsuario === "object"
                ? filtroUsuario.coluna
                : null;

        const usuarioSelecionado =
            valores.filtroUsuarioGatman || "";

        this.tabela.search.fixed(
            "filtroUsuario",
            function (searchString, rowData) {

                if (!usuarioSelecionado) {
                    return true;
                }

                const usuarioLinha =
                    rowData[colunaUsuario];

                return (
                    String(usuarioLinha).trim() ===
                    usuarioSelecionado
                );

            }
        );
        /* =====================================================
        REDESENHA A TABELA
        ===================================================== */

        this.tabela.draw();


        this.fechar();

    },

    obterValores() {

        const valores = {};

        if (!this.container) {
            return valores;
        }


        this.container
            .querySelectorAll("select, input")
            .forEach(campo => {

                valores[campo.id] = campo.value;

            });


        return valores;

    }

};