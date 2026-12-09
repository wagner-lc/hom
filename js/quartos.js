
//Constantes com itens e nomes 
    const tiposCondicoesGeraisAutomaticas = {
        quarto: ['porta', 'parede', 'janelas', 'piso', 'teto'],
        casa_banho: ['porta', 'paredes', 'janela', 'piso', 'teto']
    };

    const itensQuartos = [
        
		{ local: 'quarto', item_type: 'reforma', subitem: 'reforma' },
        { local: 'quarto', item_type: 'porta', subitem: 'condicoes' },
        { local: 'quarto', item_type: 'porta', subitem: 'guarnicoes' },
        { local: 'quarto', item_type: 'porta', subitem: 'dobradicas' },
        { local: 'quarto', item_type: 'porta', subitem: 'fechadura' },
        { local: 'quarto', item_type: 'porta', subitem: 'macanetas' },
        { local: 'quarto', item_type: 'porta', subitem: 'pilhas' },

        { local: 'quarto', item_type: 'parede', subitem: 'condicoes' },
        { local: 'quarto', item_type: 'parede', subitem: 'interruptores' },
        { local: 'quarto', item_type: 'parede', subitem: 'cabides' },
        { local: 'quarto', item_type: 'parede', subitem: 'espelho' },
        { local: 'quarto', item_type: 'parede', subitem: 'ar_condicionado' },
        { local: 'quarto', item_type: 'parede', subitem: 'grelha' },
        { local: 'quarto', item_type: 'parede', subitem: 'tampas' },
        { local: 'quarto', item_type: 'parede', subitem: 'varao_cortinas' },
        { local: 'quarto', item_type: 'parede', subitem: 'tomadas' },
        { local: 'quarto', item_type: 'parede', subitem: 'quadro_luz' },

        { local: 'quarto', item_type: 'janelas', subitem: 'condicoes' },
        { local: 'quarto', item_type: 'janelas', subitem: 'travas' },
        { local: 'quarto', item_type: 'janelas', subitem: 'vedacao' },
        { local: 'quarto', item_type: 'janelas', subitem: 'varanda' },
        { local: 'quarto', item_type: 'janelas', subitem: 'corrimao_verde' },

        { local: 'quarto', item_type: 'luzes', subitem: 'foto_luz' },
        { local: 'quarto', item_type: 'luzes', subitem: 'topo' },
        { local: 'quarto', item_type: 'luzes', subitem: 'leitura' },
        { local: 'quarto', item_type: 'luzes', subitem: 'noturna' },
        { local: 'quarto', item_type: 'luzes', subitem: 'mesa' },
        { local: 'quarto', item_type: 'luzes', subitem: 'verde' },

        { local: 'quarto', item_type: 'piso', subitem: 'condicoes' },
        { local: 'quarto', item_type: 'piso', subitem: 'carpete' },
        { local: 'quarto', item_type: 'piso', subitem: 'rodape' },
        { local: 'quarto', item_type: 'piso', subitem: 'stopper' },

        { local: 'quarto', item_type: 'teto', subitem: 'condicoes' },
        { local: 'quarto', item_type: 'teto', subitem: 'sensor_incendio' },

        { local: 'quarto', item_type: 'moveis', subitem: 'condicoes' },
        { local: 'quarto', item_type: 'moveis', subitem: 'cabides' },
        { local: 'quarto', item_type: 'moveis', subitem: 'cofre' },
        { local: 'quarto', item_type: 'moveis', subitem: 'tv' },
        { local: 'quarto', item_type: 'moveis', subitem: 'controle' },
        { local: 'quarto', item_type: 'moveis', subitem: 'pilhas' },
        { local: 'quarto', item_type: 'moveis', subitem: 'telefone' },
        { local: 'quarto', item_type: 'moveis', subitem: 'cama' },
        { local: 'quarto', item_type: 'moveis', subitem: 'colchao' }
        ];

    const itensCasaBanho = [
        { local: 'casa_banho', item_type: 'porta', subitem: 'condicoes' },
        { local: 'casa_banho', item_type: 'porta', subitem: 'guarnicoes' },
        { local: 'casa_banho', item_type: 'porta', subitem: 'dobradicas' },
        { local: 'casa_banho', item_type: 'porta', subitem: 'fechadura' },
        { local: 'casa_banho', item_type: 'porta', subitem: 'macanetas' },

        { local: 'casa_banho', item_type: 'paredes', subitem: 'condicoes' },
        { local: 'casa_banho', item_type: 'paredes', subitem: 'sanita' },
        { local: 'casa_banho', item_type: 'paredes', subitem: 'piacaba' },
        { local: 'casa_banho', item_type: 'paredes', subitem: 'autoclismo' },
        { local: 'casa_banho', item_type: 'paredes', subitem: 'valvulas' },
        { local: 'casa_banho', item_type: 'paredes', subitem: 'suporte_toalhas' },
        { local: 'casa_banho', item_type: 'paredes', subitem: 'suporte_papel' },
        { local: 'casa_banho', item_type: 'paredes', subitem: 'secador' },
        { local: 'casa_banho', item_type: 'paredes', subitem: 'cabide' },

        { local: 'casa_banho', item_type: 'janela', subitem: 'condicoes' },
        { local: 'casa_banho', item_type: 'janela', subitem: 'travas' },
        { local: 'casa_banho', item_type: 'janela', subitem: 'vedacao' },
        { local: 'casa_banho', item_type: 'janela', subitem: 'varanda' },
        { local: 'casa_banho', item_type: 'janela', subitem: 'corrimao_verde' },
        { local: 'casa_banho', item_type: 'janela', subitem: 'persiana' },

        { local: 'casa_banho', item_type: 'lavatorio', subitem: 'condicoes' },
        { local: 'casa_banho', item_type: 'lavatorio', subitem: 'torneira' },
        { local: 'casa_banho', item_type: 'lavatorio', subitem: 'redutor_pressao' },
        { local: 'casa_banho', item_type: 'lavatorio', subitem: 'ralo' },
        { local: 'casa_banho', item_type: 'lavatorio', subitem: 'sifao' },
        { local: 'casa_banho', item_type: 'lavatorio', subitem: 'valvulas' },
        { local: 'casa_banho', item_type: 'lavatorio', subitem: 'movel' },
        { local: 'casa_banho', item_type: 'lavatorio', subitem: 'suporte_creme' },
        { local: 'casa_banho', item_type: 'lavatorio', subitem: 'espelho' },
        { local: 'casa_banho', item_type: 'lavatorio', subitem: 'suporte_papel_mao' },

        { local: 'casa_banho', item_type: 'banho', subitem: 'condicoes' },
        { local: 'casa_banho', item_type: 'banho', subitem: 'chuveiro' },
        { local: 'casa_banho', item_type: 'banho', subitem: 'suporte_ducha' },
        { local: 'casa_banho', item_type: 'banho', subitem: 'redutor_pressao' },
        { local: 'casa_banho', item_type: 'banho', subitem: 'mangueira' },
        { local: 'casa_banho', item_type: 'banho', subitem: 'registro' },
        { local: 'casa_banho', item_type: 'banho', subitem: 'cortina' },
        { local: 'casa_banho', item_type: 'banho', subitem: 'suporte_gel_banho' },

        { local: 'casa_banho', item_type: 'luzes', subitem: 'condicoes' },
        { local: 'casa_banho', item_type: 'luzes', subitem: 'noturna' },
        { local: 'casa_banho', item_type: 'luzes', subitem: 'lavatorio' },
        { local: 'casa_banho', item_type: 'luzes', subitem: 'banho' },

        { local: 'casa_banho', item_type: 'piso', subitem: 'condicoes' },
        { local: 'casa_banho', item_type: 'piso', subitem: 'rejunte' },
        { local: 'casa_banho', item_type: 'piso', subitem: 'ralo_chuveiro' },
        { local: 'casa_banho', item_type: 'piso', subitem: 'tampa_odor' },
        { local: 'casa_banho', item_type: 'piso', subitem: 'tampa' },

        { local: 'casa_banho', item_type: 'teto', subitem: 'condicoes' },
        { local: 'casa_banho', item_type: 'teto', subitem: 'alcapoes' },
        { local: 'casa_banho', item_type: 'teto', subitem: 'exaustores' }
        ];

    const nomesFormatados = {
        local : {
        quarto: 'Quarto',
        casa_banho: 'Casa de Banho',
        null: ''
        },

        item : {
        reforma: "Reforma e Pintura",
        porta:"Porta",
        parede:"Paredes",
        janela:"Janela",
        piso:"Piso",
        teto: "Teto",
        moveis: "Móveis",
        paredes: "Paredes",
        janelas:"Janelas",
        lavatorio: "Lavatório",
        banho:  "Banho",
        luzes: "Luzes"
        }
        };
    const nomesBonitos = {
        quarto: {
            reforma: {
            	reforma: " "
	        },
            porta: {
                "" : "Porta",
                condicoes: "Condições Gerais",
                guarnicoes: "Guarnições",
                dobradicas: "Dobradiças",
                fechadura: "Fechadura",
                macanetas: "Maçanetas",
                pilhas: "Pilhas (AA)"
            },
            parede: {
                "": "Paredes",
                condicoes: "Condições Gerais",
                interruptores: "Interruptores",
                cabides: "Cabides",
                espelho: "Espelho",
                ar_condicionado: "Ar Condicionado",
                grelha: "Grelha do Ar Condicionado / Filtro HVAC",
                tampas: "Tampas",
                varao_cortinas: "Varão e Cortinas",
                tomadas: "Tomadas",
                quadro_luz: "Quadro de Energia"
            },
            janelas: {
                "": "Janela",
                condicoes: "Condições Gerais",
                travas: "Travas",
                vedacao: "Vedação / Silicone",
                varanda: "Varanda",
                corrimao_verde: "Corrimão Verde"
            },
            luzes: {
                "": "Luzes",
                condicoes: "Condições Gerais",
                topo: "Topo",
                foto_Luz: "Foto",
                leitura: "Leitura",
                noturna: "Noturna",
                mesa: "Mesa",
                verde: "Verde"
            },
            piso: {
                "": "Piso",
                condicoes: "Condições Gerais",
                carpete: "Carpete",
                rodape: "Rodapé",
                stopper: "Stopper"
            },
            teto: {
                "": "Teto",
                condicoes: "Condições Gerais",
                sensor_incendio: "Sensor de Incêndio"
            },
            moveis: {
                "": "Móveis",
                condicoes: "Condições Gerais",
                cabides: "Cabides",
                cofre: "Cofre",
                tv: "TV",
                telefone: "Telefone",
                cama: "Cama",
                controle: "Controle Remoto"
            },
        },
        casa_banho: {
            porta: {
            "": "Porta",
            condicoes: "Condições Gerais",
            guarnicoes: "Guarnições",
            dobradicas: "Dobradiças",
            fechadura: "Fechadura",
            macanetas: "Maçanetas"
            },
            paredes: {
            "": "Paredes",
            condicoes: "Condições Gerais",
            sanita: "Sanita",
            piacaba: "Piaçaba",
            autoclismo: "Autoclismo",
            valvulas: "Válvulas",
            suporte_toalhas: "Suporte de Toalhas",
            suporte_papel: "Suporte de Papel Higiênico",
            secador: "Secador de Cabelo",
            cabide: "Cabide"
            },
            janela: {
            "": "Janela",
            condicoes: "Condições Gerais",
            travas: "Travas",
            vedacao: "Vedação / Silicone",
            varanda: "Varanda",
            corrimao_verde: "Corrimão Verde",
            persiana: "Persiana"
            },
            lavatorio: {
            "": "Lavatório",
            condicoes: "Condições Gerais",
            torneira: "Torneira",
            redutor_pressao: "Redutor de Pressão",
            ralo: "Ralo",
            sifao: "Sifão",
            valvulas: "Válvulas",
            movel: "Móvel",
            suporte_creme: "Suporte de Creme",
            espelho: "Espelho",
            suporte_papel_mao: "Suporte de Papel de Mão"
            },
            banho: {
            "": "Banho",
            chuveiro: "Chuveiro",
            suporte_ducha: "Suporte de Ducha",
            redutor_pressao: "Redutor de Pressão",
            mangueira: "Mangueira",
            registro: "Registro",
            cortina: "Cortina",
            suporte_gel_banho: "Suporte de Gel de Banho"
            },
            luzes: {
            "": "Luzes",
            condicoes: "Condições Gerais",
            noturna: "Noturna",
            lavatorio: "Lavatório",
            banho: "Banho"
            },
            piso: {
            "": "Piso",
            condicoes: "Condições Gerais",
            rejunte: "Rejunte",
            ralo_chuveiro: "Ralo do chuveiro",
            tampa_odor: "Tampa anti-odor do ralo",
            tampa: "Tampa"
            },
            teto: {
            "": "Teto",
            alcapoes: "Alçapões",
            condicoes: "Condições Gerais",
            exaustores: "Exaustores"
            }
        }
        };
    const locais = {

        "1º Andar": [
            ["101", "101"], ["102", "102"], ["103", "103"], ["104", "104"], ["105", "105"],
            ["113", "113 - Gat 2"], ["114", "114 - Gat 2"], ["115", "115 - Gat 2"],
            ["116", "116 - Gat 2"], ["117", "117 - Gat 2"]
        ],
        "2º Andar": [
            ["201", "201"], ["202", "202"], ["203", "203"], ["204", "204"],
            ["205", "205"], ["206", "206"], ["207", "207"], ["208", "208"],
            ["209", "209"], ["210", "210"], ["211", "211"], ["212", "212"],
            ["213", "213 - Gat 2"], ["214", "214 - Gat 2"], ["215", "215 - Gat 2"],
            ["216", "216 - Gat 2"], ["217", "217 - Gat 2"]
        ],
        "3º Andar": [
            ["301", "301"], ["302", "302"], ["303", "303"], ["304", "304"],
            ["305", "305"], ["306", "306"], ["307", "307"], ["308", "308"],
            ["309", "309"], ["310", "310"], ["311", "311"], ["312", "312"]
        ],
        "4º Andar": [
            ["401", "401"], ["402", "402"], ["403", "403"], ["404", "404"],
            ["405", "405"], ["406", "406"], ["407", "407"], ["408", "408"],
            ["409", "409"], ["410", "410"], ["411", "411"], ["412", "412"]
        ],
        "5º Andar": [
            ["501", "501"], ["502", "502"], ["503", "503"], ["504", "504"],
            ["505", "505"], ["506", "506"], ["507", "507"], ["508", "508"],
            ["509", "509"], ["510", "510"], ["511", "511"], ["512", "512"]
        ],
        "6º Andar": [
            ["601", "601"], ["602", "602"], ["603", "603"], ["604", "604"],
            ["605", "605"], ["606", "606"], ["607", "607"], ["608", "608"]
                ]
        };
    const mapa = {
        'novo': 'Novo',
        'bom': 'Bom',
        'ruim': 'Ruim',
        'manutencao': 'Atenção necessária',
        'n/a': 'N/A'

    };

    function normalizarStatusQuarto(status) {
        const chave = String(status ?? '')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .trim();
        if (!chave || ['n/a', 'na', '-', '—'].includes(chave)) return 'n/a';
        if (chave.includes('manutencao') || chave.includes('atencao')) return 'manutencao';
        if (chave === 'novo') return 'novo';
        if (chave === 'bom') return 'bom';
        if (chave === 'ruim') return 'ruim';
        return 'n/a';
    }

    function normalizarIdentificadorQuarto(valor) {
        return String(valor ?? '')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .trim()
            .replace(/[\s-]+/g, '_')
            .replace(/_+/g, '_');
    }

// Status é a home; a visualização de quarto é aberta por quartos.php?quarto=ID.
    function mostrarSecao(secao) {
        const mostrarQuarto = secao === 'formExibicao';
        const telaStatus = document.getElementById('listaStatus');
        const telaQuarto = document.getElementById('formExibicao');
        if (telaStatus) telaStatus.style.display = mostrarQuarto ? 'none' : 'block';
        if (telaQuarto) telaQuarto.style.display = mostrarQuarto ? 'block' : 'none';
    }

//Lista de status + gráficos
    (() => {
        const API_URL = "php/listar_quartos.php";

        let root = document.getElementById("listaStatus");
        if (!root) {
            root = document.createElement("div");
            root.id = "listaStatus";
            document.body.appendChild(root);
        }
        root.style.display = getQuartoIdFromURL() ? "none" : "block";
        root.classList.add("secao-consulta");
        root.innerHTML = `
            <div class="consulta-wrap quartos-status-home">
                <div class="quartos-status-graficos">
                    <div class="quartos-status-grafico"><h3><i class="fa-solid fa-chart-pie"></i> Distribuição</h3><canvas id="graficoPizza"></canvas></div>
                    <div class="quartos-status-grafico"><h3><i class="fa-solid fa-chart-column"></i> Quantidade por status</h3><canvas id="graficoBarra"></canvas></div>
                </div>
                <div id="lsResumo" class="quartos-status-legenda" aria-label="Quantidade de locais por status"></div>
                <section class="card-conteudo quartos-status-tabela">
                    <div class="barra-tabela">
                <div class="busca-tabela"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><input type="search" id="buscaStatusQuartos" placeholder="Pesquisar locais..." aria-label="Pesquisar status dos locais"></div>
                        <div class="acoes-tabela" id="acoesStatusQuartos"></div>
                    </div>
                    <div id="filtrosStatusQuartos" class="filtros-gatman"></div>
                    <div class="tabela-container">
                        <table id="lsTabela" class="tabela-gatman" data-titulo="Status dos locais">
                            <thead><tr><th>Local</th><th>Item</th><th>Data da última manutenção</th><th>Status</th></tr></thead>
                            <tbody id="lsTbody"></tbody>
                        </table>
                    </div>
                </section>
            </div>`;

        const els = {
            tbody: document.getElementById("lsTbody"),
            resumo: document.getElementById("lsResumo"),
            graficoPizza: document.getElementById("graficoPizza"),
            graficoBarra: document.getElementById("graficoBarra")
        };
        const mapaStatus = { novo: 'Novo', bom: 'Bom', ruim: 'Ruim', manutencao: 'Atenção necessária', 'n/a': 'N/A' };
        const normalizarStatus = valor => mapaStatus[normalizarStatusQuarto(valor)] || 'N/A';
        const escapar = valor => String(valor ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
        const dataBR = valor => {
            if (!valor) return '—';
            const partes = String(valor).slice(0, 10).split(/[-/]/);
            if (partes.length !== 3) return escapar(valor);
            return partes[0].length === 4 ? `${partes[2]}/${partes[1]}/${partes[0]}` : `${partes[0]}/${partes[1]}/${partes[2]}`;
        };
        const labelItem = d => {
            if (d.local_nome) return d.item_type === 'ambiente' ? 'Ambiente geral' : d.local_nome;
            const local = nomesFormatados?.local?.[d.local] || d.local || '';
            const tipo = nomesBonitos?.[d.local]?.[d.item_type]?.[''] || nomesFormatados?.item?.[d.item_type] || d.item_type || '';
            const subitem = nomesBonitos?.[d.local]?.[d.item_type]?.[d.subitem] || nomesBonitos?.[d.local]?.[d.item_type]?.[normalizarIdentificadorQuarto(d.subitem)] || d.subitem || '';
            return [local, tipo, subitem].filter(Boolean).join(' - ');
        };
        const cores = { 'Novo': '#3498db', 'Bom': '#2ecc71', 'Ruim': '#f1c40f', 'Atenção necessária': '#dc3545', 'N/A': '#9e9e9e' };
        const pill = status => `<span class="quartos-status-pill" style="--status-cor:${cores[status] || cores['N/A']}">${escapar(status)}</span>`;
        const contar = linhas => {
            const contagem = Object.fromEntries(Object.keys(cores).map(status => [status, 0]));
            linhas.forEach(linha => {
                const texto = linha.querySelector('td:nth-child(4)')?.textContent.trim() || 'N/A';
                if (contagem[texto] !== undefined) contagem[texto]++;
            });
            els.resumo.innerHTML = Object.keys(cores).map(status => `
                <div class="quartos-status-legenda-item"><span class="quartos-status-legenda-cor" style="--status-cor:${cores[status]}"></span><strong>${status}</strong><b>${contagem[status]}</b></div>`).join('');
            const labels = Object.keys(contagem), valores = Object.values(contagem), fundos = labels.map(status => cores[status]);
            if (window.Chart && els.graficoPizza) {
                window._quartosGraficoPizza?.destroy();
                window._quartosGraficoPizza = new Chart(els.graficoPizza, { type: 'doughnut', data: { labels, datasets: [{ data: valores, backgroundColor: fundos, borderWidth: 0 }] }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' }, datalabels: { color: '#222', font: { weight: 'bold' }, formatter: value => value || '' } } }, plugins: window.ChartDataLabels ? [ChartDataLabels] : [] });
                window._quartosGraficoBarra?.destroy();
                window._quartosGraficoBarra = new Chart(els.graficoBarra, { type: 'bar', data: { labels, datasets: [{ label: 'Quantidade', data: valores, backgroundColor: fundos, borderRadius: 5 }] }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { precision: 0 } } } } });
            }
        };

        function inicializarTabelaStatus(dados) {
            els.tbody.innerHTML = dados.map(d => `<tr><td><a class="quartos-status-link-local" href="quartos.php?quarto=${encodeURIComponent(d.quarto_id)}">${escapar(d.local_nome || d.quarto_id)}</a></td><td>${escapar(labelItem(d))}</td><td data-filtro-data="${escapar(d.data_manutencao || '')}">${dataBR(d.data_manutencao)}</td><td>${pill(d.status)}</td></tr>`).join('');
            const tabela = tabelaGatman.iniciar({
                tabela: '#lsTabela', barraBotoes: '#acoesStatusQuartos', busca: '#buscaStatusQuartos',
                titulo: 'Status dos locais', orientacao: 'landscape',
                filtros: { container: '#filtrosStatusQuartos', colunas: { local: 0, intervalo: 2, status: 3 } }
            });
            const selectLocal = document.getElementById('filtroLocalGatman');
            const labelLocal = selectLocal?.previousElementSibling;
            if (labelLocal) labelLocal.textContent = 'Local';
            const campos = document.querySelector('#filtrosStatusQuartos .filtros-gatman-campos');
            if (campos) {
                const campoItem = document.createElement('div');
                campoItem.className = 'filtro-gatman';
                campoItem.innerHTML = '<label for="filtroItemStatusQuartos">Item</label><select id="filtroItemStatusQuartos"><option value="">Todos</option></select>';
                const opcoes = new Map();
                dados.forEach(d => opcoes.set(labelItem(d), labelItem(d)));
                [...opcoes.keys()].sort((a, b) => a.localeCompare(b, 'pt-BR')).forEach(item => campoItem.querySelector('select').add(new Option(item, item)));
                campos.insertBefore(campoItem, campos.children[1] || null);
                campoItem.querySelector('select').addEventListener('change', () => {
                    const valor = campoItem.querySelector('select').value;
                    const regex = valor.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                    tabela.column(1).search(valor ? `^${regex}$` : '', true, false).draw();
                });
                document.getElementById('limparFiltrosGatman')?.addEventListener('click', () => {
                    campoItem.querySelector('select').value = '';
                    tabela.column(1).search('');
                    tabela.draw();
                });
            }
            document.querySelectorAll('#filtrosStatusQuartos .filtro-intervalo-gatman input[type="date"]').forEach(input => {
                input.lang = 'pt-BR';
                input.classList.add('quartos-filtro-data');
            });
            tabela.on('draw', () => contar(tabela.rows({ search: 'applied' }).nodes().toArray()));
            contar(tabela.rows({ search: 'applied' }).nodes().toArray());
        }

        fetch(API_URL)
            .then(resposta => resposta.json())
            .then(json => {
                if (!json.success) throw new Error(json.message || 'Falha ao carregar');
                const dados = adicionarStatusAutomaticoCondicoes(json.dados || []).map(d => ({ ...d, status: normalizarStatus(d.status) }));
                inicializarTabelaStatus(dados);
            })
            .catch(erro => {
                console.error('Erro ao carregar lista de status:', erro);
                els.tbody.innerHTML = `<tr><td colspan="4">Não foi possível carregar os status dos quartos.</td></tr>`;
            });
    })();

//Edição de status

    // ----------------------
    // Variáveis de estado
    // ----------------------
    let statusSelecionado = null;
    let alteracoes = {}; // { quartoId: { local, item_type, subitem, status } }

    // ----------------------
    // Funções auxiliares
    // ----------------------

    // Carregar subitens no <select>
    function popularSubitens(selectSubitem) {
    selectSubitem.innerHTML = '<option value="">Selecione um subitem</option>';

    const todosItens = [...itensQuartos, ...itensCasaBanho].filter(item =>
        !(normalizarIdentificadorQuarto(item.subitem) === 'condicoes' && tiposCondicoesGeraisAutomaticas[item.local]?.includes(item.item_type))
    );

    todosItens.forEach(item => {
        const { local, item_type, subitem } = item;

        const localNome = nomesFormatados.local[local] || local;
        const itemNome = (nomesBonitos[local]?.[item_type]?.[""]) || item_type;
        const subitemNome = (nomesBonitos[local]?.[item_type]?.[subitem]) || subitem || "";

        const texto = subitemNome
        ? `${localNome} - ${itemNome} - ${subitemNome}`
        : `${localNome} - ${itemNome}`;

        const valor = `${local}|${item_type}|${subitem || ""}`;

        //const valor = `${local}|${item_type}|${subitem}`;

        const option = document.createElement("option");
        option.value = valor;
        option.textContent = texto;
        selectSubitem.appendChild(option);
    });
    }

    // Mapeia cor de cada status
    function getCor(status) {
    switch (status) {
        case "novo": return "#2196f3";
        case "bom": return "#4caf50";
        case "ruim": return "#ffeb3b";
        case "manutencao":
        case "atenção necessária":
            return "#e61515";

        default: return "#ccc";
    }
    }

    // ----------------------
    // Inicialização
    // ----------------------
    document.addEventListener("DOMContentLoaded", () => {
    const abrirModal = modal => { if (modal) { modal.hidden = false; modal.setAttribute('aria-hidden', 'false'); document.body.classList.add('modal-gatman-aberto'); } };
    const fecharModal = modal => { if (modal) { modal.hidden = true; modal.setAttribute('aria-hidden', 'true'); document.body.classList.remove('modal-gatman-aberto'); } };

    const modalEdicaoGrupo = document.getElementById('modalEdicaoGrupo');
    document.getElementById('btnAbrirEdicaoGrupo')?.addEventListener('click', () => abrirModal(modalEdicaoGrupo));
    modalEdicaoGrupo?.querySelector('[data-fechar-edicao-grupo]')?.addEventListener('click', () => fecharModal(modalEdicaoGrupo));
    modalEdicaoGrupo?.addEventListener('click', evento => { if (evento.target === modalEdicaoGrupo) fecharModal(modalEdicaoGrupo); });
    document.addEventListener('keydown', evento => {
        if (evento.key === 'Escape') fecharModal(modalEdicaoGrupo);
    });

    const selectSubitem = document.getElementById("selectSubitem");
    if (!selectSubitem) return;
    popularSubitens(selectSubitem);

        const container = document.getElementById("edicaoStatus");

        for (const [andar, quartosAndar] of Object.entries(locais)) {
            const secao = document.createElement('section');
            secao.className = 'quartos-edicao-andar';
            secao.innerHTML = `<h3>${andar}</h3>`;
            quartosAndar.forEach(([id, nome]) => {
                const botao = document.createElement('button');
                botao.type = 'button';
                botao.textContent = nome;
                botao.className = 'quarto';
                botao.dataset.id = id;
                secao.appendChild(botao);
            });
            container.appendChild(secao);
        }

        const coresStatusGrupo = { novo: '#3498db', bom: '#2ecc71', ruim: '#f1c40f' };
        const atualizarBotaoQuarto = botao => {
            const alteracao = alteracoes[botao.dataset.id];
            botao.classList.toggle('selecionado', Boolean(alteracao));
            botao.style.setProperty('--quarto-status-selecionado', coresStatusGrupo[alteracao?.status] || 'transparent');
            botao.setAttribute('aria-pressed', alteracao ? 'true' : 'false');
        };
        const dadosItemAtual = () => {
            const valor = selectSubitem.value;
            if (!valor) return null;
            const [local, item_type, subitem] = valor.split('|');
            return { local, item_type, subitem };
        };
        const atualizarSelecoesPendentes = () => {
            document.querySelectorAll('.quarto').forEach(atualizarBotaoQuarto);
        };
        document.querySelectorAll('.btn-status').forEach(botao => {
            botao.addEventListener('click', () => {
                statusSelecionado = botao.dataset.status;
                document.querySelectorAll('.btn-status').forEach(item => item.classList.toggle('selecionado', item === botao));
                Object.values(alteracoes).forEach(alteracao => { alteracao.status = statusSelecionado; });
                atualizarSelecoesPendentes();
            });
        });
        selectSubitem.addEventListener('change', () => {
            const itemAtual = dadosItemAtual();
            if (itemAtual) Object.values(alteracoes).forEach(alteracao => Object.assign(alteracao, itemAtual));
            atualizarSelecoesPendentes();
        });

        document.querySelectorAll('.quarto').forEach(botao => {
            botao.addEventListener('click', () => {
                if (!statusSelecionado) return mostrarMensagem('Selecione um status primeiro.', 'error');
                const itemAtual = dadosItemAtual();
                if (!itemAtual) return mostrarMensagem('Escolha o item que deseja atualizar.', 'error');
                const idQuarto = botao.dataset.id;
                const anterior = alteracoes[idQuarto];
                const mesmaAlteracao = anterior && anterior.local === itemAtual.local && anterior.item_type === itemAtual.item_type && anterior.subitem === itemAtual.subitem && anterior.status === statusSelecionado;
                if (mesmaAlteracao) delete alteracoes[idQuarto];
                else alteracoes[idQuarto] = { ...itemAtual, status: statusSelecionado };
                atualizarBotaoQuarto(botao);
            });
        });

        const btnSelectAll = document.createElement('button');
        btnSelectAll.type = 'button';
        btnSelectAll.className = 'quartos-selecionar-todos';
        btnSelectAll.innerHTML = '<i class="fa-solid fa-check-double" aria-hidden="true"></i> Selecionar todos';
        container.prepend(btnSelectAll);
        btnSelectAll.addEventListener('click', () => {
            if (!statusSelecionado) return mostrarMensagem('Selecione um status primeiro.', 'error');
            const itemAtual = dadosItemAtual();
            if (!itemAtual) return mostrarMensagem('Escolha o item que deseja atualizar.', 'error');
            const botoes = [...container.querySelectorAll('.quarto')];
            const todosMarcados = botoes.every(botao => {
                const item = alteracoes[botao.dataset.id];
                return item && item.local === itemAtual.local && item.item_type === itemAtual.item_type && item.subitem === itemAtual.subitem && item.status === statusSelecionado;
            });
            botoes.forEach(botao => {
                const id = botao.dataset.id;
                if (todosMarcados) delete alteracoes[id];
                else alteracoes[id] = { ...itemAtual, status: statusSelecionado };
                atualizarBotaoQuarto(botao);
            });
            btnSelectAll.innerHTML = todosMarcados
                ? '<i class="fa-solid fa-check-double" aria-hidden="true"></i> Selecionar todos'
                : '<i class="fa-solid fa-xmark" aria-hidden="true"></i> Desmarcar todos';
        });

        document.getElementById('salvarStatus')?.addEventListener('click', async () => {
            if (Object.keys(alteracoes).length === 0) return mostrarMensagem('Selecione pelo menos um quarto para atualizar.', 'error');
            const salvar = document.getElementById('salvarStatus');
            salvar.disabled = true;
            try {
                const formData = new FormData();
                formData.append('acao', 'editar_status');
                formData.append('alteracoes', JSON.stringify(alteracoes));
                const resposta = await fetch('php/salvar_item_quarto.php', { method: 'POST', body: formData, credentials: 'same-origin' });
                const resultado = await resposta.json();
                if (!resposta.ok || !resultado.success) throw new Error(resultado.message || 'Não foi possível salvar as alterações.');
                mostrarMensagem(`Status atualizado em ${resultado.aplicados?.length || Object.keys(alteracoes).length} quartos.`, 'success');
                fecharModal(modalEdicaoGrupo);
                alteracoes = {};
                setTimeout(() => window.location.reload(), 500);
            } catch (erro) {
                console.error('Erro ao salvar status em grupo:', erro);
                mostrarMensagem(erro.message || 'Erro ao salvar os status.', 'error');
            } finally {
                salvar.disabled = false;
            }
        });

    });

//Salvar campos fixos(template) ---------------------------------------------------------------------------------------------------------
    // Variável global para armazenar o quarto atual
    let quartoAtual = null;

    // Função para carregar os dados do quarto selecionado do TEMPLATE
    async function carregarQuarto() {
    const select = document.getElementById('quartoSelect');
    const numeroQuarto = select.value;

    // Atualiza a variável global se estiver usando
    quartoAtual = numeroQuarto;

    // Atualizar campo oculto do formulário (se necessário)
    document.getElementById('room_edit').value = numeroQuarto;

    // Atualizar todos os campos hidden "quarto_id"
    document.querySelectorAll('input[name="quarto_id"]').forEach(input => {
        input.value = numeroQuarto;
    });

    // Atualizar o título da seção
    const titulo = document.getElementById('numero-quarto-titulo');
    if (titulo) {
        titulo.textContent = `Quarto ${numeroQuarto}`;
    }

    }
//Salvar reforma
    function toggleDataReforma(valor) {
    const container = document.getElementById('containerDataReforma');
    container.style.display = (valor === 'sim') ? 'inline-block' : 'none';
    }

    function salvarReforma() {
        const quartoId = document.getElementById('room_edit').value
        const reformaSelect = document.getElementById('reformaSelect').value;
        const dataReforma = document.getElementById('dataReforma').value;

        const dados = {
            quarto_id: quartoId,
            item_type: 'reforma', 
            local: 'quarto',
            subitem: 'reforma',
            status: 'novo',
            data_manutencao: (reformaSelect === 'sim') ? dataReforma : null
        };

        fetch('php/salvar_item_quarto.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dados)
        })
        .then(res => res.json())
        .then(resposta => {
            if (resposta.success) {
                mostrarMensagem("Data de reforma atualizada com sucesso!", "success");
                carregarDadosQuarto(quartoId);
            } else {
                mostrarMensagem("Erro ao salvar reforma, por favor tente mais tarde!", "error");
            }
        })
        .catch(error => {
            console.error('Erro:', error);
        });
    }
//Salvar bloqueio de quarto
    function toggleDataBloqueio(valor) {
        const container = document.getElementById('containerDataBloqueio');
        const btnSalvar = document.getElementById('btnSalvarBloqueio');

        if (valor === 'sim') {
            container.style.display = 'block'; // mostra data e motivo
            btnSalvar.style.display = 'inline-block'; // mostra botão
        } else if (valor === 'nao') {
            container.style.display = 'none'; // oculta campos
            btnSalvar.style.display = 'inline-block'; // mostra botão
        } else {
            container.style.display = 'none'; // esconde tudo
            btnSalvar.style.display = 'none';
        }
    }
    function salvarBloqueio() {
    const quartoId = document.getElementById('room_edit').value;
    const bloqueioSelect = document.getElementById('bloqueioSelect').value;
    const dataBloqueio = document.getElementById('dataBloqueio').value;
    const textBloqueio = document.getElementById('bloqueioTextArea').value;

    // Validação adicional
    if (bloqueioSelect === 'sim' && (!dataBloqueio || !textBloqueio)) {
        mostrarMensagem("Por favor preencha data de desbloqueio e motivo.", "error");
        return;
    }

    const dados = {
        quarto_id: quartoId,
        item_type: 'bloqueio',
        local: 'quarto',
        subitem: 'bloqueio',
        data_manutencao: bloqueioSelect === 'sim' ? dataBloqueio : null,
        bloqueio: bloqueioSelect === 'sim' ? 'Sim' : 'Não', // Garante maiúscula
        observacoes: textBloqueio || null
    };

    fetch('php/salvar_item_quarto.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados)
    })
    .then(res => res.json())
    .then(resposta => {
        if (resposta.success) {
            mostrarMensagem("Bloqueio atualizado com sucesso!", "success");
            carregarDadosQuarto(quartoId);
        } else {
            alert('Erro: ' + (resposta.message || 'ao salvar bloqueio'));
        }
    })
    .catch(error => {
        console.error('Erro:', error);
        mostrarMensagem("Falha na comunicação com o servidor, por favor tente mais tarde", "error");
    });
 }

//Salvar itens do template
    async function salvarItem(formId, local, itemType, subitem = null) {

        if (!quartoAtual) {
            const errorMsg = 'Nenhum quarto selecionado!';
            alert(errorMsg);
            return;
        }

        const form = document.getElementById(formId);
        if (!form) {
            const errorMsg = `Formulário ${formId} não encontrado no DOM`;
            alert(errorMsg);
            return;
        }

        const formData = new FormData(form);
        formData.append('local', local);
        formData.append('item_type', itemType);
        formData.append('quarto_id', quartoAtual);
        
        if (subitem) {
            formData.append('subitem', subitem);
        }

        try {
            const response = await fetch('php/salvar_item_quarto.php', {
                method: 'POST',
                body: formData
            });

            const text = await response.text();

            let result;
            try {
                result = JSON.parse(text);
            } catch (e) {
                console.error('Erro ao parsear JSON:', e, '\nResposta original:', text);
                throw new Error('Resposta do servidor inválida. Detalhes no console.');
            }

            if (result.success) {
                mostrarMensagem("Dados salvos no banco de dados", "success");
                
                // Recarregar os dados após salvar
                carregarDadosQuarto(result.dados || result.updatedData);
            } else {
                const errorMsg = result.message || mostrarMensagem("Erro ao salvar dados", "error")
                throw new Error(errorMsg);
            }
        } catch (error) {
            console.error('Erro no processo de salvamento:', {
                error: error,
                message: error.message,
                stack: error.stack
            });
            alert(`Falha no salvamento: ${error.message}\nVerifique o console para mais detalhes.`);
        }
    }
//Funções para modo de exibição------------------------------------------------------------------------------------------------
    function getQuartoIdFromURL() {
        const params = new URLSearchParams(window.location.search);
        return params.get('quarto') || params.get('quarto_id');
    }

    function trocarQuarto(quartoId, pushState = true) {
        if (!quartoId) return;

        if (typeof breadcrumbGatman !== 'undefined') {
            const nomeLocalSelecionado = window.gatmanLocaisNaoQuartos?.[String(quartoId)]?.nome
                || [...(document.getElementById('quartoSelect')?.options || [])].find(option => option.value === String(quartoId))?.textContent?.trim()
                || `Quarto ${quartoId}`;
            breadcrumbGatman.iniciar({
                container: '.breadcrumb-gatman',
                inicioUrl: 'index.php',
                itens: [{ nome: 'Status', url: 'quartos.php' }, { nome: nomeLocalSelecionado }]
            });
        }

        // Atualiza a URL se necessário
        if (pushState) {
            history.pushState({ quarto: quartoId }, '', `?quarto=${quartoId}`);
        }

        // Atualiza o dropdown visualmente
        const select = document.getElementById('quartoSelect');
        if (select && select.value !== quartoId) {
            select.value = quartoId;
        }

        // Chama a função principal que você já usa para modo de edição e nome
        if (typeof carregarQuarto === 'function') {
            carregarQuarto(quartoId);
        }

        // Se estiver em modo de exibição também atualiza (caso use outra função)
        carregarDadosQuarto(quartoId);
    }

    document.addEventListener('DOMContentLoaded', function () {
    
        // Configura nav/menu
        document.addEventListener('click', function (e) {
            const target = e.target.closest('[data-quarto]');
            if (target) {
                e.preventDefault();
                const quarto = target.getAttribute('data-quarto');

                // Redireciona para quartos.php com o quarto certo
                window.location.href = `quartos.php?quarto=${quarto}`;
            }
        });

        // Carrega da URL ao iniciar
        const inicial = getQuartoIdFromURL();
        if (inicial) {
            mostrarSecao('formExibicao');
            trocarQuarto(inicial, false); // false = não empurra novamente no history
        }
    });

    window.addEventListener('popstate', function (event) {
        const quartoId = event.state?.quarto || getQuartoIdFromURL();
        if (quartoId) {
            trocarQuarto(quartoId, false); // false = não empurra no history de novo
        }
    });

    function inicializarQuartos(quartoId) {
        if (quartoId) {
            trocarQuarto(quartoId);
        }
    }

//Modo exibição------------------------------------------------------------------------------------------------
//Cabeçalho
    function preencherCabecalho(info) {
    const container = document.getElementById('cabecalhoQuarto');
    const estaBloqueado = info.bloqueio === 'Sim';
    const trocaFiltroReal = info.troca_filtro === 'N/A' && info.debug?.ultima_troca_filtro_raw 
    ? info.debug.ultima_troca_filtro_raw 
    : info.troca_filtro;
    const escaparHtml = valor => String(valor ?? 'N/A').replace(/[&<>"']/g, caractere => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[caractere]);
    const corPorStatus = { novo: '#3498db', bom: '#2ecc71', ruim: '#f1c40f', manutencao: '#dc3545' };
    const status = normalizarStatusQuarto(info.condicoes_gerais);
    const corStatus = estaBloqueado ? '#4b4747' : (corPorStatus[status] || '#9e9e9e');
    const seletor = document.getElementById('quartoSelect');
    const localLabel = seletor?.selectedOptions?.[0]?.textContent?.trim() || seletor?.value || '—';
    const linhas = [
        ['Última manutenção', 'fa-screwdriver-wrench', info.ultima_manutencao, info.usuario_ultima_manutencao],
        ['Última inspeção', 'fa-clipboard-check', info.ultima_inspecao, info.usuario_ultima_inspecao],
        ['Filtros HVAC', 'fa-wind', trocaFiltroReal, ''],
        ['Sensor incêndio', 'fa-fire', info.teste_sensor, ''],
        ['Reforma', 'fa-paint-roller', info.reforma, info.usuario_reforma]
    ];
    const linhasHtml = linhas.map(([rotulo, icone, data, usuario]) => `
        <div class="quartos-cabecalho-linha">
            <strong class="quartos-cabecalho-descricao"><i class="fa-solid ${icone}" aria-hidden="true"></i>${rotulo}:</strong>
            <strong class="quartos-cabecalho-data">${escaparHtml(data || 'N/A')}</strong>
            <strong class="quartos-cabecalho-usuario">${usuario ? `<i class="fa-solid fa-user" aria-hidden="true"></i>${escaparHtml(usuario)}` : ''}</strong>
        </div>`).join('');
    const atualizado = info.itens_atualizacao?.slice().sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0))[0] || {};
    const capa = info.foto_capa_registro;
    const fotosCapa = capa?.fotos || [];
    const capaHtml = fotosCapa.length
        ? `<button type="button" class="quartos-cabecalho-foto-abrir" data-abrir-foto-capa title="Abrir fotos do quarto"><img class="quartos-cabecalho-foto" src="${escaparHtml(fotosCapa[0].imagem)}" alt="Foto do quarto ${escaparHtml(localLabel)}"><span><i class="fa-solid fa-images" aria-hidden="true"></i> Fotos</span></button>`
        : `<button type="button" class="quartos-cabecalho-foto-vazia" data-adicionar-foto-capa ${capa?.campoVazio && window.gatmanPodeEditarQuarto === true ? '' : 'disabled'} title="${capa?.campoVazio ? 'Adicionar foto do quarto' : 'Adicionar foto indisponível'}"><i class="fa-solid fa-camera" aria-hidden="true"></i><span>Adicionar foto</span></button>`;
    container.innerHTML = `
        <div class="quartos-cabecalho-foto-area">${capaHtml}</div>
        <section class="quartos-cabecalho-info">
            <div class="quartos-cabecalho-dados">${linhasHtml}</div>
            <div class="quartos-cabecalho-pendencias"><strong><i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i> Pendências:</strong> ${info.pendencias || 'Nenhuma'}</div>
        </section>
        <footer class="quartos-cabecalho-rodape">
            <strong><i class="fa-solid fa-location-dot" aria-hidden="true"></i> ${escaparHtml(localLabel)}</strong>
            <span><i class="fa-solid fa-clock" aria-hidden="true"></i> Atualizado em: ${escaparHtml(atualizado.data || 'N/A')}${atualizado.usuario ? ` · ${escaparHtml(atualizado.usuario)}` : ''}</span>
        </footer>`;
    container.style.setProperty('--quartos-cor-prioridade', corStatus);
    container.classList.toggle('quartos-status-bloqueado', estaBloqueado);

    const montarAcoesFotoCapa = () => window.criarAcoesGaleriaGatman({
        admin: window.gatmanPodeEditarQuarto === true,
        prefixo: 'quarto',
        substituir: 'php/substituir_foto_quarto.php',
        excluir: 'php/excluir_foto_quarto.php',
        atualizar: () => carregarDadosQuarto(document.getElementById('quartoSelect')?.value)
    });
    container.querySelector('[data-abrir-foto-capa]')?.addEventListener('click', () => {
        if (typeof window.abrirGaleriaGatman !== 'function' || typeof window.criarAcoesGaleriaGatman !== 'function') return;
        window.abrirGaleriaGatman(fotosCapa, 0, { admin: window.gatmanPodeEditarQuarto === true, ...montarAcoesFotoCapa() });
    });
    container.querySelector('[data-adicionar-foto-capa]')?.addEventListener('click', () => {
        if (!capa?.campoVazio || typeof window.criarAcoesGaleriaGatman !== 'function') return;
        if (capa.id) {
            montarAcoesFotoCapa().onSubstituir({ id: capa.id, campoFoto: capa.campoVazio, imagem: null });
            return;
        }
        const idLocal = String(document.getElementById('quartoSelect')?.value || '');
        const dadosLocal = window.gatmanLocaisNaoQuartos?.[idLocal];
        if (!dadosLocal) return;
        fetch('php/editar_subitem_quarto.php', {
            method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin',
            body: JSON.stringify({ id: null, campo: 'status', valor: 'n/a', identificador: { quarto_id: idLocal, local: dadosLocal.slug, item_type: 'porta', subitem: 'estado' } })
        }).then(async resposta => {
            const resultado = await resposta.json();
            if (!resposta.ok || !resultado.sucesso || !resultado.id) throw new Error(resultado.mensagem || 'Não foi possível preparar o espaço para receber uma foto.');
            montarAcoesFotoCapa().onSubstituir({ id: resultado.id, campoFoto: capa.campoVazio, imagem: null });
        }).catch(erro => mostrarMensagem(erro.message, 'error'));
    });
    }



    //Carregar e visualizar quartos
    function carregarDadosQuarto(quartoId) {
        if (!quartoId) return;

            return fetch(`php/carregar_quarto.php?quarto_id=${encodeURIComponent(quartoId)}&_=${Date.now()}`, { cache: 'no-store' })
            .then(async res => {
                const data = await res.json();
                if (!res.ok) throw new Error(data.message || `Falha HTTP ${res.status}`);
                return data;
            })
            .then(data => {
                if (!data.success) throw new Error(data.message || 'Erro ao carregar dados do quarto.');
                renderizarDadosQuarto(data.dados, String(quartoId).trim().toLowerCase(), data.cabecalho);
            })
            .catch(error => {
                console.error('Erro ao carregar quarto:', error);
                alert(`Não foi possível carregar o quarto ${quartoId}: ${error.message}`);
            });
    }

    /* ==========================================================
       QUARTOS — EDIÇÃO INLINE DOS SUBITENS
       ========================================================== */
    async function salvarEdicaoSubitemQuarto(id, campo, valor, quartoId, item = null) {
        try {
            const resposta = await fetch('php/editar_subitem_quarto.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'same-origin',
                body: JSON.stringify({ id, campo, valor, identificador: item ? { quarto_id: quartoId, local: item.local, item_type: item.item_type, subitem: item.subitem } : null })
            });
            const resultado = await resposta.json();
            if (!resposta.ok || !resultado.sucesso) {
                throw new Error(resultado.mensagem || 'Não foi possível salvar a alteração.');
            }
            mostrarMensagem('Subitem atualizado.', 'success');
            await carregarDadosQuarto(quartoId);
        } catch (erro) {
            console.error('Erro ao salvar edição do subitem:', erro);
            mostrarMensagem(erro.message || 'Erro ao salvar o subitem.', 'error');
        }
    }

    //Formatar status - bom --> Bom
    function formatarStatus(status) {
        const normalizado = normalizarStatusQuarto(status);
        return mapa[normalizado] || 'N/A';
    }
    async function renderizarDadosQuarto(dados, quartoId, cabecalho) {
        try {
            const escaparTextoCard = valor => String(valor ?? 'N/A').replace(/[&<>"']/g, caractere => ({
                '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
            })[caractere]);
            const iconeSubitem = nome => {
                const chave = String(nome || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
                if (/fechadura|chave|fecho/.test(chave)) return 'fa-key';
                if (/macaneta|porta|guarnicao/.test(chave)) return 'fa-door-open';
                if (/dobradica|fixacao|parafuso|ferragem/.test(chave)) return 'fa-screwdriver-wrench';
                if (/pintura|tinta/.test(chave)) return 'fa-paint-roller';
                if (/vidro|espelho|estore|persiana|janela|varanda/.test(chave)) return 'fa-window-maximize';
                if (/lampada|iluminacao|luz/.test(chave)) return 'fa-lightbulb';
                if (/interruptor/.test(chave)) return 'fa-toggle-on';
                if (/tomada|eletric|quadro de luz/.test(chave)) return 'fa-plug';
                if (/humidade|infiltracao|agua|descarga|ralo|sifao|torneira|escoamento/.test(chave)) return 'fa-droplet';
                if (/sanita|louca|autoclismo/.test(chave)) return 'fa-toilet';
                if (/piso|revestimento|rodape/.test(chave)) return 'fa-grip';
                if (/cama|colchao|movel|mesa|roupeiro/.test(chave)) return 'fa-couch';
                if (/pilha|bateria/.test(chave)) return 'fa-battery-full';
                if (/cortina|varao/.test(chave)) return 'fa-grip-lines';
                if (/condicoes gerais/.test(chave)) return 'fa-clipboard-check';
                if (/cabide/.test(chave)) return 'fa-shirt';
                if (/tv|televisao/.test(chave)) return 'fa-tv';
                if (/telefone/.test(chave)) return 'fa-phone';
                return 'fa-circle-dot';
            };
            const container = document.getElementById('visualizacaoQuarto');
            container.innerHTML = '';

            if (!dados || dados.length === 0) {
                container.innerHTML = '<p>Este quarto não tem itens cadastrados.</p>';
                return;
            }

            // Buscar tarefas pendentes
            let tarefasPendentes = [];
            try {
                const response = await fetch('php/exibir_tarefas.php');
                if (response.ok) {
                    const data = await response.json();
                    tarefasPendentes = data.andamento
                        .filter(tarefa =>
                            String(tarefa.local || '')
                                .trim()
                                .toLowerCase() === String(quartoId).trim().toLowerCase()
                        )
                        .map(tarefa => {
                            return `<strong>Tarefa pendente:</strong> ${tarefa.tipo} - ${tarefa.observacoes || 'Sem observações'}<br>`;
                        });

                }
            } catch (error) {
                console.error('Erro ao buscar tarefas:', error);
            }

            // Buscar manutenções pendentes
            let manutencoesPendentes = [];
            try {
                const response = await fetch('php/exibir_manutencoes.php');
                if (response.ok) {
                    const data = await response.json();
                    manutencoesPendentes = data.pendentes
                        .filter(manutencao =>
                            String(manutencao.quarto || '')
                                .trim()
                                .toLowerCase() === String(quartoId).trim().toLowerCase() ||
                            String(manutencao.local || '')
                                .toLowerCase()
                                .includes(String(quartoId).trim().toLowerCase())
                        )
                        .map(manutencao => {
                            return `<strong>Manutenção pendente:</strong> ${manutencao.problema} - ${manutencao.observacoes || 'Sem observações'}<br>`;
                        });
                }
            } catch (error) {
                console.error('Erro ao buscar manutenções:', error);
            }

            const reformaItem = dados.find(item => item.item_type === 'reforma');

            const agrupado = {};
            dados.forEach(item => {
                const local = String(item.local || '').trim().toLowerCase();
                const tipo = String(item.item_type || '').trim().toLowerCase();
                const subitem = item.subitem || 'Geral';

                // Só existem dois ambientes nesta tela. Registros antigos sem
                // ambiente válido não devem criar um cartão "Outros".
                if (!['quarto', 'casa_banho'].includes(local) || !tipo) return;

                // A versão antiga gravou `casa_banho/parede/condicoes` ao lado
                // do registro canônico `casa_banho/paredes/condicoes`. Oculta
                // apenas esse registro legado quando o canônico existe.
                const paredeBanhoLegadaDuplicada = local === 'casa_banho' && tipo === 'parede' && subitem === 'condicoes' &&
                    dados.some(registro => registro.local === 'casa_banho' && registro.item_type === 'paredes' && registro.subitem === 'condicoes');
                if (paredeBanhoLegadaDuplicada) return;

                if (!agrupado[local]) agrupado[local] = {};
                if (!agrupado[local][tipo]) agrupado[local][tipo] = [];
                agrupado[local][tipo].push(item);
            });

            const statusDosTiposPorLocal = {};
            for (const local in agrupado) {
                statusDosTiposPorLocal[local] = [];

                for (const tipo in agrupado[local]) {
                    const ambiente = local.toLowerCase();
                    const tipoItem = tipo.toLowerCase();

                    let statusCalculado = null;
                    if (mapaItens[ambiente]?.some(item => item.item_type === tipoItem)) {
                        statusCalculado = calcularStatusCondicoesGerais(
                            agrupado[local][tipo],
                            ambiente,
                            tipoItem
                        );
                        statusDosTiposPorLocal[local].push(statusCalculado);
                    }
                }
            }


            const statusQuarto = calcularStatusDoLocal(statusDosTiposPorLocal["quarto"] || []);
            const statusCB = calcularStatusDoLocal(statusDosTiposPorLocal["casa_banho"] || []);
            const statusGeral = calcularMediaGeral([statusQuarto, statusCB]);

            const bloqueioItem = dados.find(item => item.item_type === 'bloqueio');
            const infoCabecalho = {
                ultima_inspecao: cabecalho?.ultima_inspecao || 'N/A',
                usuario_ultima_inspecao: cabecalho?.usuario_ultima_inspecao || 'N/A',
                ultima_manutencao: cabecalho?.ultima_manutencao || 'N/A',
                usuario_ultima_manutencao: cabecalho?.usuario_ultima_manutencao || 'N/A',
                item_ultima_manutencao: cabecalho?.item_ultima_manutencao || null,
                reforma: reformaItem?.data_manutencao 
                    ? new Date(reformaItem.data_manutencao).toLocaleDateString('pt-BR') 
                    : 'Não',
                usuario_reforma: reformaItem?.usuario_nome || '',
                condicoes_gerais: statusGeral,
                pendencias: [
                    ...dados
                        .filter(item => normalizarStatusQuarto(item.status) === 'manutencao')
                        .map(item => {
                            const local = nomesFormatados.local[item.local] || item.local;
                            const tipo = nomesFormatados.item?.[item.item_type] || item.item_type || 'Item';
                            const subitem = nomesBonitos[item.local]?.[item.item_type]?.[item.subitem] || item.subitem;
                            return `<strong>${formatarStatus('manutencao')}:</strong> ${local} > ${tipo} > ${subitem}<br>`;
                        }),
                    ...tarefasPendentes.map(t => `<strong>Tarefa pendente:</strong> ${t}<br>`),
                    ...manutencoesPendentes.map(m => ` ${m}<br>`)
                ].join(''),
                troca_filtro: cabecalho?.troca_filtro || 'N/A',
                teste_sensor: cabecalho?.teste_sensor || 'N/A',

                debug: dados.debug || null,
                bloqueio: bloqueioItem?.bloqueio || 'Não',
                data_bloqueio: bloqueioItem?.data_manutencao || null,
                motivo_bloqueio: bloqueioItem?.observacoes || null,
                
                foto_capa: cabecalho?.foto1 || 'imagens/default_quarto.jpg',
                foto_capa_registro: (() => {
                    const registro = dados.find(item => item.foto1 || item.foto2 || item.foto3) ||
                        dados.find(item => item.item_type !== 'bloqueio' && item.item_type !== 'reforma');
                    if (!registro) return null;
                    const fotos = [1, 2, 3].map(i => ({ id: Number(registro.id), campoFoto: `foto${i}`, imagem: registro[`foto${i}`] || null })).filter(foto => foto.imagem);
                    return { id: Number(registro.id), campoVazio: [1, 2, 3].map(i => `foto${i}`).find(campo => !registro[campo]), fotos };
                })(),
                itens_atualizacao: dados.filter(item => item.data_registro).map(item => ({
                    data: item.ultima_atualizacao_data,
                    usuario: item.ultima_atualizacao_usuario || item.usuario_nome,
                    timestamp: new Date(String(item.data_registro).replace(' ', 'T')).getTime()
                })),
                
            };
            /*  console.log('Dados completos recebidos:', dados);
                console.log('Conteúdo de cabecalho:', dados?.cabecalho);
                console.log('Valor de troca_filtro:', dados?.cabecalho?.troca_filtro);*/
            preencherCabecalho(infoCabecalho);

            const localGeral = window.gatmanLocaisNaoQuartos?.[String(quartoId)];
            if (localGeral) {
                infoCabecalho.reforma = 'N/A';
                const statusGeralLocal = dados.map(item => normalizarStatusQuarto(item.status)).filter(status => ['bom', 'ruim'].includes(status));
                infoCabecalho.condicoes_gerais = statusGeralLocal.length
                    ? (statusGeralLocal.filter(status => status === 'ruim').length > statusGeralLocal.filter(status => status === 'bom').length ? 'ruim' : 'bom')
                    : 'N/A';
                infoCabecalho.foto_capa_registro = cabecalho?.foto_capa_registro || (() => {
                    const registro = dados.find(item => Number(item.id) > 0 && (item.foto1 || item.foto2 || item.foto3))
                        || dados.find(item => Number(item.id) > 0);
                    if (!registro) return { id: null, campoVazio: 'foto1', fotos: [] };
                    const fotos = [1, 2, 3].map(i => ({ id: Number(registro.id), campoFoto: `foto${i}`, imagem: registro[`foto${i}`] || null })).filter(foto => foto.imagem);
                    return { id: Number(registro.id), campoVazio: [1, 2, 3].map(i => `foto${i}`).find(campo => !registro[campo]), fotos };
                })();
                preencherCabecalho(infoCabecalho);
                const catalogoGeral = {
                    porta: ['Porta', 'fa-door-open', true], paredes: ['Paredes', 'fa-paint-roller', true],
                    luzes: ['Luzes', 'fa-lightbulb', false], piso: ['Piso', 'fa-grip', true],
                    teto: ['Teto', 'fa-house', true], tomadas: ['Tomadas', 'fa-plug', false],
                    sanita: ['Sanita', 'fa-toilet', false], lavatorio: ['Lavatório', 'fa-faucet', false],
                    pia: ['Pia', 'fa-sink', false], ac: ['AC', 'fa-snowflake', false]
                };
                const gruposGerais = [...['porta', 'paredes', 'luzes', 'piso', 'teto', 'tomadas'], ...(localGeral.extras || [])]
                    .filter((tipo, indice, lista) => lista.indexOf(tipo) === indice)
                    .map(tipo => [tipo, ...(catalogoGeral[tipo] || [tipo, 'fa-circle', false])]);
                const escapar = valor => String(valor ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
                const atributoDisabled = window.gatmanPodeEditarQuarto === true ? '' : ' disabled';
                const grade = document.createElement('section');
                grade.className = 'quartos-local-geral';
                grade.innerHTML = `<h3><i class="fa-solid fa-location-dot" aria-hidden="true"></i> ${escapar(localGeral.nome)}</h3><p class="quartos-local-geral-ajuda">Atualize o status dos itens deste local.</p>` + gruposGerais.map(([tipo, rotulo, icone, temPintura]) => {
                    const registro = dados.find(item => item.local === localGeral.slug && item.item_type === tipo && item.subitem === 'estado') || { local: localGeral.slug, item_type: tipo, subitem: 'estado', status: 'n/a', pintura: '' };
                    const status = normalizarStatusQuarto(registro.status);
                    const corStatus = { bom: '#2ecc71', ruim: '#f1c40f', 'n/a': '#9e9e9e' }[status] || '#9e9e9e';
                    const opcoesStatus = ['bom', 'ruim'].map(valor => `<option value="${valor}" ${status === valor ? 'selected' : ''}>${valor === 'bom' ? 'Bom' : 'Ruim'}</option>`).join('');
                    const editorPintura = temPintura ? `<label><span><i class="fa-solid fa-paint-roller" aria-hidden="true"></i> Pintura</span><select data-local-geral-campo="pintura"${atributoDisabled}><option value="">N/A</option><option value="bom" ${registro.pintura === 'bom' ? 'selected' : ''}>Bom</option><option value="ruim" ${registro.pintura === 'ruim' ? 'selected' : ''}>Ruim</option></select></label>` : '';
                    return `<article class="quartos-local-geral-linha" data-tipo-local-geral="${tipo}" style="--local-geral-cor:${corStatus}"><strong><i class="fa-solid ${icone}" aria-hidden="true"></i> ${rotulo}</strong><label><span>Status</span><select data-local-geral-campo="status"${atributoDisabled}><option value="" ${status === 'n/a' ? 'selected' : ''}>N/A</option>${opcoesStatus}</select></label>${editorPintura}</article>`;
                }).join('');
                grade.querySelectorAll('[data-local-geral-campo]').forEach(select => select.addEventListener('change', () => {
                    const linha = select.closest('[data-tipo-local-geral]');
                    const registro = dados.find(item => item.local === localGeral.slug && item.item_type === linha.dataset.tipoLocalGeral && item.subitem === 'estado') || { local: localGeral.slug, item_type: linha.dataset.tipoLocalGeral, subitem: 'estado' };
                    const valor = select.dataset.localGeralCampo === 'pintura' && !select.value ? '' : select.value;
                    if (select.dataset.localGeralCampo === 'status' && !valor) return;
                    salvarEdicaoSubitemQuarto(registro.id ?? null, select.dataset.localGeralCampo, valor, quartoId, registro);
                }));
                container.replaceChildren(grade);
                return;
            }

            const ordemTiposPorLocal = {
                quarto: ["porta", "parede", "janelas", "luzes", "piso", "teto", "moveis"],
                casa_banho: ["porta", "paredes", "janela", "lavatorio", "banho", "luzes", "piso", "teto"]
            };

            for (const local in agrupado) {
                const nomeLocal = nomesFormatados.local[local] || local;
                const statusDosTipos = [];

                const tiposDisponiveis = Object.keys(agrupado[local]);
                const chaveOrdem = local.toLowerCase().replace(/\s/g, '_');
                const ordemDefinida = ordemTiposPorLocal[chaveOrdem] || [];

                const tiposOrdenados = ordemDefinida
                    .filter(tipo => tiposDisponiveis.includes(tipo))
                    .concat(tiposDisponiveis.filter(tipo => !ordemDefinida.includes(tipo)));

                const localWrapper = document.createElement('details');
                localWrapper.classList.add('quadro-local');
                localWrapper.setAttribute('data-local', local);

                tiposOrdenados.forEach(tipo => {
                    const itensDoTipo = agrupado[local][tipo]?.filter(item =>
                        item?.item_type !== 'bloqueio' &&
                        item?.item_type !== 'reforma' &&
                        item?.subitem !== 'bloqueio' &&
                        item?.subitem !== 'reforma'
                    ) || [];
                    const itensParaCalculo = itensDoTipo;
                    const subitensVisiveis = itensDoTipo.filter(item => {
                        const subitem = normalizarIdentificadorQuarto(item?.subitem);
                        const eCampoInternoDoMovel = local === 'quarto' && tipo === 'moveis' && ['controle', 'pilhas', 'colchao'].includes(subitem);
                        return !['condicoes', 'grelha'].includes(subitem) && !eCampoInternoDoMovel;
                    });

                    if (itensParaCalculo.length === 0) return;

					const nomeTipo = nomesFormatados.item[tipo] || tipo;
                    const tipoDetails = document.createElement('details');
                    tipoDetails.classList.add('card-tipo');
                    tipoDetails.dataset.tipoGrupo = tipo;

                    let statusCalculado = null;
                    const ambiente = local.toLowerCase();
                    const tipoItem = tipo.toLowerCase();

                    if (mapaItens[ambiente]?.some(item => item.item_type === tipoItem)) {
                        statusCalculado = calcularStatusCondicoesGerais(itensParaCalculo, ambiente, tipoItem);
                        statusDosTipos.push(statusCalculado);
                    }
                    if (tiposCondicoesGeraisAutomaticas[ambiente]?.includes(tipoItem)) {
                        const registoCondicoes = itensDoTipo.find(item => normalizarIdentificadorQuarto(item?.subitem) === 'condicoes');
                        subitensVisiveis.unshift({ ...(registoCondicoes || {}), id: registoCondicoes?.id || null, local: ambiente, item_type: tipoItem, subitem: 'condicoes', status: statusCalculado, _condicoesAutomaticas: true });
                    }

                    const statusClasse = 'status-' + normalizarStatusQuarto(statusCalculado).replace('/', '-');
                    tipoDetails.classList.add(statusClasse);

                    // Cor para o card-tipo
                    const corTipo = obterCorPorStatus(statusCalculado, 'tipo');
                    tipoDetails.style.backgroundImage = `linear-gradient(to left, ${corTipo} 0%, #ffffff 100%, #ffffff 100%)`;
                    tipoDetails.style.border = `2px solid ${corTipo}`;
                    tipoDetails.style.borderRadius = '8px';
                    tipoDetails.style.padding = '6px';

                    tipoDetails.innerHTML = `
                        <summary>
                            ${nomeTipo} <span class="status-tag ${statusClasse}">${statusCalculado || 'N/A'}</span>
                        </summary>
                    `;

                    subitensVisiveis.forEach(item => {
                        const divSubitem = document.createElement('div');
                        divSubitem.classList.add('detalhes-subitem');
                        const statusSub = normalizarStatusQuarto(item.status).replace('/', '-');
                        divSubitem.classList.add('status-' + statusSub);

                        // Cor para subitem
                        const corSubitem = obterCorPorStatus(item.status, 'subitem');
                        divSubitem.style.setProperty('--quartos-cor-prioridade', corSubitem);
                        divSubitem.dataset.status = normalizarStatusQuarto(item.status);
                        divSubitem.style.backgroundImage = `linear-gradient(to right, ${corSubitem} 0%, #ffffff 60%)`;
                        divSubitem.style.border = `1px solid ${corSubitem}`;
                        divSubitem.style.borderRadius = '6px';
                        divSubitem.style.marginBottom = '5px';
                        divSubitem.style.padding = '4px';

                        let nomeBonito = item.subitem || 'Condições gerais';
                        if (nomesBonitos[local]?.[tipo]?.[item.subitem]) {
                            nomeBonito = nomesBonitos[local][tipo][item.subitem];
                        }

                        let textoHTML = `<p class="quarto-subitem-titulo"><i class="fa-solid ${iconeSubitem(nomeBonito)} quarto-subitem-titulo-icone" aria-hidden="true"></i><strong>${nomeBonito}</strong></p>`;

                        textoHTML += `<div class="quarto-subitem-metadado"><span><i class="fa-solid fa-clipboard-check" aria-hidden="true"></i> <strong>Última inspeção:</strong> ${escaparTextoCard(item.ultima_inspecao_data)}</span><strong class="quarto-subitem-usuario"><i class="fa-solid fa-user" aria-hidden="true"></i> ${escaparTextoCard(item.ultima_inspecao_usuario)}</strong></div>`;
                        textoHTML += `<div class="quarto-subitem-metadado"><span><i class="fa-solid fa-screwdriver-wrench" aria-hidden="true"></i> <strong>Última manutenção:</strong> ${escaparTextoCard(item.ultima_manutencao_data)}</span><strong class="quarto-subitem-usuario"><i class="fa-solid fa-user" aria-hidden="true"></i> ${escaparTextoCard(item.ultima_manutencao_usuario)}</strong></div>`;

                        const podeEditarSubitem = window.gatmanPodeEditarQuarto === true;
                        const statusAtual = normalizarStatusQuarto(item.status);
                        const usarSeletorStatusSimples = podeEditarSubitem && ['carpete', 'rejunte'].includes(normalizarIdentificadorQuarto(item?.subitem));
                        const statusHTML = usarSeletorStatusSimples
                            ? `<select class="quarto-tv-status" data-editar-status-simples aria-label="Estado de ${escaparTextoCard(nomeBonito)}"><option value="" ${['novo', 'bom', 'ruim'].includes(statusAtual) ? '' : 'selected'}>Selecionar</option><option value="novo" ${statusAtual === 'novo' ? 'selected' : ''}>Novo</option><option value="bom" ${statusAtual === 'bom' ? 'selected' : ''}>Bom</option><option value="ruim" ${statusAtual === 'ruim' ? 'selected' : ''}>Ruim</option></select>`
                            : (podeEditarSubitem && !item._condicoesAutomaticas
                            ? `<button type="button" class="quarto-campo-inline" data-editar-status title="Clique para alterar o status"><span><strong>Status:</strong> ${escaparTextoCard(formatarStatus(item.status))}</span><i class="fa-solid fa-pen" aria-hidden="true"></i></button>`
                            : `<span><strong>Status:</strong> ${escaparTextoCard(formatarStatus(item.status))}</span>`);
                        textoHTML += `<p class="quarto-linha-status"><i class="fa-solid fa-circle-check" aria-hidden="true"></i> ${statusHTML}</p>`;

                        if (local === 'quarto' && tipo === 'moveis' && normalizarIdentificadorQuarto(item?.subitem) === 'cabides') {
                            const quantidadeCabides = Number.parseInt(item.unidades ?? 0, 10) || 0;
                            const quantidadeHTML = podeEditarSubitem
                                ? `<select class="quarto-tv-status" data-editar-quantidade-cabides aria-label="Quantidade de cabides">${[0, 1, 2, 3, 4, 5].map(quantidade => `<option value="${quantidade}" ${quantidadeCabides === quantidade ? 'selected' : ''}>${quantidade}</option>`).join('')}</select>`
                                : String(quantidadeCabides || 'N/A');
                            textoHTML += `<p><i class="fa-solid fa-shirt" aria-hidden="true"></i> <strong>Qtde de cabides:</strong> ${quantidadeHTML}</p>`;
                        }

                        if (normalizarIdentificadorQuarto(item?.subitem) === 'ar_condicionado') {
                            const registoGrelha = itensDoTipo.find(registro => normalizarIdentificadorQuarto(registro?.subitem) === 'grelha');
                            if (registoGrelha) {
                                const statusGrelha = normalizarStatusQuarto(registoGrelha.status);
                                const valorGrelha = ['bom', 'ruim'].includes(statusGrelha) ? statusGrelha : '';
                                textoHTML += podeEditarSubitem
                                    ? `<p><i class="fa-solid fa-border-all" aria-hidden="true"></i> <strong>Grelha do AC:</strong> <select class="quarto-grelha-inline" data-editar-grelha aria-label="Estado ilustrativo da grelha do ar condicionado"><option value="" ${valorGrelha ? '' : 'selected'}>Selecionar</option><option value="bom" ${valorGrelha === 'bom' ? 'selected' : ''}>Bom</option><option value="ruim" ${valorGrelha === 'ruim' ? 'selected' : ''}>Ruim</option></select></p>`
                                    : `<p><i class="fa-solid fa-border-all" aria-hidden="true"></i> <strong>Grelha do AC:</strong> ${valorGrelha ? escaparTextoCard(formatarStatus(valorGrelha)) : 'N/A'}</p>`;
                            }
                        }

                        if (local === 'quarto' && tipo === 'moveis' && normalizarIdentificadorQuarto(item?.subitem) === 'tv') {
                            const registroControle = itensDoTipo.find(registro => normalizarIdentificadorQuarto(registro?.subitem) === 'controle');
                            const registroPilhas = itensDoTipo.find(registro => normalizarIdentificadorQuarto(registro?.subitem) === 'pilhas');
                            const campoTv = (campo, rotulo, icone) => {
                                const valor = String(item[campo] || '').trim();
                                const exibicao = valor || 'Não informado';
                                return podeEditarSubitem
                                    ? `<button type="button" class="quarto-campo-inline quarto-tv-dado" data-editar-tv-dado="${campo}" title="Clique para editar ${rotulo.toLowerCase()}"><i class="fa-solid ${icone}" aria-hidden="true"></i><span><strong>${rotulo}:</strong> ${escaparTextoCard(exibicao)}</span><i class="fa-solid fa-pen" aria-hidden="true"></i></button>`
                                    : `<span><i class="fa-solid ${icone}" aria-hidden="true"></i> <strong>${rotulo}:</strong> ${escaparTextoCard(exibicao)}</span>`;
                            };
                            const campoStatusTv = (registro, subitem, rotulo, icone) => {
                                const status = normalizarStatusQuarto(registro?.status);
                                const valor = ['novo', 'bom', 'ruim'].includes(status) ? status : '';
                                const nome = registro?.id ? '' : ` data-quarto-tv-subitem="${subitem}"`;
                                return podeEditarSubitem
                                    ? `<p><i class="fa-solid ${icone}" aria-hidden="true"></i> <strong>${rotulo}:</strong> <select class="quarto-tv-status" data-editar-tv-status="${subitem}"${nome} aria-label="Estado de ${rotulo.toLowerCase()}"><option value="" ${valor ? '' : 'selected'}>Selecionar</option><option value="novo" ${valor === 'novo' ? 'selected' : ''}>Novo</option><option value="bom" ${valor === 'bom' ? 'selected' : ''}>Bom</option><option value="ruim" ${valor === 'ruim' ? 'selected' : ''}>Ruim</option></select></p>`
                                    : `<p><i class="fa-solid ${icone}" aria-hidden="true"></i> <strong>${rotulo}:</strong> ${valor ? escaparTextoCard(formatarStatus(valor)) : 'N/A'}</p>`;
                            };
                            textoHTML += `<div class="quarto-tv-campos">${campoTv('marca', 'Marca', 'fa-tag')}${campoTv('modelo', 'Modelo', 'fa-barcode')}${campoTv('tamanho', 'Tamanho', 'fa-ruler-horizontal')}</div>`;
                            textoHTML += campoStatusTv(registroControle, 'controle', 'Controle', 'fa-satellite-dish');
                            textoHTML += campoStatusTv(registroPilhas, 'pilhas', 'Pilhas', 'fa-battery-half');
                        }

                        if (local === 'quarto' && tipo === 'moveis' && normalizarIdentificadorQuarto(item?.subitem) === 'cama') {
                            const registroColchao = itensDoTipo.find(registro => normalizarIdentificadorQuarto(registro?.subitem) === 'colchao');
                            const quantidadeCamas = Number.parseInt(item.unidades ?? item.quantidade_funcionando ?? 0, 10) || 0;
                            const statusColchao = normalizarStatusQuarto(registroColchao?.status);
                            const statusColchaoSelecionado = ['novo', 'bom', 'ruim'].includes(statusColchao) ? statusColchao : '';
                            const seletorQuantidade = podeEditarSubitem
                                ? `<select class="quarto-tv-status" data-editar-quantidade-camas aria-label="Quantidade de camas"><option value="" ${quantidadeCamas ? '' : 'selected'}>Selecionar</option><option value="1" ${quantidadeCamas === 1 ? 'selected' : ''}>1 cama</option><option value="2" ${quantidadeCamas === 2 ? 'selected' : ''}>2 camas</option><option value="3" ${quantidadeCamas === 3 ? 'selected' : ''}>3 camas</option></select>`
                                : (quantidadeCamas ? String(quantidadeCamas) : 'N/A');
                            textoHTML += `<p><i class="fa-solid fa-bed" aria-hidden="true"></i> <strong>Qtde de camas:</strong> ${seletorQuantidade}</p>`;
                            textoHTML += podeEditarSubitem
                                ? `<p><i class="fa-solid fa-bed-pulse" aria-hidden="true"></i> <strong>Colchão:</strong> <select class="quarto-tv-status" data-editar-status-colchao aria-label="Estado do colchão"><option value="" ${statusColchaoSelecionado ? '' : 'selected'}>Selecionar</option><option value="novo" ${statusColchaoSelecionado === 'novo' ? 'selected' : ''}>Novo</option><option value="bom" ${statusColchaoSelecionado === 'bom' ? 'selected' : ''}>Bom</option><option value="ruim" ${statusColchaoSelecionado === 'ruim' ? 'selected' : ''}>Ruim</option></select></p>`
                                : `<p><i class="fa-solid fa-bed-pulse" aria-hidden="true"></i> <strong>Colchão:</strong> ${statusColchaoSelecionado ? escaparTextoCard(formatarStatus(statusColchaoSelecionado)) : 'N/A'}</p>`;
                            const medida = String(item.medidas || '').trim();
                            textoHTML += podeEditarSubitem
                                ? `<button type="button" class="quarto-campo-inline quarto-tv-dado" data-editar-medida-colchao title="Clique para editar a medida do colchão"><i class="fa-solid fa-ruler-combined" aria-hidden="true"></i><span><strong>Colchão: medida:</strong> ${escaparTextoCard(medida || 'Não informada')}</span><i class="fa-solid fa-pen" aria-hidden="true"></i></button>`
                                : `<p><i class="fa-solid fa-ruler-combined" aria-hidden="true"></i> <strong>Colchão: medida:</strong> ${escaparTextoCard(medida || 'Não informada')}</p>`;
                        }

                        if (item._condicoesAutomaticas && podeEditarSubitem) {
                            textoHTML += `<p><i class="fa-solid fa-paintbrush" aria-hidden="true"></i> <strong>Pintura:</strong> <select class="quarto-pintura-inline" data-editar-pintura aria-label="Pintura de ${escaparTextoCard(nomeBonito)}"><option value="" ${item.pintura ? '' : 'selected'}>Não informada</option><option value="sim" ${item.pintura === 'sim' ? 'selected' : ''}>Sim</option><option value="nao" ${item.pintura === 'nao' ? 'selected' : ''}>Não</option></select></p>`;
                        } else if (item._condicoesAutomaticas || item.pintura === 'sim' || item.pintura === 'nao') {
                            const pintura = item.pintura === 'sim' ? 'Sim' : item.pintura === 'nao' ? 'Não' : 'Não informada';
                            textoHTML += `<p><i class="fa-solid fa-paintbrush" aria-hidden="true"></i> <strong>Pintura:</strong> ${pintura}</p>`;
                        }

                        const subitemComFuncionando = item.local === 'quarto' && item.item_type === 'luzes' && ['foto_luz', 'topo', 'leitura', 'verde'].includes(normalizarIdentificadorQuarto(item.subitem));
                        if (subitemComFuncionando) {
                            const quantidadeFuncionando = Number.parseInt(item.quantidade_funcionando ?? 0, 10) || 0;
                            textoHTML += podeEditarSubitem
                                ? `<p><i class="fa-solid fa-lightbulb" aria-hidden="true"></i> <strong>Funcionando:</strong> <button type="button" class="quarto-campo-inline" data-editar-funcionando title="Clique para alterar a quantidade"><span>${quantidadeFuncionando}</span><i class="fa-solid fa-pen" aria-hidden="true"></i></button></p>`
                                : `<p><i class="fa-solid fa-lightbulb" aria-hidden="true"></i> <strong>Funcionando:</strong> ${quantidadeFuncionando}</p>`;
                        }

                        if (!item._condicoesAutomaticas && normalizarIdentificadorQuarto(item?.subitem) !== 'cama' && item.medidas && item.medidas.toLowerCase() !== 'n/a') {
                            textoHTML += `<p><i class="fa-solid fa-ruler-combined" aria-hidden="true"></i> <strong>Medidas:</strong> ${escaparTextoCard(item.medidas)}</p>`;
                        }

                        const observacoesAtual = item.observacoes || '';
                        const observacoesHTML = podeEditarSubitem
                            ? `<button type="button" class="quarto-campo-inline quarto-observacoes-inline" data-editar-observacoes title="Clique para editar as observações"><span>${escaparTextoCard(observacoesAtual || 'Nenhuma')}</span><i class="fa-solid fa-pen" aria-hidden="true"></i></button>`
                            : `<span>${escaparTextoCard(observacoesAtual || 'Nenhuma')}</span>`;
                        textoHTML += `<p class="quarto-linha-observacoes"><i class="fa-solid fa-comment-dots" aria-hidden="true"></i> <strong>Observações:</strong> ${observacoesHTML}</p>`;
                        const atualizacaoHTML = `<i class="fa-solid fa-clock-rotate-left" aria-hidden="true"></i><span>Atualizado em: ${escaparTextoCard(item.ultima_atualizacao_data)} · ${escaparTextoCard(item.ultima_atualizacao_usuario)}</span>`;

                        /* ==========================================================
                           QUARTOS — FOTOS DO SUBITEM / GALERIA GLOBAL
                           ========================================================== */
                        const fotosSubitem = [1, 2, 3]
                            .map(i => ({ id: Number(item.id), campoFoto: `foto${i}`, imagem: item[`foto${i}`] || null }))
                            .filter(foto => foto.imagem);
                        const campoFotoVazio = [1, 2, 3].map(i => `foto${i}`).find(campo => !item[campo]);
                        const podeGerirFotos = window.gatmanPodeEditarQuarto === true && !item._virtual;
                        const fotosHTML = fotosSubitem.map((foto, indice) => `
                            <button type="button" class="quarto-foto-miniatura" data-quarto-foto="${indice}" aria-label="Abrir foto ${indice + 1} de ${nomeBonito}">
                                <img src="${foto.imagem}" alt="Foto de ${nomeBonito}" loading="lazy">
                            </button>
                        `).join('');
                        const adicionarFotoHTML = campoFotoVazio
                            ? `<button type="button" class="btn-adicionar-foto quarto-adicionar-foto" data-quarto-adicionar-foto="${campoFotoVazio}" ${podeGerirFotos ? '' : 'disabled'} title="${podeGerirFotos ? 'Adicionar foto' : 'Sem foto'}" aria-label="${podeGerirFotos ? 'Adicionar foto' : 'Sem foto'}"><i class="fa-solid fa-camera" aria-hidden="true"></i></button>`
                            : '';

                        divSubitem.innerHTML = `
                            <div class="imagens-quarto" aria-label="Fotos de ${nomeBonito}">${fotosHTML}${adicionarFotoHTML}</div>
                            <div class="quarto-subitem-conteudo"><div class="texto-inspecao">${textoHTML}</div><footer class="quarto-subitem-rodape" ${item._condicoesAutomaticas ? 'hidden' : ''}>${atualizacaoHTML}</footer></div>
                        `;

                        divSubitem.querySelectorAll('[data-quarto-foto]').forEach(botaoFoto => {
                            botaoFoto.addEventListener('click', () => {
                                if (typeof window.abrirGaleriaGatman !== 'function' || typeof window.criarAcoesGaleriaGatman !== 'function') {
                                    mostrarMensagem('A galeria de fotos ainda não foi carregada.', 'erro');
                                    return;
                                }
                                const acoes = window.criarAcoesGaleriaGatman({
                                    admin: podeGerirFotos,
                                    prefixo: 'quarto',
                                    substituir: 'php/substituir_foto_quarto.php',
                                    excluir: 'php/excluir_foto_quarto.php',
                                    atualizar: () => carregarDadosQuarto(quartoId)
                                });
                                window.abrirGaleriaGatman(fotosSubitem, Number(botaoFoto.dataset.quartoFoto), {
                                    admin: podeGerirFotos,
                                    ...acoes
                                });
                            });
                        });

                        divSubitem.querySelector('[data-quarto-adicionar-foto]')?.addEventListener('click', evento => {
                            evento.stopPropagation();
                            const criarAcoes = () => window.criarAcoesGaleriaGatman({
                                admin: podeGerirFotos,
                                prefixo: 'quarto',
                                substituir: 'php/substituir_foto_quarto.php',
                                excluir: 'php/excluir_foto_quarto.php',
                                atualizar: () => carregarDadosQuarto(quartoId)
                            });
                            const adicionar = async () => {
                                let idRegistro = Number(item.id) || 0;
                                if (!idRegistro && item._condicoesAutomaticas) {
                                    const resposta = await fetch('php/editar_subitem_quarto.php', {
                                        method: 'POST',
                                        headers: { 'Content-Type': 'application/json' },
                                        credentials: 'same-origin',
                                        body: JSON.stringify({
                                            id: null,
                                            campo: 'observacoes',
                                            valor: item.observacoes || '',
                                            identificador: {
                                                quarto_id: quartoId,
                                                local: item.local,
                                                item_type: item.item_type,
                                                subitem: 'condicoes'
                                            }
                                        })
                                    });
                                    const resultado = await resposta.json();
                                    if (!resposta.ok || !resultado.sucesso || !resultado.id) {
                                        throw new Error(resultado.mensagem || 'Não foi possível preparar as condições gerais para receber uma foto.');
                                    }
                                    idRegistro = Number(resultado.id);
                                }
                                if (!idRegistro) throw new Error('Não foi possível identificar o registro para anexar a foto.');
                                criarAcoes().onSubstituir({ id: idRegistro, campoFoto: campoFotoVazio, imagem: null });
                            };
                            adicionar().catch(erro => {
                                console.error('Erro ao preparar foto das condições gerais:', erro);
                                mostrarMensagem(erro.message || 'Não foi possível adicionar a foto.', 'erro');
                            });
                        });

                        const botaoEditarStatus = divSubitem.querySelector('[data-editar-status]');
                        botaoEditarStatus?.addEventListener('click', () => {
                            const seletorStatus = document.createElement('select');
                            seletorStatus.className = 'quarto-status-inline-select';
                            [
                                ['novo', 'Novo'],
                                ['bom', 'Bom'],
                                ['ruim', 'Ruim'],
                                ['manutencao', 'Atenção necessária'],
                                ['n/a', 'N/A']
                            ].forEach(([valor, rotulo]) => {
                                const opcao = new Option(rotulo, valor, false, valor === statusAtual);
                                seletorStatus.add(opcao);
                            });
                            botaoEditarStatus.replaceWith(seletorStatus);
                            seletorStatus.focus();
                            seletorStatus.addEventListener('change', () => salvarEdicaoSubitemQuarto(item.id, 'status', seletorStatus.value, quartoId, item));
                            seletorStatus.addEventListener('keydown', evento => {
                                if (evento.key === 'Escape') carregarDadosQuarto(quartoId);
                            });
                        });

                        const seletorStatusSimples = divSubitem.querySelector('[data-editar-status-simples]');
                        seletorStatusSimples?.addEventListener('change', () => {
                            if (seletorStatusSimples.value) salvarEdicaoSubitemQuarto(item.id, 'status', seletorStatusSimples.value, quartoId, item);
                        });

                        const seletorQuantidadeCabides = divSubitem.querySelector('[data-editar-quantidade-cabides]');
                        seletorQuantidadeCabides?.addEventListener('change', () => salvarEdicaoSubitemQuarto(item.id, 'unidades', seletorQuantidadeCabides.value, quartoId, item));

                        const seletorPintura = divSubitem.querySelector('[data-editar-pintura]');
                        seletorPintura?.addEventListener('change', () => salvarEdicaoSubitemQuarto(item.id, 'pintura', seletorPintura.value, quartoId, item));

                        const seletorGrelha = divSubitem.querySelector('[data-editar-grelha]');
                        const registoGrelha = itensDoTipo.find(registro => normalizarIdentificadorQuarto(registro?.subitem) === 'grelha');
                        seletorGrelha?.addEventListener('change', () => {
                            if (!registoGrelha?.id || !seletorGrelha.value) return;
                            salvarEdicaoSubitemQuarto(registoGrelha.id, 'status', seletorGrelha.value, quartoId, registoGrelha);
                        });

                        divSubitem.querySelectorAll('[data-editar-tv-dado]').forEach(botao => {
                            botao.addEventListener('click', () => {
                                const campo = botao.dataset.editarTvDado;
                                const rotulo = campo.charAt(0).toLocaleUpperCase('pt-BR') + campo.slice(1);
                                const editor = document.createElement('span');
                                editor.className = 'quarto-tv-editor';
                                const input = document.createElement('input');
                                input.type = 'text';
                                input.maxLength = 150;
                                input.value = item[campo] || '';
                                input.setAttribute('aria-label', rotulo);
                                const salvar = document.createElement('button');
                                salvar.type = 'button'; salvar.title = 'Salvar'; salvar.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i>';
                                const cancelar = document.createElement('button');
                                cancelar.type = 'button'; cancelar.title = 'Cancelar'; cancelar.innerHTML = '<i class="fa-solid fa-xmark" aria-hidden="true"></i>';
                                salvar.addEventListener('click', () => salvarEdicaoSubitemQuarto(item.id, campo, input.value, quartoId, item));
                                cancelar.addEventListener('click', () => carregarDadosQuarto(quartoId));
                                editor.append(input, salvar, cancelar);
                                botao.replaceWith(editor);
                                input.focus();
                            });
                        });

                        divSubitem.querySelectorAll('[data-editar-tv-status]').forEach(seletor => {
                            seletor.addEventListener('change', () => {
                                if (!seletor.value) return;
                                const subitem = seletor.dataset.editarTvStatus;
                                const registro = itensDoTipo.find(registroAtual => normalizarIdentificadorQuarto(registroAtual?.subitem) === subitem);
                                const identificador = registro || { local: 'quarto', item_type: 'moveis', subitem };
                                salvarEdicaoSubitemQuarto(registro?.id || null, 'status', seletor.value, quartoId, identificador);
                            });
                        });

                        const seletorQuantidadeCamas = divSubitem.querySelector('[data-editar-quantidade-camas]');
                        seletorQuantidadeCamas?.addEventListener('change', () => {
                            if (seletorQuantidadeCamas.value) salvarEdicaoSubitemQuarto(item.id, 'unidades', seletorQuantidadeCamas.value, quartoId, item);
                        });

                        const seletorStatusColchao = divSubitem.querySelector('[data-editar-status-colchao]');
                        const registroColchao = itensDoTipo.find(registroAtual => normalizarIdentificadorQuarto(registroAtual?.subitem) === 'colchao');
                        seletorStatusColchao?.addEventListener('change', () => {
                            if (!seletorStatusColchao.value) return;
                            const identificador = registroColchao || { local: 'quarto', item_type: 'moveis', subitem: 'colchao' };
                            salvarEdicaoSubitemQuarto(registroColchao?.id || null, 'status', seletorStatusColchao.value, quartoId, identificador);
                        });

                        const botaoMedidaColchao = divSubitem.querySelector('[data-editar-medida-colchao]');
                        botaoMedidaColchao?.addEventListener('click', () => {
                            const input = document.createElement('input');
                            input.type = 'text'; input.maxLength = 150; input.className = 'quarto-status-inline-select'; input.value = item.medidas || ''; input.setAttribute('aria-label', 'Medida do colchão');
                            botaoMedidaColchao.replaceWith(input); input.focus();
                            const salvar = () => salvarEdicaoSubitemQuarto(item.id, 'medidas', input.value, quartoId, item);
                            input.addEventListener('keydown', evento => { if (evento.key === 'Enter') { evento.preventDefault(); input.blur(); } if (evento.key === 'Escape') carregarDadosQuarto(quartoId); });
                            input.addEventListener('blur', salvar, { once: true });
                        });

                        const botaoEditarFuncionando = divSubitem.querySelector('[data-editar-funcionando]');
                        botaoEditarFuncionando?.addEventListener('click', () => {
                            const campoQuantidade = document.createElement('input');
                            campoQuantidade.type = 'number';
                            campoQuantidade.min = '0';
                            campoQuantidade.max = '8';
                            campoQuantidade.step = '1';
                            campoQuantidade.className = 'quarto-status-inline-select';
                            campoQuantidade.value = String(Number.parseInt(item.quantidade_funcionando ?? 0, 10) || 0);
                            botaoEditarFuncionando.replaceWith(campoQuantidade);
                            campoQuantidade.focus();
                            campoQuantidade.select();
                            let cancelarQuantidade = false;
                            const salvarQuantidade = () => {
                                if (cancelarQuantidade) return;
                                const quantidade = Math.max(0, Math.min(8, Number.parseInt(campoQuantidade.value, 10) || 0));
                                salvarEdicaoSubitemQuarto(item.id, 'quantidade_funcionando', quantidade, quartoId, item);
                            };
                            campoQuantidade.addEventListener('blur', salvarQuantidade, { once: true });
                            campoQuantidade.addEventListener('keydown', evento => {
                                if (evento.key === 'Enter') { evento.preventDefault(); campoQuantidade.blur(); }
                                if (evento.key === 'Escape') { cancelarQuantidade = true; carregarDadosQuarto(quartoId); }
                            });
                        });

                        const botaoEditarObservacoes = divSubitem.querySelector('[data-editar-observacoes]');
                        botaoEditarObservacoes?.addEventListener('click', () => {
                            const painelObservacoes = botaoEditarObservacoes.closest('.quartos-ambientes-expansiveis');
                            painelObservacoes?.classList.add('editando-observacoes');
                            const editorObs = document.createElement('div');
                            editorObs.className = 'quarto-editor-observacoes';
                            const textarea = document.createElement('textarea');
                            textarea.value = observacoesAtual;
                            textarea.rows = 3;
                            textarea.setAttribute('aria-label', `Observações de ${nomeBonito}`);
                            const botoes = document.createElement('div');
                            botoes.className = 'quarto-editor-observacoes-acoes';
                            botoes.innerHTML = '<button type="button" data-salvar-observacoes title="Salvar"><i class="fa-solid fa-check"></i></button><button type="button" data-cancelar-observacoes title="Cancelar"><i class="fa-solid fa-xmark"></i></button>';
                            editorObs.append(textarea, botoes);
                            botaoEditarObservacoes.replaceWith(editorObs);
                            const ajustarAlturaObservacoes = () => {
                                textarea.style.height = 'auto';
                                textarea.style.height = `${textarea.scrollHeight}px`;
                            };
                            textarea.addEventListener('input', ajustarAlturaObservacoes);
                            ajustarAlturaObservacoes();
                            textarea.focus();
                            botoes.querySelector('[data-salvar-observacoes]').addEventListener('click', () => salvarEdicaoSubitemQuarto(item.id, 'observacoes', textarea.value, quartoId, item));
                            botoes.querySelector('[data-cancelar-observacoes]').addEventListener('click', () => carregarDadosQuarto(quartoId));
                        });

                        tipoDetails.appendChild(divSubitem);
                    });

                    localWrapper.appendChild(tipoDetails);
                });

                const statusLocalFinal = calcularStatusDoLocal(statusDosTipos);
                const statusClasseLocal = 'status-' + (statusLocalFinal || 'na').toLowerCase().replace(/\s+/g, '-');
                localWrapper.classList.add(statusClasseLocal);

                // Cor para quadro-local
                const corLocal = obterCorPorStatus(statusLocalFinal, 'local');
                localWrapper.dataset.statusPrioridade = normalizarStatusQuarto(statusLocalFinal);
                localWrapper.dataset.corPrioridade = corLocal;
                localWrapper.style.backgroundImage = `linear-gradient(to right, ${corLocal} 0%, #ffffff 70%, #ffffff 100%)`;
                localWrapper.style.border = `2px solid ${corLocal}`;
                localWrapper.style.borderRadius = '10px';
                localWrapper.style.marginBottom = '12px';
                localWrapper.style.padding = '8px';

                // Insere o summary como nó. Reatribuir innerHTML aqui recriava
                // os subitens e removia os handlers da galeria e da edição inline.
                const summaryLocal = document.createElement('summary');
                summaryLocal.innerHTML = `${nomeLocal.toUpperCase()} <span class="status-tag ${statusClasseLocal}">Status: ${statusLocalFinal}</span>`;
                localWrapper.prepend(summaryLocal);

                container.appendChild(localWrapper);
            }

            // Ambientes expansíveis lado a lado e grupos expansíveis por linha.
            // Os subitens são movidos como nós para preservar eventos de edição/fotos.
            const ordemAmbientes = ['quarto', 'casa_banho'];
            const ambientesRenderizados = Array.from(container.querySelectorAll('.quadro-local[data-local]'))
                .sort((a, b) => {
                    const indiceA = ordemAmbientes.indexOf(a.dataset.local);
                    const indiceB = ordemAmbientes.indexOf(b.dataset.local);
                    return (indiceA < 0 ? ordemAmbientes.length : indiceA) - (indiceB < 0 ? ordemAmbientes.length : indiceB);
                });
            const rotuloLocal = local => nomesFormatados.local[local] || local;
            const ambientesUI = document.createElement('div');
            ambientesUI.className = 'quartos-ambientes-expansiveis';
            const renderizarGradeAmbiente = (grade, grupos, ativo = null, subitemAtivo = null, atualizarCabecalho = () => {}) => {
                grupos.forEach(grupo => {
                    const areaSubitens = grupo.querySelector(':scope > .quartos-card-subitens');
                    grupo._quartosSubitens?.forEach(subitem => areaSubitens?.appendChild(subitem));
                    grupo.classList.remove('aberto', 'modo-subitem');
                });
                grade.replaceChildren();
                grade.classList.toggle('expandida', Boolean(ativo));
                grade.classList.toggle('modo-subitem', Boolean(subitemAtivo));

                if (!ativo) {
                    grupos.forEach(grupo => grade.appendChild(grupo));
                    while (grade.children.length % 9 !== 0) {
                        const vazio = document.createElement('div');
                        vazio.className = 'quartos-item vazio';
                        vazio.setAttribute('aria-hidden', 'true');
                        grade.appendChild(vazio);
                    }
                    atualizarCabecalho(null, null);
                    return;
                }

                grupos.forEach(grupo => grade.appendChild(grupo));
                ativo.classList.add('aberto');
                if (subitemAtivo) ativo.classList.add('modo-subitem');
                const subitens = ativo._quartosSubitens || [];
                const faixa = document.createElement('div');
                faixa.className = 'quartos-subitens-faixa';
                subitens.forEach((subitem, indice) => {
                    if (subitem === subitemAtivo) return;
                    const miniatura = document.createElement('button');
                    miniatura.type = 'button';
                    miniatura.className = 'quartos-subitem-minimizado';
                    miniatura.style.setProperty('--quartos-cor-prioridade', subitem.style.getPropertyValue('--quartos-cor-prioridade') || '#9e9e9e');
                    const icone = document.createElement('i');
                    icone.className = `fa-solid ${iconeSubitem(subitem.dataset.nomeSubitem)}`;
                    icone.setAttribute('aria-hidden', 'true');
                    const rotulo = document.createElement('span');
                    rotulo.textContent = subitem.dataset.nomeSubitem || `Subitem ${indice + 1}`;
                    miniatura.append(icone, rotulo);
                    miniatura.addEventListener('click', () => renderizarGradeAmbiente(grade, grupos, ativo, subitem, atualizarCabecalho));
                    faixa.appendChild(miniatura);
                });
                grade.appendChild(faixa);

                if (subitemAtivo) {
                    const destaque = document.createElement('section');
                    destaque.className = 'quartos-subitem-destaque';
                    destaque.style.setProperty('--quartos-cor-prioridade', subitemAtivo.style.getPropertyValue('--quartos-cor-prioridade') || '#3ab826');
                    destaque.appendChild(subitemAtivo);
                    grade.appendChild(destaque);
                }
                atualizarCabecalho(ativo, subitemAtivo);
            };

            ambientesRenderizados.forEach((noAmbiente, indiceAmbiente) => {
                const local = noAmbiente.dataset.local;
                const ambiente = document.createElement('section');
                ambiente.className = 'quartos-ambiente inicial';
                ambiente.dataset.local = local;
                ambiente.style.setProperty('--quartos-cor-prioridade', noAmbiente.dataset.corPrioridade || '#9e9e9e');
                ambiente.style.setProperty('--quartos-cor-contexto', local === 'casa_banho' ? '#0e9f8a' : '#3977d5');

                const header = document.createElement('button');
                header.type = 'button';
                header.className = 'quartos-ambiente-header';
                const iconeAmbiente = document.createElement('i');
                iconeAmbiente.className = `fa-solid ${local === 'casa_banho' ? 'fa-bath' : 'fa-bed'}`;
                iconeAmbiente.setAttribute('aria-hidden', 'true');
                const headerTitulo = document.createElement('span');
                headerTitulo.className = 'quartos-ambiente-titulo';
                headerTitulo.textContent = rotuloLocal(local);
                const headerResumo = document.createElement('small');
                headerResumo.className = 'quartos-ambiente-resumo';
                header.append(iconeAmbiente, headerTitulo, headerResumo);
                header.addEventListener('click', () => {
                    const jaEstavaAtivo = ambiente.classList.contains('ativo');
                    ambientesUI.querySelectorAll('.quartos-ambiente').forEach(card => {
                        const voltarVisaoInicial = jaEstavaAtivo;
                        card.classList.toggle('inicial', voltarVisaoInicial);
                        card.classList.toggle('ativo', !voltarVisaoInicial && card === ambiente);
                        card.classList.toggle('recolhido', !voltarVisaoInicial && card !== ambiente);
                        if (card._quartosHeaderInicial) {
                            card._quartosHeaderInicial.titulo.textContent = card._quartosHeaderInicial.nome;
                            card._quartosHeaderInicial.resumo.textContent = voltarVisaoInicial
                                ? card._quartosHeaderInicial.grupos
                                : '';
                        }
                    });
                    ambientesUI.classList.toggle('com-destaque', Boolean(ambiente.querySelector('.quartos-grade-itens.modo-subitem')));
                    if (jaEstavaAtivo) ambientesUI.classList.remove('com-destaque');
                });

                const conteudo = document.createElement('div');
                conteudo.className = 'quartos-ambiente-conteudo';
                const grade = document.createElement('div');
                grade.className = 'quartos-grade-itens';
                const grupos = Array.from(noAmbiente.querySelectorAll(':scope > .card-tipo'));
                const cardsGrupo = [];
                let atualizarResumoAmbiente = () => {};

                grupos.forEach((grupo, indiceGrupo) => {
                    const resumo = grupo.querySelector(':scope > summary');
                    const nome = (resumo?.firstChild?.textContent || `Grupo ${indiceGrupo + 1}`).trim();
                    const status = resumo?.querySelector('.status-tag')?.textContent.trim() || 'N/A';
                    const cor = grupo.style.borderColor || '#3ab826';
                    const tipo = grupo.dataset.tipoGrupo || '';
                    const iconesGrupo = {
                        porta: 'fa-door-closed', janela: 'fa-window-maximize', janelas: 'fa-window-maximize',
                        parede: 'fa-border-all', paredes: 'fa-border-all', luzes: 'fa-lightbulb',
                        piso: 'fa-grip', teto: 'fa-house', moveis: 'fa-couch', lavatorio: 'fa-sink',
                        banho: 'fa-shower', sanita: 'fa-toilet'
                    };
                    const item = document.createElement('article');
                    item.className = 'quartos-item';
                    item.dataset.tipoGrupo = nome;
                    item.dataset.nomeGrupo = nome;
                    item.dataset.status = normalizarStatusQuarto(status);
                    item.style.setProperty('--quartos-cor-status', cor);
                    const itemHeader = document.createElement('button');
                    itemHeader.type = 'button';
                    itemHeader.className = 'quartos-item-header';
                    itemHeader.innerHTML = `<i class="fa-solid ${iconesGrupo[tipo] || 'fa-cube'}" aria-hidden="true"></i><h3>${nome}</h3><span>${status}</span>`;
                    itemHeader.addEventListener('click', evento => {
                        evento.stopPropagation();
                        const estavaAberto = item.classList.contains('aberto');
                        const estaEmDestaqueSubitem = grade.classList.contains('modo-subitem');
                        renderizarGradeAmbiente(grade, cardsGrupo, estavaAberto && !estaEmDestaqueSubitem ? null : item, null, atualizarResumoAmbiente);
                    });
                    item.appendChild(itemHeader);

                    const resumoOriginal = grupo.querySelector(':scope > summary');
                    resumoOriginal?.remove();
                    while (grupo.firstChild) item.appendChild(grupo.firstChild);
                    const areaSubitens = document.createElement('div');
                    areaSubitens.className = 'quartos-card-subitens';
                    Array.from(item.querySelectorAll(':scope > .detalhes-subitem')).forEach(subitem => {
                        subitem.classList.add('quartos-subitem-conteudo');
                        subitem.dataset.nomeSubitem = subitem.querySelector('.texto-inspecao p:first-child strong')?.textContent.trim() || 'Subitem';
                        areaSubitens.appendChild(subitem);
                    });
                    item.appendChild(areaSubitens);
                    item._quartosSubitens = Array.from(areaSubitens.children);
                    grupo.replaceWith(item);
                    cardsGrupo.push(item);
                });
                atualizarResumoAmbiente = (grupoAtivo, subitemAtivo) => {
                    headerTitulo.textContent = rotuloLocal(local);
                    headerResumo.textContent = ambiente.classList.contains('ativo') ? '' : cardsGrupo.map(grupo => grupo.dataset.nomeGrupo).join(' · ');
                    ambientesUI.classList.toggle('com-destaque', Boolean(subitemAtivo) && ambiente.classList.contains('ativo'));
                };
                ambiente._quartosHeaderInicial = {
                    titulo: headerTitulo,
                    resumo: headerResumo,
                    nome: rotuloLocal(local),
                    grupos: cardsGrupo.map(grupo => grupo.dataset.nomeGrupo).join(' · ')
                };
                renderizarGradeAmbiente(grade, cardsGrupo, null, null, atualizarResumoAmbiente);

                grade.addEventListener('click', evento => {
                    const subitem = evento.target.closest('.quartos-card-subitens > .detalhes-subitem');
                    if (!subitem || evento.target.closest('button, input, select, textarea, a, label')) return;
                    const itemPai = subitem.closest('.quartos-item');
                    if (!itemPai?.classList.contains('aberto')) return;
                    evento.preventDefault();
                    renderizarGradeAmbiente(grade, cardsGrupo, itemPai, subitem, atualizarResumoAmbiente);
                });

                conteudo.appendChild(grade);
                ambiente.append(header, conteudo);
                ambientesUI.appendChild(ambiente);
            });

            container.replaceChildren(ambientesUI);


        } catch (error) {
            console.error('Erro fatal em renderizarDadosQuarto:', error);
            const container = document.getElementById('visualizacaoQuarto');
            container.innerHTML = '<p>Ocorreu um erro ao carregar os dados do quarto.</p>';
        }

        function obterCorPorStatus(status, tipoElemento) {
            const coresBase = {
                local: {
                    novo: '#8187d9', 
                    bom: '#4caf50',
                    ruim: '#fffb05',
                    manutencao: '#fc2a2a',
                    'n/a': '#9e9e9e'
                },
                tipo: {
                    novo:'#3a46ec',
                    bom: '#4caf50',
                    ruim: '#f8f553',
                    manutencao: '#e71414',
                    'n/a': '#bdbdbd'
                },
                subitem: {
                    novo:'#0717fa',
                    bom: '#a5d6a7',
                    ruim: '#f0ee83',
                    manutencao: '#e71414',
                    'n/a': '#e0e0e0'
                }
            };

            const corGrupo = coresBase[tipoElemento] || coresBase.subitem;
            const statusNormalizado = normalizarStatusQuarto(status);
            return corGrupo[statusNormalizado] || corGrupo['n/a'];
        }

    }
   // Troca de quarto: sincroniza os formulários e carrega a visualização uma vez.
        const dropdown = document.getElementById('quartoSelect');
        dropdown?.addEventListener('change', function() {
            const quartoIdSelecionado = this.value;
            if (!quartoIdSelecionado) {
                document.getElementById('cabecalhoQuarto').innerHTML = '';
                document.getElementById('visualizacaoQuarto').innerHTML = '';
                return;
            }
            trocarQuarto(quartoIdSelecionado);
        });

        function criarItemInspecao(nome, estado) {
        const div = document.createElement('div');
        div.className = `item-inspecao ${nome} ${estado.toLowerCase()}`;
        div.textContent = `${nome.charAt(0).toUpperCase() + nome.slice(1)} - ${estado}`;
        return div;
    }

//Função para adicionar novo campo----------------------------------------------------------------------------------------
/*
    // Função principal para carregar os campos quando a página é aberta-------------------------------------------------------------------------
    document.addEventListener('DOMContentLoaded', function() {
        carregarCamposExistentes();
    });

    // Função para adicionar novo campo (mantém a mesma)
    function adicionarNovoCampo() {
        const nomeCampo = document.getElementById('nomeCampo').value;
        const qtdFotos = parseInt(document.getElementById('fotoCampo').value);
        const quartoId = document.getElementById('room_edit').value;


        if (!nomeCampo) {
            alert('Por favor, insira um nome para o campo');
            return;
        }

        const campoId = 'campo_' + Date.now();
        criarCampoNaTela(campoId, nomeCampo);
        document.getElementById('nomeCampo').value = '';
    }

    // Função para mostrar preview da foto antes de enviar
    function showPreview(input, campoId, index) {
        if (input.files && input.files[0]) {
            const reader = new FileReader();
            
            reader.onload = function(e) {
                let preview = document.getElementById(`${campoId}_foto${index}_preview`);
                if (!preview) {
                    preview = document.createElement('img');
                    preview.id = `${campoId}_foto${index}_preview`;
                    preview.className = 'foto-preview';
                    input.parentNode.insertBefore(preview, input.nextSibling);
                }
                preview.src = e.target.result;
            };
            
            reader.readAsDataURL(input.files[0]);
        }
    }

    // Função para salvar campo
    function salvarCampo(campoId) {
        const formData = new FormData();
        const container = document.getElementById(campoId);
        const quartoId = document.getElementById('room_edit').value;
        // Adiciona dados básicos
        formData.append('acao', 'salvar');
        formData.append('campo_id', campoId);
        formData.append('campo_nome', container.querySelector('input[name="campo_nome"]').value);
        formData.append('status', container.querySelector(`select[name="${campoId}_status"]`).value);
        formData.append('observacao', container.querySelector(`textarea[name="${campoId}_observacao"]`).value);
        formData.append('quarto_id', quartoId);

        // Adiciona fotos
        for (let i = 1; i <= 2; i++) {
            const fileInput = container.querySelector(`input[name="${campoId}_foto${i}"]`);
            if (fileInput && fileInput.files[0]) {
                formData.append(`foto_${i}`, fileInput.files[0]);
            }
        }

        // Envia via AJAX
        fetch('php/processa_campos.php', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                alert('Campo salvo com sucesso!');
                // Atualiza previews com novos caminhos se fotos foram enviadas
                if (data.fotos) {
                    for (let i = 1; i <= 2; i++) {
                        if (data.fotos[`foto${i}`]) {
                            const preview = document.getElementById(`${campoId}_foto${i}_preview`);
                            if (preview) {
                                preview.src = data.fotos[`foto${i}`];
                            }
                        }
                    }
                }
            } else {
                alert('Erro ao salvar: ' + (data.message || 'Erro desconhecido'));
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Erro ao conectar com o servidor');
        });
    }

    // Função para excluir campo
    function excluirCampo(campoId) {
        if (!confirm('Tem certeza que deseja excluir este campo?')) {
            return;
        }
        
        fetch('php/processa_campos.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: `acao=excluir&campo_id=${campoId}`
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                document.getElementById(campoId).remove();
                alert('Campo excluído com sucesso!');
            } else {
                alert('Erro ao excluir: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Erro ao conectar com o servidor');
        });
    }

    // Carrega campos do banco de dados
    function carregarCamposExistentes() {
        fetch('php/carrega_campos.php')
            .then(response => {
                if (!response.ok) throw new Error('Erro na rede');
                return response.json();
            })
            .then(data => {
                if (data.success && data.campos) {
                    data.campos.forEach(campo => {
                        criarCampoNaTela(
                            campo.campo_id,
                            campo.nome,
                            campo.status,
                            campo.observacao,
                            campo.foto1,
                            campo.foto2,
                            campo.quarto_id
                        );
                    });
                }
            })
            .catch(error => {
                console.error('Erro ao carregar campos:', error);
                alert('Erro ao carregar campos existentes');
            });
    }

    // Função para criar campos na tela (novos ou existentes)
    function criarCampoNaTela(campoId, nomeCampo, status = 'Novo', observacao = '', foto1Path = null, foto2Path = null, quartoId) {
        const container = document.getElementById('camposAdicionados');
        if (!container) {
            console.error('Container de campos não encontrado');
            return;
        }

        // Determina quantas fotos existem
        const temFotos = (foto1Path ? 1 : 0) + (foto2Path ? 1 : 0);
        
        // HTML para as fotos
        let htmlFotos = '';
        for (let i = 1; i <= 2; i++) {
            const fotoPath = i === 1 ? foto1Path : foto2Path;
            const preview = fotoPath ? `<img src="${fotoPath}" id="${campoId}_foto${i}_preview" class="foto-preview">` : '';
            
            htmlFotos += `
                <div class="foto-upload">
                    <label>Foto ${i}:</label>
                    ${preview}
                    <input type="file" 
                        name="${campoId}_foto${i}" 
                        accept="image/*" 
                        onchange="showPreview(this, '${campoId}', ${i})">
                    ${fotoPath ? `<input type="hidden" name="${campoId}_foto${i}_path" value="${fotoPath}">` : ''}
                </div>
            `;
        }

        // HTML completo do campo
        const novoCampoHTML = `
            <div class="campo-container" id="${campoId}">
                <fieldset>
                    <legend>${nomeCampo}</legend>
                    <input type="hidden" name="campo_id" value="${campoId}">
                    <input type="hidden" name="campo_nome" value="${nomeCampo}">
                    
                    <label>Quarto: ${quartoId}</label><br><br>

                    <label>Status:</label>
                    <select name="${campoId}_status" required>
                        <option value="Novo" ${status === 'Novo' ? 'selected' : ''}>Novo</option>
                        <option value="Bom" ${status === 'Bom' ? 'selected' : ''}>Bom</option>
                        <option value="Ruim" ${status === 'Ruim' ? 'selected' : ''}>Ruim</option>
                        <option value="Atenção necessária" ${status === 'Atenção necessária' ? 'selected' : ''}>Atenção necessária</option>
                    </select><br><br>
                    
                    <label>Observação:</label><br>
                    <textarea name="${campoId}_observacao" rows="3">${observacao || ''}</textarea><br><br>
                    
                    ${htmlFotos}
                    
                    <button type="button" onclick="salvarCampo('${campoId}')">Salvar</button>
                    <button type="button" onclick="excluirCampo('${campoId}')">Excluir</button>
                </fieldset>
            </div>
        `;
        
        container.insertAdjacentHTML('beforeend', novoCampoHTML);
    }*/

//Média para o campo condições gerais--------------------------------------------------------------------------------

    const mapaItens = {
        'quarto': itensQuartos,
        'casa_banho': itensCasaBanho
    };

    function getComponentesRelevantes(ambiente, tipo) {
        return (mapaItens[ambiente] || [])
            .filter(item =>
                normalizarIdentificadorQuarto(item.item_type) === normalizarIdentificadorQuarto(tipo) &&
                !['condicoes', 'grelha'].includes(normalizarIdentificadorQuarto(item.subitem))
            )
            .map(item => normalizarIdentificadorQuarto(item.subitem));
    }

    function calcularStatusCondicoesGerais(itensGrupo, ambiente, tipo) {
        try {
            if (!itensGrupo || !Array.isArray(itensGrupo)) {
                console.error('itensGrupo não é um array válido:', itensGrupo);
                return 'N/A';
            }
            const componentesRelevantes = getComponentesRelevantes(ambiente, tipo);
            const statusPorComponente = new Map();
            componentesRelevantes.forEach(nome => statusPorComponente.set(nome, 'n/a'));
            (itensGrupo || []).forEach(item => {
                const nome = normalizarIdentificadorQuarto(item?.subitem);
                if (nome && componentesRelevantes.includes(nome)) {
                    statusPorComponente.set(nome, normalizarStatusQuarto(item.status));
                }
            });

            const statusComponentes = [...statusPorComponente.values()]
                .filter(status => status !== 'n/a');
            if (statusComponentes.length === 0) return 'N/A';

            // Atenção/manutenção prevalece sobre qualquer outro estado.
            if (statusComponentes.includes('manutencao')) return 'manutencao';
            if (statusComponentes.length === componentesRelevantes.length && statusComponentes.every(status => status === 'novo')) return 'Novo';

            const quantidadeRuim = statusComponentes.filter(status => status === 'ruim').length;
            const quantidadeBom = statusComponentes.filter(status => status === 'bom' || status === 'novo').length;

            // Novo conta como Bom na média quando o grupo não é totalmente Novo.
            // Ruim exige maioria estrita; empate e maioria Bom resultam em Bom.
            return quantidadeRuim > quantidadeBom ? 'Ruim' : 'Bom';
        } catch (error) {
            console.error('Erro ao calcular status:', error);
            return 'N/A';
        }
    }

    function adicionarStatusAutomaticoCondicoes(dados) {
        const grupos = new Map();
        dados.forEach(item => {
            const ambiente = normalizarIdentificadorQuarto(item.local);
            const tipo = normalizarIdentificadorQuarto(item.item_type);
            if (!tiposCondicoesGeraisAutomaticas[ambiente]?.includes(tipo)) return;
            const chave = `${item.quarto_id}|${ambiente}|${tipo}`;
            if (!grupos.has(chave)) grupos.set(chave, { quarto_id: item.quarto_id, ambiente, tipo, itens: [] });
            grupos.get(chave).itens.push(item);
        });
        grupos.forEach(grupo => {
            const status = calcularStatusCondicoesGerais(grupo.itens, grupo.ambiente, grupo.tipo);
            const existente = dados.find(item => String(item.quarto_id) === String(grupo.quarto_id) && normalizarIdentificadorQuarto(item.local) === grupo.ambiente && normalizarIdentificadorQuarto(item.item_type) === grupo.tipo && normalizarIdentificadorQuarto(item.subitem) === 'condicoes');
            if (existente) existente.status = status;
            else dados.push({ quarto_id: grupo.quarto_id, local: grupo.ambiente, item_type: grupo.tipo, subitem: 'condicoes', data_manutencao: null, status });
        });
        return dados;
    }

//Média condições Quarto/CB
    function calcularStatusDoLocal(statusDosTipos) {
        try {
            const statusList = statusDosTipos
                .map(normalizarStatusQuarto)
                .filter(status => status !== 'n/a');

            if (statusList.length === 0) return 'N/A';

            if (statusList.includes('manutencao')) {
                return 'manutencao';
            }

            const contagemBom = statusList.filter(s => s === 'bom').length;
            const contagemRuim = statusList.filter(s => s === 'ruim').length;
            const contagemNovo = statusList.filter(s => s === 'novo').length;

            if (contagemRuim > contagemBom) return 'Ruim';
            if (contagemBom > contagemRuim) return 'Bom';
            if (contagemNovo === statusList.length) return 'Novo';
            if (contagemBom === contagemRuim && contagemBom > 0) return 'Bom';

            return 'Bom';
        } catch (error) {
            console.error('Erro ao calcular status do local:', error);
            return 'N/A';
        }
    }
//Média condições geral
    function calcularMediaGeral(statusList) {
        try {
            const lista = statusList
                .map(normalizarStatusQuarto)
                .filter(status => status !== 'n/a');

            if (lista.length === 0) return 'N/A';

            if (lista.includes('manutencao')) {
                return 'manutencao';
            }

            const contagemBom = lista.filter(s => s === 'bom').length;
            const contagemRuim = lista.filter(s => s === 'ruim').length;
            const contagemNovo = lista.filter(s => s === 'novo').length;

            if (contagemRuim > contagemBom) return 'Ruim';
            if (contagemBom > contagemRuim) return 'Bom';
            if (contagemNovo === lista.length) return 'Novo';
            if (contagemBom === contagemRuim && contagemBom > 0) return 'Bom';

            return 'Bom';
        } catch (error) {
            console.error('Erro ao calcular média geral:', error);
            return 'N/A';
        }
    }

// Pendências cabeçalho
    function coletarPendencias(dados) {
        const pendencias = [];
        
        dados.forEach(item => {
            if (normalizarStatusQuarto(item.status) === 'manutencao') {
                // Obtém os nomes formatados
                const local = nomesFormatados.local?.[item.local] || item.local || 'Outro';
                const tipo = nomesFormatados.item?.[item.item_type] || item.item_type || 'Item';
                let subitem = item.subitem;
                
                // Busca nome bonito se existir
                const subitemCatalogo = normalizarIdentificadorQuarto(item.subitem);
                const subitensLocal = nomesBonitos[item.local]?.[item.item_type];
                if (subitensLocal?.[item.subitem] || subitensLocal?.[subitemCatalogo]) {
                    subitem = subitensLocal[item.subitem] || subitensLocal[subitemCatalogo];
                }
                
                pendencias.push({
                    local,
                    tipo,
                    subitem,
                    observacoes: item.observacoes || 'Nenhuma'
                });
            }
        });
        
        return pendencias;
    }

document.addEventListener('DOMContentLoaded', () => {
    if (typeof breadcrumbGatman !== 'undefined') {
        breadcrumbGatman.iniciar({
            container: '.breadcrumb-gatman',
            inicioUrl: 'index.php',
            itens: quartoInicialPagina
                ? [{ nome: 'Status', url: 'quartos.php' }, { nome: `Quarto ${quartoInicialPagina}` }]
                : [{ nome: 'Status' }]
        });
    }
});
