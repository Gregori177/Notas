
let indiceEdicao = null;

function Calcularmedia() {
    const nome = document.getElementById("nome").value;
    const nota1 = Number(document.getElementById("nota1").value);
    const nota2 = Number(document.getElementById("nota2").value);
    const nota3 = Number(document.getElementById("nota3").value);
    const nota4 = Number(document.getElementById("nota4").value);
    const turma = document.getElementById("turma").value;
    const media = (nota1 + nota2 + nota3 + nota4) / 4;

    if (nota1 > 10 || nota1 < 0 || nota2 > 10 || nota2 < 0 || nota3 > 10 || nota3 < 0 || nota4 > 10 || nota4 < 0) {
        alert("As Notas Não Podem Ser Maior que 10");
        return;
    } else if (nome === "") {
        alert("Digite Seu Nome");
        return;
    }

    let situacao;

    if (media >= 6) {
        situacao = "Aprovado";
    } else {
        situacao = "Reprovado";
    }

    document.getElementById("resultado").innerHTML =
        "Aluno: " + nome +
        "<br>Turma: " + turma +
        "<br>Média: " + media.toFixed(2) +
        "<br>Situação: " + situacao;

    const aluno = {
        nome: nome,
        turma: turma,
        nota1: nota1,
        nota2: nota2,
        nota3: nota3,
        nota4: nota4,
        media: media,
        situacao: situacao
    };

    let alunos = JSON.parse(localStorage.getItem("alunos")) || [];

    if (indiceEdicao === null) {
        alunos.push(aluno);
    } else {
        alunos[indiceEdicao] = aluno;
        indiceEdicao = null;
    }

    localStorage.setItem("alunos", JSON.stringify(alunos));

    MostrarAlunos();
}

function MostrarAlunos() {
    let alunos = JSON.parse(localStorage.getItem("alunos")) || [];

    let lista = document.getElementById("listaAlunos");

    lista.innerHTML = "";

    alunos.forEach(function (aluno, index) {
        lista.innerHTML += `
        <div>
            <h3>${aluno.nome}</h3>
            <p>Turma: ${aluno.turma}</p>
            <p>Média: ${Number(aluno.media).toFixed(2)}</p>
            <p>Situação: ${aluno.situacao}</p>
            <button onclick="EditarAluno(${index})">Editar</button>
            <button onclick="ExcluirAluno(${index})">Excluir</button>
            <hr>
        </div>
        `;
    });
}

function ExcluirAluno(index) {
    let alunos = JSON.parse(localStorage.getItem("alunos")) || [];

    alunos.splice(index, 1);

    localStorage.setItem("alunos", JSON.stringify(alunos));

    MostrarAlunos();
}

function EditarAluno(index) {
    let alunos = JSON.parse(localStorage.getItem("alunos")) || [];

    const aluno = alunos[index];

    document.getElementById("nome").value = aluno.nome;
    document.getElementById("turma").value = aluno.turma;

    document.getElementById("nota1").value = aluno.nota1;
    document.getElementById("nota2").value = aluno.nota2;
    document.getElementById("nota3").value = aluno.nota3;
    document.getElementById("nota4").value = aluno.nota4;

    indiceEdicao = index;
}

MostrarAlunos();
