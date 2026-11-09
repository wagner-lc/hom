<?php

require_once "php/verifica_login.php";

$nivel = $_SESSION['nivel_acesso'] ?? '';
$nome = $_SESSION['usuario_nome'] ?? '';

?>
<!DOCTYPE html>
<html lang="pt-BR">

<head>

    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>GatMan - Central de incêndio</title>

    <link rel="stylesheet" href="css/main.css">
    <link rel="stylesheet" href="css/apontamentos.css">

    <link rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">

</head>

<body>

<header>

    <div id="infoLinha">
        <span id="dataAtual">Carregando data...</span>
        <span id="clima" style="display:none;"></span>
    </div>

    <div id="headerGat"></div>

</header>

<nav id="menuNav" class="menuNav"></nav>

<main>

    <section id="segurancaCentral">

        <!-- BREADCRUMB -->
        <div class="breadcrumb-gatman"></div>


        <!-- CABEÇALHO -->
        <div class="cabecalho-pagina">

            <div class="titulo-pagina">

                <i class="fa-solid fa-fire-flame-curved icone-slide"></i>

                <div class="titulo-pagina-texto">

                    <h2>Central de incêndio</h2>

                    <p>
                        Inspeções, ocorrências e manutenções
                        do sistema de deteção e alarme de incêndio.
                    </p>

                </div>

            </div>

        </div>


        <!-- SELETOR DE MÓDULOS -->
        <div id="seletorCentralIncendio"></div>


        <!-- CONTEÚDO -->
        <div class="central-incendio-conteudo">

            <div class="central-incendio-instrucao">

                <i class="fa-solid fa-circle-info"></i>

                <span>
                    Selecione uma das opções acima para aceder
                    ao respetivo módulo.
                </span>

            </div>

        </div>

    </section>

</main>


<div id="mensagemStatus" class="toast"></div>
<div id="gatman-toast-container"></div>


<script>
    const nivelAcesso = <?= json_encode($nivel) ?>;
    const nomeUsuario = <?= json_encode($nome) ?>;
</script>

<script src="js/common.js"></script>
<script src="js/config.js" defer></script>

<script>

document.addEventListener("DOMContentLoaded", () => {

    seletorGatman.iniciar({

        container: "#seletorCentralIncendio",

        selecionado: "sensores",

        opcoes: [

            {
                id: "sensores",
                label: "Sensores",
                icone: "fa-solid fa-satellite-dish"
            },

            {
                id: "central",
                label: "Central",
                icone: "fa-solid fa-tower-broadcast"
            },

            {
                id: "botoeiras",
                label: "Botoeiras",
                icone: "fa-solid fa-hand-pointer"
            },

            {
                id: "manutencoes",
                label: "Manutenções",
                icone: "fa-solid fa-screwdriver-wrench"
            }

        ],

        aoSelecionar(id) {

            const paginas = {

                sensores: "seguranca_sensores.php",

                central: "seguranca_registros.php",

                botoeiras: "seguranca_botoeiras.php",

                manutencoes: "seguranca_manutencoes.php"

            };

            if (paginas[id]) {
                window.location.href = paginas[id];
            }

        }

    });

});

</script>

</body>
</html>