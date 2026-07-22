/*Salvar recado*/
window.onload = carregarFast;


async function salvarFast() {

    const local = document.getElementById("localFast")?.value || "";
    const recado = document.getElementById("recadoFast")?.value || "";

    console.log(local,recado);
    /*
    if (!local){
        mostrarMensagem("Selecione o local!", "erro");
        return;
    }*/

    if (!recado){
        mostrarMensagem("Por favor escreva o recado!", "erro");
        return;
    }

    const formData = new FormData();

    formData.append("localFast", local);
    formData.append("recadoFast", recado);

    try{
        const res = await fetch("php/salvar_fast.php", {method: "POST", body: formData});
        const json = await res.json();

        if (json.sucesso){
            mostrarMensagem(
                json.mensagem,
                json.sucesso ? "sucesso" : "erro"
            );
        }

        if (json.sucesso){
            document.getElementById("localFast").value = "";
            document.getElementById("recadoFast").value = "";
            mostrarMensagem("Recado salvo!", "erro");
        }
        carregarFast();
    }
    catch(err) {
        console.log(err);
        mostrarMensagem("Erro ao salvar recado!", "erro");
    }
}

/*Formatar hora*/
function formatarDataHoraBR(str) {
    if (!str) return '';
    // str no formato "2025-09-08 23:17:00"
    const [data, hora] = str.split(' ');
    const [ano, mes, dia] = data.split('-');
    return `${dia}/${mes}/${ano} ${hora.slice(0,5)}`; // 08/09/2025 23:17
}
/*Exibir recado*/
async function carregarFast() {
    const container = document.getElementById('historicoFast');

    try{
        const res = await fetch("php/exibir_fast.php");
        const json = await res.json();
        const contLinhas = json.dados.length;
        
            if (!json.sucesso){
                container.innerHTML = `
                    <tr>
                        <td colspan="3">Erro ao carregar dados</td>
                    </tr>
                `;
            }


            const linhas = json.dados.map(item =>
                `
                <tr>
                    <td>${formatarDataHoraBR(item.data_criacao)}</td>
                    <td>${item.local}</td>
                    <td>${item.recado}</td>
                    <td><button class="btn-expandir" title="Excluir Recado" style="background:#e74c3c;" onclick="excluirFast(${item.id})">🗑️ <span>Excluir</span></button></td>
                </tr>
                `
            ).join('');
      
            container.innerHTML = linhas;
            /*"Escrita:" ,(vírgula para separar) contLinhas(log)*/
            console.log("Total de linhas:",contLinhas);
            console.log(json.dados.length);
            alertaFast(contLinhas);


    }
    catch(err){
        console.log(err);
        container.innerHTML = `
            <tr>
                <td colspan="3">Erro ao carregar tabela</td>
            </tr>
        `;

    }

}

/*Excluir recado*/
async function excluirFast(id) {

    if(!confirm("Deseja realmente excluir esse recado?"))
        return;

    const formData = new FormData();
    formData.append("id", id);
    console.log(id);
    console.log(formData);

    
    const res = await fetch("php/excluir_fast.php",{
        method: "POST",
        //header: {'Content-Type': 'application/json'},
        body : formData
    });

    const json = await res.json();        

    if (json.sucesso){

        mostrarMensagem(
            json.mensagem,
            "sucesso"
        );

        carregarFast();

    }else{

        mostrarMensagem(
            json.erro,
            "erro"
        );

    }

}

/*Mostrar Fast*/
function mostrarFast() {
    const container = document.getElementById('formularioFast');

    if (container.style.display === 'none' || container.style.display === '') {
        container.style.display = 'flex';
        container.style.backgroundColor = 'var(--cor-preto)';

    } else {
        container.style.display = 'none';
    }
}

function alertaFast(contLinhas){

    const button = document.getElementById('buttonFast');
        /*objeto.propriedade*/


    if (contLinhas === 0) {
        button.innerHTML = ` 0 <span>Nenhum recado</span>
        `;
        button.style.background = 'var(--cor-form2)';
        
    } else {
        button.innerHTML =  ` ${contLinhas} <span> recado(s)</span>
        `;
        button.style.background = 'red';

    }
    
}