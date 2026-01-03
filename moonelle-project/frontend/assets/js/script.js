// Products Database - 10 products per category with real images
const products = [
    // Cleansers (10 products)
    {
        id: 1,
        name: "Nettoyant Doux Lune Bleue",
        category: "cleansers",
        price: 45.00,
        description: "Nettoyant doux à l'eau de rose et camomille",
        image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop"
    },
    {
        id: 2,
        name: "Gel Nettoyant Océan",
        category: "cleansers",
        price: 42.00,
        description: "Gel purifiant aux algues marines",
        image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&h=400&fit=crop"
    },
    {
        id: 3,
        name: "Mousse Nettoyante Étoile",
        category: "cleansers",
        price: 48.00,
        description: "Mousse légère à l'extrait de jasmin",
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&h=400&fit=crop"
    },
    {
        id: 4,
        name: "Huile Nettoyante Céleste",
        category: "cleansers",
        price: 55.00,
        description: "Huile démaquillante à l'amande douce",
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop"
    },
    {
        id: 5,
        name: "Lait Nettoyant Nocturne",
        category: "cleansers",
        price: 39.00,
        description: "Lait hydratant à la lavande",
        image: "https://images.unsplash.com/photo-1556228994-67b8e20fdd42?w=400&h=400&fit=crop"
    },
    {
        id: 6,
        name: "Eau Micellaire Lunaire",
        category: "cleansers",
        price: 35.00,
        description: "Eau micellaire douce au concombre",
        image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=400&h=400&fit=crop"
    },
    {
        id: 7,
        name: "Nettoyant Exfoliant Étoilé",
        category: "cleansers",
        price: 52.00,
        description: "Exfoliant doux aux perles marines",
        image: "https://images.unsplash.com/photo-1570554886111-e80fcca6a029?w=400&h=400&fit=crop"
    },
    {
        id: 8,
        name: "Baume Nettoyant Azur",
        category: "cleansers",
        price: 58.00,
        description: "Baume fondant aux huiles végétales",
        image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=400&h=400&fit=crop"
    },
    {
        id: 9,
        name: "Gelée Nettoyante Cristalline",
        category: "cleansers",
        price: 44.00,
        description: "Gelée rafraîchissante à l'aloe vera",
        image: "https://images.unsplash.com/photo-1583334100800-09c355f81109?w=400&h=400&fit=crop"
    },
    {
        id: 10,
        name: "Poudre Nettoyante Céleste",
        category: "cleansers",
        price: 49.00,
        description: "Poudre enzymatique au riz",
        image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=400&h=400&fit=crop"
    },
    
    // Serums (10 products)
    {
        id: 11,
        name: "Sérum Éclat de Lune",
        category: "serums",
        price: 89.00,
        description: "Sérum illuminateur à la vitamine C",
        image: "https://images.unsplash.com/photo-1620916297687-aa76c84c8f09?w=400&h=400&fit=crop"
    },
    {
        id: 12,
        name: "Sérum Hydratation Profonde",
        category: "serums",
        price: 95.00,
        description: "Sérum à l'acide hyaluronique",
        image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop"
    },
    {
        id: 13,
        name: "Sérum Anti-Âge Nocturne",
        category: "serums",
        price: 125.00,
        description: "Sérum régénérant au rétinol",
        image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=400&h=400&fit=crop"
    },
    {
        id: 14,
        name: "Sérum Apaisant Azur",
        category: "serums",
        price: 78.00,
        description: "Sérum calmant à la niacinamide",
        image: "https://images.unsplash.com/photo-1617897903246-719242758050?w=400&h=400&fit=crop"
    },
    {
        id: 15,
        name: "Sérum Éclat Étoilé",
        category: "serums",
        price: 92.00,
        description: "Sérum à la vitamine E et peptides",
        image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=400&h=400&fit=crop"
    },
    {
        id: 16,
        name: "Sérum Boost Céleste",
        category: "serums",
        price: 88.00,
        description: "Sérum énergisant au ginseng",
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop"
    },
    {
        id: 17,
        name: "Sérum Pureté Marine",
        category: "serums",
        price: 85.00,
        description: "Sérum purifiant à l'acide salicylique",
        image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&h=400&fit=crop"
    },
    {
        id: 18,
        name: "Sérum Jeunesse Lunaire",
        category: "serums",
        price: 115.00,
        description: "Sérum anti-rides au collagène",
        image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=400&h=400&fit=crop"
    },
    {
        id: 19,
        name: "Sérum Protection Océan",
        category: "serums",
        price: 82.00,
        description: "Sérum antioxydant aux algues",
        image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=400&h=400&fit=crop"
    },
    {
        id: 20,
        name: "Sérum Fermeté Étoile",
        category: "serums",
        price: 98.00,
        description: "Sérum raffermissant au bakuchiol",
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop"
    },
    
    // Moisturizers (10 products)
    {
        id: 21,
        name: "Crème Hydratante Lune",
        category: "moisturizers",
        price: 65.00,
        description: "Crème riche à l'huile d'argan",
        image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=400&fit=crop"
    },
    {
        id: 22,
        name: "Gel Hydratant Océan",
        category: "moisturizers",
        price: 58.00,
        description: "Gel léger à l'eau de coco",
        image: "https://images.unsplash.com/photo-1585652757173-57de5e9fab42?w=400&h=400&fit=crop"
    },
    {
        id: 23,
        name: "Crème de Nuit Étoilée",
        category: "moisturizers",
        price: 72.00,
        description: "Crème régénérante nocturne",
        image: "https://images.unsplash.com/photo-1590439471364-192aa70c0b53?w=400&h=400&fit=crop"
    },
    {
        id: 24,
        name: "Baume Réparateur Céleste",
        category: "moisturizers",
        price: 68.00,
        description: "Baume nourrissant au beurre de karité",
        image: "https://images.unsplash.com/photo-1608248597500-7a584c44f0d0?w=400&h=400&fit=crop"
    },
    {
        id: 25,
        name: "Lotion Jour Azur",
        category: "moisturizers",
        price: 55.00,
        description: "Lotion protectrice SPF 30",
        image: "https://images.unsplash.com/photo-1556228994-56f930f74e24?w=400&h=400&fit=crop"
    },
    {
        id: 26,
        name: "Crème Velours Lunaire",
        category: "moisturizers",
        price: 75.00,
        description: "Crème onctueuse à la rose",
        image: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=400&h=400&fit=crop"
    },
    {
        id: 27,
        name: "Fluide Matifiant Marine",
        category: "moisturizers",
        price: 52.00,
        description: "Fluide régulateur au thé vert",
        image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=400&h=400&fit=crop"
    },
    {
        id: 28,
        name: "Crème Confort Nocturne",
        category: "moisturizers",
        price: 70.00,
        description: "Crème apaisante à la camomille",
        image: "https://images.unsplash.com/photo-1571875257727-256c39da42af?w=400&h=400&fit=crop"
    },
    {
        id: 29,
        name: "Émulsion Légère Étoile",
        category: "moisturizers",
        price: 60.00,
        description: "Émulsion hydratante légère",
        image: "https://images.unsplash.com/photo-1617897903246-719242758050?w=400&h=400&fit=crop"
    },
    {
        id: 30,
        name: "Crème Riche Océanique",
        category: "moisturizers",
        price: 78.00,
        description: "Crème ultra-nourrissante",
        image: "https://images.unsplash.com/photo-1620916298848-4c0e5248e242?w=400&h=400&fit=crop"
    },
    
    // Masks (10 products)
    {
        id: 31,
        name: "Masque de Nuit Lunaire",
        category: "masks",
        price: 55.00,
        description: "Masque de nuit régénérant",
        image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=400&h=400&fit=crop"
    },
    {
        id: 32,
        name: "Masque Purifiant Océan",
        category: "masks",
        price: 48.00,
        description: "Masque à l'argile bleue",
        image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=400&fit=crop"
    },
    {
        id: 33,
        name: "Masque Hydratant Étoile",
        category: "masks",
        price: 52.00,
        description: "Masque en tissu à l'acide hyaluronique",
        image: "https://images.unsplash.com/photo-1615397349754-cfa2066a298e?w=400&h=400&fit=crop"
    },
    {
        id: 34,
        name: "Masque Éclat Céleste",
        category: "masks",
        price: 58.00,
        description: "Masque illuminateur à la vitamine C",
        image: "https://images.unsplash.com/photo-1556228994-63866c18463a?w=400&h=400&fit=crop"
    },
    {
        id: 35,
        name: "Masque Apaisant Azur",
        category: "masks",
        price: 50.00,
        description: "Masque calmant à l'aloe vera",
        image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=400&h=400&fit=crop"
    },
    {
        id: 36,
        name: "Masque Détox Nocturne",
        category: "masks",
        price: 62.00,
        description: "Masque détoxifiant au charbon",
        image: "https://images.unsplash.com/photo-1571875257727-256c39da42af?w=400&h=400&fit=crop"
    },
    {
        id: 37,
        name: "Masque Anti-Âge Lune",
        category: "masks",
        price: 68.00,
        description: "Masque anti-rides au collagène",
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop"
    },
    {
        id: 38,
        name: "Masque Exfoliant Marine",
        category: "masks",
        price: 45.00,
        description: "Masque gommage aux algues",
        image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop"
    },
    {
        id: 39,
        name: "Masque Nutrition Étoile",
        category: "masks",
        price: 56.00,
        description: "Masque nourrissant au miel",
        image: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=400&h=400&fit=crop"
    },
    {
        id: 40,
        name: "Masque Fraîcheur Océanique",
        category: "masks",
        price: 49.00,
        description: "Masque rafraîchissant au concombre",
        image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=400&h=400&fit=crop"
    }
];

// Session Management
let currentUser = null;
let cart = [];

// Make products globally accessible
window.products = products;

// Check authentication before loading page
function checkAuthentication() {
    // Skip auth check for login page
    if (window.location.pathname.includes('login.html')) {
        return;
    }
    
    const session = localStorage.getItem('moonelleSession');
    if (!session) {
        window.location.href = 'login.html';
        return;
    }
    
    currentUser = JSON.parse(session);
    updateUserInterface();
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Page loaded');
    console.log('📦 Total products:', products.length);
    
    // Check authentication first
    checkAuthentication();
    
    if (!currentUser) {
        console.log('❌ No user logged in');
        return;
    }
    
    console.log('✅ User logged in:', currentUser.firstname);
    
    // Load cart from localStorage
    const savedCart = localStorage.getItem('moonelleCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
    
    // Initialize page-specific content
    initializePage();
    
    // Set up event listeners
    setupEventListeners();
    
    // Mobile menu toggle
    setupMobileMenu();
    
    // Navbar scroll effect
    setupNavbarScroll();
});

function initializePage() {
    const path = window.location.pathname;
    
    console.log('🔄 Initializing page:', path);
    console.log('📦 Products available:', products.length);
    
    if (path.includes('index.html') || path.endsWith('/') || path.includes('home.html')) {
        loadFeaturedProducts();
    } else if (path.includes('products.html')) {
        console.log('📋 Loading products page...');
        loadAllProducts();
        setupFilters();
    } else if (path.includes('about.html')) {
        setupContactForm();
    }
}

function setupEventListeners() {
    // Cart modal
    const cartBtn = document.getElementById('cartBtn');
    const cartModal = document.getElementById('cartModal');
    const closeCartModal = document.getElementById('closeCartModal');
    
    if (cartBtn) {
        cartBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openCart();
        });
    }
    
    if (closeCartModal) {
        closeCartModal.addEventListener('click', () => {
            cartModal.classList.add('hidden');
        });
    }
    
    // User profile - logout
    const userProfile = document.getElementById('userProfile');
    if (userProfile) {
        userProfile.addEventListener('click', (e) => {
            e.preventDefault();
            handleLogout();
        });
    }
    
    // Checkout
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', handleCheckout);
    }
    
    // Close modal on outside click
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.classList.add('hidden');
        }
    });
}

function setupMobileMenu() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
    
    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

function setupNavbarScroll() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

function handleLogout() {
    if (confirm('Voulez-vous vous déconnecter?')) {
        currentUser = null;
        localStorage.removeItem('moonelleSession');
        window.location.href = 'login.html';
    }
}

function updateUserInterface() {
    const userProfile = document.getElementById('userProfile');
    
    if (currentUser) {
        if (userProfile) {
            userProfile.textContent = '👤 ' + currentUser.firstname;
            userProfile.classList.remove('hidden');
        }
        
        // Add dashboard link for admin
        if (currentUser.email === 'admin@moonelle.tn') {
            addDashboardLink();
        }
    }
}

function addDashboardLink() {
    const navMenu = document.getElementById('navMenu');
    
    // Check if dashboard link already exists
    if (document.querySelector('a[href="dashboard.html"]')) {
        return;
    }
    
    // Find the cart button
    const cartBtn = document.getElementById('cartBtn');
    if (cartBtn && cartBtn.parentElement) {
        // Create dashboard link
        const dashboardLi = document.createElement('li');
        dashboardLi.innerHTML = '<a href="dashboard.html" class="nav-link">📊 Dashboard</a>';
        
        // Insert before cart button
        cartBtn.parentElement.parentNode.insertBefore(dashboardLi, cartBtn.parentElement);
    }
}

function loadFeaturedProducts() {
    console.log('⭐ loadFeaturedProducts called');
    
    const container = document.getElementById('featuredProducts');
    if (!container) {
        console.error('❌ Container #featuredProducts not found!');
        return;
    }
    
    console.log('✅ Featured container found');
    
    // Show 8 random products
    const featured = [...products].sort(() => 0.5 - Math.random()).slice(0, 8);
    console.log('🎲 Selected', featured.length, 'random products');
    
    const html = featured.map(product => createProductCard(product)).join('');
    container.innerHTML = html;
    console.log('✅ Featured products rendered');
    
    // Add event listeners to add-to-cart buttons
    setupCartButtons();
}

function loadAllProducts() {
    console.log('📋 loadAllProducts called');
    
    const container = document.getElementById('allProducts');
    if (!container) {
        console.error('❌ Container #allProducts not found!');
        return;
    }
    
    console.log('✅ Container found');
    console.log('📦 Products to display:', products.length);
    
    // Check if there's a category filter in URL
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    
    let productsToShow = products;
    if (category) {
        productsToShow = products.filter(p => p.category === category);
        console.log('🔍 Filtered by category:', category, '→', productsToShow.length, 'products');
        // Update filter button to active
        const filterBtn = document.querySelector(`[data-filter="${category}"]`);
        if (filterBtn) {
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            filterBtn.classList.add('active');
        }
    }
    
    if (productsToShow.length === 0) {
        container.innerHTML = '<p style="text-align: center; padding: 40px; color: var(--ocean); grid-column: 1/-1;">Aucun produit trouvé</p>';
        return;
    }
    
    console.log('🎨 Creating product cards...');
    const html = productsToShow.map(product => createProductCard(product)).join('');
    container.innerHTML = html;
    console.log('✅ Products rendered:', productsToShow.length);
    
    // Add event listeners
    setupCartButtons();
}

function createProductCard(product) {
    return `
        <div class="product-card" data-category="${product.category}">
            <a href="product-detail.html?id=${product.id}" class="product-link">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}" onerror="this.src='https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=400&fit=crop'">
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>
                    <div class="product-price">
                        <span class="price">${product.price.toFixed(2)} DT</span>
                    </div>
                </div>
            </a>
            <button class="add-to-cart" data-id="${product.id}">
                🛒 Ajouter au panier
            </button>
        </div>
    `;
}

function setupCartButtons() {
    const addButtons = document.querySelectorAll('.add-to-cart');
    addButtons.forEach(button => {
        // Remove old listeners
        button.replaceWith(button.cloneNode(true));
    });
    
    // Add new listeners
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const productId = parseInt(this.getAttribute('data-id'));
            addToCart(productId);
        });
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Check if product already in cart
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    // Save to localStorage
    localStorage.setItem('moonelleCart', JSON.stringify(cart));
    
    // Update UI
    updateCartCount();
    
    // Show feedback
    showNotification('Produit ajouté au panier!');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('moonelleCart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        localStorage.setItem('moonelleCart', JSON.stringify(cart));
        renderCart();
    }
}

function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

function openCart() {
    const cartModal = document.getElementById('cartModal');
    cartModal.classList.remove('hidden');
    renderCart();
}

function renderCart() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: var(--ocean); padding: 20px;">Votre panier est vide</p>';
        cartTotal.textContent = '0.00';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>${item.price.toFixed(2)} DT × ${item.quantity}</p>
            </div>
            <div class="cart-item-actions">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">✕</button>
            </div>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2);
}

function handleCheckout() {
    if (cart.length === 0) {
        alert('Votre panier est vide');
        return;
    }
    
    if (!currentUser) {
        alert('Veuillez vous connecter pour passer commande');
        document.getElementById('cartModal').classList.add('hidden');
        document.getElementById('loginModal').classList.remove('hidden');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    if (confirm(`Confirmer la commande?\n${itemCount} article(s)\nTotal: ${total.toFixed(2)} DT`)) {
        // Clear cart
        cart = [];
        localStorage.setItem('moonelleCart', JSON.stringify(cart));
        updateCartCount();
        
        // Close modal
        document.getElementById('cartModal').classList.add('hidden');
        
        // Show success
        alert('Commande confirmée! Merci pour votre achat.');
    }
}

function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get filter value
            const filter = this.getAttribute('data-filter');
            
            // Filter products
            const container = document.getElementById('allProducts');
            if (!container) return;
            
            let productsToShow = products;
            if (filter !== 'all') {
                productsToShow = products.filter(p => p.category === filter);
            }
            
            if (productsToShow.length === 0) {
                container.innerHTML = '<p style="text-align: center; padding: 40px; color: var(--ocean); grid-column: 1/-1;">Aucun produit dans cette catégorie</p>';
                return;
            }
            
            container.innerHTML = productsToShow.map(product => createProductCard(product)).join('');
            setupCartButtons();
        });
    });
}

function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            alert(`Merci ${name}! Votre message a été envoyé.\nNous vous répondrons à ${email} dans les plus brefs délais.`);
            
            // Reset form
            contactForm.reset();
        });
    }
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 5px 20px var(--shadow-hover);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    // Add to body
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add CSS animations for notification
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
