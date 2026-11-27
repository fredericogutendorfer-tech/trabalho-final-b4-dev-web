function pegar(id) {
    return document.getElementById(id);
}

const hoje = new Date();
pegar("ano").textContent = hoje.getFullYear();

// o script é o mesmo em todas as páginas, então confiro se o elemento existe antes de usar
if (pegar("tempoEstagio")) {
    // getMonth começa do zero (janeiro = 0)
    const meses = (hoje.getFullYear() - 2026) * 12 + hoje.getMonth() + 1;
    pegar("tempoEstagio").textContent = meses + " meses";
}

const competencias = ["ABAP", "ABAP-OO", "SAP Process Integration", "Java Mapping",
    "SAP List Viewer (ALV)", "BAPI", "SAP HANA", "Smartforms", "Background Jobs",
    "SOAP", "API REST", "XML", "JSON", "Trabalho em equipe", "Inglês"];

if (pegar("listaCompetencias")) {
    for (let i = 0; i < competencias.length; i++) {
        const item = document.createElement("li");
        item.textContent = competencias[i];
        pegar("listaCompetencias").appendChild(item);
    }
}

const filtros = document.querySelectorAll(".filtro");
const projetos = document.querySelectorAll(".projeto");

function filtrar(botao) {
    const tipo = botao.dataset.tipo;

    document.querySelector(".escolhido").classList.remove("escolhido");
    botao.classList.add("escolhido");

    for (let i = 0; i < projetos.length; i++) {
        projetos[i].hidden = tipo !== "todos" && projetos[i].dataset.tipo !== tipo;
    }
}

for (let i = 0; i < filtros.length; i++) {
    filtros[i].addEventListener("click", function () {
        filtrar(filtros[i]);
    });
}

function mudarCurso() {
    const outro = pegar("curso").value === "Outro";
    pegar("campoOutroCurso").hidden = !outro;
    pegar("outroCurso").required = outro;
}

function contarLetras() {
    pegar("contador").textContent = pegar("comentarios").value.length + " de 300 caracteres";
}

function mostrarFoto() {
    const foto = pegar("fotoEnviada").files[0];

    if (foto) {
        pegar("previa").src = URL.createObjectURL(foto);
        pegar("previa").hidden = false;
    } else {
        pegar("previa").hidden = true;
    }
}

function pedirOrcamento(evento) {
    evento.preventDefault();   // não deixa a página recarregar

    let curso = pegar("curso").value;
    if (curso === "Outro") {
        curso = pegar("outroCurso").value;
    }

    const marcados = document.querySelectorAll("input[name=interesses]:checked");
    let interesses = "";
    for (let i = 0; i < marcados.length; i++) {
        interesses += marcados[i].value + "; ";
    }

    pegar("mensagemNome").textContent = "Pedido pronto, " + pegar("nome").value + "!";
    pegar("mensagemCurso").textContent = "Curso: " + curso;
    pegar("mensagemInteresses").textContent = "Interesses: " + interesses;
    pegar("resultado").hidden = false;
    pegar("resultado").scrollIntoView(false);

    const texto = "Nome: " + pegar("nome").value +
        "\nE-mail: " + pegar("email").value +
        "\nTelefone: " + pegar("telefone").value +
        "\nCurso: " + curso +
        "\nInteresses: " + interesses +
        "\nIdeia: " + pegar("comentarios").value;

    // encodeURIComponent arruma espaços e acentos para o link funcionar
    pegar("linkEmail").href = "mailto:fredericogutendorfer@gmail.com?subject=" +
        encodeURIComponent("Pedido de orçamento") + "&body=" + encodeURIComponent(texto);
}

function limpar() {
    pegar("previa").hidden = true;
    pegar("resultado").hidden = true;
    pegar("campoOutroCurso").hidden = true;
    pegar("outroCurso").required = false;
    pegar("contador").textContent = "0 de 300 caracteres";
}

if (pegar("formulario")) {
    pegar("curso").addEventListener("change", mudarCurso);
    pegar("comentarios").addEventListener("input", contarLetras);
    pegar("fotoEnviada").addEventListener("change", mostrarFoto);
    pegar("formulario").addEventListener("submit", pedirOrcamento);
    pegar("formulario").addEventListener("reset", limpar);
}
