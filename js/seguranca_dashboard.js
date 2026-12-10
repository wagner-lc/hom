(() => {
    const rotulos = {
        "central-inspecao": "Última inspeção:",
        "central-manutencao": "Última manutenção:",
        "extintores-inspecao": "Última inspeção:",
        "extintores-manutencao": "Última manutenção:",
        "protecao-inspecao": "Última inspeção:",
        "protecao-manutencao": "Última manutenção:"
    };

    async function buscarJson(url) {
        const resposta = await fetch(url, { credentials: "same-origin" });
        if (!resposta.ok) throw new Error(`Falha ao carregar ${url}`);
        return resposta.json();
    }

    function listaDe(resultado) {
        if (Array.isArray(resultado)) return resultado;
        return resultado?.dados || [];
    }

    function normalizar(registros, origem, tipo, campos = {}) {
        return registros.map(registro => ({
            origem,
            tipo,
            data: String(registro[campos.data || "data"] || "").slice(0, 10),
            usuario: registro[campos.usuario || "usuario"] || registro.usuario_nome || (campos.usuario ? "—" : registro.feito_por || "—")
        })).filter(registro => /^\d{4}-\d{2}-\d{2}$/.test(registro.data));
    }

    function maisRecente(registros) {
        return registros.sort((a, b) => b.data.localeCompare(a.data))[0] || null;
    }

    function adicionarInfo(container, icone, texto, classe = "") {
        const linha = document.createElement("span");
        linha.className = `seguranca-resumo-info ${classe}`.trim();
        const simbolo = document.createElement("i");
        simbolo.className = `fa-solid ${icone}`;
        simbolo.setAttribute("aria-hidden", "true");
        const valor = document.createElement("span");
        valor.textContent = texto;
        linha.append(simbolo, valor);
        container.appendChild(linha);
    }

    function renderizar(id, registro) {
        const container = document.querySelector(`[data-resumo="${id}"]`);
        if (!container) return;
        container.replaceChildren();
        const tipo = id.endsWith("manutencao") ? "manutencao" : "inspecao";
        container.classList.toggle("sem-registro", !registro);

        const titulo = document.createElement("strong");
        titulo.className = "seguranca-resumo-titulo";
        const icone = document.createElement("i");
        icone.className = `fa-solid ${tipo === "manutencao" ? "fa-screwdriver-wrench" : "fa-clipboard-check"}`;
        icone.setAttribute("aria-hidden", "true");
        titulo.append(icone, document.createTextNode(` ${rotulos[id]}`));
        container.appendChild(titulo);

        if (!registro) {
            adicionarInfo(container, "fa-file-lines", "Sem registro", "sem-dado");
            return;
        }

        adicionarInfo(container, "fa-file-lines", registro.origem);
        const [ano, mes, dia] = registro.data.split("-");
        adicionarInfo(container, "fa-calendar-day", `${dia}/${mes}/${ano}`);
        adicionarInfo(container, "fa-user", registro.usuario || "—");
    }

    async function carregarResumoSeguranca() {
        const urls = [
            "php/historico_sensores.php?formato=json",
            "php/listar_alarmes.php",
            "php/historico_manutencoes_central.php",
            "php/listar_inspecao_extintores.php",
            "php/historico_manutencoes_extintores.php",
            "php/historico_protecao_emergencia.php",
            "php/exibir_seguranca.php"
        ];
        const resultados = await Promise.allSettled(urls.map(buscarJson));
        const dado = indice => resultados[indice].status === "fulfilled" ? resultados[indice].value : null;

        const inspecoesCentral = [
            ...normalizar(listaDe(dado(0)), "Sensores", "inspecao", { usuario: "usuario_nome" }),
            ...normalizar(listaDe(dado(1)), "Central", "inspecao", { usuario: "usuario" })
        ];
        const inspecoesExtintores = normalizar(listaDe(dado(3)), "Extintores", "inspecao", { usuario: "usuario_registro" });
        const manutencoesExtintores = normalizar(listaDe(dado(4)), "Extintores", "manutencao");
        const protecaoAtuais = listaDe(dado(5));
        const protecaoLegado = dado(6)?.sucesso ? (dado(6).dados || []).flatMap(item => {
            const registros = [];
            if (item.data_inspecao) registros.push({ ...item, tipo_registro: "inspecao", data: item.data_inspecao });
            if (item.data_manutencao) registros.push({ ...item, tipo_registro: "manutencao", data: item.data_manutencao });
            return registros;
        }) : [];
        const protecao = [...protecaoAtuais, ...protecaoLegado];

        const resumo = {
            "central-inspecao": maisRecente(inspecoesCentral),
            "central-manutencao": maisRecente(normalizar(listaDe(dado(2)), "Central", "manutencao")),
            "extintores-inspecao": maisRecente(inspecoesExtintores),
            "extintores-manutencao": maisRecente(manutencoesExtintores),
            "protecao-inspecao": maisRecente(normalizar(protecao.filter(item => item.tipo_registro === "inspecao"), "Proteção e emergência", "inspecao")),
            "protecao-manutencao": maisRecente(normalizar(protecao.filter(item => item.tipo_registro === "manutencao"), "Proteção e emergência", "manutencao"))
        };

        Object.entries(resumo).forEach(([id, registro]) => renderizar(id, registro));
    }

    document.addEventListener("DOMContentLoaded", carregarResumoSeguranca);
})();
