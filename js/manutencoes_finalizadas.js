

    function formatarDataBR(dataISO) {
        if (!dataISO) return "";
        const [ano, mes, dia] = dataISO.split("-");
        return `${dia}-${mes}-${ano}`;
    }
/*document.addEventListener("DOMContentLoaded", function () {
    fetch('/php/exibir_manutencoes.php')
        .then(response => response.json())
        .then(data => {
            const tabela = document.querySelector("#manutencoesFinalizadas tbody");
            tabela.innerHTML = "";

            const criarCelulaImagem = (imagem) => {
                return imagem
                    ? `<td><img src="${imagem}" alt="Imagem da manutenção" style="max-width: 120px;"></td>`
                    : `<td>Sem anexos</td>`;
            };

            data.concluidas.forEach(manutencao => {
                const botaoMudar = (nivelAcesso === 'admin')
                    ? `<button class="btn-alterar" onclick="mudarManutencaoStatus(${manutencao.id}, 'finalizada')">✏️ Pendente</button>`
                    : "";
                const botaoExcluir = (nivelAcesso === 'admin')
                    ? `<button class="btn-excluir" onclick="excluirManutencao(${manutencao.id})">🗑️️️️ Excluir</button>`
                    : "";
                const linha = `
                    <tr id="manutencao-${manutencao.id}">
                        <td>${formatarDataBR(manutencao.data)}</td>
                        <td>${manutencao.local}</td>
                        <td>${manutencao.problema}</td>
                        <td>${manutencao.tipo}</td>
                        <td>${manutencao.observacoes}</td>
                        ${criarCelulaImagem(manutencao.imagem)}
                        <td>${manutencao.usuario_nome || 'N/A'}</td>
                        <td>${botaoMudar}</td>
                        <td>${botaoExcluir}</td>
                    </tr>
                `;
                tabela.innerHTML += linha;
            });
        });
});
        function exibirManutencoes() {
            fetch('/php/exibir_manutencoes.php')
            .then(response => {
                if (!response.ok) {
                    throw new Error("Erro ao buscar manutenções: " + response.status);
                }
                return response.json();
            })
            .then(data => {
                const tabelaPendentes = document.querySelector("#manutencoesPendentes tbody");
                const colunaBotoes = document.getElementById("colunaBotoes");
                
                // Limpar as tabelas antes de preencher
                tabelaPendentes.innerHTML = "";
                colunaBotoes.innerHTML = "";
                
                // Função auxiliar para criar célula com imagem
                const criarCelulaImagem = (imagem) => {
                    if (imagem) {
                        return `<td><img src="${imagem}" alt="Imagem da manutenção" style="max-width: 120px;"></td>`;
                    } else {
                        return `<td>Sem imagem</td>`;
                    }
                };
                
                // Preencher a tabela de manutenções pendentes
                data.pendentes.forEach((manutencao) => {

                    const linha = `
                        <tr>
                            <td data-label="Data">${formatarDataBR(manutencao.data)}</td>
                            <td data-label="Local">${manutencao.local}</td>
                            <td data-label="Problema">${manutencao.problema || '—'}</td>
                            <td data-label="Manutenção">${manutencao.tipo}</td>
                            <td data-label="Observações">${manutencao.observacoes}</td>
                            <td data-label="Imagem">${manutencao.imagem ? `<a href="${manutencao.imagem}" target="_blank"><img src="${manutencao.imagem}" width="100"></a>` : 'Sem anexos'}</td>
                            <td data-label="Usuário">${manutencao.usuario_nome}</td>
                            <td>
                                <button class="btn-alterar" onclick="alterarManutencao(${manutencao.id})">✏️ Alterar</button>
                                <button class="btn-finalizar" onclick="mudarManutencaoStatus(${manutencao.id}, 'pendente')">✅ Finalizar</button>
                                <button class="btn-excluir" onclick="excluirManutencao(${manutencao.id}, 'pendente')">🗑️ Excluir</button>
                            </td>
                        </tr>
                    `;
                    tabelaPendentes.innerHTML += linha;
                });
            });
        }

// Atualizar para mudar o status sem reload
    function mudarManutencaoStatus(id, statusAtual) {
        if (confirm("Tem certeza que deseja mover esta manutenção de volta a tabela pendente?")) {
            const novoStatus = statusAtual === 'finalizada' ? 'pendente' : 'finalizada';
            console.log(`Clicou em mudar status para ${novoStatus}: ${id}`);
            
            fetch('/php/atualizar_status.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id, novoStatus }) // Aqui tá certinho agora!
            })
            .then(response => response.json())
            .then(data => {
                if (data.sucesso) {
                    const linha = document.getElementById(`manutencao-${id}`);
                    if (linha) {
                        linha.style.transition = "opacity 0.5s ease"; // Animaçãozinha
                        linha.style.opacity = 0; // Some devagar
                        mostrarMensagem("Manuntenção movida de volta às manutenções pendentes", "success")

                        setTimeout(() => {
                            linha.remove(); // Depois remove do DOM
                        }, 500); // Tempo igual ao da transição
                    }
                } else {
                    mostrarMensagem("Erro ao mudar status da manutenção", "error");
                }
            })
            .catch(error => {
                console.error("Erro ao mudar status da manutenção:", error);
            });
        }    
    }
// Atualizar para excluir sem reload
    function excluirManutencao(id) {
        if (confirm("Tem certeza que deseja excluir esta manutenção?")) {
            fetch('/php/excluir_manutencao.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id })
            })
            .then(response => response.json())
            .then(data => {
                if (data.sucesso) {
                    const linha = document.getElementById(`manutencao-${id}`);
                    if (linha) linha.remove();
                    mostrarMensagem("Manutenção excluída com sucesso!", "success");
                } else {
                    mostrarMensagem("Erro ao excluir a manutenção, por favor tente mais tarde!", "error");
                }
            })
            .catch(error => {
                console.error("Erro ao excluir manutenção:", error);
            });
        }
    }
