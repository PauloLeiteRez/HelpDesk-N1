const formulario = document.getElementById("formChamado");
const listaChamados = document.getElementById("listaChamados");
let numeroChamado = 1;
let chamadosSalvos = JSON.parse(localStorage.getItem("chamados")) || [];
formulario.addEventListener("submit", function(event) {
    event.preventDefault();
  const { nome, email, problema, categoria } = obterDadosFormulario();const dadosChamado = criarChamado({ nome, email, categoria, problema });
chamadosSalvos.push(dadosChamado);
salvarChamados();
    exibirChamado(dadosChamado);
 atualizarIndicadores();
   numeroChamado++;
   limparFormulario();
   });

   // Atualizar os indicadores do painel
function atualizarIndicadores() {

    const chamados = listaChamados.children;

    let abertos = 0;
    let andamento = 0;
    let concluidos = 0;

    for (let chamado of chamados) {

        if (chamado.dataset.status === "ABERTO") {
            abertos++;
        }

        if (chamado.dataset.status === "EM ANDAMENTO") {
            andamento++;
        }

        if (chamado.dataset.status === "CONCLUÍDO") {
            concluidos++;
        }
    }

    document.getElementById("totalChamados").textContent = chamados.length;
    document.getElementById("chamadosAbertos").textContent = abertos;
    document.getElementById("chamadosAndamento").textContent = andamento;
    document.getElementById("chamadosConcluidos").textContent = concluidos;
}

// Salvar chamados no navegador
function salvarChamados() {
    localStorage.setItem("chamados", JSON.stringify(chamadosSalvos));
}

// Recuperar chamados salvos no navegador
function carregarChamados() {
    for (let chamado of chamadosSalvos) {
        exibirChamado(chamado);
        numeroChamado = Math.max(numeroChamado, chamado.numero + 1);
    }

    atualizarIndicadores();
}

carregarChamados();
// Limpar os campos do formulário
function limparFormulario() {
    formulario.reset();
}

// Obter os dados preenchidos pelo usuário
function obterDadosFormulario() {
    return {
        nome: document.getElementById("nome").value,
        email: document.getElementById("email").value,
        problema: document.getElementById("problema").value,
        categoria: document.getElementById("categoria").value
    };
}
// Criar um novo chamado
function criarChamado(dadosFormulario) {
    return {
        numero: numeroChamado,
        nome: dadosFormulario.nome,
        email: dadosFormulario.email,
        categoria: dadosFormulario.categoria,
        problema: dadosFormulario.problema,
        status: "ABERTO"
    };
}
// Exibir chamado na lista
function atualizarBotaoStatus(botao, status) {
    botao.textContent = "Status: " + status;

    botao.className = "botao-status " +
        status.toLowerCase()
            .replace(" ", "-")
            .replace("í", "i");
}

function exibirChamado(dadosChamado) {
    const novoChamado = document.createElement("li");

    const titulo = document.createElement("strong");
    titulo.textContent = `Chamado Nº ${dadosChamado.numero}`;

    novoChamado.appendChild(titulo);
    novoChamado.appendChild(document.createElement("br"));

    const informacoes = [
        `Status: ${dadosChamado.status}`,
        `Categoria: ${dadosChamado.categoria}`,
        `Nome: ${dadosChamado.nome}`,
        `E-mail: ${dadosChamado.email}`,
        `Problema: ${dadosChamado.problema}`
    ];

    informacoes.forEach(function(informacao) {
        novoChamado.appendChild(document.createTextNode(informacao));
        novoChamado.appendChild(document.createElement("br"));
    });

    novoChamado.dataset.status = dadosChamado.status;

    novoChamado.className = "chamado-item " +
        dadosChamado.status
            .toLowerCase()
            .replace(" ", "-")
            .replace("í", "i");

    const botaoStatus = document.createElement("button");

    atualizarBotaoStatus(botaoStatus, dadosChamado.status);

    novoChamado.appendChild(botaoStatus);

    botaoStatus.addEventListener("click", function() {
        if (dadosChamado.status === "ABERTO") {
            dadosChamado.status = "EM ANDAMENTO";
        } else if (dadosChamado.status === "EM ANDAMENTO") {
            dadosChamado.status = "CONCLUÍDO";
        } else {
            return;
        }

        novoChamado.dataset.status = dadosChamado.status;

        novoChamado.className = "chamado-item " +
            dadosChamado.status
                .toLowerCase()
                .replace(" ", "-")
                .replace("í", "i");

        atualizarBotaoStatus(botaoStatus, dadosChamado.status);

        salvarChamados();
        atualizarIndicadores();
    });

    listaChamados.appendChild(novoChamado);
}
