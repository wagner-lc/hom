<?php
require_once "php/verifica_login.php"; 
require_once "php/verifica_admin.php";

// Conecta ao banco MySQL
$host = 'sql206.infinityfree.com';
$dbname = 'if0_38735832_gatman';
$username = 'if0_38735832';
$password = 'Mclaren0000007'; // Substitua pela senha correta
$pdo = new PDO("mysql:host=$host;dbname=$dbname", $username, $password);
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

?>

<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Descrição breve do site GatMan">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <link rel="stylesheet" href="css/main.css">
    <title>GatMan</title>
</head>
<body>
    
        <style>
            body {
                background-color: #111;
                color: #fff;
                font-family: Arial, sans-serif;
                text-align: center;
                padding: 60px;
            }
            img {
                max-width: 300px;
                margin-bottom: 20px;
            }
            h1 {
                color: #f0c420;
            }
        </style>
    </head>
    <header>
        <h1><span id="dataAtual"></span></h1> 
        <div id="menuNav"></div>
    </header>
    <body>
        <h1>Desculpe mas esta página está em construção 🚧</h1>
        <p>Em breve você poderá acessar esta funcionalidade.</p>
        <img src="gat.jpeg" alt="Página em construção">
        
    <script src="js/common.js"></script>
    <script>menuNav();</script>
    <?php require __DIR__ . '/includes/rodape.php'; ?>
</body>
    </html>
