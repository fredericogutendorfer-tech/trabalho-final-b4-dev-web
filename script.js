
// Pega um elemento da página pelo id (para não repetir o nome comprido)
function pegar(id) {
    return document.getElementById(id);
}


// ===== ANO DO RODAPÉ =====
const hoje = new Date();
pegar("ano").textContent = hoje.getFullYear();


// Uso o mesmo script em todas as páginas. Por isso confiro com if
// se o elemento existe na página aberta antes de mexer nele.

// ===== TEMPO DE ESTÁGIO (comecei em janeiro de 2026) =====
if (pegar("tempoEstagio")) {
    // getMonth começa do zero (janeiro = 0), então somo 1
    const meses = (hoje.getFullYear() - 2026) * 12 + hoje.getMonth() + 1;
    pegar("tempoEstagio").textContent = meses + " meses";
}


// ===== COMPETÊNCIAS =====
const competencias = ["ABAP", "ABAP-OO", "SAP Process Integration", "Java Mapping",
    "SAP List Viewer (ALV)", "BAPI", "SAP HANA", "Smartforms", "Background Jobs",
    "SOAP", "API REST", "XML", "JSON", "Trabalho em equipe", "Inglês"];

if (pegar("listaCompetencias")) {
    // para cada competência eu crio um <li>
    for (let i = 0; i < competencias.length; i++) {
        const item = document.createElement("li");
        item.textContent = competencias[i];
        pegar("listaCompetencias").appendChild(item);
    }
}


// ===== FILTRO DOS PROJETOS =====
const filtros = document.querySelectorAll(".filtro");
const projetos = document.querySelectorAll(".projeto");

function filtrar(botao) {
    const tipo = botao.dataset.tipo; // o data-tipo que está no HTML

    // tiro a marca do botão antigo e coloco no que foi clicado
    document.querySelector(".escolhido").classList.remove("escolhido");
    botao.classList.add("escolhido");

    for (let i = 0; i < projetos.length; i++) {
        // esconde (true) se não for "todos" e nem do tipo escolhido
        projetos[i].hidden = tipo !== "todos" && projetos[i].dataset.tipo !== tipo;
    }
}

for (let i = 0; i < filtros.length; i++) {
    filtros[i].addEventListener("click", function () {
        filtrar(filtros[i]);
    });
}


// ===== FORMULÁRIO =====

// se escolher "Outro", aparece a caixa para digitar a formação
function mudarCurso() {
    const outro = pegar("curso").value === "Outro"; // true ou false
    pegar("campoOutroCurso").hidden = !outro;       // ! inverte
    pegar("outroCurso").required = outro;
}

// conta as letras enquanto a pessoa digita
function contarLetras() {
    pegar("contador").textContent = pegar("comentarios").value.length + " de 300 caracteres";
}

// mostra a foto escolhida
function mostrarFoto() {
    const foto = pegar("fotoEnviada").files[0];

    if (foto) {
        pegar("previa").src = URL.createObjectURL(foto);
        pegar("previa").hidden = false;
    } else {
        pegar("previa").hidden = true;
    }
}

// só roda se os required do HTML estiverem preenchidos
function pedirOrcamento(evento) {
    evento.preventDefault(); // não deixa a página recarregar

    let curso = pegar("curso").value;
    if (curso === "Outro") {
        curso = pegar("outroCurso").value; // uso o que a pessoa digitou
    }

    // junto os interesses marcados
    const marcados = document.querySelectorAll("input[name=interesses]:checked");
    let interesses = "";
    for (let i = 0; i < marcados.length; i++) {
        interesses += marcados[i].value + "; ";
    }

    // mostro o resumo na tela
    pegar("mensagemNome").textContent = "Pedido pronto, " + pegar("nome").value + "!";
    pegar("mensagemCurso").textContent = "Curso: " + curso;
    pegar("mensagemInteresses").textContent = "Interesses: " + interesses;
    pegar("resultado").hidden = false;
    pegar("resultado").scrollIntoView(false); // rola até o resumo

    // monto o e-mail (\n pula linha e a senha não vai)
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

// botão Limpar
function limpar() {
    pegar("previa").hidden = true;
    pegar("resultado").hidden = true;
    pegar("campoOutroCurso").hidden = true;
    pegar("outroCurso").required = false;
    pegar("contador").textContent = "0 de 300 caracteres";
}

// ligo cada evento com a sua função
if (pegar("formulario")) {
    pegar("curso").addEventListener("change", mudarCurso);
    pegar("comentarios").addEventListener("input", contarLetras);
    pegar("fotoEnviada").addEventListener("change", mostrarFoto);
    pegar("formulario").addEventListener("submit", pedirOrcamento);
    pegar("formulario").addEventListener("reset", limpar);
}
