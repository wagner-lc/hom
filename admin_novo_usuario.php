<?php
require_once "php/verifica_login.php";
require_once "php/verifica_admin.php";
require_once "php/conexao.php";

$nivelLogado = $_SESSION['nivel_acesso'] ?? '';
$nomeLogado = $_SESSION['usuario_nome'] ?? '';
$valores = ['nome' => '', 'usuario' => '', 'nivel_acesso' => 'padrao'];
$erro = '';
$sucesso = $_SESSION['flash_admin_novo_usuario'] ?? '';
unset($_SESSION['flash_admin_novo_usuario']);
$tamanhoTexto = static function (string $texto): int {
    return function_exists('mb_strlen') ? mb_strlen($texto, 'UTF-8') : strlen($texto);
};

if (empty($_SESSION['csrf_admin_novo_usuario'])) {
    $_SESSION['csrf_admin_novo_usuario'] = bin2hex(random_bytes(32));
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $valores['nome'] = trim(is_string($_POST['nome'] ?? null) ? $_POST['nome'] : '');
    $valores['usuario'] = trim(is_string($_POST['usuario'] ?? null) ? $_POST['usuario'] : '');
    $valores['nivel_acesso'] = is_string($_POST['nivel_acesso'] ?? null) ? $_POST['nivel_acesso'] : '';
    $senha = is_string($_POST['senha'] ?? null) ? $_POST['senha'] : '';
    $token = is_string($_POST['csrf_token'] ?? null) ? $_POST['csrf_token'] : '';

    if (!hash_equals($_SESSION['csrf_admin_novo_usuario'], $token)) {
        $erro = 'Sua sessão expirou. Atualize a página e tente novamente.';
    } elseif ($valores['nome'] === '' || $tamanhoTexto($valores['nome']) > 100) {
        $erro = 'Informe o nome completo (até 100 caracteres).';
    } elseif ($valores['usuario'] === '' || $tamanhoTexto($valores['usuario']) > 100) {
        $erro = 'Informe um nome de usuário com até 100 caracteres.';
    } elseif ($tamanhoTexto($senha) < 8) {
        $erro = 'A senha precisa ter pelo menos 8 caracteres.';
    } elseif (!in_array($valores['nivel_acesso'], ['padrao', 'admin'], true)) {
        $erro = 'Selecione um nível de acesso válido.';
    } else {
        try {
            $consulta = $pdo->prepare('SELECT id FROM usuarios WHERE usuario = :usuario LIMIT 1');
            $consulta->execute([':usuario' => $valores['usuario']]);

            if ($consulta->fetch(PDO::FETCH_ASSOC)) {
                $erro = 'Já existe um usuário com esse nome de usuário.';
            } else {
                $senhaHash = password_hash($senha, PASSWORD_DEFAULT);
                if ($senhaHash === false) {
                    throw new RuntimeException('Não foi possível proteger a senha.');
                }

                $inserir = $pdo->prepare(
                    'INSERT INTO usuarios (nome, usuario, senha, nivel_acesso, ativo)
                     VALUES (:nome, :usuario, :senha, :nivel, 1)'
                );
                $inserir->execute([
                    ':nome' => $valores['nome'],
                    ':usuario' => $valores['usuario'],
                    ':senha' => $senhaHash,
                    ':nivel' => $valores['nivel_acesso'],
                ]);

                $_SESSION['csrf_admin_novo_usuario'] = bin2hex(random_bytes(32));
                $_SESSION['flash_admin_novo_usuario'] = 'Usuário criado com sucesso.';
                header('Location: admin_novo_usuario.php', true, 303);
                exit;
            }
        } catch (PDOException $e) {
            $erro = 'Não foi possível criar o usuário. Verifique os dados e tente novamente.';
        } catch (RuntimeException $e) {
            $erro = 'Não foi possível criar o usuário. Tente novamente.';
        }
    }
}

function escaparUsuarioAdmin(string $valor): string
{
    return htmlspecialchars($valor, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <script src="js/manifesto-pwa.js"></script>
    <noscript><link rel="manifest" href="manifest.webmanifest"></noscript>
    <link rel="apple-touch-icon" sizes="180x180" href="imagens/pwa/hom-apple-180.png">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-title" content="HOM">
    <meta name="theme-color" content="#007c4c">
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Cadastro de usuários do HOM.">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <link rel="stylesheet" href="css/main.css">
    <link rel="stylesheet" href="css/admin_novo_usuario.css">
    <link rel="icon" type="image/png" href="favicon.png">
    <title>HOM - Novo usuário</title>
</head>
<body class="pagina-admin-usuario">
    <header>
        <div id="infoLinha"><span id="dataAtual">Carregando data...</span><span id="clima" style="display:none">Carregando clima...</span></div>
        <div id="headerHOM"></div>
    </header>
    <nav id="menuNav" class="menuNav"></nav>
    <main>
        <section id="adminNovoUsuario">
            <div class="breadcrumb-hom"></div>
            <div class="cabecalho-pagina">
                <div class="titulo-pagina">
                    <i class="fa-solid fa-user-plus" aria-hidden="true"></i>
                    <div class="titulo-pagina-texto">
                        <h2>Novo usuário</h2>
                        <p>Cadastre um acesso e defina as permissões da conta.</p>
                    </div>
                </div>
            </div>

            <div class="usuario-form-card">
                <div class="usuario-form-intro">
                    <span class="usuario-form-icone"><i class="fa-solid fa-users-gear" aria-hidden="true"></i></span>
                    <div><h3>Dados do usuário</h3><p>Preencha as informações para criar uma nova conta no HOM.</p></div>
                </div>

                <?php if ($sucesso !== ''): ?>
                    <div class="usuario-feedback sucesso" role="status"><i class="fa-solid fa-circle-check" aria-hidden="true"></i><?= escaparUsuarioAdmin($sucesso) ?></div>
                <?php endif; ?>
                <?php if ($erro !== ''): ?>
                    <div class="usuario-feedback erro" role="alert"><i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i><?= escaparUsuarioAdmin($erro) ?></div>
                <?php endif; ?>

                <form method="POST" action="admin_novo_usuario.php" class="usuario-form" autocomplete="off">
                    <input type="hidden" name="csrf_token" value="<?= escaparUsuarioAdmin($_SESSION['csrf_admin_novo_usuario']) ?>">
                    <label class="usuario-campo">
                        <span>Nome completo</span>
                        <input type="text" name="nome" placeholder="Ex.: Maria da Silva" maxlength="100" autocomplete="name" value="<?= escaparUsuarioAdmin($valores['nome']) ?>" required>
                    </label>
                    <label class="usuario-campo">
                        <span>Usuário</span>
                        <input type="text" name="usuario" placeholder="Nome para entrar no sistema" maxlength="100" autocomplete="username" value="<?= escaparUsuarioAdmin($valores['usuario']) ?>" required>
                    </label>
                    <label class="usuario-campo">
                        <span>Senha</span>
                        <input type="password" name="senha" placeholder="Mínimo de 8 caracteres" minlength="8" autocomplete="new-password" required>
                    </label>
                    <label class="usuario-campo">
                        <span>Nível de acesso</span>
                        <select name="nivel_acesso" required>
                            <option value="padrao" <?= $valores['nivel_acesso'] === 'padrao' ? 'selected' : '' ?>>Padrão</option>
                            <option value="admin" <?= $valores['nivel_acesso'] === 'admin' ? 'selected' : '' ?>>Administrador</option>
                        </select>
                    </label>
                    <div class="usuario-form-acoes">
                        <a class="usuario-btn-secundario" href="config.php">Cancelar</a>
                        <button class="usuario-btn-principal" type="submit"><i class="fa-solid fa-user-plus" aria-hidden="true"></i> Criar usuário</button>
                    </div>
                </form>
            </div>
        </section>
    </main>
    <?php require __DIR__ . '/includes/rodape.php'; ?>
    <div id="mensagemStatus" class="toast"></div>
    <div id="hom-toast-container"></div>
    <script>const nivelAcesso = "<?= escaparUsuarioAdmin($nivelLogado) ?>"; const nomeUsuario = "<?= escaparUsuarioAdmin($nomeLogado) ?>";</script>
    <script src="js/common.js"></script>
    <script src="js/config.js" defer></script>
    <script>
        document.addEventListener('DOMContentLoaded', () => {
            if (typeof breadcrumbHOM !== 'undefined') {
                breadcrumbHOM.iniciar({ container: '.breadcrumb-hom', inicioUrl: 'index.php', itens: [{ nome: 'Configurações', url: 'config.php' }, { nome: 'Novo usuário' }] });
            }
        });
    </script>
</body>
</html>
