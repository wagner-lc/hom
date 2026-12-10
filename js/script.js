//Alternar seções
    function mostrarSecaoManutencao(id) {
        const form = document.getElementById('formManutencao');
        const tabela = document.getElementById('tabelaManutencao');
        const btnForm = document.getElementById('btnForm');
        const btnTabela = document.getElementById('btnTabela');

        if (id === 'formManutencao') {
            form.style.display = 'block';
            tabela.style.display = 'none';
            btnForm.classList.remove('visivel');
            btnTabela.classList.add('visivel');
        } else {
            tabela.style.display = 'block';
            form.style.display = 'none';
            btnTabela.classList.remove('visivel');
            btnForm.classList.add('visivel');
        }

        // Atualiza classe ativa
        document.querySelectorAll('.aba-manutencao').forEach(btn => btn.classList.remove('ativa'));
        if (id === 'tabelaManutencao') {
            btnForm.classList.add('ativa');
        } else {
            btnTabela.classList.add('ativa');
        }
    }

    document.addEventListener("DOMContentLoaded", () => {
        const form = document.getElementById('formManutencao');
        const tabela = document.getElementById('tabelaManutencao');
        const btnForm = document.getElementById('btnForm');
        const btnTabela = document.getElementById('btnTabela');

        if (tabela && tabela.style.display !== 'none') {
            btnTabela.classList.remove('visivel');
            btnForm.classList.add('visivel');
        } else {
            btnForm.classList.remove('visivel');
            btnTabela.classList.add('visivel');
        }
    });

    function mostrarSecaoTarefa(id) {
        const form = document.getElementById('formTarefas');
        const tabela = document.getElementById('tabelaTarefas');
        const btnForm2 = document.getElementById('btnForm2');
        const btnTabela2 = document.getElementById('btnTabela2');

        if (id === 'formTarefas') {
            form.style.display = 'block';
            tabela.style.display = 'none';
            btnForm2.classList.remove('visivel');
            btnTabela2.classList.add('visivel');
        } else {
            tabela.style.display = 'block';
            form.style.display = 'none';
            btnTabela2.classList.remove('visivel');
            btnForm2.classList.add('visivel');
        }

        // Atualiza classe ativa
        document.querySelectorAll('.aba-tarefa').forEach(btn => btn.classList.remove('ativa'));
        if (id === 'tabelaTarefas') {
            btnForm2.classList.add('ativa');
        } else {
            btnTabela2.classList.add('ativa');
        }
    }

    document.addEventListener("DOMContentLoaded", () => {
        const form = document.getElementById('formTarefas');
        const tabela = document.getElementById('tabelaTarefas');
        const btnForm2 = document.getElementById('btnForm2');
        const btnTabela2 = document.getElementById('btnTabela2');

        if (tabela && tabela.style.display !== 'none') {
            btnTabela2.classList.remove('visivel');
            btnForm2.classList.add('visivel');
        } else {
            btnForm2.classList.remove('visivel');
            btnTabela2.classList.add('visivel');
        }
    });

    function mostrarSecaoEdicao(secaoId) {
        const edicao = document.getElementById('formEdicao');
        const exibicao = document.getElementById('formExibicao');
        const btnEdicao = document.getElementById('btnEdicao');
        const btnExibicao = document.getElementById('btnExibicao');

        if (secaoId === 'formEdicao') {
            edicao.style.display = 'block';
            exibicao.style.display = 'none';
            btnEdicao.classList.remove('visivel');
            btnExibicao.classList.add('visivel');
        } else {
            exibicao.style.display = 'block';
            edicao.style.display = 'none';
            btnExibicao.classList.remove('visivel');
            btnEdicao.classList.add('visivel');
        }

        // Atualiza classe ativa
        document.querySelectorAll('.aba-edicao').forEach(btn => btn.classList.remove('ativa'));
        if (secaoId === 'formEdicao') {
            btnEdicao.classList.add('ativa');
        } else {
            btnExibicao.classList.add('ativa');
        }
    }

    document.addEventListener("DOMContentLoaded", () => {
        const edicao = document.getElementById('formEdicao');
        const exibicao = document.getElementById('formExibicao');
        const btnEdicao = document.getElementById('btnEdicao');
        const btnExibicao = document.getElementById('btnExibicao');

        if (exibicao && exibicao.style.display !== 'none') {
            btnExibicao.classList.remove('visivel');
            btnEdicao.classList.add('visivel');
        } else {
            btnEdicao.classList.remove('visivel');
            btnExibicao.classList.add('visivel');
        }
    });

/*//Cadastro de manutenções**************************************************************************************
    //Campo Outro
        document.addEventListener('DOMContentLoaded', function () {
            const selectProblema = document.getElementById('problemaManutencao');
            const outroContainer = document.getElementById('outroContainer');
            const outroTexto = document.getElementById('outroTexto');
            

            selectProblema.addEventListener('change', function () {
                if (selectProblema.value === 'outro') {
                    outroContainer.style.display = 'block';
                } else {
                    outroContainer.style.display = 'none';
                    outroTexto.value = '';
                }
            });
        });
        //Manutenção Feita/outro
        document.addEventListener('DOMContentLoaded', function () {
            const selectTipo = document.getElementById('tipoManutencao');
            const outroTipoContainer = document.getElementById('outroTipoContainer');
            const outroTipoTexto = document.getElementById('outroTipoTexto');
            

            selectTipo.addEventListener('change', function () {
                if (selectTipo.value === 'outro') {
                    outroTipoContainer.style.display = 'block';
                } else {
                    outroTipoContainer.style.display = 'none';
                    outroTipoTexto.value = '';
                }
            });
        });
        //Edit
        document.addEventListener('DOMContentLoaded', function () {
            const selectEditProblema = document.getElementById('editProblemaManutencao');
            const editOutroContainer = document.getElementById('editOutroContainer');
            const editOutroTexto = document.getElementById('editOutroTexto');

            selectEditProblema.addEventListener('change', function () {
                if (selectEditProblema.value === 'outro') {
                    editOutroContainer.style.display = 'block';
                } else {
                    editOutroContainer.style.display = 'none';
                    editOutroTexto.value = '';
                }
            });
        });
        //Edit Finalizada
        document.addEventListener('DOMContentLoaded', function () {
            const selectEditTipoManutencao = document.getElementById('editTipoManutencao');
            const editOutroTipoContainer = document.getElementById('editOutroTipoContainer');
            const editOutroTipoTexto = document.getElementById('editOutroTipoTexto');

            selectEditTipoManutencao.addEventListener('change', function () {
                if (selectEditTipoManutencao.value === 'outro') {
                    editOutroTipoContainer.style.display = 'block';
                } else {
                    editOutroTipoContainer.style.display = 'none';
                    editOutroTipoTexto.value = '';
                }
            });
        });
    // Função para salvar uma nova manutenção
    function salvarManutencao(status) {
        // Coletar elementos
        const formData = new FormData();
        const dataManutencao = document.getElementById("dataManutencao").value;
        const localManutencao = document.getElementById("localManutencao");
        const problemaSelect = document.getElementById("problemaManutencao");
        const selectTipo = document.getElementById("tipoManutencao");
        const fotoInput = document.getElementById("fotoManutencao");

        const localTexto = localManutencao.options[localManutencao.selectedIndex].text;
        // Processar PROBLEMA
        let problemaValue;
        if (problemaSelect.value === 'outro') {
            problemaValue = document.getElementById('outroTexto').value.trim();
            if (!problemaValue) {
                mostrarMensagem("Descreva o problema.", "error");
                return;
            }
        } else {
            problemaValue = problemaSelect.options[problemaSelect.selectedIndex].text;
        }

        // Processar TIPO (correção principal)
        let tipoTexto;
        if (selectTipo.value === "outro") {
            tipoTexto = document.getElementById("outroTipoTexto").value.trim();
            if (!tipoTexto) {
                mostrarMensagem("Descreva o tipo de manutenção.", "error");
                return;
            }
        } else {
            tipoTexto = selectTipo.options[selectTipo.selectedIndex].text;
        }

        // Validação básica
        if (!dataManutencao || !localManutencao || !problemaValue) {
            mostrarMensagem("Preencha os campos Data, Local e Problema.", "error");
            return;
        }

        // Montar FormData
        formData.append("dataManutencao", dataManutencao);
        formData.append("localManutencao", localTexto);
        formData.append("problema", problemaValue);
        formData.append("tipoManutencao", tipoTexto); 
        formData.append("obsManutencao", document.getElementById("obsManutencao").value);
        formData.append("statusManutencao", status);
        
        if (fotoInput.files[0]) {
            formData.append("fotoManutencao", fotoInput.files[0]);
        }

        // Enviar (mantenha seu código existente de fetch)
        const botao = document.querySelector(status === 'pendente' ? '.botao-pendente' : '.botao-finalizada');
        const textoOriginal = botao.innerHTML;
        botao.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Salvando...';
        botao.disabled = true;

        fetch('php/salvar_manutencao.php', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (!data.sucesso) throw new Error(data.erro || "Erro ao salvar");
            document.getElementById("formCadastro").reset();
            mostrarMensagem("Salvo com sucesso!", "success");
            exibirManutencoes();
        })
        .catch(error => {
            mostrarMensagem(error.message, "error");
            console.error("Erro:", error);
        })
        .finally(() => {
            botao.disabled = false;
            botao.innerHTML = textoOriginal;
        });
    }
    function mostrarMensagem(texto, tipo = "success") {
        const toast = document.getElementById('mensagemStatus');
        toast.className = `toast ${tipo}`;
        toast.innerText = texto;

        
        // Aparece com animação
        setTimeout(() => {
            toast.classList.add('show');
        }, 10);

        // Some após 3s
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
            toast.style.display = 'none';
            }, 500);
        }, 5000);

        toast.style.display = 'block';
        }

    // Função para exibir as manutenções nas tabelas apropriadas
        function formatarDataBR(dataISO) {
            if (!dataISO) return "";
            const [ano, mes, dia] = dataISO.split("-");
            return `${dia}-${mes}-${ano}`;
        }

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

    // Função para mudar o status da manutenção
        function mudarManutencaoStatus(id) {
            const botao = event.target;
            const linha = botao.closest('tr');

            // Ícone de carregamento
            botao.disabled = true;
            const textoOriginal = botao.innerHTML;
            botao.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';

            fetch('/php/atualizar_status.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id: id, novoStatus: 'finalizada' })
            })
            .then(response => response.text())
            .then(text => {
                console.log("Resposta do servidor:", text);
                const data = JSON.parse(text);

                if (data.sucesso) {
                    mostrarMensagem("Manutenção finalizada com sucesso!", "success");

                    linha.style.transition = 'opacity 0.5s ease';
                    linha.style.opacity = '0';

                    setTimeout(() => {
                        linha.remove();
                    }, 500);
                } else {
                    mostrarMensagem("Erro ao finalizar manutenção: " + data.erro, "error");
                    botao.disabled = false;
                    botao.innerHTML = textoOriginal;
                }
            })
            .catch(error => {
                console.error("Erro ao mudar status:", error);
                mostrarMensagem("Erro de conexão ao finalizar.", "error");
                botao.disabled = false;
                botao.innerHTML = textoOriginal;
            });
        }

    // Função para remover uma manutenção
        function excluirManutencao(id) {
            if (!confirm("Tem certeza que deseja excluir esta manutenção?")) return;

            const botao = event.target;
            const linha = botao.closest('tr');

            botao.disabled = true;
            const textoOriginal = botao.innerHTML;
            botao.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';

            fetch('/php/excluir_manutencao.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id: id })
            })
            .then(response => response.text())
            .then(text => {
                console.log("Resposta do servidor:", text);
                const data = JSON.parse(text);

                if (data.sucesso) {
                    mostrarMensagem("Manutenção excluída com sucesso!", "success");

                    linha.style.transition = 'opacity 0.5s ease';
                    linha.style.opacity = '0';

                    setTimeout(() => {
                        linha.remove();
                    }, 500);
                } else {
                    mostrarMensagem("Erro ao excluir manutenção: " + data.erro, "error");
                    botao.disabled = false;
                    botao.innerHTML = textoOriginal;
                }
            })
            .catch(error => {
                console.error("Erro ao excluir manutenção:", error);
                mostrarMensagem("Erro de conexão ao excluir.", "error");
                botao.disabled = false;
                botao.innerHTML = textoOriginal;
            });
        }


    function exportarParaCSV() {
        window.location.href = '/php/exportar_manutencoes.php'; // Caminho para o arquivo PHP
    }
    function exportarParaExcel() {
        window.location.href = "/php/exportar_excel.php";
    }

// Editar MANUTENÇÃO-------------------------------------------------
    function alterarManutencao(id, status) {
        resetarModalManutencao();
        document.getElementById("editRemoverImagemManutencao").value = "0";

        const linha = [...document.querySelectorAll(`#manutencoesPendentes tbody tr`)]
            .find(tr => tr.querySelector(`button[onclick*="alterarManutencao(${id}"]`));

        if (!linha) {
            mostrarMensagem("Manutenção não encontrada.", "error");
            return;
        }

        const celulas = linha.querySelectorAll("td");
        const imagemCelula = celulas[5].querySelector("img");
        const imagemAtualSrc = imagemCelula ? imagemCelula.src : "";

        const imagemAtual = document.getElementById("imagemAtualManutencao");
        const btnRemover = document.getElementById("btnRemoverImagemManutencao");

        imagemAtual.src = imagemAtualSrc;
        imagemAtual.style.display = imagemAtualSrc ? "block" : "none";
        btnRemover.style.display = imagemAtualSrc ? "inline-block" : "none";

        btnRemover.onclick = () => {
            imagemAtual.src = "";
            imagemAtual.style.display = "none";
            btnRemover.style.display = "none";
            document.getElementById("editRemoverImagemManutencao").value = "1";
        };

        const dataBR = celulas[0].textContent.trim();
        const [dia, mes, ano] = dataBR.split("-");
        document.getElementById("editDataManutencao").value = `${ano}-${mes}-${dia}`;
        document.getElementById("editIdManutencao").value = id;

        // Preencher problema
        const problemaTexto = celulas[2].textContent.trim();
        const selectProblema = document.getElementById("editProblemaManutencao");
        let encontrouProblema = false;

        for (let i = 0; i < selectProblema.options.length; i++) {
            const option = selectProblema.options[i];
            const optgroup = option.parentElement;
            const grupo = optgroup && optgroup.tagName === "OPTGROUP" ? optgroup.label : "";
            const textoCompleto = grupo ? `${grupo} - ${option.text.trim()}` : option.text.trim();

            if (textoCompleto === problemaTexto) {
                selectProblema.selectedIndex = i;
                encontrouProblema = true;
                break;
            }
        }

        if (!encontrouProblema) {
            selectProblema.value = "outro";
            document.getElementById("editOutroContainer").style.display = "block";
            document.getElementById("editOutroTexto").value = problemaTexto;
        } else {
            document.getElementById("editOutroContainer").style.display = "none";
            document.getElementById("editOutroTexto").value = "";
        }

        // Preencher tipo (Manutenção feita) - CORREÇÃO PRINCIPAL
        const tipoTexto = celulas[3].textContent.trim();
        const selectTipo = document.getElementById("editTipoManutencao");
        let encontrouTipo = false;

        for (let i = 0; i < selectTipo.options.length; i++) {
            if (selectTipo.options[i].text.trim() === tipoTexto) {
                selectTipo.selectedIndex = i;
                encontrouTipo = true;
                break;
            }
        }

        if (!encontrouTipo && document.getElementById("editOutroTipoTexto")) {
            selectTipo.value = "outro";
            document.getElementById("editOutroTipoContainer").style.display = "block";
            document.getElementById("editOutroTipoTexto").value = tipoTexto;
        }

        document.getElementById("editObsManutencao").value = celulas[4].textContent.trim();

        document.getElementById("modalEdicaoManutencao").style.display = "block";

        document.getElementById("formEdicaoManutencao").onsubmit = function(e) {
            e.preventDefault();

            // Processar TIPO (Manutenção feita) - CORREÇÃO
            let tipoTextoFinal;
            const selectTipo = document.getElementById("editTipoManutencao");
            
            if (selectTipo.value === "outro") {
                tipoTextoFinal = document.getElementById("editOutroTipoTexto").value.trim();
                if (!tipoTextoFinal) {
                    mostrarMensagem("Descreva o tipo de manutenção.", "error");
                    return;
                }
            } else {
                tipoTextoFinal = selectTipo.options[selectTipo.selectedIndex].text.trim();
            }

            // Processar PROBLEMA
            let problemaTextoFinal;
            if (selectProblema.value === "outro") {
                problemaTextoFinal = document.getElementById("editOutroTexto").value.trim();
                if (!problemaTextoFinal) {
                    mostrarMensagem("Descreva o problema.", "error");
                    return;
                }
            } else {
                const option = selectProblema.options[selectProblema.selectedIndex];
                const grupo = option.parentElement.tagName === "OPTGROUP" ? option.parentElement.label : "";
                const texto = option.text.trim();
                problemaTextoFinal = grupo ? `${grupo} - ${texto}` : texto;
            }

            const formData = new FormData();
            formData.append("id", id);
            formData.append("data", document.getElementById("editDataManutencao").value);
            formData.append("tipo", tipoTextoFinal); // Campo corrigido
            formData.append("problema", problemaTextoFinal);
            formData.append("observacoes", document.getElementById("editObsManutencao").value);
            formData.append("status", status);
            formData.append("removerImagemManutencao", document.getElementById("editRemoverImagemManutencao").value);

            const imagemInput = document.getElementById("editImagemManutencao");
            if (imagemInput.files.length > 0) {
                formData.append("imagem", imagemInput.files[0]);
            }

            fetch("php/editar_manutencao.php", {
                method: "POST",
                body: formData
            })
            .then(res => res.json())
            .then(res => {
                if (res.sucesso) {
                    mostrarMensagem("Manutenção atualizada com sucesso!", "success");
                    fecharModalManutencao();
                    exibirManutencoes();
                } else {
                    mostrarMensagem(res.erro || "Erro ao editar a manutenção.", "error");
                    console.error(res.erro);
                }
            })
            .catch(err => {
                mostrarMensagem("Erro na requisição.", "error");
                console.error(err);
            });
        };
    }
            function resetarModalManutencao() {
                // Resetar campos do formulário
                document.getElementById("editIdManutencao").value = "";
                document.getElementById("editDataManutencao").value = "";
                document.getElementById("editProblemaManutencao").value = "";
                document.getElementById("editTipoManutencao").value = "";
                document.getElementById("editObsManutencao").value = "";
                
                // Resetar o campo de imagem
                document.getElementById("editImagemManutencao").value = "";
                document.getElementById("imagemAtualManutencao").src = "";
                document.getElementById("imagemAtualManutencao").style.display = "none";
                document.getElementById("btnRemoverImagemManutencao").style.display = "none";
                document.getElementById("editRemoverImagemManutencao").value = "0";
                
                // Resetar o formulário (importante para limpar o estado)
                document.getElementById("formEdicaoManutencao").reset();
            }
        function fecharModalManutencao() {
            document.getElementById("modalEdicaoManutencao").style.display = "none";
            
        }

*/
// Cadastro de tarefas constantes**********************************************************************************************************

// Função para salvar uma nova tarefa

/*PENDÊNCIAS
-arrumar modal


*/