
//Constantes com itens e nomes 
    const itensQuartos = [
        
		{ local: 'quarto', item_type: 'reforma', subitem: 'reforma' },
        { local: 'quarto', item_type: 'porta', subitem: 'guarnicoes' },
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
        { local: 'quarto', item_type: 'piso', subitem: 'rodape' },
        { local: 'quarto', item_type: 'piso', subitem: 'stopper' },

        { local: 'quarto', item_type: 'teto', subitem: 'condicoes' },
        { local: 'quarto', item_type: 'teto', subitem: 'sensor_incendio' },

        { local: 'quarto', item_type: 'moveis', subitem: 'condicoes' },
        { local: 'quarto', item_type: 'moveis', subitem: 'cabides' },
        { local: 'quarto', item_type: 'moveis', subitem: 'cofre' },
        { local: 'quarto', item_type: 'moveis', subitem: 'tv' },
        { local: 'quarto', item_type: 'moveis', subitem: 'controle' },
        { local: 'quarto', item_type: 'moveis', subitem: 'telefone' },
        { local: 'quarto', item_type: 'moveis', subitem: 'cama' }
        ];

    const itensCasaBanho = [
        { local: 'casa_banho', item_type: 'porta', subitem: 'condicoes' },
        { local: 'casa_banho', item_type: 'porta', subitem: 'guarnicoes' },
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
        null: 'Outros',
        outro: 'Outros'
        },

        item : {
        reforma: "Reforma e Pintura",
        porta:"Porta",
        parede:"Parede",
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
                fechadura: "Fechadura",
                macanetas: "Maçanetas",
                pilhas: "Pilhas (AA)"
            },
            parede: {
                "": "Parede",
                condicoes: "Condições Gerais",
                interruptores: "Interruptores",
                cabides: "Cabides",
                espelho: "Espelho",
                ar_condicionado: "Ar Condicionado",
                grelha: "Grelha do Ar Condicionado / Filtro HVAC",
                tampas: "Tampas",
                varao_cortinas: "Varão e Cortinas",
                tomadas: "Tomadas",
                quadro_luz: "Quadro de Luz"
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

// Seções
    function mostrarSecao(secao) {
        // Controla qual seção principal é visível
        ['listaStatus', 'formStatus', 'formExibicao'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.style.display = id === secao ? 'block' : 'none';
        });

        // Ativa o botão correto
        document.querySelectorAll('.top-bar button').forEach(btn => btn.classList.remove('active'));
        const idx = ['formExibicao', 'listaStatus', 'formStatus'].indexOf(secao);
        if (idx >= 0) document.querySelectorAll('.top-bar button')[idx].classList.add('active');
        
        // Ações específicas por seção
        if (secao === 'formExibicao') {
            document.getElementById('formExibicao').style.display = 'block';
            document.getElementById('formStatus').style.display = 'none';
            document.getElementById('listaStatus').style.display = 'none';
            document.getElementById("quartoSelect").style.display = 'block';
            document.getElementById("seletor").style.display = 'flex';
            
        }
        if (secao === 'listaStatus') {
            document.getElementById('listaStatus').style.display = 'block';
            document.getElementById('formStatus').style.display = 'none';
            document.getElementById('formExibicao').style.display = 'none';
            document.getElementById("quartoSelect").style.display = 'none';
            document.getElementById("seletor").style.display = 'none';
        }

        if (secao === 'formStatus') {
            document.getElementById('formStatus').style.display = 'block';
            document.getElementById('listaStatus').style.display = 'none';
            document.getElementById('formExibicao').style.display = 'none';
            document.getElementById("quartoSelect").style.display = 'none';
            document.getElementById("seletor").style.display = 'none';
            
        }
        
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
        root.style.display = "none";
        root.classList.add("secao-consulta");
		
        root.innerHTML = `
            <div class="consulta-wrap">

            <div class="filtros" style="display:grid; gap:8px; grid-template-columns: 1fr 2fr 1fr 2fr; align-items: end; margin: 10px 0;">
                <div>
                <label for="lsFiltroQuarto" style="display:block; font-size:12px; opacity:.8;">Quarto</label>
                <select id="lsFiltroQuarto"><option value="">Todos</option></select>
                </div>
                <div>
                <label for="lsFiltroItem" style="display:block; font-size:12px; opacity:.8;">Item</label>
                <select id="lsFiltroItem"><option value="">Todos</option></select>
                </div>
                <div>
                <label style="display:block; font-size:12px; opacity:.8;">Período</label>
                  	<div style="display:flex; gap:6px;">
                    <input type="date" id="lsDataInicio" style="padding:6px;">
                    <input type="date" id="lsDataFim" style="padding:6px;">
                	</div>
                </div>
                <div>
                <label for="lsFiltroStatus" style="display:block; font-size:12px; opacity:.8;">Status</label>
                <select id="lsFiltroStatus">
                    <option value="">Todos</option>
                    <option value="Novo">Novo</option>
                    <option value="Bom">Bom</option>
                    <option value="Ruim">Ruim</option>
                    <option value="Atenção necessária">Atenção necessária</option>
                    <option value="N/A">N/A</option>
                </select>
                </div>
            </div>

            <!-- Resumo numérico -->
            <div id="lsResumo" style="display:flex; gap:8px; flex-wrap:wrap; margin:10px 0;"></div>

            <!-- Gráficos -->
            <div style="display:flex; gap:20px; flex-wrap:wrap; margin:20px 0;">
                <canvas id="graficoPizza" ></canvas>
                <canvas id="graficoBarra" ></canvas>
            </div>

            <div style="overflow:auto; max-height: 65vh; border:1px solid #e5e7eb; border-radius:8px;">
                <table id="lsTabela" style="width:100%; border-collapse:collapse;">
                <thead>
                    <tr style="position: sticky; top:0; background:#f9fafb;">
                    <th style="text-align:left; padding:8px; border-bottom:1px solid #e5e7eb;">Quarto</th>
                    <th style="text-align:left; padding:8px; border-bottom:1px solid #e5e7eb;">Item</th>
                    <th style="text-align:left; padding:8px; border-bottom:1px solid #e5e7eb;">Data da última manutenção</th>
                    <th style="text-align:left; padding:8px; border-bottom:1px solid #e5e7eb;">Status</th>
                    </tr>
                </thead>
                <tbody id="lsTbody"></tbody>
                </table>
            </div>
            </div>
        `;
		function formatarData(dt) {
            if (!dt) return "-";

            // aceita "YYYY-MM-DD" ou "YYYY-MM-DD HH:MM:SS"
            const d = new Date(dt.replace(" ", "T"));
            if (isNaN(d)) return "-";

            return d.toLocaleDateString("pt-BR");
        }

        const els = {
            selQuarto: document.getElementById("lsFiltroQuarto"),
            selItem: document.getElementById("lsFiltroItem"),
            selStatus: document.getElementById("lsFiltroStatus"),
            dataInicio: document.getElementById("lsDataInicio"),
            dataFim: document.getElementById("lsDataFim"),
            tbody: document.getElementById("lsTbody"),
            resumo: document.getElementById("lsResumo"),
            graficoPizza: document.getElementById("graficoPizza"),
            graficoBarra: document.getElementById("graficoBarra"),
        };


        const mapa = {
            'novo': 'Novo',
            'bom': 'Bom',
            'ruim': 'Ruim',
            'manutencao': 'Atenção necessária',
            'atenção necessária': 'Atenção necessária',
            'atencao necessaria': 'Atenção necessária',
            'n/a': 'N/A'
        };

        function normalizarStatus(v) {
            const chave = normalizarStatusQuarto(v);
            return mapa[chave] || 'N/A';
        }
        function normalizarData(data) {
            if (!data) return null;
            const d = new Date(data);
            d.setHours(0,0,0,0);
            return d.getTime();
        }

        function labelItem(local, item_type, subitem) {
            // 1) Formatar local
            const locFmt =
                nomesFormatados?.local?.[local] ||
                local ||
                "";

            // 2) Formatar item_type
            const itemFmt =
                nomesBonitos?.[local]?.[item_type]?.[""] ||    // nome bonito do item
                nomesFormatados?.item?.[item_type] ||          // fallback dicionário geral
                item_type || "";

            // 3) Formatar subitem
            const subFmt =
                (subitem && nomesBonitos?.[local]?.[item_type]?.[subitem]) ||
                (subitem && nomesBonitos?.[local]?.[item_type]?.[normalizarIdentificadorQuarto(subitem)]) ||
                subitem ||
                "";

            return [locFmt, itemFmt, subFmt].filter(Boolean).join(" - ");
        }


        function pill(status) {
            const s = (status || "").toLowerCase();
            let bg = "#e5e7eb", color = "#111827";
            if (s.includes("novo"))   { bg = "#dbeafe"; color = "#1e3a8a"; }
            if (s.includes("bom"))    { bg = "#dcfce7"; color = "#065f46"; }
            if (s.includes("ruim"))   { bg = "#fef9c3"; color = "#854d0e"; }
            if (s.includes("atenção") || s.includes("atencao") || s.includes("manut")) { 
                bg = "#e61515"; color = "#ede4e4"; 
            }
            return `<span style="padding:4px 8px; border-radius:9999px; font-size:12px; background:${bg}; color:${color};">${normalizarStatus(status) || "-"}</span>`;
        }

        let DATA = [];
        let chartPizza, chartBarra;

        function popularFiltros() {
            const quartos = [...new Set(DATA.map(d => d.quarto_id))].sort((a,b)=>a-b);
            els.selQuarto.innerHTML = `<option value="">Todos</option>` + 
            quartos.map(q => `<option value="${q}">${q}</option>`).join("");

            const itensSet = new Map();
            DATA.forEach(d => {
                const key = `${d.local}|${d.item_type}|${d.subitem ?? ""}`;
                if (!itensSet.has(key)) {
                    itensSet.set(key, labelItem(d.local, d.item_type, d.subitem));
                }
            });
            const itensOrdenados = [...itensSet.entries()]
                .sort((a,b) => a[1].localeCompare(b[1], 'pt-BR'));

            els.selItem.innerHTML = `<option value="">Todos</option>` + 
                itensOrdenados.map(([key, label]) => `<option value="${key}">${label}</option>`).join("");
        }

        function atualizarResumo(rows) {
            const cont = { "Novo":0, "Bom":0, "Ruim":0, "Atenção necessária":0, "N/A":0 };

            rows.forEach(d => {
                const s = normalizarStatus(d.status);
                if (cont[s] !== undefined) cont[s]++;
            });

            els.resumo.innerHTML = Object.entries(cont).map(([status, qtd]) => `
                <div style="display:flex; align-items:center; gap:6px; font-size:14px;">
                    ${pill(status)} <span style="opacity:.8;">${qtd}</span>
                </div>
            `).join("");

            atualizarGraficos(cont);
        }

        function atualizarGraficos(cont) {
            const labels = Object.keys(cont);
            const valores = Object.values(cont);
            const cores = ["#3b82f6","#22c55e","#facc15","#ef4444","#9ca3af"];

            // Pizza
            if (chartPizza) chartPizza.destroy();
            chartPizza = new Chart(els.graficoPizza, {
                type: "pie",
                data: { labels, datasets: [{ data: valores, backgroundColor: cores }] },
                options: { 
                    responsive: true,
                    maintainAspectRatio: true,
                    plugins: { 
                        legend: { position: "bottom" },
                        datalabels: {
                            formatter: (value, context) => {
                                const total = context.chart._metasets[0].total;
                                const pct = ((value / total) * 100).toFixed(1) + "%";
                                return pct;
                            },
                            color: "#050000",
                            font: { weight: "bold" }
                        }
                        } 
                    },
                    plugins: [ChartDataLabels]
            });

            // Barra
            if (chartBarra) chartBarra.destroy();
            chartBarra = new Chart(els.graficoBarra, {
                type: "bar",
                data: { labels, datasets: [{ label:"Quantidade", data: valores, backgroundColor: cores }] },
                options: { responsive: true, plugins: { legend: { display:false } } }
            });
        }

        function render() {
            const fQuarto = els.selQuarto.value;
            const fItem = els.selItem.value;
            const dataInicio = normalizarData(els.dataInicio.value);
            const dataFim = normalizarData(els.dataFim.value);
            const fStatus = els.selStatus.value;

            const rows = DATA.filter(d => {
                if (fQuarto && String(d.quarto_id) !== fQuarto) return false;
                if (fStatus && normalizarStatus(d.status) !== normalizarStatus(fStatus)) return false;
                if (dataInicio || dataFim) {
                    const dataItem = normalizarData(d.data_manutencao);
                    if (!dataItem) return false;

                    if (dataInicio && dataItem < dataInicio) return false;
                    if (dataFim && dataItem > dataFim) return false;
                }
                if (fItem) {
                    const key = `${d.local}|${d.item_type}|${d.subitem ?? ""}`;
                    if (key !== fItem) return false;
                }
                return true;
            });

            els.tbody.innerHTML = rows.map(d => `
                <tr>
                    <td style="padding:8px; border-bottom:1px solid #f3f4f6;">${d.quarto_id}</td>
                    <td style="padding:8px; border-bottom:1px solid #f3f4f6;">${labelItem(d.local, d.item_type, d.subitem)}</td>
                    <td style="padding:8px; border-bottom:1px solid #e5e7eb; white-space:nowrap;">${formatarData(d.data_manutencao)}</td>
                    <td style="padding:8px; border-bottom:1px solid #f3f4f6;">${pill(d.status)}</td>
                </tr>
            `).join("") || `<tr><td colspan="4" style="padding:12px; opacity:.7;">Sem resultados</td></tr>`;

            atualizarResumo(rows);
        }

        function carregar() {
            fetch(API_URL)
            .then(r => r.json())
            .then(json => {
                if (!json.success) throw new Error(json.message || "Falha ao carregar");
                DATA = (json.dados || []).map(d => ({
                    quarto_id: d.quarto_id,
                    local: d.local,
                    item_type: d.item_type,
                    subitem: d.subitem ?? "",
                    data_manutencao: d.data_manutencao,
                    status: normalizarStatus(d.status)
                }));
                popularFiltros();
                render();
            })
            .catch(err => {
                console.error("Erro ao carregar lista:", err);
                els.tbody.innerHTML = `<tr><td colspan="4" style="padding:12px; color:#b91c1c;">Erro ao carregar</td></tr>`;
            });
        }

        els.selQuarto.addEventListener("change", render);
        els.selItem.addEventListener("change", render);
        els.dataInicio.addEventListener("change", render);
        els.dataFim.addEventListener("change", render);
        els.selStatus.addEventListener("change", render);

        carregar();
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

    const todosItens = [...itensQuartos, ...itensCasaBanho];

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
    const selectSubitem = document.getElementById("selectSubitem");
    popularSubitens(selectSubitem);

        const container = document.getElementById("edicaoStatus");

        // Renderizar os andares e botões
    for (const andar in locais) {
        
        const secao = document.createElement("div");
        secao.innerHTML = `<h3>${andar}</h3>`;
        locais[andar].forEach(([id, nome]) => {
            const btn = document.createElement("button");
            btn.textContent = nome;
            btn.className = "quarto";
            btn.dataset.id = id;
            console.log(id, nome)
            btn.style.margin = "4px";
            btn.style.padding = "6px 10px";
            btn.style.border = "1px solid #ccc";
            btn.style.borderRadius = "6px";
            secao.appendChild(btn);
        });
        container.appendChild(secao);
    }

    // Seleção do status
        document.querySelectorAll(".btn-status").forEach(btn => {
            btn.addEventListener("click", () => {
                statusSelecionado = btn.dataset.status;
                document.querySelectorAll(".btn-status").forEach(b => b.style.outline = "");
                btn.style.outline = "3px solid black";
                //mostrarMensagem(`Status selecionado: ${statusSelecionado}`, "info");
            });
        });

        // Quando clicar no quarto
        document.querySelectorAll(".quarto").forEach(btn => {
            btn.addEventListener("click", () => {
                if (!statusSelecionado) {
                    mostrarMensagem("Selecione um status primeiro!", "error");
                    return;
                }
                const subitem = selectSubitem.value;
                if (!subitem) {
                    mostrarMensagem("Selecione um subitem!", "erro");
                    return;
                }

                const [local, item_type, subitemNome] = subitem.split("|");
                const quarto = btn.textContent.trim();

                // Se já estava selecionado, desmarca
                if (alteracoes[quarto] && alteracoes[quarto].status === statusSelecionado) {
                    delete alteracoes[quarto];
                    btn.style.background = ""; // volta ao normal
                    mostrarMensagem(`Quarto ${quarto} desmarcado.`, "info");
                } else {
                    // Marca
                    alteracoes[quarto] = { 
                        local: local,
                        item_type: item_type,
                        subitem: subitemNome,
                        status: statusSelecionado
                    };

                    if (statusSelecionado === "novo") btn.style.background = "#2196f3";
                    if (statusSelecionado === "bom") btn.style.background = "#4caf50";
                    if (statusSelecionado === "ruim") btn.style.background = "#ffeb3b";

                    mostrarMensagem(`Quarto ${quarto} marcado como ${statusSelecionado}`, "success");
                }
            });
        });
        // 🔹 Criar botão "Selecionar todos"
        const btnSelectAll = document.createElement("button");
        btnSelectAll.textContent = "Selecionar todos";
        btnSelectAll.style.margin = "10px 0";
        btnSelectAll.style.padding = "6px 12px";
        btnSelectAll.style.border = "1px solid #ccc";
        btnSelectAll.style.borderRadius = "6px";
        btnSelectAll.style.background = "#f3f4f6";
        btnSelectAll.style.cursor = "pointer";

        container.prepend(btnSelectAll); // adiciona no topo

        let todosSelecionados = false; // controle do estado

        btnSelectAll.addEventListener("click", () => {
            if (!statusSelecionado) {
                mostrarMensagem("Selecione um status primeiro!", "error");
                return;
            }
            const subitem = selectSubitem.value;
            if (!subitem) {
                mostrarMensagem("Selecione um subitem!", "error");
                return;
            }
            const [local, item_type, subitemNome] = subitem.split("|");

            const botoes = document.querySelectorAll(".quarto");

            if (!todosSelecionados) {
                // Seleciona todos
                botoes.forEach(btn => {
                    const quartoId = parseInt(btn.dataset.id, 10);
                    console.log("Marcando quarto:", quartoId, btn.textContent);

                    console.log("Alterações antes de salvar:", alteracoes);

                    alteracoes[quartoId] = { 
                        local,
                        item_type,
                        subitem: subitemNome,
                        status: statusSelecionado
                        
                    };


                    /*const quarto = btn.textContent.trim();
                    alteracoes[quarto] = {
                        local,
                        item_type,
                        subitem: subitemNome,
                        status: statusSelecionado
                    };*/
                    // aplica cor
                    if (statusSelecionado === "novo") btn.style.background = "#2196f3";
                    if (statusSelecionado === "bom") btn.style.background = "#4caf50";
                    if (statusSelecionado === "ruim") btn.style.background = "#ffeb3b";
                });
                todosSelecionados = true;
                btnSelectAll.textContent = "Desmarcar todos";
                //mostrarMensagem("Todos os quartos foram marcados.", "success");
            } else {
                // Desmarca todos
                botoes.forEach(btn => {
                    const quarto = btn.textContent.trim();
                    delete alteracoes[quarto];
                    btn.style.background = "";
                });
                todosSelecionados = false;
                btnSelectAll.textContent = "Selecionar todos";
                //mostrarMensagem("Todos os quartos foram desmarcados.", "info");
            }
        });

        // Salvar
        document.getElementById("salvarStatus").addEventListener("click", () => {
            if (Object.keys(alteracoes).length === 0) {
                mostrarMensagem("Nenhum quarto alterado!", "error");
                return;
            }

            const formData = new FormData();
            formData.append("acao", "editar_status");
            formData.append("alteracoes", JSON.stringify(alteracoes));

            fetch("php/salvar_item_quarto.php", {
                method: "POST",
                body: formData
            })
            .then(res => res.json())
            .then(data => {
                console.log("Resposta do PHP:", data);
                mostrarMensagem("Status atualizado com sucesso!", "success");
                alteracoes = {};
            })
            .catch(err => {
                console.error("Erro ao salvar:", err);
                mostrarMensagem("Erro ao salvar os status!", "erro");
            });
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
    //console.log('Dados recebidos pelo cabeçalho:', info); // Debug
    
    const container = document.getElementById('cabecalhoQuarto');
    container.classList.remove('status-bom', 'status-ruim');

    const estaBloqueado = info.bloqueio === 'Sim';
    const iconeBloqueio = estaBloqueado ? '🔒' : '🔓';
    const trocaFiltroReal = info.troca_filtro === 'N/A' && info.debug?.ultima_troca_filtro_raw 
    ? info.debug.ultima_troca_filtro_raw 
    : info.troca_filtro;
    let infoBloqueio;
    if (estaBloqueado && info.data_bloqueio) {
        const dataFormatada = new Date(info.data_bloqueio).toLocaleDateString('pt-BR');
        infoBloqueio = `<p><b>${iconeBloqueio} Bloqueado até:</b> ${dataFormatada} - <b>Motivo:</b> ${info.motivo_bloqueio || 'Não especificado'}</p>`;
    } else {
        infoBloqueio = `<p><b>${iconeBloqueio} Bloqueio:</b> Não</p>`;
    }

    const escaparHtml = valor => String(valor ?? 'N/A').replace(/[&<>"']/g, caractere => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[caractere]);
    const manutencaoItem = info.item_ultima_manutencao;
    const manutencaoItemLabel = manutencaoItem
        ? [
            nomesFormatados.local?.[manutencaoItem.local] || manutencaoItem.local,
            nomesBonitos[manutencaoItem.local]?.[manutencaoItem.item_type]?.[''] || nomesFormatados.item?.[manutencaoItem.item_type] || manutencaoItem.item_type,
            nomesBonitos[manutencaoItem.local]?.[manutencaoItem.item_type]?.[manutencaoItem.subitem] || manutencaoItem.subitem
        ].filter(Boolean).join(' - ')
        : '';

    // Restante do HTML - ATENÇÃO para troca_filtro
    container.innerHTML = `
        <p><b><i class="fa-solid fa-clipboard-check"></i> Última inspeção:</b> ${escaparHtml(info.ultima_inspecao)} <span class="quarto-usuario-registro"><i class="fa-solid fa-user"></i> ${escaparHtml(info.usuario_ultima_inspecao)}</span></p>
        <p><b><i class="fa-solid fa-screwdriver-wrench"></i> Última manutenção:</b> ${escaparHtml(info.ultima_manutencao)} <span class="quarto-usuario-registro"><i class="fa-solid fa-user"></i> ${escaparHtml(info.usuario_ultima_manutencao)}</span>${manutencaoItemLabel ? `<small class="quarto-ultima-manutencao-item"><i class="fa-solid fa-location-dot"></i> ${escaparHtml(manutencaoItemLabel)}</small>` : ''}</p>
        <p><b><i class="fa-solid fa-paint-roller"></i> Reforma:</b> ${info.reforma || 'N/A'}</p>
        <p><b>🌀 Filtro HVAC:</b> ${trocaFiltroReal || 'N/Aa'}</p>
        <p><b>🔥 Sensor incêndio:</b> ${info.teste_sensor || 'N/A'}</p>
        <p><b>📋 Condições gerais:</b> ${formatarStatus(info.condicoes_gerais) || 'N/A'}</p>
        ${infoBloqueio}
        <p><b>⚠️ Pendências:</b> ${info.pendencias || 'Nenhuma'}</p>
        
    `;

        // Cor de fundo com base na condição
            let corStatus = '#cccccc';
            const cond = (info.condicoes_gerais || '').toLowerCase();

            if (estaBloqueado) {
                corStatus = '#4b4747f5'; // preto
                container.style.color = 'red';
            } else if (cond.includes('manutencao')) {
                corStatus = '#f44336'; // vermelho
                container.style.color = 'black';
            } else if (cond.includes('ruim')) {
                corStatus = '#fffb05'; // amarelo
                container.style.color = 'black';
            } else if (cond.includes('bom')) {
                corStatus = '#4caf50'; // verde
                container.style.color = 'black';
            } else {
                container.style.color = 'black';
            }

            // Estilo visual (degradé painel)
            container.style.backgroundImage = `linear-gradient(to bottom, ${corStatus} 0%, #ffffff 90%)`;
            container.style.border = `3px solid ${corStatus}`;
            container.style.borderRadius = '8px';
            container.style.padding = '12px';
            container.style.marginBottom = '15px';
    }



    //Carregar e visualizar quartos
    function carregarDadosQuarto(quartoId) {
        if (!quartoId) return;

        fetch(`php/carregar_quarto.php?quarto_id=${encodeURIComponent(quartoId)}`)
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
    async function salvarEdicaoSubitemQuarto(id, campo, valor, quartoId) {
        try {
            const resposta = await fetch('php/editar_subitem_quarto.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'same-origin',
                body: JSON.stringify({ id, campo, valor })
            });
            const resultado = await resposta.json();
            if (!resposta.ok || !resultado.sucesso) {
                throw new Error(resultado.mensagem || 'Não foi possível salvar a alteração.');
            }
            mostrarMensagem('Subitem atualizado.', 'success');
            carregarDadosQuarto(quartoId);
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
    function expandirDropdownsPorLocal(localAlvo) {
        // Converte para minúsculas e normaliza
        const localNormalizado = localAlvo.toLowerCase().trim();

        // Seleciona todos os details principais
        document.querySelectorAll('#visualizacaoQuarto details[data-local]').forEach(details => {
            const localDoElemento = details.getAttribute('data-local').toLowerCase().trim();
            if (localDoElemento === localNormalizado) {
                details.open = true; // Abre o <details>
                
                // Também abre todos os filhos internos
                details.querySelectorAll('details').forEach(sub => sub.open = true);
            }
        });
    }
    function fecharTodosDropdowns() {
        document.querySelectorAll('#visualizacaoQuarto details').forEach(d => d.open = false);
    }
    async function renderizarDadosQuarto(dados, quartoId, cabecalho) {
        try {
            const escaparTextoCard = valor => String(valor ?? 'N/A').replace(/[&<>"']/g, caractere => ({
                '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
            })[caractere]);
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
                const local = item.local || 'outro';
                const tipo = item.item_type || 'outro';
                const subitem = item.subitem || 'Geral';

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
                
            };
            /*  console.log('Dados completos recebidos:', dados);
                console.log('Conteúdo de cabecalho:', dados?.cabecalho);
                console.log('Valor de troca_filtro:', dados?.cabecalho?.troca_filtro);*/
            preencherCabecalho(infoCabecalho);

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

                    if (itensDoTipo.length === 0) return;

					const nomeTipo = nomesFormatados.item[tipo] || tipo;
                    const tipoDetails = document.createElement('details');
                    tipoDetails.classList.add('card-tipo');

                    let statusCalculado = null;
                    const ambiente = local.toLowerCase();
                    const tipoItem = tipo.toLowerCase();

                    if (mapaItens[ambiente]?.some(item => item.item_type === tipoItem)) {
                        statusCalculado = calcularStatusCondicoesGerais(itensDoTipo, ambiente, tipoItem);
                        statusDosTipos.push(statusCalculado);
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

                    itensDoTipo.forEach(item => {
                        const divSubitem = document.createElement('div');
                        divSubitem.classList.add('detalhes-subitem');
                        const statusSub = normalizarStatusQuarto(item.status).replace('/', '-');
                        divSubitem.classList.add('status-' + statusSub);

                        // Cor para subitem
                        const corSubitem = obterCorPorStatus(item.status, 'subitem');
                        divSubitem.style.backgroundImage = `linear-gradient(to right, ${corSubitem} 0%, #ffffff 60%)`;
                        divSubitem.style.border = `1px solid ${corSubitem}`;
                        divSubitem.style.borderRadius = '6px';
                        divSubitem.style.marginBottom = '5px';
                        divSubitem.style.padding = '4px';

                        let nomeBonito = item.subitem || 'Condições gerais';
                        if (nomesBonitos[local]?.[tipo]?.[item.subitem]) {
                            nomeBonito = nomesBonitos[local][tipo][item.subitem];
                        }

                        let textoHTML = `<p><strong>${nomeBonito}</strong></p>`;

                        textoHTML += `<p><i class="fa-solid fa-clipboard-check" aria-hidden="true"></i> Última inspeção: ${escaparTextoCard(item.ultima_inspecao_data)} <span class="quarto-usuario-registro"><i class="fa-solid fa-user" aria-hidden="true"></i> ${escaparTextoCard(item.ultima_inspecao_usuario)}</span></p>`;
                        textoHTML += `<p><i class="fa-solid fa-screwdriver-wrench" aria-hidden="true"></i> Última manutenção: ${escaparTextoCard(item.ultima_manutencao_data)} <span class="quarto-usuario-registro"><i class="fa-solid fa-user" aria-hidden="true"></i> ${escaparTextoCard(item.ultima_manutencao_usuario)}</span></p>`;

                        const podeEditarSubitem = window.gatmanPodeEditarQuarto === true;
                        const statusAtual = normalizarStatusQuarto(item.status);
                        const statusHTML = podeEditarSubitem
                            ? `<button type="button" class="quarto-campo-inline" data-editar-status title="Clique para alterar o status"><span>Status: ${escaparTextoCard(formatarStatus(item.status))}</span><i class="fa-solid fa-pen" aria-hidden="true"></i></button>`
                            : `<span>Status: ${escaparTextoCard(formatarStatus(item.status))}</span>`;
                        textoHTML += `<p class="quarto-linha-status">${statusHTML}</p>`;

                        if (item.pintura === 'sim') {
                            textoHTML += `<p>Pintura: Sim</p>`;
                        }

                        if (item.item_type === 'luzes' && item.quantidade_funcionando !== '0') {
                            textoHTML += `<p>Funcionando: ${item.quantidade_funcionando}</p>`;
                        }

                        if (item.medidas && item.medidas.toLowerCase() !== 'n/a') {
                            textoHTML += `<p>Medidas: ${item.medidas}</p>`;
                        }

                        const observacoesAtual = item.observacoes || '';
                        const observacoesHTML = podeEditarSubitem
                            ? `<button type="button" class="quarto-campo-inline quarto-observacoes-inline" data-editar-observacoes title="Clique para editar as observações"><span>${escaparTextoCard(observacoesAtual || 'Nenhuma')}</span><i class="fa-solid fa-pen" aria-hidden="true"></i></button>`
                            : `<span>${escaparTextoCard(observacoesAtual || 'Nenhuma')}</span>`;
                        textoHTML += `<p class="quarto-linha-observacoes"><strong>Observações:</strong> ${observacoesHTML}</p>`;
                        textoHTML += `<p class="quarto-linha-atualizacao"><i class="fa-solid fa-clock-rotate-left" aria-hidden="true"></i> Última atualização: ${escaparTextoCard(item.ultima_atualizacao_data)} <span class="quarto-usuario-registro"><i class="fa-solid fa-user" aria-hidden="true"></i> ${escaparTextoCard(item.ultima_atualizacao_usuario)}</span></p>`;

                        /* ==========================================================
                           QUARTOS — FOTOS DO SUBITEM / GALERIA GLOBAL
                           ========================================================== */
                        const fotosSubitem = [1, 2, 3]
                            .map(i => ({ id: Number(item.id), campoFoto: `foto${i}`, imagem: item[`foto${i}`] || null }))
                            .filter(foto => foto.imagem);
                        const campoFotoVazio = [1, 2, 3].map(i => `foto${i}`).find(campo => !item[campo]);
                        const podeGerirFotos = window.gatmanPodeEditarQuarto === true;
                        const fotosHTML = fotosSubitem.map((foto, indice) => `
                            <button type="button" class="quarto-foto-miniatura" data-quarto-foto="${indice}" aria-label="Abrir foto ${indice + 1} de ${nomeBonito}">
                                <img src="${foto.imagem}" alt="Foto de ${nomeBonito}" loading="lazy">
                            </button>
                        `).join('');
                        const adicionarFotoHTML = campoFotoVazio
                            ? `<button type="button" class="btn-adicionar-foto quarto-adicionar-foto" data-quarto-adicionar-foto="${campoFotoVazio}" ${podeGerirFotos ? '' : 'disabled'} title="${podeGerirFotos ? 'Adicionar foto' : 'Sem foto'}" aria-label="${podeGerirFotos ? 'Adicionar foto' : 'Sem foto'}"><i class="fa-solid fa-camera" aria-hidden="true"></i></button>`
                            : '';

                        divSubitem.innerHTML = `
                            <div class="texto-inspecao">${textoHTML}</div>
                            <div class="imagens-quarto" aria-label="Fotos de ${nomeBonito}">${fotosHTML}${adicionarFotoHTML}</div>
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
                            const acoes = window.criarAcoesGaleriaGatman({
                                admin: podeGerirFotos,
                                prefixo: 'quarto',
                                substituir: 'php/substituir_foto_quarto.php',
                                excluir: 'php/excluir_foto_quarto.php',
                                atualizar: () => carregarDadosQuarto(quartoId)
                            });
                            acoes.onSubstituir({ id: Number(item.id), campoFoto: campoFotoVazio, imagem: null });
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
                            seletorStatus.addEventListener('change', () => salvarEdicaoSubitemQuarto(item.id, 'status', seletorStatus.value, quartoId));
                            seletorStatus.addEventListener('keydown', evento => {
                                if (evento.key === 'Escape') carregarDadosQuarto(quartoId);
                            });
                        });

                        const botaoEditarObservacoes = divSubitem.querySelector('[data-editar-observacoes]');
                        botaoEditarObservacoes?.addEventListener('click', () => {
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
                            textarea.focus();
                            botoes.querySelector('[data-salvar-observacoes]').addEventListener('click', () => salvarEdicaoSubitemQuarto(item.id, 'observacoes', textarea.value, quartoId));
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

            // Navegação dos ambientes e grupos: preserva os nós já montados,
            // incluindo os handlers de edição e da galeria dos subitens.
            const ambientesRenderizados = Array.from(container.querySelectorAll('.quadro-local[data-local]'));
            const rotulosStatus = status => formatarStatus(status || 'n/a');
            const selecionarAmbientes = document.createElement('section');
            selecionarAmbientes.className = 'quartos-selecao-ambientes';
            const workspace = document.createElement('section');
            workspace.className = 'quartos-workspace';
            workspace.hidden = true;

            const ambienteByKey = new Map(ambientesRenderizados.map(no => [no.dataset.local, no]));
            const gruposPorAmbiente = new Map(ambientesRenderizados.map(no => [
                no.dataset.local,
                Array.from(no.querySelectorAll(':scope > .card-tipo'))
            ]));
            const rotuloLocal = local => nomesFormatados.local[local] || local;
            const statusLocal = no => {
                const tag = no.querySelector(':scope > summary .status-tag');
                return tag?.textContent.replace(/^Status:\s*/i, '').trim() || 'N/A';
            };
            const nomeGrupo = grupo => {
                const resumo = grupo.querySelector(':scope > summary');
                const texto = resumo?.firstChild?.textContent || '';
                return texto.trim() || 'Grupo';
            };

            ambientesRenderizados.forEach(no => {
                const local = no.dataset.local;
                const card = document.createElement('button');
                card.type = 'button';
                card.className = 'quartos-card-ambiente';
                card.innerHTML = `<span class="quartos-card-ambiente-icone"><i class="fa-solid ${local === 'casa_banho' ? 'fa-bath' : 'fa-bed'}" aria-hidden="true"></i></span><span class="quartos-card-ambiente-conteudo"><strong>${rotuloLocal(local)}</strong><span class="quartos-status-resumo">${rotulosStatus(statusLocal(no))}</span><small>${no.querySelectorAll(':scope > .card-tipo').length} grupos</small></span><i class="fa-solid fa-arrow-right quartos-card-seta" aria-hidden="true"></i>`;
                card.addEventListener('click', () => abrirAmbiente(local));
                selecionarAmbientes.appendChild(card);
            });

            const abrirAmbiente = local => {
                const noAmbiente = ambienteByKey.get(local);
                if (!noAmbiente) return;
                selecionarAmbientes.hidden = true;
                workspace.hidden = false;
                renderizarWorkspace(local, null);
            };

            const renderizarWorkspace = (local, tipoAtivo) => {
                const noAmbiente = ambienteByKey.get(local);
                const grupos = gruposPorAmbiente.get(local) || [];
                const ativo = grupos.find(grupo => grupo.dataset.tipoGrupo === tipoAtivo) || null;
                workspace.replaceChildren();

                const topo = document.createElement('div');
                topo.className = 'quartos-workspace-topo';
                const voltar = document.createElement('button');
                voltar.type = 'button';
                voltar.className = 'quartos-voltar-ambientes';
                voltar.innerHTML = '<i class="fa-solid fa-arrow-left" aria-hidden="true"></i> Ambientes';
                voltar.addEventListener('click', () => {
                    workspace.hidden = true;
                    selecionarAmbientes.hidden = false;
                });
                const titulo = document.createElement('strong');
                titulo.textContent = rotuloLocal(local);
                const alternar = document.createElement('select');
                alternar.className = 'quartos-alternar-ambiente';
                ambientesRenderizados.forEach(amb => alternar.add(new Option(rotuloLocal(amb.dataset.local), amb.dataset.local, false, amb.dataset.local === local)));
                alternar.setAttribute('aria-label', 'Selecionar ambiente');
                alternar.addEventListener('change', () => renderizarWorkspace(alternar.value, null));
                topo.append(voltar, titulo, alternar);

                const area = document.createElement('div');
                area.className = 'quartos-area-grupos';
                const centro = document.createElement('main');
                centro.className = 'quartos-painel-grupo';
                const navSlots = ['topo', 'esquerda', 'direita', 'baixo'].map(posicao => {
                    const nav = document.createElement('nav');
                    nav.className = `quartos-nav-grupos quartos-nav-${posicao}`;
                    nav.setAttribute('aria-label', `Grupos ${posicao}`);
                    return nav;
                });
                area.append(navSlots[0], navSlots[1], centro, navSlots[2], navSlots[3]);

                if (ativo) {
                    ativo.open = true;
                    ativo.classList.add('quartos-grupo-ativo');
                    centro.appendChild(ativo);
                    const resumo = ativo.querySelector(':scope > summary');
                    if (resumo) resumo.hidden = true;
                    centro.insertAdjacentHTML('afterbegin', `<div class="quartos-painel-grupo-titulo"><strong>${nomeGrupo(ativo)}</strong><span>${resumo?.querySelector('.status-tag')?.textContent.trim() || 'N/A'}</span></div>`);
                } else {
                    const tituloCentro = document.createElement('div');
                    tituloCentro.className = 'quartos-painel-grupo-titulo';
                    tituloCentro.innerHTML = `<strong>${rotuloLocal(local)}</strong><span>Selecione um grupo</span>`;
                    centro.appendChild(tituloCentro);
                    const grade = document.createElement('div');
                    grade.className = 'quartos-grade-grupos';
                    grupos.forEach(grupo => grade.appendChild(criarBotaoGrupo(grupo, () => renderizarWorkspace(local, grupo.dataset.tipoGrupo))));
                    centro.appendChild(grade);
                }

                const outros = grupos.filter(grupo => grupo !== ativo);
                outros.forEach((grupo, index) => {
                    grupo.open = false;
                    grupo.classList.remove('quartos-grupo-ativo');
                    const resumo = grupo.querySelector(':scope > summary');
                    if (resumo) resumo.hidden = false;
                    navSlots[index % navSlots.length].appendChild(criarBotaoGrupo(grupo, () => renderizarWorkspace(local, grupo.dataset.tipoGrupo)));
                });
                workspace.append(topo, area);
            };

            const criarBotaoGrupo = (grupo, aoClicar) => {
                const resumo = grupo.querySelector(':scope > summary');
                const nome = nomeGrupo(grupo);
                const status = resumo?.querySelector('.status-tag')?.textContent.trim() || 'N/A';
                const botao = document.createElement('button');
                botao.type = 'button';
                botao.className = 'quartos-atalho-grupo';
                botao.innerHTML = `<i class="fa-solid fa-layer-group" aria-hidden="true"></i><span>${nome}</span><small>${status}</small>`;
                botao.addEventListener('click', aoClicar);
                return botao;
            };

            ambientesRenderizados.forEach(no => Array.from(no.querySelectorAll(':scope > .card-tipo')).forEach((grupo, index) => {
                const resumo = grupo.querySelector(':scope > summary');
                const nome = resumo?.childNodes[0]?.textContent.trim() || `grupo-${index}`;
                grupo.dataset.tipoGrupo = nome;
            }));
            container.replaceChildren(selecionarAmbientes, workspace);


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
                normalizarIdentificadorQuarto(item.subitem) !== 'condicoes'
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
            if (statusComponentes.every(status => status === 'novo')) return 'Novo';

            const quantidadeRuim = statusComponentes.filter(status => status === 'ruim').length;
            const quantidadeBom = statusComponentes.filter(status => status === 'bom').length;

            // Ruim exige maioria estrita; empate e maioria Bom resultam em Bom.
            return quantidadeRuim > quantidadeBom ? 'Ruim' : 'Bom';
        } catch (error) {
            console.error('Erro ao calcular status:', error);
            return 'N/A';
        }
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
            itens: [{ nome: 'Quartos' }]
        });
    }
});
