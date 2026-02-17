// Main Application Logic

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    loadCart();
    renderProducts('all');
    setupFilters();
    setupNewsletter();
});

// Render products to grid
function renderProducts(filter) {
    const grid = document.getElementById('products-grid');
    const filteredProducts = filter === 'all'
        ? products
        : products.filter(p => p.category === filter);

    grid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" onclick="showProductModal(${product.id})">
            <div class="product-image">
                <span class="product-tag">${getCategoryLabel(product.category)}</span>
                <span class="product-preview">${product.preview}</span>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-meta">
                    <div>
                        <span class="product-price">€${product.price.toFixed(2).replace('.', ',')}</span>
                        <div class="product-formats">${product.formats.join(' • ')}</div>
                    </div>
                    <button class="add-to-cart" onclick="event.stopPropagation(); addToCart(${product.id})">
                        Aggiungi
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Get category label
function getCategoryLabel(category) {
    const labels = {
        planner: 'Planner Completo',
        mensile: 'Calendario Mensile',
        settimanale: 'Settimanale',
        notion: 'Notion Template'
    };
    return labels[category] || category;
}

// Setup filter tabs
function setupFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            renderProducts(this.dataset.filter);
        });
    });
}

// Show product modal
function showProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('product-modal');
    const overlay = document.getElementById('modal-overlay');
    const content = document.getElementById('modal-content');

    content.innerHTML = `
        <button class="close-modal" onclick="closeModal()">×</button>
        <div class="modal-image">${product.preview}</div>
        <span class="modal-tag">${getCategoryLabel(product.category)}</span>
        <h2 class="modal-title">${product.name}</h2>
        <p class="modal-description">${product.description}</p>

        <div class="modal-features">
            <h4>Cosa include:</h4>
            <ul>
                ${product.features.map(f => `<li>${f}</li>`).join('')}
            </ul>
        </div>

        <div class="modal-formats">
            ${product.formats.map(f => `<span class="format-badge">${f}</span>`).join('')}
        </div>

        <div class="modal-footer">
            <span class="modal-price">€${product.price.toFixed(2).replace('.', ',')}</span>
            <div style="display: flex; gap: 10px;">
                <button class="btn btn-secondary" onclick="buyNowPayPal(${product.id}); closeModal();">
                    Acquista Ora
                </button>
                <button class="btn btn-primary" onclick="addToCart(${product.id}); closeModal();">
                    Aggiungi al Carrello
                </button>
            </div>
        </div>
    `;

    modal.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Buy Now with PayPal (single product)
function buyNowPayPal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const email = prompt('Inserisci la tua email per ricevere il download:');
    if (!email || !email.includes('@')) {
        showToast('Inserisci una email valida!');
        return;
    }

    const totalCents = Math.round(product.price * 100);
    const paypalUrl = `https://paypal.me/bandecchiluca/${product.price.toFixed(2)}`;

    if (confirm(`Acquista "${product.name}" per €${product.price.toFixed(2)}?\n\nDopo il pagamento, invieremo il file a: ${email}`)) {
        window.open(paypalUrl, '_blank');
    }
}

// Close modal
function closeModal() {
    const modal = document.getElementById('product-modal');
    const overlay = document.getElementById('modal-overlay');
    modal.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Setup newsletter form
function setupNewsletter() {
    // Form is handled inline in HTML
}

// Newsletter subscription
function subscribeNewsletter(event) {
    event.preventDefault();
    const email = event.target.querySelector('input').value;

    // Simulate subscription
    showToast('Iscrizione completata!');

    // Clear form
    event.target.reset();

    // Show discount message
    setTimeout(() => {
        alert(`🎉 Benvenuto in Ellebi Digital!

Codice sconto per il tuo primo acquisto: WELCOME10

Riceverai presto novità e promozioni esclusive!
    `);
    }, 500);
}

// Toast notification
function showToast(message) {
    // Remove existing toast
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }

    // Create new toast
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    // Show toast
    setTimeout(() => toast.classList.add('active'), 10);

    // Hide toast
    setTimeout(() => {
        toast.classList.remove('active');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Close modal on escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// Export functions
window.showProductModal = showProductModal;
window.closeModal = closeModal;
window.subscribeNewsletter = subscribeNewsletter;
window.showToast = showToast;
