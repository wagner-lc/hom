
<?php
require_once "php/verifica_login.php"; 
session_start();
$nivel = $_SESSION['nivel_acesso'] ?? '';
$nome = $_SESSION['usuario_nome'] ?? '';


// Conecta ao banco de dados
require_once "php/conexao.php";

// Buscar preferências do usuário
$user_id = $_SESSION['usuario_id'] ?? null;

if ($user_id) {
    $stmt = $pdo->prepare("SELECT language, theme FROM user_preferences WHERE user_id = ?");
    $stmt->execute([$user_id]);
    $userPref = $stmt->fetch(PDO::FETCH_ASSOC);

    // Criar registro se não existir
    if (!$userPref) {
        $stmt = $pdo->prepare("INSERT INTO user_preferences (user_id, language, theme, updated_at) VALUES (?, 'pt', 'light', NOW())");
        $stmt->execute([$user_id]);
        $userPref = ["language" => "pt", "theme" => "light"];
    }
    if ($userPref['theme'] === 'dark') {
        echo "<script>document.documentElement.classList.add('dark');</script>";
    }

    if ($userPref['language'] !== 'pt') {
        echo "<script>
            function applyLang() {
                if (typeof google !== 'undefined' && google.translate) {
                    var combo = document.querySelector('.goog-te-combo');
                    if (combo) {
                        combo.value = '{$userPref['language']}';
                        combo.dispatchEvent(new Event('change'));
                    }
                } else {
                    setTimeout(applyLang, 500);
                }
            }
            document.addEventListener('DOMContentLoaded', () => {
                setTimeout(applyLang, 1500); // tempo para carregamento do tradutor
            });
        </script>";
	}
    // === Cálculo do uso de arquivos ===
function tamanhoDiretorio($dir) {
    $tamanho = 0;
    try {
        foreach (new RecursiveIteratorIterator(new RecursiveDirectoryIterator($dir)) as $arquivo) {
            if ($arquivo->isFile()) {
                $tamanho += $arquivo->getSize();
            }
        }
    } catch (Exception $e) {
        // Ignora erros de permissão
    }
    return $tamanho;
}

$usoArquivos = round(tamanhoDiretorio(__DIR__) / 1024 / 1024, 2); // MB

// === Cálculo do uso do banco (PDO) ===
try {
    $stmt = $pdo->query("
        SELECT ROUND(SUM(data_length + index_length) / 1024 / 1024, 2) AS tamanho_MB
        FROM information_schema.tables
        WHERE table_schema = DATABASE()
    ");
    $row = $stmt->fetch(PDO::FETCH_ASSOC);
    $usoBanco = $row['tamanho_MB'] ?? 0;
} catch (Exception $e) {
    $usoBanco = 0;
}
// Limites aproximados do InfinityFree (ajuste se quiser)
$limiteArquivos = 5000; // 500 MB de espaço total em disco
$limiteBanco = 50;     // 50 MB de limite de banco de dados

$porcArquivos = min(100, round(($usoArquivos / $limiteArquivos) * 100, 1));
$porcBanco = min(100, round(($usoBanco / $limiteBanco) * 100, 1));

}

?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <meta name="description" content="Configurações - Gatman"/>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <link rel="stylesheet" href="css/main.css">  
    <link rel="stylesheet" href="css/config.css">
    <link rel="icon" type="image/gif" href="favicon.gif">
    <link rel="stylesheet" href="https://cdn.datatables.net/3.1.3/css/dataTables.dataTables.css">
    <link rel="stylesheet" href="https://cdn.datatables.net/buttons/4.1.2/css/buttons.dataTables.min.css">
    <title>GatMan - Configurações</title>
</head>
<body>
    <header>
      <div id="infoLinha">
          <span id="dataAtual">Carregando data...</span>
          <span id="clima" style="display: none;">Carregando clima...</span>
      </div>
      <div id="headerGat"></div>
    </header>
    <nav id="menuNav" class="menuNav"></nav>
    <main>

      <section id="configuracoes">

          <!-- =====================================================
              BREADCRUMB
          ====================================================== -->

          <div class="breadcrumb-gatman"></div>

          <!-- =====================================================
              CABEÇALHO DA PÁGINA
          ====================================================== -->

          <div class="cabecalho-pagina">


              <!-- TÍTULO -->

              <div class="titulo-pagina">
                  <i class="fa-solid fa-gear"></i>

                  <div class="titulo-pagina-texto">
                      <h2>Configurações</h2>
                      <p>Configurações, alterações e dados do GatMan.</p>
                  </div>
              </div>

          </div>

          <div class="config-box">
          <!-- Paleta de cores -->

          <div class="config-paleta">
            <h3>🎨 Personalização</h3>


            <div class="config-coluna">
                <label>Cor principal do sistema</label>

                <div id="paletaCores" class="paletas-gatman"
                    role="group" aria-label="Escolha a paleta de cores">

                    <button type="button" class="paleta-opcao"
                            data-palette="verde" aria-pressed="false">
                        <span class="paleta-amostra paleta-verde">
                            <span></span><span></span><span></span>
                        </span>
                        <span class="paleta-nome">Verde</span>
                        <i class="fa-solid fa-check paleta-check"></i>
                    </button>

                    <button type="button" class="paleta-opcao"
                            data-palette="azul" aria-pressed="false">
                        <span class="paleta-amostra paleta-azul">
                            <span></span><span></span><span></span>
                        </span>
                        <span class="paleta-nome">Azul</span>
                        <i class="fa-solid fa-check paleta-check"></i>
                    </button>

                    <button type="button" class="paleta-opcao"
                            data-palette="vermelho" aria-pressed="false">
                        <span class="paleta-amostra paleta-vermelho">
                            <span></span><span></span><span></span>
                        </span>
                        <span class="paleta-nome">Vermelho</span>
                        <i class="fa-solid fa-check paleta-check"></i>
                    </button>

                    <button type="button" class="paleta-opcao"
                            data-palette="roxo" aria-pressed="false">
                        <span class="paleta-amostra paleta-roxo">
                            <span></span><span></span><span></span>
                        </span>
                        <span class="paleta-nome">Roxo</span>
                        <i class="fa-solid fa-check paleta-check"></i>
                    </button>

                    <button type="button" class="paleta-opcao"
                            data-palette="laranja" aria-pressed="false">
                        <span class="paleta-amostra paleta-laranja">
                            <span></span><span></span><span></span>
                        </span>
                        <span class="paleta-nome">Laranja</span>
                        <i class="fa-solid fa-check paleta-check"></i>
                    </button>

                    <button type="button" class="paleta-opcao"
                            data-palette="cinza" aria-pressed="false">
                        <span class="paleta-amostra paleta-cinza">
                            <span></span><span></span><span></span>
                        </span>
                        <span class="paleta-nome">Cinza</span>
                        <i class="fa-solid fa-check paleta-check"></i>
                    </button>

                    <button type="button" class="paleta-opcao"
                            data-palette="amarelo" aria-pressed="false">
                        <span class="paleta-amostra paleta-amarelo">
                            <span></span><span></span><span></span>
                        </span>
                        <span class="paleta-nome">Amarelo</span>
                        <i class="fa-solid fa-check paleta-check"></i>
                    </button>

                </div>

                <small>
                    Escolha a identidade visual do GatMan. Sua preferência será salva automaticamente.
                </small>
            </div>

          </div>
          <!-- BLOCO DIÁRIO DE BORDO -->
          <div class="diario-bordo">
            <h3>📘 Diário de Bordo</h3>
            <div class="config-coluna">
              <a href="diario.php" class="btn-admin">
                📖 Acessar Diário
              </a>
              <small>Registros, observações e anotações operacionais.</small>
            </div>
          </div>

          <!-- BLOCO USO DO SISTEMA -->
          <div class="info-uso">
            <h3>💾 Uso do Sistema</h3>

            <div class="uso-item">
              <p><strong>Arquivos do site:</strong>
                <?php echo $usoArquivos; ?> MB / <?php echo $limiteArquivos; ?> MB
              </p>
              <div class="barra-container">
                <div class="barra" style="width: <?php echo $porcArquivos; ?>%;"></div>
              </div>
              <small><?php echo $porcArquivos; ?>%</small>
            </div>

            <div class="uso-item">
              <p><strong>Banco de dados:</strong>
                <?php echo $usoBanco; ?> MB / <?php echo $limiteBanco; ?> MB
              </p>
              <div class="barra-container">
                <div class="barra" style="width: <?php echo $porcBanco; ?>%;"></div>
              </div>
              <small><?php echo $porcBanco; ?>%</small>
            </div>
          </div>

          <!-- BLOCO ADMIN -->
          <?php if ($_SESSION['nivel_acesso'] === 'admin'): ?>
          <div class="admin-area">
            <h3>🛠 Administração</h3>
            <div class="config-coluna">
              <a href="admin_novo_usuario.php" class="btn-admin">
                ➕ Gerenciar Usuários
              </a>
            </div>
          </div>
          <?php endif; ?>

          <!-- LOGOFF -->
          <div class="config-coluna">
            <a href="php/logout.php" class="logout-link">🚪 Logoff</a>
          </div>

        </div>

      </section>
    </main>
    <script>
        const nivelAcesso = "<?php echo $_SESSION['nivel_acesso'] ?? ''; ?>";
        const nomeUsuario = "<?php echo htmlspecialchars($_SESSION['usuario_nome'] ?? '', ENT_QUOTES); ?>";
    </script>
    <script src="js/common.js"></script>
    <script src="js/config.js" defer></script>
    <script> 
    document.addEventListener("DOMContentLoaded", async () => {

    breadcrumbGatman.iniciar(configBreadcrumbConfig);
    });</script>


    <div id="mensagemStatus" class="toast"></div>
    <div id="gatman-toast-container">
</body>
</html>