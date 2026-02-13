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

// Checkout function
function checkout() {
    if (cart.length === 0) {
        showToast('Il carrello è vuoto!');
        return;
    }

    // Collect customer email
    const email = prompt('Inserisci la tua email per ricevere i download:');
    if (!email || !email.includes('@')) {
        showToast('Inserisci una email valida!');
        return;
    }

    // Generate order summary
    const orderSummary = cart.map(item => `- ${item.name}: €${item.price.toFixed(2)}`).join('\n');
    const total = cart.reduce((sum, item) => sum + item.price, 0);

    const message = `
🎉 Ordine Ellebi Digital!

Email: ${email}
Data: ${new Date().toLocaleDateString('it-IT')}

Prodotti:
${orderSummary}

Totale: €${total.toFixed(2).replace('.', ',')}

Grazie per il tuo acquisto! I file verranno inviati a breve.
    `.trim();

    // Simulate checkout process
    showToast('Elaborazione ordine...');

    setTimeout(() => {
        // Clear cart
        cart = [];
        saveCart();
        updateCartUI();
        toggleCart();

        // Show confirmation
        alert(`✅ Ordine Completato!

Grazie per il tuo acquisto!
I tuoi calendari sono stati inviati a: ${email}

Se non li ricevi entro 5 minuti, controlla la spam o contattaci.
    `);
    }, 1500);
}

// Export functions
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.toggleCart = toggleCart;
window.checkout = checkout;
window.loadCart = loadCart;
