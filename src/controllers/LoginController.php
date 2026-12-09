<?php

class LoginController extends BaseController
{
    public function __construct(private BancoDeDados $banco)
    {
    }

    public function listar(): void
    {
        $this->view("login");
    }

    public function autenticar(): void
    {
        $nomeDeUsuario = $_POST["nomeDeUsuario"] ?? "";
        $senha = $_POST["senha"] ?? "";

        if (!is_string($nomeDeUsuario) || !is_string($senha)) {
            $this->mensagemErro("Usuário ou senha inválidos.");
            $this->redirecionar("/login");
            return;
        }

        $usuarios = $this->banco->consultar(
            "SELECT id, senha
             FROM usuario
             WHERE nomeDeUsuario = ? AND status = 1
             LIMIT 1",
            [trim($nomeDeUsuario)]
        );

        $usuario = $usuarios[0] ?? null;
        $loginInvalido = empty($usuario) || $senha !== $usuario->senha;

        if ($loginInvalido) {
            $this->mensagemErro("Usuário ou senha inválidos.");
            $this->redirecionar("/login");
            return;
        }

        session_regenerate_id(true);
        $_SESSION["usuario_id"] = (int) $usuario->id;

        $this->redirecionar("/home");
    }

    public function sair(): void
    {
        $_SESSION = [];

        $cookie = session_get_cookie_params();

        setcookie(session_name(), "", [
            "expires" => time() - 3600,
            "path" => $cookie["path"],
            "domain" => $cookie["domain"],
            "secure" => $cookie["secure"],
            "httponly" => $cookie["httponly"],
        ]);

        session_destroy();

        $this->redirecionar("/login");
    }
}
