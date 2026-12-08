<?php 
    /** @var mixed $pagina */
    /** @var string $titulo */
    /** @var array $dados */
?>

<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= htmlspecialchars($titulo) ?? 'Sistema Infoserv'; ?></title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js" integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI" crossorigin="anonymous"></script>
    <script src="https://ajax.googleapis.com/ajax/libs/jquery/3.7.1/jquery.min.js"></script>
    <link rel="stylesheet" href="https://ajax.googleapis.com/ajax/libs/jqueryui/1.14.1/themes/smoothness/jquery-ui.css">
    <script src="https://ajax.googleapis.com/ajax/libs/jqueryui/1.14.1/jquery-ui.min.js"></script>
    <script type="text/javascript">
        const baseURL = <?= json_encode("http://localhost" . BASE_URL, JSON_UNESCAPED_UNICODE); ?>;
    </script>
</head>
<body>

    <nav class="navbar navbar-expand-lg bg-body-tertiary">
    <div class="container-fluid">
        <a class="navbar-brand" href="<?= url("/home"); ?>">Infoserv</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarSupportedContent">
            <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                <li class="nav-item">
                    <a class="nav-link active" aria-current="page" href="<?= url("/pessoas"); ?>">Pessoas</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link" href="<?= url("/funcionarios"); ?>">Funcionários</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link" href="#">Usuários</a>
                </li>
                <li class="nav-item dropdown">
                <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    Relatórios
                </a>
                <ul class="dropdown-menu">
                    <li><a class="dropdown-item" href="#">Pessoas</a></li>
                    <li><a class="dropdown-item" href="#">Funcionários</a></li>
                    <li><hr class="dropdown-divider"></li>
                    <li><a class="dropdown-item" href="#">Usuários</a></li>
                </ul>
                </li>
            </ul>
            <form method="post" action="<?= escapar(url("/logout")) ?>">
                <button type="submit" class="btn btn-outline-secondary">Sair</button>
            </form>
        </div>
    </div>
    </nav>

    <?php
        view($pagina, $dados);
    ?>
</body>
<footer class="form-control form-control-lg">
    Sistema Infoserv - Desde <?= Date("Y"); ?> &REG;
</footer>
</html>
