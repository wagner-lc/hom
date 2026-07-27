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


/*
function editarLinha(botao) {

    const linha = botao.closest("tr");
    const editaveis = linha.querySelectorAll(".editavel");

    if (botao.innerText === "Editar") {

        editaveis.forEach(td => {

            const valor = td.innerText.trim();

            // SELECT TIPO
            if (td.classList.contains("tipo")) {
                td.innerHTML = criarSelect(["ABC","CO2"], valor);
            }

            // SELECT SHAKING
            else if (td.classList.contains("shaking")) {
                td.innerHTML = criarSelect(["Sim","Não"], valor);
            }

            // SELECT COR DO SELO
            else if (td.classList.contains("selo")) {
                td.innerHTML = criarSelect(["Cinza","Azul","Amarelo","Não"], valor);
            }

            // SELECT PRESSÃO
            else if (td.classList.contains("pressao")) {
                td.innerHTML = criarSelect(["Normal","Alta","Baixa","N/A"], valor);
            }

            // INPUT DATE
            else if (
                td.classList.contains("recarga") ||
                td.classList.contains("manutencao") ||
                td.classList.contains("proxima")
            ) {
                td.innerHTML = `<input type="date" value="${converterParaISO(valor)}">`;
            }

            // INPUT NORMAL
            else {
                td.innerHTML = `<input type="text" value="${valor}" style="width:100%">`;
            }

        });

        botao.innerText = "Salvar";

    } else {

        editaveis.forEach(td => {

            const campo = td.querySelector("input, select");
            const valor = campo.value;

            // Mostrar data formatada pt
            if (
                td.classList.contains("recarga") ||
                td.classList.contains("manutencao") ||
                td.classList.contains("proxima")
            ) {
                td.innerText = formatarDataPT(valor);
            } else {
                td.innerText = valor;
            }

            if (td.classList.contains("selo")) {
                aplicarCorSelo(td, valor);
            }

        });

        botao.innerText = "Editar";
    }
}

function converterParaISO(data) {

    if (!data.includes("/")) return "";

    const partes = data.split("/");
    return `${partes[2]}-${partes[1]}-${partes[0]}`;
}
function formatarDataPT(dataISO) {

    if (!dataISO) return "";

    const [ano, mes, dia] = dataISO.split("-");
    return `${dia}/${mes}/${ano}`;
}

// Função auxiliar para criar selects
function criarSelect(opcoes, selecionado) {
    let html = `<select style="width:100%">`;
    opcoes.forEach(op => {
        const sel = op === selecionado ? "selected" : "";
        html += `<option value="${op}" ${sel}>${op}</option>`;
    });
    html += `</select>`;
    return html;
}
function aplicarCorSelo(td, valor) {
    td.style.color = ""; // limpa antes

    switch (valor.toLowerCase()) {
        case "azul":
            td.style.color = "blue";
            break;
        case "cinza":
            td.style.color = "gray";
            break;
        case "amarelo":
            td.style.color = "goldenrod";
            break;
        case "não":
            td.style.color = "red";
            break;
    }
}


function editarLinha(botao) {

    const linha = botao.closest("tr");
    const editaveis = linha.querySelectorAll(".editavel");

    const editando = botao.innerText === "Editar";

    editaveis.forEach(td => {

        if (editando) {

            const valor = td.innerText.trim();

            // TIPO
            if (td.classList.contains("tipo")) {
                td.innerHTML = criarSelect(["ABC","CO2"], valor);
            }

            // SHAKING
            else if (td.classList.contains("shaking")) {
                td.innerHTML = criarSelect(["Sim","Não"], valor);
            }

            // SELO
            else if (td.classList.contains("selo")) {
                td.innerHTML = criarSelect(["Cinza","Azul","Amarelo","Não"], valor);
            }

            // PRESSÃO
            else if (td.classList.contains("pressao")) {
                td.innerHTML = criarSelect(["Normal","Alta","Baixa","N/A"], valor);
            }

            // DATAS
            else if (
                td.classList.contains("recarga") ||
                td.classList.contains("manutencao") ||
                td.classList.contains("proxima")
            ) {

                const iso = converterDataParaISO(valor);

                td.innerHTML = `<input type="date" value="${iso}" style="width:100%">`;
            }

            // TEXTO NORMAL
            else {
                td.innerHTML = `<input type="text" value="${valor}" style="width:100%">`;
            }

        } else {

            const campo = td.querySelector("input, select");

            if (!campo) return;

            let valor = campo.value;

            // FORMATAR DATAS
            if (
                td.classList.contains("recarga") ||
                td.classList.contains("manutencao") ||
                td.classList.contains("proxima")
            ) {
                valor = converterISOparaPT(valor);
            }

            td.innerText = valor;

            // aplicar cor selo
            if (td.classList.contains("selo")) {
                aplicarCorSelo(td, valor);
            }

        }

    });

    botao.innerText = editando ? "Salvar" : "Editar";
}*/

/*
function editarLinha(botao) {

    const linha = botao.closest("tr");
    const tds = linha.querySelectorAll("td");

    const editando = botao.innerText === "Editar";

    tds.forEach((td, index) => {

        if (!td.classList.contains("editavel")) return;

        const campo = schema[index];

        if (!campo) return;

        if (editando) {

            const valor = td.innerText.trim();

            if (campo.tipo === "select") {

                td.innerHTML = criarSelect(campo.opcoes, valor);

            }

            else if (campo.tipo === "date") {

                const iso = converterDataParaISO(valor);

                td.innerHTML = `<input type="date" value="${iso}" style="width:100%">`;

            }

            else {

                td.innerHTML = `<input type="text" value="${valor}" style="width:100%">`;

            }

        } 
        
        else {

            const input = td.querySelector("input, select");

            if (!input) return;

            let valor = input.value;

            if (campo.tipo === "date") {
                valor = converterISOparaPT(valor);
            }

            td.innerText = valor;

            // aplicar cor automática
            if (campo.style) {
                campo.style(td, valor);
            }


        }

    });

    botao.innerText = editando ? "Salvar" : "Editar";
}

//Funções auxiliares a editarLinha()
function criarSelect(opcoes, selecionado) {

    let html = `<select style="width:100%">`;

    opcoes.forEach(op => {
        const sel = op === selecionado ? "selected" : "";
        html += `<option ${sel}>${op}</option>`;
    });

    html += "</select>";

    return html;
}
function converterDataParaISO(data) {

    if (!data.includes("/")) return "";

    const partes = data.split("/");

    if (partes.length !== 3) return "";

    return `${partes[2]}-${partes[1]}-${partes[0]}`;
}
function converterISOparaPT(data) {

    if (!data) return "";

    const [ano, mes, dia] = data.split("-");

    return `${dia}/${mes}/${ano}`;
}
function aplicarCorSelo(td, valor) {

    td.style.color = "";

    if (valor === "Azul") td.style.color = "blue";
    if (valor === "Cinza") td.style.color = "gray";
    if (valor === "Amarelo") td.style.color = "gold";
    if (valor === "Não") td.style.color = "red";
}

//Excel mode

document.querySelectorAll("td.editavel").forEach((td,index)=>{

    td.addEventListener("dblclick", ()=>{

        if(td.querySelector("input,select")) return;

        const coluna = td.cellIndex; // -1 se tiver coluna Local fixa
        const campo = schema[coluna];

        const valor = td.innerText.trim();

        let editor;

        if(campo.tipo==="select"){

            editor = document.createElement("select");

            campo.opcoes.forEach(op=>{
                const o=document.createElement("option");
                o.value=o.text=op;
                if(op===valor) o.selected=true;
                editor.appendChild(o);
            });

        }
        else if(campo.tipo==="date"){

            editor=document.createElement("input");
            editor.type="date";
            editor.value=converterParaISO(valor);

        }
        else{

            editor=document.createElement("input");
            editor.type="text";
            editor.value=valor;

        }

        editor.style.width="100%";

        td.innerHTML="";
        td.appendChild(editor);

        editor.focus();

        editor.addEventListener("blur", ()=>salvarCelula(td,editor,campo));

        editor.addEventListener("keydown", e=>{
            if(e.key==="Enter"){
                editor.blur();
            }
        });

    });

});*/
/*
const DataGrid = {

    changes: [],
    undoStack: [],
    redoStack: [],

    init(selector){

        document.querySelectorAll(selector+" td.editavel")
        .forEach(td => {

            td.addEventListener("dblclick", ()=>this.editCell(td));

        });

        document.addEventListener("keydown",(e)=>this.keyControl(e));
    },

    editCell(td){

        if(td.querySelector("input,select")) return;

        const coluna = td.cellIndex;
        const campo = schema[coluna];

        const valorOriginal = td.innerText.trim();

        const editor = this.createEditor(campo,valorOriginal);

        td.innerHTML="";
        td.appendChild(editor);

        editor.focus();

        editor.addEventListener("blur",()=>{
            this.saveCell(td,editor,campo,valorOriginal);
        });
        editor.addEventListener("keydown",(e)=>{

            if(e.key==="Enter"){
                editor.blur();
                this.navigate(td,"down");
            }

            if(e.key==="Tab"){
                e.preventDefault();
                editor.blur();
                this.navigate(td,"right");
            }
            
            if(e.key==="Tab") && (e.key==="shift")+{
                e.preventDefault();
                editor.blur();
                this.navigate(td,"left");
            }

            if(e.key==="Escape"){
                td.innerText=valorOriginal;
            }

        });

    },

    createEditor(campo,valor){

        let editor;

        if(campo.tipo==="select"){

            editor=document.createElement("select");

            campo.opcoes.forEach(op=>{
                const o=document.createElement("option");
                o.value=o.text=op;
                if(op===valor) o.selected=true;
                editor.appendChild(o);
            });

        }
        else if(campo.tipo==="date"){

            editor=document.createElement("input");
            editor.type="date";
            editor.value=converterParaISO(valor);

        }
        else{

            editor=document.createElement("input");
            editor.type="text";
            editor.value=valor;

        }

        editor.style.width="100%";

        return editor;
    },

    saveCell(td,editor,campo,original){

        let valor=editor.value;

        if(campo.tipo==="date"){
            valor=converterParaBR(valor);
        }

        td.innerText=valor;

        if(campo.style){
            campo.style(td,valor);
        }

        if(valor!==original){

            td.classList.add("alterado");

            const change={
                linha:td.parentElement.rowIndex,
                coluna:td.cellIndex,
                old:original,
                new:valor
            };

            this.changes.push(change);
            this.undoStack.push(change);
            this.redoStack=[];

        }

    },
    
    navigate(td, direction){

        const row = td.parentElement.rowIndex;
        const col = td.cellIndex;

        const table = td.closest("table");

        let target;

        if(direction==="down")
            target = table.rows[row+1]?.cells[col];

        if(direction==="up")
            target = table.rows[row-1]?.cells[col];

        if(direction==="right")
            target = td.nextElementSibling;

        if(direction==="left")
            target = td.previousElementSibling;

        if(target && target.classList.contains("editavel")){
            target.dispatchEvent(new Event("dblclick"));
        }
    },

    keyControl(e){

        // UNDO CTRL+Z
        if(e.ctrlKey && e.key==="z"){

            const last=this.undoStack.pop();
            if(!last) return;

            this.applyChange(last,true);
            this.redoStack.push(last);
        }

        // REDO CTRL+Y
        if(e.ctrlKey && e.key==="y"){

            const last=this.redoStack.pop();
            if(!last) return;

            this.applyChange(last,false);
            this.undoStack.push(last);
        }
    },

    applyChange(change,reverse){

        const tabela=document.querySelector("table");
        const td=tabela.rows[change.linha].cells[change.coluna];

        const valor=reverse ? change.old : change.new;

        td.innerText=valor;
        td.classList.add("alterado");
    },

    getDelta(){

        return this.changes;
    }

};*/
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
        document.getElementById("editFeitoPor").value = json.dados.feitoPor;
        document.getElementById("editMudancas").value = json.dados.mudancas;
        document.getElementById("editOutraEmpresa").value = json.dados.outraEmpresa;
        document.getElementById("editObs").value = json.dados.obs;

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
/*
    if (!tipo) {
        mostrarMensagem("Selecione o tipo de inspeção!", "erro");
        return;
    }

    // Se for corretiva, motivo e empresa são obrigatórios
    if (tipo === "corretiva") {
        if (!motivo.trim()) {
            mostrarMensagem("Por favor preencha os campos Motivo e Local", "erro");
            return;
        }

        if (!local.trim()) {
            mostrarMensagem("Por favor preencha os campos Motivo e Local", "erro");
            return;
        }
    }
*/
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