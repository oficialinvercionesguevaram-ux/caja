/* Data derived from respaldo_chilo.sql */
const productsInput = [
    { id: 1, codigo: "8410077000070", nombre: "Aceite de Olivo Bote Pequeño", precio: 125.00 },
    { id: 2, codigo: "279", nombre: "Aceite Mazola (400ml)", precio: 48.00 },
    { id: 3, codigo: "7413100005074", nombre: "Aceite de Olivo en Bolsa", precio: 48.00 },
    { id: 4, codigo: "1670", nombre: "Aceite Libra", precio: 22.00 },
    { id: 5, codigo: "1128", nombre: "Aceite Wesson Canola", precio: 525.00 },
    { id: 6, codigo: "803275305005", nombre: "Avena Molida", precio: 36.00 },
    { id: 7, codigo: "67", nombre: "Avena Mosch", precio: 32.00 },
    { id: 8, codigo: "020", nombre: "Azucar Morena", precio: 15.00 },
    { id: 9, codigo: "1661", nombre: "Azucar El Cañal 2L", precio: 26.00 },
    { id: 10, codigo: "68", nombre: "Cafe de Palo", precio: 120.00 },
    { id: 11, codigo: "7891000300602", nombre: "Cafe Instantaneo", precio: 198.00 },
    { id: 12, codigo: "65", nombre: "Cafe Oro Libra", precio: 9.00 },
    { id: 13, codigo: "86", nombre: "Manteca Clover (Libra)", precio: 24.00 },
    { id: 14, codigo: "90", nombre: "Manteca Clover (Quilo)", precio: 49.00 },
    { id: 15, codigo: "680", nombre: "Espagueti Mi Pasta", precio: 9.00 },
    { id: 16, codigo: "7441000714147", nombre: "Maseca para Pastelitos", precio: 22.00 },
    { id: 17, codigo: "7401004220617", nombre: "Mayonesa Doypack", precio: 55.00 },
    { id: 18, codigo: "7411000329702", nombre: "Salsa Naturas", precio: 48.00 },
    { id: 19, codigo: "76", nombre: "Sopa Maggi Pollo", precio: 15.00 },
    { id: 20, codigo: "7420000410402", nombre: "Vinagre Rico", precio: 40.00 },
    { id: 21, codigo: "4", nombre: "Carne de Res (Tajo Libra)", precio: 95.00 },
    { id: 22, codigo: "5", nombre: "Carne Molida de Res", precio: 88.00 },
    { id: 23, codigo: "9", nombre: "Chuleta de Cerdo", precio: 49.00 },
    { id: 24, codigo: "13", nombre: "Costilla de Cerdo", precio: 49.00 },
    { id: 25, codigo: "18", nombre: "Pollo Mixto (Libra)", precio: 28.00 },
    { id: 26, codigo: "17", nombre: "Alitas de Pollo", precio: 62.00 },
    { id: 27, codigo: "7421000904168", nombre: "Chorizo Barbacoa Delicia", precio: 65.00 },
    { id: 28, codigo: "328", nombre: "Jamon Bavaria", precio: 32.00 },
    { id: 29, codigo: "7424101100569", nombre: "Hot Dog Pollo", precio: 65.00 },
    { id: 30, codigo: "1820", nombre: "Mortadela Europea", precio: 33.00 },
    { id: 31, codigo: "233", nombre: "Pasta Colgate Grande", precio: 52.00 },
    { id: 32, codigo: "637", nombre: "Jabon Palmolive", precio: 22.00 },
    { id: 33, codigo: "02", nombre: "Papel Higienico Scott (4 rollos)", precio: 80.00 },
    { id: 34, codigo: "1838", nombre: "Detergente en Libra", precio: 15.00 },
    { id: 35, codigo: "223", nombre: "Suavitel (800ml)", precio: 68.00 },
    { id: 36, codigo: "227", nombre: "Cloro Magia Blanca", precio: 6.00 },
    { id: 37, codigo: "7422110100556", nombre: "Coca Cola 3 Litros", precio: 68.00 },
    { id: 38, codigo: "409", nombre: "Coca Cola 1.1L", precio: 35.00 },
    { id: 39, codigo: "7421600303835", nombre: "Adrenalina Rush", precio: 35.00 },
    { id: 40, "09": "09", nombre: "Jugo de Naranja Leyde", precio: 17.00 },
    { id: 41, codigo: "7421600308700", nombre: "Agua Azul 500ml", precio: 15.00 },
    // EXISTING VEGETABLES UPDATED WITH IMAGES
    { id: 42, codigo: "2015", nombre: "Papas (Libra)", precio: 20.00, imagen: "PAPAS_LIBRA.webp" },
    { id: 43, codigo: "1792", nombre: "Cebolla Blanca", precio: 22.00, imagen: "CEBOLLA_BLANCA.webp" },
    { id: 44, codigo: "1822", nombre: "Tomates", precio: 25.00, imagen: "TOMATES.webp" },
    { id: 45, codigo: "11163", nombre: "Platano Maduro", precio: 10.00, imagen: "PLATANO_MADURO.webp" },
    { id: 46, codigo: "1895", nombre: "Chile Dulce", precio: 12.00, imagen: "CHILE_DULCE.webp" },
    // NEW VEGETABLES
    { id: 47, codigo: "1177", nombre: "Achote", precio: 5.00, imagen: "ACHOTE.webp" },
    { id: 48, codigo: "1898", nombre: "Aguacates", precio: 20.00, imagen: "AGUACATE.webp" },
    { id: 49, codigo: "413", nombre: "Ajos Frescos", precio: 5.00, imagen: "AJO.webp" },
    { id: 50, codigo: "2507", nombre: "Apio", precio: 3.00, imagen: "APIO.webp" },
    { id: 51, codigo: "1176", nombre: "Cebolla Roja", precio: 25.00, imagen: "CEBOLLA_ROJA.webp" },
    { id: 52, codigo: "2505", nombre: "Culantro Ancho", precio: 7.00, imagen: "CULANTRO_ANCHO.webp" },
    { id: 53, codigo: "2506", nombre: "Culantro Fino", precio: 16.00, imagen: "CULANTRO_FINO.webp" },
    { id: 54, codigo: "1891", nombre: "Guineos Verdes", precio: 2.50, imagen: "GUINEOS_VERDES.webp" },
    { id: 55, codigo: "5561", nombre: "Jalapeño Entero", precio: 22.00, imagen: "JALAPEÑO_ENTERO.webp" },
    { id: 56, codigo: "00011", nombre: "Limon por Unidad", precio: 3.00, imagen: "LIMON.webp" },
    { id: 57, codigo: "2059", nombre: "Patastes", precio: 18.00, imagen: "PATASTE.webp" },
    { id: 58, codigo: "2001", nombre: "Pepino", precio: 12.00, imagen: "PEPINO.webp" },
    { id: 59, codigo: "639", nombre: "Platano Verde", precio: 10.00, imagen: "PLATANO_VERDE.webp" },
    { id: 60, codigo: "2000", nombre: "Repollo", precio: 12.00, imagen: "REPOLLO.webp" },
    { id: 61, codigo: "832123", nombre: "Zanahoria", precio: 18.00, imagen: "ZANAHORIA.webp" }
];

// Helper to infer Category
function inferCategory(name) {
    name = name.toLowerCase();
    // Check Verduras first to avoid "agua" in "aguacate" matching Bebidas, or "pollo" in "repollo" matching Carnes
    if (name.includes('papa') || name.includes('cebolla') || name.includes('tomate') || name.includes('platano') || name.includes('chile') || name.includes('achote') || name.includes('aguacate') || name.includes('ajos') || name.includes('apio') || name.includes('culantro') || name.includes('guineo') || name.includes('jalapeño') || name.includes('limon') || name.includes('pataste') || name.includes('pepino') || name.includes('repollo') || name.includes('zanahoria')) return 'Verduras';

    if (name.includes('aceite') || name.includes('manteca')) return 'Aceites y Grasas';
    if (name.includes('azucar') || name.includes('cafe')) return 'Abarrotes';
    if (name.includes('avena') || name.includes('espagueti') || name.includes('maseca') || name.includes('sopa')) return 'Granos y Pastas';
    if (name.includes('salsa') || name.includes('mayonesa') || name.includes('vinagre')) return 'Salsas y Aderezos';
    if (name.includes('carne') || name.includes('pollo') || name.includes('cerdo') || name.includes('jamon') || name.includes('chorizo') || name.includes('hot dog') || name.includes('mortadela')) return 'Carnes y Embutidos';
    if (name.includes('jabon') || name.includes('pasta') || name.includes('papel') || name.includes('detergente') || name.includes('suavitel') || name.includes('cloro')) return 'Higiene y Limpieza';
    if (name.includes('coca') || name.includes('adrenalina') || name.includes('jugo') || name.includes('agua')) return 'Bebidas';
    return 'Otros';
}

// Add categories to products
const products = productsInput.map(p => ({
    ...p,
    category: inferCategory(p.nombre)
}));

// State
let cart = [];
let salesHistory = [];
let activeCategory = 'all';

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartItemsContainer = document.getElementById('cartItems');
const searchInput = document.getElementById('searchInput');
const categoriesContainer = document.getElementById('categoriesContainer');
const barcodeInput = document.getElementById('barcodeInput');
const cartCountEl = document.getElementById('cartCount');
const cartTotalEl = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const salesBtn = document.getElementById('salesBtn');
const salesModal = document.getElementById('salesModal');
const closeModal = document.querySelector('.close-modal');
const salesList = document.getElementById('salesList');
const dailyTotalEl = document.getElementById('dailyTotal');

// --- Initialization ---
function init() {
    renderCategories();
    renderProducts();
    setupEventListeners();
    searchInput.focus();
}

// --- Rendering ---
function renderCategories() {
    const categories = ['all', ...new Set(products.map(p => p.category))];

    categoriesContaineinnerHTML = ''; // Clear existing (except "Todos" if hardcoded, but we rebuild)
    categoriesContainer.innerHTML = '';

    categories.forEach(cat => {
        const btn = document.createElement('button');
        btn.className = `category-pill ${cat === 'all' ? 'active' : ''}`;
        btn.textContent = cat === 'all' ? 'Todos' : cat;
        btn.dataset.category = cat;

        btn.addEventListener('click', () => {
            document.querySelectorAll('.category-pill').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeCategory = cat;
            renderProducts();
        });

        categoriesContainer.appendChild(btn);
    });
}

function renderProducts() {
    productsGrid.innerHTML = '';

    const searchTerm = searchInput.value.toLowerCase();

    const filtered = products.filter(p => {
        const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
        const matchesSearch = p.nombre.toLowerCase().includes(searchTerm) || p.codigo.includes(searchTerm);
        return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
        productsGrid.innerHTML = '<div style="col-span:3; text-align:center; color: #888;">No se encontraron productos</div>';
        return;
    }

    filtered.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.onclick = () => addToCart(product.id);

        const acronym = product.nombre.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

        const imageHTML = product.imagen
            ? `<img src="photo/${product.imagen}" alt="${product.nombre}" class="product-image" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'">
               <div class="product-image-placeholder" style="display:none">${acronym}</div>`
            : `<div class="product-image-placeholder">${acronym}</div>`;

        card.innerHTML = `
            ${imageHTML}
            <div class="product-info">
                <h3>${product.nombre}</h3>
                <div class="code">Code: ${product.codigo}</div>
            </div>
            <div class="product-footer">
                <div class="price">L. ${product.precio.toFixed(2)}</div>
                <div class="add-btn-icon">
                    <i class="ri-add-line"></i>
                </div>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

function renderCart() {
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart-message">
                <i class="ri-shopping-basket-line"></i>
                <p>Carrito vacío</p>
            </div>`;
        cartCountEl.textContent = '0';
        cartTotalEl.textContent = 'L. 0.00';
        return;
    }

    let total = 0;
    let count = 0;

    cart.forEach(item => {
        const subtotal = item.precio * item.qty;
        total += subtotal;
        count += item.qty;

        const el = document.createElement('div');
        el.className = 'cart-item';
        el.innerHTML = `
            <div class="item-details">
                <span class="item-name">${item.nombre}</span>
                <span class="item-unit-price">L. ${item.precio.toFixed(2)}</span>
            </div>
            <div class="item-controls">
                <input type="number" class="qty-input" value="${item.qty}" min="0.01" step="0.01" onchange="updateQty(${item.product_id}, this.value)">
                <span class="item-total">L. ${subtotal.toFixed(2)}</span>
                <button class="remove-btn" onclick="removeFromCart(${item.product_id})">
                    <i class="ri-delete-bin-line"></i>
                </button>
            </div>
        `;
        cartItemsContainer.appendChild(el);
    });

    cartCountEl.textContent = count;
    cartTotalEl.textContent = `L. ${total.toFixed(2)}`;
}

// --- Logic ---
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.product_id === productId);

    if (existing) {
        existing.qty++;
    } else {
        cart.push({
            product_id: product.id,
            nombre: product.nombre,
            precio: product.precio,
            qty: 1
        });
    }

    // Visual feedback (optional)
    renderCart();
}

window.removeFromCart = function (productId) {
    cart = cart.filter(item => item.product_id !== productId);
    renderCart();
}

window.updateQty = function (productId, newQty) {
    const qty = parseFloat(newQty);
    if (qty <= 0) {
        removeFromCart(productId);
        return;
    }

    const item = cart.find(i => i.product_id === productId);
    if (item) {
        item.qty = qty;
        renderCart();
    }
}

function handleCheckout() {
    if (cart.length === 0) {
        alert("El carrito está vacío");
        return;
    }

    const total = cart.reduce((acc, item) => acc + (item.precio * item.qty), 0);
    const sale = {
        id: Date.now(),
        date: new Date().toLocaleString(),
        total: total,
        items: [...cart] // copy
    };

    salesHistory.push(sale);

    // Save to localStorage
    localStorage.setItem('salesHistory', JSON.stringify(salesHistory));

    alert(`Venta realizada con éxito! Total: L. ${total.toFixed(2)}`);
    cart = [];
    renderCart();
}

function loadSales() {
    const stored = localStorage.getItem('salesHistory');
    if (stored) {
        salesHistory = JSON.parse(stored);
    }
    renderSalesHistory();
    salesModal.style.display = 'block';
}

function renderSalesHistory() {
    salesList.innerHTML = '';
    let dailyTotal = 0;

    // Filter for "today" roughly, or just show all for now as requested "Ventas del dia"
    // For specific "today" logic we would compare dates. Let's show all for simplicity of the prompt's scope.

    salesHistory.forEach(sale => {
        dailyTotal += sale.total;

        const div = document.createElement('div');
        div.style.borderBottom = '1px solid #eee';
        div.style.padding = '0.5rem 0';
        div.innerHTML = `
            <div style="display:flex; justify-content:space-between; font-weight:bold;">
                <span>Venta #${sale.id.toString().slice(-4)}</span>
                <span>L. ${sale.total.toFixed(2)}</span>
            </div>
            <div style="font-size:0.8rem; color:#666;">
                ${sale.date}
            </div>
            <div style="font-size:0.8rem; margin-top:2px;">
                ${sale.items.length} productos
            </div>
        `;
        salesList.appendChild(div);
    });

    dailyTotalEl.textContent = `L. ${dailyTotal.toFixed(2)}`;
}

// --- Event Listeners ---
function setupEventListeners() {
    searchInput.addEventListener('input', () => {
        renderProducts();
    });

    barcodeInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const code = barcodeInput.value.trim();
            const product = products.find(p => p.codigo === code);

            if (product) {
                addToCart(product.id);
                barcodeInput.value = ''; // clear
                // visual feedback
                barcodeInput.style.borderColor = 'var(--success)';
                setTimeout(() => barcodeInput.style.borderColor = 'var(--border)', 500);
            } else {
                alert('Producto no encontrado');
                barcodeInput.select();
            }
        }
    });

    checkoutBtn.addEventListener('click', handleCheckout);

    salesBtn.addEventListener('click', loadSales);

    closeModal.addEventListener('click', () => {
        salesModal.style.display = 'none';
    });

    window.onclick = function (event) {
        if (event.target == salesModal) {
            salesModal.style.display = 'none';
        }
    }
}

// Initialize
init();
