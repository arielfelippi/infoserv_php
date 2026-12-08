$(document).ready(function () {
    // http://localhost/infoserv_php/pessoas/listar
    const rotaPessoaJSON = "/pessoas/listar";
    const urlListarPessoas = baseURL + rotaPessoaJSON;
    
    // Promise = Promessa (done = then) Assincrona
    $.get(urlListarPessoas).done(function(resposta) {
        const tableHtml = renderizarTabela(resposta);
        $("#tabelaPessoas").html(tableHtml);
    }).fail(function(error) {
        console.log("Deu erro: " + JSON.stringify(error));
    });


    $(".cadastrarPessoa").on("click", function() {

        $("#tituloModal").text("Cadastrar Pessoa");
    });


    $("#tabelaPessoas").on("click", ".btnEditar", function() {
        const id = $(this).val();

        const pessoaEditarUrl = `/pessoas/${id}/editar`;
        const urleditarPessoa = baseURL + pessoaEditarUrl;

        $("#tituloModal").text("Editar Pessoa");

        $.get(urleditarPessoa).done(function(resposta) {
            const pessoa = resposta[0];

            $("#idPessoa").val(pessoa.id);
            $("#modalPessoa #nome").val(pessoa.nome);
            $("#email").val(pessoa.email);
            $("#telefone").val(pessoa.telefone);
            $("#idPessoaCsrf").val(pessoa.id);

            $("#modalPessoa").modal("show");
        }).fail(function(error) {
            console.log("Deu erro: " + JSON.stringify(error));
        });
    });


    $("#tabelaPessoas").on("click", ".btnExcluir", function() {
        var id = $(this).val();
        
        // remove o html da tabela, no caso a linha clicada
        $(this).closest("tr").remove();
    });

    function renderizarTabela(pessoas) {
        const tabelaHead = `
            <thead>
                ${criarCabecalho()}
            </thead>
        `;

        const tabelaBody = `
            <tbody>
                ${criarCorpoTabela(pessoas)}
            </tbody>
        `;

        const tabelaHtml = `
            ${tabelaHead}
            ${tabelaBody}
        `;

        return tabelaHtml;
    }

    function criarCabecalho() {
        const cabecalhoHtml = `
            <tr>
                <th>ID</th>
                <th>Nome</th>
                <th>E-mail</th>
                <th>Telefone</th>
                <th>Ações</th>
            </tr>
        `;

        return cabecalhoHtml;
    }

    function criarCorpoTabela(pessoas) {
        let corpoHtml = "";

        for (const pessoa of pessoas) {
            corpoHtml += `
            <tr>
                <td>${pessoa.id}</td>
                <td>${pessoa.nome}</td>
                <td>${pessoa.email}</td>
                <td>${pessoa.telefone}</td>
                <td>
                    <button value="${pessoa.id}" type="button" class="btn btn-warning btnEditar">Editar</button>
                    <button value="${pessoa.id}" type="button" class="btn btn-danger btnExcluir">Excluir</button>
                </td>
            </tr>
            `
        }

        return corpoHtml;
    }

});
