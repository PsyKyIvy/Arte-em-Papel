const produto = document.getElementById("produto");

const quantidade = document.getElementById("quantidade");

const valorTotal = document.getElementById("valorTotal");

function calcular(){

    let preco = Number(produto.value);

    let qtd = Number(quantidade.value);

    let total = preco * qtd;

    valorTotal.innerHTML =
    total.toLocaleString("pt-BR",{
        style:"currency",
        currency:"BRL"
    });

}

produto.addEventListener("change",calcular);

quantidade.addEventListener("input",calcular);

calcular();

