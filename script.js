
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // CARRINHO SABOR BRASILEIRO
    // =====================================

    let carrinho = [];

    const botoesAdicionar = document.querySelectorAll(".add-button");
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");
    const checkoutButton = document.getElementById("checkout-button");

    // FORMATAÇÃO DE PREÇOS

    function formatarPreco(valor) {
        return valor.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }

    // =====================================
    // ADICIONAR PRODUTOS
    // =====================================

    botoesAdicionar.forEach(function (botao) {

        botao.addEventListener("click", function () {

            const nome = this.dataset.name;
            const preco = Number(this.dataset.price);

            if (!nome || !Number.isFinite(preco) || preco <= 0) {
                alert("Não foi possível adicionar este produto.");
                return;
            }

            // VERIFICAR SE O PRODUTO JÁ EXISTE

            const produtoExistente = carrinho.find(function (produto) {
                return produto.nome === nome;
            });

            if (produtoExistente) {

                produtoExistente.quantidade++;

            } else {

                carrinho.push({
                    nome: nome,
                    preco: preco,
                    quantidade: 1
                });

            }

            atualizarCarrinho();

        });

    });

    // =====================================
    // ATUALIZAR CARRINHO
    // =====================================

    function atualizarCarrinho() {

        cartItems.innerHTML = "";

        if (carrinho.length === 0) {

            cartItems.innerHTML =
                '<p class="empty-cart">Seu carrinho está vazio.</p>';

        }

        carrinho.forEach(function (produto, index) {

            const item = document.createElement("div");
            item.className = "cart-item";

            const nome = document.createElement("span");
            nome.textContent = produto.nome;

            const quantidade = document.createElement("span");
            quantidade.textContent = "Quantidade: " + produto.quantidade;

            const preco = document.createElement("strong");

            preco.textContent = formatarPreco(
                produto.preco * produto.quantidade
            );

            // BOTÃO REMOVER

            const remover = document.createElement("button");

            remover.type = "button";
            remover.textContent = "Remover";

            remover.addEventListener("click", function () {

                carrinho.splice(index, 1);

                atualizarCarrinho();

            });

            item.appendChild(nome);
            item.appendChild(quantidade);
            item.appendChild(preco);
            item.appendChild(remover);

            cartItems.appendChild(item);

        });

        // CALCULAR TOTAL

        const total = carrinho.reduce(function (soma, produto) {

            return soma + produto.preco * produto.quantidade;

        }, 0);

        cartTotal.textContent = formatarPreco(total);

    }

    // =====================================
    // FINALIZAR PEDIDO NO WHATSAPP
    // =====================================

    checkoutButton.addEventListener("click", function () {

        if (carrinho.length === 0) {

            alert("Seu carrinho está vazio!");

            return;

        }

        let mensagem = "Olá! Quero fazer meu pedido:\n\n";

        carrinho.forEach(function (produto) {

            mensagem +=
                produto.nome +
                " - Quantidade: " +
                produto.quantidade +
                " - " +
                formatarPreco(produto.preco * produto.quantidade) +
                "\n";

        });

        const total = carrinho.reduce(function (soma, produto) {

            return soma + produto.preco * produto.quantidade;

        }, 0);

        mensagem += "\nTOTAL: " + formatarPreco(total);

        // COLOQUE O NÚMERO REAL DO RESTAURANTE

        const telefone = "5511998765432";

        const link =
            "https://wa.me/" +
            telefone +
            "?text=" +
            encodeURIComponent(mensagem);

        window.open(link, "_blank");

    });

    // INICIAR CARRINHO

    atualizarCarrinho();

    console.log("Sabor Brasileiro: carrinho funcionando!");

});

