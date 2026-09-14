function mostrarSecao(secao) {

    ['cadastro', 'historico', 'status'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = id === secao ? 'block' : 'none';
    });

    document.querySelectorAll('.top-bar button').forEach(btn => btn.classList.remove('active'));
    const idx = ['cadastro', 'historico', 'status'].indexOf(secao);
    if (idx >= 0) document.querySelectorAll('.top-bar button')[idx].classList.add('active');

    if (secao === 'historico') {
        carregarHistorico();
    }
} 



const configExtintores = {

    tabela: ".tabela-extintores",

    salvar: "php/salvar_extintores.php",

    colunas: {

        identificacao: {
            tipo: "texto"
        },

        tipo: {
            tipo: "select",
            opcoes: ["ABC", "CO2"]
        },

        shaking: {
            tipo: "select",
            opcoes: ["Sim", "Não"]
        },

        selo: {
            tipo: "select",
            opcoes: [
                "Cinza",
                "Azul",
                "Amarelo",
                "Verde",
                "Vermelho",
                "Não"
            ],

            style: (td, valor) => {

                td.style.fontWeight = "bold";

                const cores = {
                    "Azul": "blue",
                    "Amarelo": "gold",
                    "Cinza": "gray",
                    "Verde": "green",
                    "Vermelho": "red"
                };

                td.style.color = cores[valor] || "";

            }

        },

        pressao: {
            tipo: "select",

            opcoes: [
                "Normal",
                "Alta",
                "Baixa",
                "N/A"
            ],

            style: (td, valor) => {

                td.style.fontWeight = "bold";

                if (valor === "Alta") {

                    td.style.color = "orange";

                } else if (valor === "Normal") {

                    td.style.color = "green";

                } else if (valor === "Baixa") {

                    td.style.color = "red";

                } else {

                    td.style.color = "";

                }

            }

        },

        recarga: {
            tipo: "date"
        },

        manutencao: {
            tipo: "date"
        },

        proxima: {
            tipo: "date"
        }

    }

};


// Inicializar depois que o HTML estiver carregado

document.addEventListener("DOMContentLoaded", () => {

    dataGrid.init(configExtintores);

});

const schema = [

    { tipo:"texto" },
    { tipo:"texto" },

    { tipo:"select", opcoes:["ABC","CO2"] },

    { tipo:"select", opcoes:["Sim","Não"] },

    { 
        tipo:"select", 
        opcoes:["Cinza","Azul","Amarelo","Não"],
        style:(td,valor)=>{

            const cores = {
                "Azul":"blue",
                "Cinza":"gray",
                "Amarelo":"gold",
                "Não":"red"
            };

            td.style.color = cores[valor] || "";
        }
    },

    { 
        tipo:"select",
        opcoes:["Normal","Alta","Baixa","N/A"],
        style:(td,valor)=>{

            if(valor==="Baixa") td.style.color="red";
            else if(valor==="Alta") td.style.color="green";
            else td.style.color="";
        }
    },

    { tipo:"date" },
    { tipo:"date" },
    { tipo:"date" }

];

function salvarCelula(td,editor,campo){

    let valor = editor.value;

    if(campo.tipo==="date"){
        valor = converterParaBR(valor);
    }

    td.innerText = valor;

    // aplicar estilo automático
    if(campo.style){
        campo.style(td,valor);
    }

    // highlight visual
    td.classList.add("alterado");

    // hook backend (futuro SQL)
    enviarAlteracao(td);
}
function converterParaISO(dataBR){
    if(!dataBR.includes("/")) return dataBR;
    const [d,m,y]=dataBR.split("/");
    return `${y}-${m}-${d}`;
}

function converterParaBR(dataISO){
    if(!dataISO.includes("-")) return dataISO;
    const [y,m,d]=dataISO.split("-");
    return `${d}/${m}/${y}`;
}
function enviarAlteracao(td){

    const linha = td.parentElement.rowIndex;
    const coluna = td.cellIndex;
    const valor = td.innerText;

    console.log("UPDATE:",{linha,coluna,valor});

}


const DataGrid = {

    pendingChanges: [],
    history: [],
    debounceTimer: null,

    init(selector){

        this.selector = selector;

        document.querySelectorAll(selector+" td.editavel")
        .forEach(td=>{

            td.tabIndex = 0; // permite foco

            td.addEventListener("dblclick",()=>this.editCell(td));

        });
        document.querySelectorAll(".tabela-extintores td.editavel").forEach(td=>{

            const valor = td.innerText.trim();

            DataGrid.renderCell(td, valor);

        });
        // CTRL Z GLOBAL
        document.addEventListener("keydown",(e)=>{

            if(e.ctrlKey && e.key==="z"){
                e.preventDefault();
                this.undo();
            }

        });
    },

    // ========================
    // EDITAR CELULA
    // ========================

    editCell(td){

        if(td.querySelector("input,select")) return;

        const valorOriginal = td.innerText.trim();

        let editor;

        if(td.classList.contains("tipo")){
            editor = this.createSelect(["ABC","CO2"], valorOriginal);
        }
        else if(td.classList.contains("shaking")){
            editor = this.createSelect(["Sim","Não"], valorOriginal);
        }
        else if(td.classList.contains("selo")){
            editor = this.createSelect(["Cinza","Azul","Amarelo","Não"], valorOriginal);
        }
        else if(td.classList.contains("pressao")){
            editor = this.createSelect(["Normal","Alta","Baixa","N/A"], valorOriginal);
        }
        else if(td.classList.contains("recarga") ||
                td.classList.contains("manutencao") ||
                td.classList.contains("proxima")){
            editor = document.createElement("input");
            editor.type="date";
            editor.value = this.formatDateInput(valorOriginal);
        }
        
        else{
            editor=document.createElement("input");
            editor.type="text";
            editor.value=valorOriginal;
        }

        editor.style.width="100%";

        td.innerHTML="";
        td.appendChild(editor);

        editor.focus();

        editor.addEventListener("blur",()=>{

            const novoValor = editor.value;

            this.saveHistory(td, valorOriginal);

            this.renderCell(td, novoValor);

            this.highlightRow(td);

            // 🚀 ADD ALTERAÇÃO PARA SQL
            const id = td.parentElement.dataset.id;
            const coluna = this.getColumnName(td);

            if(coluna){

                this.pendingChanges.push({
                    id:id,
                    coluna:coluna,
                    valor:novoValor
                });

            }

            this.autoSave();

        });



        editor.addEventListener("keydown",(e)=>{

            if(e.key==="Enter"){
                e.preventDefault();
                editor.blur();
                this.navigate(td,"down");
            }

            if(e.key==="Tab"){
                e.preventDefault();
                editor.blur();

                if(e.shiftKey)
                    this.navigate(td,"left");
                else
                    this.navigate(td,"right");
            }

            if(e.key==="ArrowDown"){
                e.preventDefault();
                editor.blur();
                this.navigate(td,"down");
            }

            if(e.key==="ArrowUp"){
                e.preventDefault();
                editor.blur();
                this.navigate(td,"up");
            }

            if(e.key==="ArrowRight"){
                e.preventDefault();
                editor.blur();
                this.navigate(td,"right");
            }

            if(e.key==="ArrowLeft"){
                e.preventDefault();
                editor.blur();
                this.navigate(td,"left");
            }

            if(e.key==="Escape"){
                td.innerText=valorOriginal;
            }

        });
    },

    // ========================
    // NAVEGAÇÃO
    // ========================

    navigate(td,dir){

        const tr = td.parentElement;
        const table = td.closest("table");

        const rowIndex = tr.rowIndex;
        const colIndex = td.cellIndex;

        let target;

        if(dir==="down")
            target = table.rows[rowIndex+1]?.cells[colIndex];

        if(dir==="up")
            target = table.rows[rowIndex-1]?.cells[colIndex];

        if(dir==="right")
            target = td.nextElementSibling;

        if(dir==="left")
            target = td.previousElementSibling;

        if(target && target.classList.contains("editavel")){
            this.editCell(target);
        }

    },

    // ========================
    // CTRL Z
    // ========================

    saveHistory(td,oldValue){

        this.history.push({
            cell: td,
            value: oldValue
        });

    },

    undo(){

        const last=this.history.pop();

        if(!last) return;

        this.renderCell(last.cell,last.value);

    },
    
    getColumnName(td){

        if(td.classList.contains("identificacao")) return "identificacao";
        if(td.classList.contains("tipo")) return "tipo";
        if(td.classList.contains("shaking")) return "shaking";
        if(td.classList.contains("selo")) return "selo";
        if(td.classList.contains("pressao")) return "pressao";
        if(td.classList.contains("recarga")) return "recarga";
        if(td.classList.contains("manutencao")) return "manutencao";
        if(td.classList.contains("proxima")) return "proxima";

        return null;
    },
    // ========================
    // AUTOSAVE
    // ========================

    autoSave(){

        clearTimeout(this.debounceTimer);

        this.debounceTimer=setTimeout(()=>{

            if(this.pendingChanges.length===0) return;

            salvarAlteracoes(this.pendingChanges);

            this.pendingChanges=[];

            console.log("🔥 AUTOSAVE SQL ENVIADO");

        },1200);

    },



    // ========================
    // RENDER VISUAL
    // ========================

    renderCell(td,valor){
        const coluna = this.getColumnName(td);

        if(coluna === "recarga" || coluna === "manutencao" || coluna === "proxima"){
            valor = formatarDataVisual(valor);
        }

        td.innerText = valor;
		
        td.style.color="";
        td.style.fontWeight="normal";

        if(td.classList.contains("selo")){

            td.style.fontWeight="bold";

            if(valor==="Azul") td.style.color="blue";
            if(valor==="Amarelo") td.style.color="gold";
            if(valor==="Cinza") td.style.color="gray";
        }

        if(td.classList.contains("pressao")){

            td.style.fontWeight="bold";

            if(valor==="Alta") td.style.color="orange";
            if(valor==="Normal") td.style.color="green";
            if(valor==="Baixa") td.style.color="red";
        }


    },

    highlightRow(td){

        td.closest("tr").classList.add("linha-modificada");

    },

    createSelect(options,selected){

        const select=document.createElement("select");

        options.forEach(op=>{

            const opt=document.createElement("option");
            opt.value=op;
            opt.text=op;

            if(op===selected) opt.selected=true;

            select.appendChild(opt);

        });

        return select;
    },

    formatDateInput(text){

        if(!text || !text.includes("/")) return text;

        const [d,m,y]=text.split("/");

        return `${y}-${m}-${d}`;
    }

};

//novo teste
async function salvarAlteracoes(lista){

    console.log("ENVIANDO PARA PHP:", lista);

    try{

        const res = await fetch("php/salvar_extintores.php",{

            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body: JSON.stringify({alteracoes:lista})

        });

        const text = await res.text();

        console.log("RESPOSTA RAW:", text);

        const json = JSON.parse(text);

        console.log("JSON:", json);

    }catch(e){

        console.error("ERRO FETCH:", e);

    }

}
function formatarDataVisual(data){

    if(!data) return data;

    // ISO -> visual
    if(data.includes("-") && data.split("-")[0].length === 4){

        const [y,m,d] = data.split("-");
        return `${d}-${m}-${y}`;
    }

    // BR -> visual
    if(data.includes("/")){

        const [d,m,y] = data.split("/");
        return `${d}-${m}-${y}`;
    }

    return data;
}


document.addEventListener("DOMContentLoaded",()=>{

    DataGrid.init(".tabela-extintores");

});



document.querySelectorAll("td.selo").forEach(td => {
    aplicarCorSelo(td, td.innerText.trim());
});

function formatarMudanca(valor){

    if(!valor) return "";

    if(valor === "sim"){
        return `<span class="badge-sim">Sim</span>`;
    } else {
        return `<span class="badge-nao">Não</span>`;
    }
}

//---------------------------------------Registro de manutenção


function salvarInspecao() {

    const feitoPor = document.getElementById("feitoPor").value;
    const outraEmpresa = document.getElementById("outraEmpresa").value;

    if (feitoPor === "outra" && outraEmpresa.trim() === "") {
        alert("Informe o nome da empresa.");
        return;
    }

    const form = document.getElementById("formInspecao");
    const dados = new FormData(form);

    fetch("php/salvar_inspecao_extintores.php", {
        method: "POST",
        body: dados
    })
    .then(res => res.json())
    .then(retorno => {

        if (retorno.status === "ok") {

            const mudancas = document.getElementById("mudancas").value;

            if (mudancas === "sim") {

                alert("Foram registradas alterações. Atualize o status.");

                mostrarSecao("status");

            } else {

                alert("Inspeção salva com sucesso!");
                mostrarSecao("historico");
            }

        } else {

            alert(retorno.mensagem || "Erro ao salvar.");

        }

        document.getElementById("formInspecao").reset(); // 🔥 limpa tudo
        document.getElementById("campoOutraEmpresa").style.display = "none";
    });
}


function carregarHistorico() {

    fetch("php/listar_inspecao_extintores.php")
    .then(res => res.json())
    .then(retorno => {

        const tbody = document.getElementById("corpoHistorico");

        tbody.innerHTML = "";

        retorno.forEach(item => {

            tbody.innerHTML += `
                <tr>
                    <td>${formatarDataVisual(item.data)}</td>
                    <td>${item.feito_por ?? ''}</td>
                    <td>${formatarMudanca(item.mudancas) ?? ''}</td>
                    <td>${item.observacao ?? ''}</td>
                    <td><button class="btn-expandir" title="Editar manutenção" style="background:#f1c40f;" onclick="editarExtintores(${item.id})">✏️ <span>Editar</span></button> <button class="btn-expandir" title="Excluir manutenção" style="background:#e74c3c;" onclick="excluirInspecao(${item.id})">🗑️ <span>Excluir</span></button></td>
                </tr>
            `;

        });

    })
    .catch(error => {
        console.error("Erro:", error);
    });

}

document.addEventListener("DOMContentLoaded", carregarHistorico);

function mostrarCamposExtras() {
    const select = document.getElementById("feitoPor").value;
    const campoOutra = document.getElementById("campoOutraEmpresa");

    campoOutra.style.display = select === "outra" ? "block" : "none";
}
function excluirInspecao(id){

    if(!confirm("Deseja realmente excluir esta inspeção?")) return;

    fetch("php/excluir_inspecao_extintores.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: "id=" + id
    })
    .then(res => res.json())
    .then(retorno => {

        if(retorno.status === "ok"){
            carregarHistorico();
        } else {
            alert("Erro ao excluir.");
        }

    });

}

/* Editar registros */
async function editarExtintores(id) {
    const display = document.getElementById("editFormContainer");
    display.style.display = (display) ? "block" : "none";

    document.getElementById("editId").value = id;
    const acao = "buscar";
    
    const formData = new FormData();


    formData.append("acao", acao);
    formData.append("id", id);
        console.log("ok");

    try {
        //Solicita os dados
        const res = await fetch("php/editar_extintores.php", {method: "POST", body: formData});
        //Recebe os dados
        const json = await res.json();
        document.getElementById("editData").value = json.dados.data;
        document.getElementById("editFeitoPor").value = json.dados.feito_por;
        document.getElementById("editMudancas").value = json.dados.mudancas;
        document.getElementById("editOutraEmpresa").value = json.dados.outraEmpresa;
        document.getElementById("editObs").value = json.dados.observacao;

    } catch (error) {
        console.error(error);
        mostrarMensagem("Erro ao salvar registro", "error");
    }
}

function fecharEditInspecao(){
    const form = document.getElementById("editFormContainer");
    if (form) form.style.display = "none";
}
async function editSalvarInspecao() {
    const id = document.getElementById("editId").value;
    const data = document.getElementById("editData").value;
    const feitoPor = document.getElementById("editFeitoPor").value;
    const mudancas = document.getElementById("editMudancas")?.value || "";
    const outraEmpresa = document.getElementById("editOutraEmpresa")?.value || "";
    const obs = document.getElementById("editObs")?.value || "";
    const acao = "editar";

    const formData = new FormData();
    formData.append("id", id);
    formData.append("acao", acao);
    formData.append("data", data);
    formData.append("feitoPor", feitoPor);
    formData.append("mudancas", mudancas);
    formData.append("outraEmpresa", outraEmpresa);
    formData.append("obs", obs);
    try {
        const res = await fetch("php/editar_extintores.php", { method: "POST", body: formData});
        const json = await res.json();        
        
        mostrarMensagem(json.message, json.success ? "success" : "error");

        if (json.success) {
            // limpa os campos
            document.getElementById("editId").value = "";
            document.getElementById("editData").value = "";
            document.getElementById("editMudancas").value = "";
            document.getElementById("editFeitoPor").value = "";
            document.getElementById("editOutraEmpresa").value = "";
            document.getElementById("editObs").value = "";

            // atualiza histórico
            carregarHistorico();
        }
    } catch (error) {
        console.error(error);
        mostrarMensagem("Erro ao salvar registro.", "error");
    }
}