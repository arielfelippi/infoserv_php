<?php

session_start([
    "use_strict_mode" => 1,
    "use_only_cookies" => 1,
    "cookie_httponly" => 1,
    "cookie_samesite" => "Lax",
]);

require_once APP_PATH . "/config/app.php";
require_once APP_PATH . "/config/conexao.php";

require_once APP_PATH . "/kernel/autoload.php";
require_once APP_PATH . "/kernel/helpers.php";

$homeController = new HomeController();

$bancoDeDados = new BancoDeDados($conexao);

$loginController = new LoginController($bancoDeDados);

$funcionarioModel = new FuncionarioModel($bancoDeDados);
$funcionarioController = new FuncionarioController($funcionarioModel);

$pessoaModel = new PessoaModel($bancoDeDados);
$pessoaController = new PessoaController($pessoaModel);
