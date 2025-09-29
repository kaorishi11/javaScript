function obterCarrinho() {
  return JSON.parse(sessionStorage.getItem("carrinho")) || [];
}

function salvarCarrinho(carrinho) {
  sessionStorage.setItem("carrinho", JSON.stringify(carrinho));
}

function adicionarCarrinho(nome, preco) {
  let carrinho = obterCarrinho();
  carrinho.push({ nome, preco });
  salvarCarrinho(carrinho);
  alert(nome + " adicionado ao carrinho!");
}

function mostrarCarrinho() {
  const lista = document.getElementById("lista-carrinho");
  const totalSpan = document.getElementById("total");

  if (!lista) return; 

  let carrinho = obterCarrinho();
  lista.innerHTML = "";

  let total = 0;
  carrinho.forEach((item, index) => {
    total += item.preco;

    const li = document.createElement("li");
    li.textContent = `${item.nome} - R$ ${item.preco}`;
    
    const btnRemover = document.createElement("button");
    btnRemover.textContent = "Remover";
    btnRemover.onclick = function () {
      removerItem(index);
    };

    li.appendChild(btnRemover);
    lista.appendChild(li);
  });

  totalSpan.textContent = total;
}

function removerItem(index) {
  let carrinho = obterCarrinho();
  carrinho.splice(index, 1);
  salvarCarrinho(carrinho);
  mostrarCarrinho();
}
window.onload = mostrarCarrinho;