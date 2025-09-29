const nomeInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const msgInput = document.getElementById("mensagem");
const enviarBtn = document.getElementById("enviarBtn");
const dadosSalvos = document.getElementById("dadosSalvos");

window.onload = function () {
  if (localStorage.getItem("contatoNome")) {
    nomeInput.value = localStorage.getItem("contatoNome");
  }
  if (localStorage.getItem("contatoEmail")) {
    emailInput.value = localStorage.getItem("contatoEmail");
  }
  if (localStorage.getItem("contatoMensagem")) {
    msgInput.value = localStorage.getItem("contatoMensagem");
  }

  const dadosJSON = sessionStorage.getItem("dadosContato");
  if (dadosJSON) {
    const dadosObj = JSON.parse(dadosJSON);
    dadosSalvos.textContent = `Nome: ${dadosObj.nome}\nEmail: ${dadosObj.email}\nMensagem: ${dadosObj.mensagem}`;
  }
};

nomeInput.addEventListener("input", () => {
  localStorage.setItem("contatoNome", nomeInput.value);
});
emailInput.addEventListener("input", () => {
  localStorage.setItem("contatoEmail", emailInput.value);
});
msgInput.addEventListener("input", () => {
  localStorage.setItem("contatoMensagem", msgInput.value);
});

enviarBtn.addEventListener("click", () => {
  const dados = {
    nome: nomeInput.value,
    email: emailInput.value,
    mensagem: msgInput.value,
  };

  sessionStorage.setItem("dadosContato", JSON.stringify(dados));

  dadosSalvos.textContent = `Nome: ${dados.nome}\nEmail: ${dados.email}\nMensagem: ${dados.mensagem}`;

  localStorage.removeItem("contatoNome");
  localStorage.removeItem("contatoEmail");
  localStorage.removeItem("contatoMensagem");

  alert("Dados enviados e salvos na sessão!");
});