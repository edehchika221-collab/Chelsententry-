// --- Mock Data ---
const products = [
    {
        id: 1,
        name: "Lattafa Asad Collection",
        price: 32000,
        notes: "Black Pepper, Tobacco, Vanilla",
        image: "assets/images/lattafa-asad.jpg",
        desc: "Spicy and warm. A bold statement."
    },
    {
        id: 2,
        name: "Matelot Pour Homme",
        price: 22000,
        notes: "Sea Notes, Citrus, Wood",
        image: "assets/images/matelot.jpg",
        desc: "Fresh, aquatic, and free-spirited."
    },
    {
        id: 3,
        name: "Club de Nuit Intense Man Limited Edition",
        price: 138000,
        notes: "Pineapple, Birch, Musk",
        image: "assets/images/cdnim-limited.jpg",
        desc: "A collector's pride. Intense, long-lasting, and smoky."
    },
    {
        id: 4,
        name: "Afnan 9pm",
        price: 55000,
        notes: "Apple, Cinnamon, Vanilla",
        image: "assets/images/afnan-9pm.jpg",
        desc: "A sweet, spicy, and energetic fragrance for the night."
    },
    {
        id: 5,
        name: "Club de Nuit Intense Man EDT",
        price: 60000,
        notes: "Lemon, Black Currant, Birch",
        image: "assets/images/cdnim-edt.jpg",
        desc: "The classic iconic scent. Fresh and woody."
    },
    {
        id: 6,
        name: "Afnan 9Pm Rebel",
        price: 60000,
        notes: "Spicy, Fruity, Wood",
        image: "assets/images/9pm-rebel.jpg",
        desc: "A bold, rebellious scent for the modern man."
    },
    {
        id: 7,
        name: "Lattafa Khamrah",
        price: 47000,
        notes: "Dates, Cinnamon, Vanilla",
        image: "assets/images/khamrah.jpg",
        desc: "A warm, sweet, and luxurious gourmand fragrance."
    },
    {
        id: 8,
        name: "Sugar",
        price: 25000,
        notes: "Sweet, Fruity, Fresh",
        image: "assets/images/sugar.jpg",
        desc: "A delightful sweet and fresh fragrance."
    },
    {
        id: 9,
        name: "Lattafa Oud for Glory",
        price: 38000,
        notes: "Oud, Lavender, Saffron",
        image: "assets/images/oud-for-glory.jpg",
        desc: "A majestic oud fragrance for those who seek greatness."
    },
    {
        id: 10,
        name: "Ameer Al Oudh",
        price: 30000,
        notes: "Oud, Vanilla, Sugar",
        image: "assets/images/ameer-al-oudh.jpg",
        desc: "Intense oud sweetened with vanilla and sugar."
    },
    {
        id: 11,
        name: "Badeeal Al Oudh",
        price: 38500,
        notes: "Rose, Citrus, Oud",
        image: "assets/images/badee-al-oud.jpg",
        desc: "A luxurious blend of rose and oud."
    },
    {
        id: 12,
        name: "Mousuf Collection",
        price: 23500,
        notes: "Mixed Scent Collection",
        image: "assets/images/mousuf-collection.jpg",
        desc: "A versatile collection of Mousuf's finest scents."
    },
    {
        id: 13,
        name: "Ramz Lattafa",
        price: 25000,
        notes: "Cardamom, Musk, Vanilla",
        image: "assets/images/ramz-lattafa.jpg",
        desc: "A magnetic, fruity-musky scent inspired by Ultra Male."
    },
    {
        id: 14,
        name: "Ophylia",
        price: 19000,
        notes: "Salt, Vanilla, Amber",
        image: "assets/images/ophylia.jpg",
        desc: "An elegant, divine fragrance inspired by Olympea."
    },
    {
        id: 15,
        name: "Giorgio Pink",
        price: 22500,
        notes: "Floral, Fruity, Fresh",
        image: "assets/images/giorgio-pink.jpg",
        desc: "A vibrant, feminine scent for the special edition."
    },
    {
        id: 16,
        name: "Giorgio Black",
        price: 22500,
        notes: "Spicy, Woody, Dark",
        image: "assets/images/giorgio-black.jpg",
        desc: "A sophisticated, intense fragrance for evening wear."
    },
    {
        id: 17,
        name: "Brown Orchid",
        price: 19000,
        notes: "Orchid, Spice, Wood",
        image: "assets/images/brown-orchid.jpg",
        desc: "A classic floral woody musk fragrance."
    }

];

// --- Cart System ---
const Cart = {
    get() {
        return JSON.parse(localStorage.getItem('chelsententry_cart')) || [];
    },
    add(product) {
        const cart = this.get();
        const existing = cart.find(item => item.id === product.id);
        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({ ...product, qty: 1 });
        }
        localStorage.setItem('chelsententry_cart', JSON.stringify(cart));
        this.updateUI();
        alert(`${product.name} added to your bag.`);
    },
    remove(id) {
        let cart = this.get();
        cart = cart.filter(item => item.id !== id);
        localStorage.setItem('chelsententry_cart', JSON.stringify(cart));
        this.updateUI();
        if (window.location.pathname.includes('cart.html')) renderCartPage();
    },
    clear() {
        localStorage.removeItem('chelsententry_cart');
        this.updateUI();
        if (window.location.pathname.includes('cart.html')) renderCartPage();
    },
    totalItems() {
        const cart = this.get();
        return cart.reduce((acc, item) => acc + item.qty, 0);
    },
    totalPrice() {
        const cart = this.get();
        return cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    },
    updateUI() {
        const counts = document.querySelectorAll('.cart-count');
        counts.forEach(el => el.textContent = this.totalItems());
    }
};

// --- Render Functions ---
function renderProducts() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    grid.innerHTML = products.map(product => `
        <div class="product-card">
            <a href="product.html?id=${product.id}">
                <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
                <h3 class="product-title">${product.name}</h3>
            </a>
            <p class="product-notes">${product.notes}</p>
            <div class="product-price">₦${product.price.toLocaleString()}</div>
            <button class="btn btn-text" onclick="Cart.add(products.find(p => p.id === ${product.id}))">Add to Cart</button>
        </div>
    `).join('');
}

function renderCartPage() {
    const cartContainer = document.getElementById('cart-content');
    if (!cartContainer) return;

    const cart = Cart.get();

    if (cart.length === 0) {
        cartContainer.innerHTML = '<div class="text-center" style="padding: 4rem;"><p>Your bag is currently empty.</p><a href="index.html" class="btn btn-primary" style="margin-top:1rem;">Start Shopping</a></div>';
        return;
    }

    const itemsHtml = cart.map(item => `
        <tr>
            <td>
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                    <div>
                        <strong>${item.name}</strong><br>
                        <span style="font-size: 0.9rem; color: #666;">Size: 100ml</span>
                    </div>
                </div>
            </td>
            <td>₦${item.price.toLocaleString()}</td>
            <td>${item.qty}</td>
            <td>₦${(item.price * item.qty).toLocaleString()}</td>
            <td><span class="remove-btn" onclick="Cart.remove(${item.id})">Remove</span></td>
        </tr>
    `).join('');

    cartContainer.innerHTML = `
        <table class="cart-table">
            <thead>
                <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Total</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>${itemsHtml}</tbody>
        </table>

        <div class="cart-summary">
            <div class="summary-row">
                <span>Subtotal</span>
                <span>₦${Cart.totalPrice().toLocaleString()}</span>
            </div>
            <div class="summary-row">
                <span>Shipping</span>
                <span>Free</span>
            </div>
            <div class="summary-row total-row">
                <span>Total</span>
                <span>₦${Cart.totalPrice().toLocaleString()}</span>
            </div>
            
            <div id="checkout-section">
                <button class="btn btn-primary" style="width: 100%; margin-top: 1.5rem;" onclick="document.getElementById('bank-details').style.display = 'block'; this.style.display = 'none';">Proceed to Checkout</button>
            </div>

            <div id="bank-details" style="display: none; margin-top: 1.5rem; padding-top: 1.5rem; border-top: 1px dashed #ccc;">
                <h3 style="font-size: 1.2rem; margin-bottom: 0.5rem;">Bank Transfer</h3>
                <p style="margin-bottom: 0.5rem;">Please transfer the total to:</p>
                <div style="background: #f9f9f9; padding: 1rem; border-radius: 8px; margin-bottom: 1rem;">
                    <strong>Access Bank</strong><br>
                    <span style="font-size: 1.2rem; display: block; margin: 0.2rem 0;">1234409973</span>
                </div>
                <p style="font-size: 0.9rem; margin-bottom: 1rem;">After payment, send your receipt to us on WhatsApp for confirmation and delivery.</p>
                <a href="https://wa.me/message/ZA2242TI7HBQO1" target="_blank" class="btn btn-secondary" style="width: 100%; display: block; text-align: center;">Send Receipt via WhatsApp</a>
            </div>
        </div>
    `;
}

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
    Cart.updateUI();
    renderProducts();
});
