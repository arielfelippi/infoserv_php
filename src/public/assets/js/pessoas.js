$(document).ready(function () {
    // http://localhost/infoserv_php/pessoas/listar
    const rotaPessoaJSON = "/pessoas/listar";
    const urlListarPessoas = baseURL + rotaPessoaJSON;

    carregarDados();
    
    function carregarDados() {
        // Promise = Promessa (done = then) Assincrona
        $.get(urlListarPessoas).done(function(resposta) {
            const tableHtml = renderizarTabela(resposta);
            $("#tabelaPessoas").html(tableHtml);
        }).fail(function(error) {
            console.log("Deu erro: " + JSON.stringify(error));
        });
    }

    $(".cadastrarPessoa").on("click", function() {
        limparFormulario();
        $("#tituloModal").text("Cadastrar Pessoa");
    });

    
    $(".btnSalvar").on("click", function() {
        const id = $(this).val() || 0;
        const idPessoa = $("#idPessoa").val() || 0;
        const idPessoaCsrf = $("#idPessoaCsrf").val() || 0;

        const dadosInvalidos = (id !== idPessoa) && !idPessoaCsrf;

        if (dadosInvalidos) {
            alert(`Erro ao processar o formalulario.`);
            return;
        }

       const dadosForm = $(".formDadosModal").serializeArray();
       const dadosFormEmJson = convertFormToJSON(dadosForm);

       const dadosParaBackEnd = {
            ...dadosFormEmJson,
            id,
            idPessoa,
            idPessoaCsrf,
       };

       const atualizar = id && idPessoa;

       let urlUpSertPessoa = baseURL + `/pessoas`;

        if (atualizar) {
            urlUpSertPessoa = baseURL + `/pessoas/${id}`;
        }

        $.post(urlUpSertPessoa, dadosParaBackEnd)
            .done(function(resposta) {
                $("#tabelaPessoas").html("");
                carregarDados();
            })
            .fail(function(error) {
                console.log("Erro ao cadastrar pessoa: ", JSON.stringify(error));
            })
            .always(function(){
                $("#modalPessoa").modal("hide");
            });       
    });


    $("#tabelaPessoas").on("click", ".btnEditar", function() {
        const id = $(this).val();

        const pessoaEditarUrl = `/pessoas/${id}/editar`;
        const urleditarPessoa = baseURL + pessoaEditarUrl;
        
        $.get(urleditarPessoa).done(function(resposta) {
            const pessoa = resposta[0] || [];

            if (pessoa.length <= 0) {
                 return;
            }

            $("#tituloModal").text("Editar Pessoa");
            $("#idPessoa").val(pessoa.id);
            $("#nome").val(pessoa.nome);
            $("#email").val(pessoa.email);
            $("#telefone").val(pessoa.telefone);
            $("#idPessoaCsrf").val(pessoa.id);
            $(".btnSalvar").val(pessoa.id);

            $("#modalPessoa").modal("show");
        }).fail(function(error) {
            console.log("Deu erro: " + JSON.stringify(error));
        });
    });


    $("#tabelaPessoas").on("click", ".btnExcluir", function() {
        const $this = $(this);
        const id = $this.val();
        
         const excluirUrl = baseURL + `/pessoas/${id}/deletar`;

         $.post(excluirUrl)
         .done(function() {
            $this.closest("tr").remove();
         })
         .fail(function(erro) {
             console.log("Erro ao excluir pessoa: ", JSON.stringify(error));
         });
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

function convertFormToJSON(formArray) {
    const json = {};

    $.each(formArray, function () {
        // {"name":"nome","value":"Pedro"}
        // {"nome": "Pedro"}
        // json["nome"] = "Pedro" || ""
        
        json[this.name] = this.value || "";
        // json{"nome": "Pedro"}
    });

    return json;
}

function limparFormulario() {
    $("#idPessoa").val("");
    $("#nome").val("");
    $("#email").val("");
    $("#telefone").val("");
    $("#idPessoaCsrf").val("");
    $(".btnSalvar").val("");
}
