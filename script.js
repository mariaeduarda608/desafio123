//DESAFIO 1
function validarSenha() {
    const senha1 = document.getElementById("senha1").value;
    const senha2 = document.getElementById("senha2").value;
    const mensagem = document.getElementById("mensagemSenha");

    if (senha1 === senha2 && senha1.length >= 8) {
        mensagem.textContent = "Senha válida";
        mensagem.style.color = "green";
    } else {
        mensagem.textContent = "Erro: Senhas diferentes ou menos de 8 caracteres";
        mensagem.style.color = "red";
    }
}

//DESAFIO 2
function verificarDesconto() {
    const idade = Number(document.getElementById("idadeDesconto").value);
    const estudante = document.getElementById("estudante").checked;
    const mensagem = document.getElementById("mensagemDesconto");

    if (idade > 60 || estudante) {
        mensagem.textContent = "Você ganhou desconto";
        mensagem.style.color = "green";
    } else {
        mensagem.textContent = "Sem desconto";
        mensagem.style.color = "red";
    }
}

//DESAFIO 3
function validarEntrada() {
    const nome = document.getElementById("nomeBouncer").value;
    const idade = Number(document.getElementById("idadeBouncer").value);
    const mensagem = document.getElementById("mensagemBouncer");

    if (nome === "" || idade < 0) {
        mensagem.textContent = "Acesso bloqueado";
        mensagem.style.color = "red";
    } else {
        mensagem.textContent = "Acesso permitido";
        mensagem.style.color = "green";
    }
}