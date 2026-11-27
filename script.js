// script.js - o mesmo arquivo para todas as páginas.
// Ele é carregado com "defer" no HTML, então só roda depois que a página inteira carregou.
// Assim, quando ele procura um elemento pelo id, o elemento já existe.

// Pega um elemento da página pelo id (para não repetir o nome comprido)
// Exemplo: pegar("ano") é a mesma coisa que document.getElementById("ano")
function pegar(id) {
    return document.getElementById(id);
}


// ===== ANO DO RODAPÉ =====
// new Date() pega a data e a hora de agora
const hoje = new Date();
// textContent troca o texto que está dentro do elemento (aqui, o 2026 do rodapé)
pegar("ano").textContent = hoje.getFullYear();


// Uso o mesmo script em todas as páginas. Por isso confiro com if
// se o elemento existe na página aberta antes de mexer nele.
// (se não existe, pegar() devolve null, e o if entende null como falso)

// ===== TEMPO DE ESTÁGIO (comecei em janeiro de 2026) =====
if (pegar("tempoEstagio")) {
    // getMonth começa do zero (janeiro = 0), então somo 1
    // conta: anos desde 2026 vezes 12, mais os meses deste ano
    // exemplo em novembro de 2026: (2026 - 2026) * 12 + 10 + 1 = 11 meses
    const meses = (hoje.getFullYear() - 2026) * 12 + hoje.getMonth() + 1;
    pegar("tempoEstagio").textContent = meses + " meses";
}


// ===== COMPETÊNCIAS =====
// array (lista) com todas as competências; cada uma vira um <li> na página do currículo
const competencias = ["ABAP", "ABAP-OO", "SAP Process Integration", "Java Mapping",
    "SAP List Viewer (ALV)", "BAPI", "SAP HANA", "Smartforms", "Background Jobs",
    "SOAP", "API REST", "XML", "JSON", "Trabalho em equipe", "Inglês"];

if (pegar("listaCompetencias")) {
    // para cada competência eu crio um <li>
    // o for vai de 0 até o tamanho da lista menos 1 (i é a posição)
    for (let i = 0; i < competencias.length; i++) {
        const item = document.createElement("li");   // cria um <li> vazio (ainda não aparece)
        item.textContent = competencias[i];          // coloca o texto dentro dele
        pegar("listaCompetencias").appendChild(item);   // coloca o <li> dentro da <ul>, aí ele aparece
    }
}


// ===== FILTRO DOS PROJETOS =====
// querySelectorAll pega TODOS os elementos com essa classe (vira uma lista)
// na página que não tem filtro, a lista fica vazia e o for lá embaixo não roda
const filtros = document.querySelectorAll(".filtro");
const projetos = document.querySelectorAll(".projeto");

// essa função roda quando clico num botão de filtro; "botao" é o botão clicado
function filtrar(botao) {
    const tipo = botao.dataset.tipo; // o data-tipo que está no HTML

    // tiro a marca do botão antigo e coloco no que foi clicado
    // classList.remove tira uma classe e classList.add coloca
    document.querySelector(".escolhido").classList.remove("escolhido");
    botao.classList.add("escolhido");

    for (let i = 0; i < projetos.length; i++) {
        // esconde (true) se não for "todos" e nem do tipo escolhido
        // !== é "diferente"; && é "e" (as duas coisas precisam ser verdade)
        projetos[i].hidden = tipo !== "todos" && projetos[i].dataset.tipo !== tipo;
    }
}

// coloco um "ouvinte" de clique em cada botão de filtro
for (let i = 0; i < filtros.length; i++) {
    // addEventListener("click", ...) = quando clicar, roda a função
    filtros[i].addEventListener("click", function () {
        filtrar(filtros[i]);
    });
}


// ===== FORMULÁRIO =====

// se escolher "Outro", aparece a caixa para digitar a formação
function mudarCurso() {
    const outro = pegar("curso").value === "Outro"; // true ou false
    pegar("campoOutroCurso").hidden = !outro;       // ! inverte
    pegar("outroCurso").required = outro;           // só fica obrigatório se estiver aparecendo
}

// conta as letras enquanto a pessoa digita
// .value é o que está escrito no campo e .length é quantas letras tem
function contarLetras() {
    pegar("contador").textContent = pegar("comentarios").value.length + " de 300 caracteres";
}

// mostra a foto escolhida
function mostrarFoto() {
    // files é a lista de arquivos escolhidos; [0] pega o primeiro
    const foto = pegar("fotoEnviada").files[0];

    if (foto) {
        // createObjectURL cria um endereço temporário para a foto, que o <img> consegue mostrar
        pegar("previa").src = URL.createObjectURL(foto);
        pegar("previa").hidden = false;
    } else {
        // se a pessoa cancelou a escolha, escondo a prévia de novo
        pegar("previa").hidden = true;
    }
}

// só roda se os required do HTML estiverem preenchidos
// "evento" é a informação do envio que o navegador passa sozinho para a função
function pedirOrcamento(evento) {
    evento.preventDefault(); // não deixa a página recarregar

    let curso = pegar("curso").value;
    if (curso === "Outro") {
        curso = pegar("outroCurso").value; // uso o que a pessoa digitou
    }

    // junto os interesses marcados
    // :checked pega só as caixinhas que estão marcadas
    const marcados = document.querySelectorAll("input[name=interesses]:checked");
    let interesses = "";
    for (let i = 0; i < marcados.length; i++) {
        interesses += marcados[i].value + "; ";   // += junta no final do texto que já tinha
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
    // o link fica assim: mailto:email?subject=assunto&body=texto
    pegar("linkEmail").href = "mailto:fredericogutendorfer@gmail.com?subject=" +
        encodeURIComponent("Pedido de orçamento") + "&body=" + encodeURIComponent(texto);
}

// botão Limpar
// o type="reset" já apaga os campos; aqui eu escondo o que o JavaScript tinha mostrado
function limpar() {
    pegar("previa").hidden = true;
    pegar("resultado").hidden = true;
    pegar("campoOutroCurso").hidden = true;
    pegar("outroCurso").required = false;
    pegar("contador").textContent = "0 de 300 caracteres";
}

// ligo cada evento com a sua função
// (só na página de contato, que é a única que tem o formulário)
if (pegar("formulario")) {
    pegar("curso").addEventListener("change", mudarCurso);          // change = mudou a opção escolhida
    pegar("comentarios").addEventListener("input", contarLetras);   // input = a cada letra digitada
    pegar("fotoEnviada").addEventListener("change", mostrarFoto);   // escolheu um arquivo
    pegar("formulario").addEventListener("submit", pedirOrcamento); // clicou em Pedir orçamento
    pegar("formulario").addEventListener("reset", limpar);          // clicou em Limpar
}
