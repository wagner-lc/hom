document.addEventListener('DOMContentLoaded', function () {
    // Função para formatar data
    function formatarDataBR(dataISO) {
        if (!dataISO) return '';
        const data = new Date(dataISO);
        return data.toLocaleDateString('pt-BR') + ' ' + data.toLocaleTimeString('pt-BR');
    }
    // Função que carrega as inspeções na tabela
    function carregarInspecoes() {
        fetch('/php/exibir_inspecoes.php')
            .then(response => {
                if (!response.ok) {
                    throw new Error("Erro ao buscar inspeções: " + response.status);
                }
                return response.json();
            })
            .then(data => {
                if (!data.success) {
                    throw new Error(data.erro || "Erro desconhecido");
                }

                const tabelaRealizadas = document.querySelector("#inspecoesRealizadas tbody");
                if (!tabelaRealizadas) {
                    throw new Error("Tabela de inspeções não encontrada");
                }

                tabelaRealizadas.innerHTML = "";

                data.realizadas.forEach((inspecao) => {
                    const botaoExcluir = (nivelAcesso === 'admin')
                        ? `<button class="btn-excluir" onclick="excluirInspecao(${inspecao.id})">🗑️ Excluir</button>`
                        : "";

                    const linha = `
                        <tr>
                            <td>${formatarDataBR(inspecao.data_inspecao)}</td>
                            <td>${inspecao.quarto_id}</td>
                            <td>${inspecao.usuario_nome || 'N/A'}</td>
                            <td>${botaoExcluir}</td>
                        </tr>
                    `;

                    tabelaRealizadas.innerHTML += linha;
                });
            })
            .catch(error => {
                console.error('Erro:', error);
                alert("Erro ao carregar inspeções: " + error.message);
            });
    }

    // Inicializa a carga das inspeções
    carregarInspecoes();

    // Declarar aqui dentro se quiser usar `carregarInspecoes()` após excluir
    window.excluirInspecao = function (id) {
        if (confirm('Tem certeza que deseja excluir esta inspeção?')) {
            fetch(`/php/excluir_inspecao.php?id=${id}`)
                .then(response => response.json())
                .then(data => {
                    if (data.success) {
                        mostrarMensagem("Inspeção excluída com sucesso!", "success");
                        carregarInspecoes(); // Recarrega após exclusão
                    } else {
                        alert('Erro ao excluir: ' + (data.message || 'Erro desconhecido'));
                    }
                })
                .catch(error => {
                    console.error('Erro:', error);
                    mostrarMensagem('Erro ao excluir inspeção, por favor tente mais tarde!', "error");
                });
        }
    }
});
