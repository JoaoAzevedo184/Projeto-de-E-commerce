// Inicialização do carrossel
document.addEventListener('DOMContentLoaded', function() {
    // Inicializa todos os tooltips
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl)
    })

    // Função para adicionar produtos ao carrinho
    const addToCartButtons = document.querySelectorAll('.btn-primary');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productCard = this.closest('.card');
            const productName = productCard.querySelector('.card-title').textContent;
            const productPrice = productCard.querySelector('.fw-bold').textContent;
            
            // Atualiza o contador do carrinho
            const cartBadge = document.querySelector('.badge');
            const currentCount = parseInt(cartBadge.textContent);
            cartBadge.textContent = currentCount + 1;
            
            // Exibe mensagem de sucesso
            alert(`${productName} foi adicionado ao carrinho!`);
            
            // Aqui você poderia implementar o armazenamento no localStorage
            // ou enviar para uma API de backend
        });
    });

    // Validação do formulário de newsletter
    const newsletterForm = document.querySelector('form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            
            if (!email || !isValidEmail(email)) {
                alert('Por favor, insira um e-mail válido.');
                return;
            }
            
            // Aqui você poderia enviar o e-mail para uma API
            alert('Obrigado por se inscrever em nossa newsletter!');
            emailInput.value = '';
        });
    }
    
    // Função para validar e-mail
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
});

// Função para filtrar produtos (será usada na página de produtos)
function filterProducts(category) {
    const products = document.querySelectorAll('.product-card');
    
    products.forEach(product => {
        if (category === 'all' || product.dataset.category === category) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
}

// Função para ordenar produtos (será usada na página de produtos)
function sortProducts(criteria) {
    const productsContainer = document.querySelector('.products-container');
    const products = Array.from(document.querySelectorAll('.product-card'));
    
    products.sort((a, b) => {
        if (criteria === 'price-asc') {
            return parseFloat(a.dataset.price) - parseFloat(b.dataset.price);
        } else if (criteria === 'price-desc') {
            return parseFloat(b.dataset.price) - parseFloat(a.dataset.price);
        } else if (criteria === 'name-asc') {
            return a.dataset.name.localeCompare(b.dataset.name);
        } else if (criteria === 'name-desc') {
            return b.dataset.name.localeCompare(a.dataset.name);
        }
        return 0;
    });
    
    // Limpa o container e adiciona os produtos ordenados
    productsContainer.innerHTML = '';
    products.forEach(product => {
        productsContainer.appendChild(product);
    });
}