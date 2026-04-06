
function entrar() {
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const telefone = document.getElementById("telefone").value;

    if (nome === "" || email === "" || telefone === "") {
        alert("Preencha todos os campos!");
        return;
    }

    alert("Cadastro realizado com sucesso, " + nome + ", nossas opcões estão logo abaixo no cardápio!");
}