// Cart functionality
let cart = [];

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem('ellebi-cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
    updateCartUI();
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('ellebi-cart', JSON.stringify(cart));
}

// Add item to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        showToast('Già nel carrello!');
        return;
    }

    cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        emoji: product.emoji
    });

    saveCart();
    updateCartUI();
    showToast('Aggiunto al carrello!');
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

// Update cart UI
function updateCartUI() {
    const cartItemsEl = document.getElementById('cart-items');
    const cartCountEl = document.getElementById('cart-count');
    const cartTotalEl = document.getElementById('cart-total');

    // Update count
    cartCountEl.textContent = cart.length;

    // Update total
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartTotalEl.textContent = `€${total.toFixed(2).replace('.', ',')}`;

    // Update items
    if (cart.length === 0) {
        cartItemsEl.innerHTML = `
            <div class="cart-empty">
                <p style="font-size: 3rem; margin-bottom: 16px;">🛒</p>
                <p>Il tuo carrello è vuoto</p>
                <p style="font-size: 0.9rem; margin-top: 8px;">Scopri i nostri calendari!</p>
            </div>
        `;
        return;
    }

    cartItemsEl.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">${item.emoji}</div>
            <div class="cart-item-details">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">€${item.price.toFixed(2).replace('.', ',')}</div>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})">×</button>
        </div>
    `).join('');
}

// Toggle cart sidebar
function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');
}

// Checkout function - PayPal integration
function checkout() {
    if (cart.length === 0) {
        showToast('Il carrello è vuoto!');
        return;
    }

    // Collect customer info
    const email = prompt('Inserisci la tua email per ricevere i download:');
    if (!email || !email.includes('@')) {
        showToast('Inserisci una email valida!');
        return;
    }

    // Calculate total
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    const totalCents = Math.round(total * 100);

    // Create PayPal.me URL
    const paypalUrl = `https://paypal.me/bandecchiluca/${totalCents}`;

    // Show order summary and redirect
    const orderSummary = cart.map(item => `- ${item.name}: €${item.price.toFixed(2)}`).join('\n');

    const message = `
🎉 Ordine Ellebi Digital!

Prodotti:
${orderSummary}

Totale: €${total.toFixed(2).replace('.', ',')}

Verrai reindirizzato a PayPal per il pagamento.
Dopo il pagamento, invieremo i file a: ${email}
    `.trim();

    if (confirm(message + '\n\nProcedere con il pagamento?')) {
        // Clear cart and redirect
        cart = [];
        saveCart();
        updateCartUI();
        toggleCart();

        // Redirect to PayPal
        window.open(paypalUrl, '_blank');
    }
}

// Export functions
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.toggleCart = toggleCart;
window.checkout = checkout;
window.loadCart = loadCart;
