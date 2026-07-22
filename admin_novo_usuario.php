<?php
require_once "php/verifica_login.php"; 
require_once "php/verifica_admin.php";
session_start();
$nivel = $_SESSION['nivel_acesso'] ?? '';
$nome = $_SESSION['usuario_nome'] ?? '';


// Conecta ao banco de dados
require_once 'php/conexao.php';

// Buscar preferências do usuário
$user_id = $_SESSION['usuario_id'] ?? null;
?>

<h2>Novo Login – GatMan</h2>

<form method="POST">
    <label>Nome completo</label><br>
    <input type="text" name="nome" required><br><br>

    <label>Usuário</label><br>
    <input type="text" name="usuario" required><br><br>

    <label>Senha</label><br>
    <input type="password" name="senha" required><br><br>

    <label>Nível de acesso</label><br>
    <select name="nivel_acesso">
        <option value="padrao">Padrão</option>
        <option value="admin">Administrador</option>
    </select><br><br>

    <button type="submit">Criar usuário</button>
</form>

<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    try {
        $nome = $_POST['nome'];
        $usuario = $_POST['usuario'];
        $senha = $_POST['senha'];
        $nivel = $_POST['nivel_acesso'];

        $senhaHash = password_hash($senha, PASSWORD_DEFAULT);

        $sql = "INSERT INTO usuarios 
                (nome, usuario, senha, nivel_acesso, ativo)
                VALUES (:nome, :usuario, :senha, :nivel, 1)";

        $stmt = $pdo->prepare($sql);
        $stmt->bindParam(':nome', $nome);
        $stmt->bindParam(':usuario', $usuario);
        $stmt->bindParam(':senha', $senhaHash);
        $stmt->bindParam(':nivel', $nivel);

        $stmt->execute();

        echo "<p style='color:green'>Usuário criado com sucesso!</p>";

    } catch (PDOException $e) {
        echo "<p style='color:red'>Erro ao criar usuário</p>";
        // durante debug:
        // echo $e->getMessage();
    }
}
?>
