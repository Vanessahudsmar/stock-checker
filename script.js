const product = document.getElementById('product');
const button = document.getElementById('button');
const result = document.getElementById('result');

const stock = {
  tennis: 100,
  shoe: 50,
  sandal: 75
};

function checkStock() {
  const chosenProduct = product.value;

  if (chosenProduct === "") {
    alert("Por favor, escolha um produto.");
    return;
  }

  if (stock[chosenProduct] > 0) {
    result.textContent = `O produto está disponível em estoque. Quantidade: ${stock[chosenProduct]}`;
  } else {
    result.textContent = "O produto está esgotado.";
  }
}

button.addEventListener("click", checkStock);
