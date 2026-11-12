(() => {
    const endpoints = {
        legionella: ["php/historico_legionella.php"],
        gas: ["php/historico_gas.php"],
        filtros: ["php/historico_filtros_json.php", "php/historico_manutencoes_hvac.php"],
        elevadores: ["php/historico_elevadores.php"],
        pragas: ["php/historico_pragas.php"],
        maquinas: ["php/historico_maquinas.php"],
        seguranca: [
            "php/historico_sensores.php?formato=json",
            "php/listar_alarmes.php",
            "php/historico_manutencoes_central.php",
            "php/listar_inspecao_extintores.php",
            "php/historico_manutencoes_extintores.php",
            "php/historico_protecao_emergencia.php",
            "php/exibir_seguranca.php"
        ],
        protecao: ["php/historico_protecao_emergencia.php", "php/exibir_seguranca.php"]
    };

    async function buscarJson(url) {
        const resposta = await fetch(url, { credentials: "same-origin" });
        if (!resposta.ok) throw new Error(`Falha ao carregar ${url}`);
        return resposta.json();
    }

    function obterLista(valor) {
        if (Array.isArray(valor)) return valor;
        return Array.isArray(valor?.dados) ? valor.dados : [];
    }

    function mapear(registros, origem, dataCampo = "data", usuarioCampo = "usuario") {
        return registros.map(registro => ({
            data: String(registro[dataCampo] || registro.data_original || "").slice(0, 10),
            usuario: registro[usuarioCampo] || (usuarioCampo === "usuario_registro" ? "—" : registro.usuario_nome || registro.usuario || registro.feito_por || "—"),
            origem
        })).filter(registro => /^\d{4}-\d{2}-\d{2}$/.test(registro.data));
    }

    function legadoProtecao(registros) {
        return registros.flatMap(item => {
            const saida = [];
            if (item.data_inspecao) saida.push({ data: item.data_inspecao, usuario: item.usuario || "—", origem: "Proteção e emergência" });
            if (item.data_manutencao) saida.push({ data: item.data_manutencao, usuario: item.usuario || "—", origem: "Proteção e emergência" });
            return saida;
        });
    }

    function maisRecente(registros) {
        return registros.sort((a, b) => b.data.localeCompare(a.data))[0] || null;
    }

    function escrever(id, registro, mostrarOrigem = false) {
        const container = document.querySelector(`[data-resumo-apontamento="${id}"]`);
        if (!container) return;
        const linhas = container.querySelectorAll(".seguranca-resumo-info span");
        if (!registro) {
            linhas[0].textContent = "Sem registro";
            linhas[1].textContent = "—";
            container.classList.add("sem-registro");
            return;
        }
        const [ano, mes, dia] = registro.data.split("-");
        linhas[0].textContent = `${dia}/${mes}/${ano}${mostrarOrigem ? ` · ${registro.origem}` : ""}`;
        linhas[1].textContent = registro.usuario || "—";
        container.classList.remove("sem-registro");
    }

    async function carregar() {
        const urls = [...new Set(Object.values(endpoints).flat())];
        const resultados = await Promise.allSettled(urls.map(buscarJson));
        const dadosPorUrl = new Map(urls.map((url, indice) => [
            url,
            resultados[indice].status === "fulfilled" ? resultados[indice].value : null
        ]));
        const dados = url => dadosPorUrl.get(url);

        const resumos = {
            legionella: maisRecente(mapear(obterLista(dados(endpoints.legionella[0])), "Legionella", "data_original", "usuario_nome")),
            gas: maisRecente(mapear(obterLista(dados(endpoints.gas[0])), "Gás", "data", "usuario_nome")),
            filtros: maisRecente([
                ...mapear(obterLista(dados(endpoints.filtros[0])), "Inspeção de filtros", "data", "usuario_nome"),
                ...mapear(obterLista(dados(endpoints.filtros[1])), "Manutenção HVAC", "data", "usuario")
            ]),
            elevadores: maisRecente(mapear(obterLista(dados(endpoints.elevadores[0])), "Elevadores")),
            pragas: maisRecente(mapear(obterLista(dados(endpoints.pragas[0])), "Controle de pragas")),
            maquinas: maisRecente(mapear(obterLista(dados(endpoints.maquinas[0])), "Máquinas"))
        };

        const seguranca = [
            ...mapear(obterLista(dados(endpoints.seguranca[0])), "Central · Sensores", "data", "usuario_nome"),
            ...mapear(obterLista(dados(endpoints.seguranca[1])), "Central", "data", "usuario"),
            ...mapear(obterLista(dados(endpoints.seguranca[2])), "Central · Manutenções"),
            ...mapear(obterLista(dados(endpoints.seguranca[3])), "Extintores · Inspeções", "data", "usuario_registro"),
            ...mapear(obterLista(dados(endpoints.seguranca[4])), "Extintores · Manutenções"),
            ...mapear(obterLista(dados(endpoints.seguranca[5])).filter(item => item.tipo_registro === "inspecao" || item.tipo_registro === "manutencao"), "Proteção e emergência"),
            ...(dados(endpoints.seguranca[6])?.sucesso ? legadoProtecao(dados(endpoints.seguranca[6]).dados || []) : [])
        ];
        resumos.seguranca = maisRecente(seguranca);

        const registrosProtecao = [
            ...mapear(obterLista(dados(endpoints.protecao[0])), "Proteção e emergência"),
            ...(dados(endpoints.protecao[1])?.sucesso ? legadoProtecao(dados(endpoints.protecao[1]).dados || []) : [])
        ];
        resumos.protecao = maisRecente(registrosProtecao);

        Object.entries(resumos).forEach(([id, registro]) => escrever(id, registro, id === "seguranca"));
    }

    document.addEventListener("DOMContentLoaded", () => {
        breadcrumbGatman.iniciar({ container: ".breadcrumb-gatman", inicioUrl: "manutencoes.php", itens: [{ nome: "Apontamentos" }] });
        carregar();
    });
})();
