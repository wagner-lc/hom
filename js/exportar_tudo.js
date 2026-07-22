document.getElementById("btnExportarTudo").addEventListener("click", async () => {
    const wb = XLSX.utils.book_new();

    const tabelas = [
        { nome: "Manutenções Pendentes", url: "php/exibir_manutencoes.php", campo: "pendentes"},
        { nome: "Manutenções Finalizadas", url: "php/exibir_manutencoes.php", campo: "concluidas" },
        { nome: "Tarefas Pendentes", url: "php/exibir_tarefas.php", campo: "andamento" },
        { nome: "Tarefas Finalizadas", url: "php/exibir_tarefas.php", campo: "finalizadas" },
        { nome: "Inspeções", url: "php/exibir_inspecoes.php", campo: "realizadas" },
        { nome: "Medição Legionella", url: "php/historico_legionella.php", campo: "dados", success: true },
        { nome: "Medição Gás", url: "php/historico_gas.php", campo: "dados", success: true },
        { nome: "Filtros HVAC", url: "php/historico_filtros_json.php", campo: "dados", success: true },
        { nome: "Sensores Incêndio", url: "php/historico_sensores_json.php", campo: "dados", success: true }
    ];


    for (const item of tabelas) {
        try {
            const res = await fetch(item.url);
            const json = await res.json();
            console.log(item.nome, json); // <--- adicione isso
            let dados = [];

            if (item.success && json.success && Array.isArray(json[item.campo])) {
                dados = json[item.campo];
            } else if (item.campo && Array.isArray(json[item.campo])) {
                dados = json[item.campo];
            } else if (Array.isArray(json)) {
                dados = json;
            } else {
                console.log(json);
                continue;
            }

            if (dados.length > 0) {
                const ws = XLSX.utils.json_to_sheet(dados);
                XLSX.utils.book_append_sheet(wb, ws, item.nome);
            } else {
                console.warn(`⚠️ Sem dados para ${item.nome}`);
            }

        } catch (erro) {
            console.error(`❌ Erro ao exportar ${item.nome}:`, erro);
        }
    }

    XLSX.writeFile(wb, "GatMan_Exportacao_Completa.xlsx");
});
