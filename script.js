document.getElementById("formNotas").addEventListener("submit", function(event) {
    event.preventDefault();

    let nomealuno = document.getElementById("nome").value;
    let nota1 = Number(document.getElementById("nota1").value);
    let nota2 = Number(document.getElementById("nota2").value);
    let nota3 = Number(document.getElementById("nota3").value);

    let media = (nota1 + nota2 + nota3) / 3;

    let notameio;
    let notamenor;
    let notamaior;
    let mediafinal;

    if (nota1 < nota2 && nota1 < nota3) {
        notamenor = nota1;
        if (nota2 < nota3) {
            notameio = nota2;
            notamaior = nota3;
        } else {
            notameio = nota3;
            notamaior = nota2;
        }
    } else if (nota2 < nota1 && nota2 < nota3) {
        notamenor = nota2;
        if (nota1 < nota3) {
            notameio = nota1;
            notamaior = nota3;
        } else {
            notameio = nota3;
            notamaior = nota1;
        }
    } else {
        notamenor = nota3;
        if (nota1 < nota2) {
            notameio = nota1;
            notamaior = nota2;
        } else {
            notameio = nota2;
            notamaior = nota1;
        }
    }

    if (media >= 6)
        mediafinal = "O aluno(a) " + nomealuno + " está APROVADO com a média final: " + media.toFixed(2);
    else
        mediafinal = "O aluno(a) " + nomealuno + " está REPROVADO com a média final: " + media.toFixed(2);

    document.getElementById('nomealuno').innerHTML = nomealuno;
    document.getElementById('nota1res').innerHTML = nota1;
    document.getElementById('nota2res').innerHTML = nota2;
    document.getElementById('nota3res').innerHTML = nota3;
    document.getElementById('notamenor').innerHTML = notamenor;
    document.getElementById('notameio').innerHTML = notameio;
    document.getElementById('notamaior').innerHTML = notamaior;
    document.getElementById('mediafinal').innerHTML = mediafinal;

    document.getElementById("resultado").style.display = "block";
});
