<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sistema Infoserv - Login</title>
    <script type="text/javascript">
        const baseURL = <?= json_encode("http://localhost" . BASE_URL, JSON_UNESCAPED_UNICODE) ?>;
    </script>
</head>
<body>
    <h1>Login</h1>
    <?php renderizarFlashMessages(); ?>

    <form method="post" action="<?= escapar(url("/login")) ?>">
        <label for="nomeDeUsuario">Usuário</label>
        <input id="nomeDeUsuario" name="nomeDeUsuario"
            autocomplete="username" required>

        <label for="senha">Senha</label>
        <input id="senha" name="senha" type="password"
            autocomplete="current-password" required>

        <button type="submit">Entrar</button>
    </form>
</body>
</html>
