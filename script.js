/* 1. "Banco de Dados" de Produtos */
const produtos = [
    { id: 1, nome: "Arroz Premium 5kg", preco: 28.90, img: "https://via.placeholder.com/100?text=Arroz" },
    { id: 2, nome: "Feijão Carioca 1kg", preco: 9.50, img: "https://via.placeholder.com/100?text=Feijao" },
    { id: 3, nome: "Azeite de Oliva 500ml", preco: 34.90, img: "https://via.placeholder.com/100?text=Azeite" },
    { id: 4, nome: "Café Torrado 500g", preco: 19.00, img: "https://via.placeholder.com/100?text=Cafe" },
    { id: 5, nome: "Leite Integral 1L", preco: 4.80, img: "https://via.placeholder.com/100?text=Leite" },
    { id: 6, nome: "Macarrão Espaguete", preco: 5.20, img: "https://via.placeholder.com/100?text=Massa" }
];

/* 2. O Carrinho (começa vazio) */
let carrinho = [];

/* 3. Renderizar a Vitrine de Produtos */
function renderizarProdutos() {
    const vitrine = document.getElementById('lista-produtos');
    vitrine.innerHTML = ""; // Limpa antes de renderizar

    produtos.forEach(produto => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${produto.img}" alt="${produto.nome}">
            <h3>${produto.nome}</h3>
            <p class="price">R$ ${produto.preco.toFixed(2).replace('.', ',')}</p>
            <button class="btn-adicionar" onclick="adicionar(${produto.id})">
                🛒 Adicionar
            </button>
        `;
        vitrine.appendChild(card);
    });
}

/* 4. Lógica de Adicionar ao Carrinho */
function adicionar(id) {
    const itemEncontrado = produtos.find(p => p.id === id);
    
    // Clonamos o objeto para evitar problemas de referência
    carrinho.push({ ...itemEncontrado, instanciaId: Date.now() + Math.random() });
    
    atualizarInterfaceCarrinho();
}

/* 5. Lógica de Remover do Carrinho */
function remover(instanciaId) {
    carrinho = carrinho.filter(item => item.instanciaId !== instanciaId);
    atualizarInterfaceCarrinho();
}

/* 6. Atualizar o HTML do Carrinho e o Total */
function atualizarInterfaceCarrinho() {
    const containerItens = document.getElementById('itens-carrinho');
    const displayTotal = document.getElementById('valor-total');
    
    // Limpa a lista atual
    containerItens.innerHTML = "";

    if (carrinho.length === 0) {
        containerItens.innerHTML = '<p style="color: #999; text-align: center;">Carrinho vazio</p>';
        displayTotal.innerText = "0,00";
        return;
    }

    // Cria as linhas do carrinho
    carrinho.forEach(item => {
        const div = document.createElement('div');
        div.className = 'item-carrinho';
        div.innerHTML = `
            <div>
                <strong>${item.nome}</strong><br>
                <small>R$ ${item.preco.toFixed(2)}</small>
            </div>
            <button onclick="remover(${item.instanciaId})" 
                    style="background:none; border:none; color:red; cursor:pointer; font-size: 1.2rem;">
                &times;
            </button>
        `;
        containerItens.appendChild(div);
    });

    // Calcula o Total
    const total = carrinho.reduce((soma, item) => soma + item.preco, 0);
    displayTotal.innerText = total.toFixed(2).replace('.', ',');
}

/* 7. Finalização */
function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }
    
    const total = document.getElementById('valor-total').innerText;
    alert(`Pedido confirmado! Total: R$ ${total}\nObrigado por comprar no Mercado Express!`);
    
    carrinho = [];
    atualizarInterfaceCarrinho();
}

// Iniciar o site
window.onload = renderizarProdutos;