/**
 * Product Detail Page - Moonelle
 * Gère l'affichage des détails produit, quantité, et ajout au panier
 */

// Données des produits
const productsData = {
    1: {
        id: 1,
        name: "Sérum Éclat Lunaire",
        category: "Sérums",
        price: 89.90,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500",
        rating: 4.8,
        reviews: 124,
        description: "Un sérum révolutionnaire qui capte l'éclat de la lune pour illuminer votre peau. Formulé avec des extraits botaniques rares, ce sérum pénètre profondément pour revitaliser et rajeunir votre teint.",
        benefits: [
            "Illumine et unifie le teint",
            "Réduit visiblement les taches pigmentaires",
            "Hydratation intense pendant 24h",
            "Texture légère et absorption rapide",
            "Convient à tous les types de peau"
        ],
        ingredients: ["Vitamine C", "Acide Hyaluronique", "Niacinamide", "Extrait de Lune"],
        stock: 15,
        relatedProducts: [2, 3, 4]
    },
    2: {
        id: 2,
        name: "Crème Hydratante Céleste",
        category: "Hydratants",
        price: 75.00,
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500",
        rating: 4.9,
        reviews: 256,
        description: "Une crème onctueuse inspirée des mystères célestes. Sa formule riche en actifs naturels nourrit intensément votre peau tout en la protégeant des agressions extérieures.",
        benefits: [
            "Hydratation profonde et durable",
            "Renforce la barrière cutanée",
            "Effet apaisant immédiat",
            "Anti-âge et raffermissant",
            "Parfum délicat et naturel"
        ],
        ingredients: ["Beurre de Karité", "Huile d'Argan", "Aloe Vera", "Vitamine E"],
        stock: 23,
        relatedProducts: [1, 5, 3]
    },
    3: {
        id: 3,
        name: "Masque Lunaire Purifiant",
        category: "Masques",
        price: 65.00,
        image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=500",
        rating: 4.7,
        reviews: 89,
        description: "Un masque d'argile enrichi aux minéraux lunaires pour une peau purifiée et éclatante. Élimine les impuretés tout en respectant l'équilibre naturel de votre peau.",
        benefits: [
            "Purifie en profondeur",
            "Resserre les pores visiblement",
            "Élimine l'excès de sébum",
            "Effet matifiant longue durée",
            "Teint frais et lumineux"
        ],
        ingredients: ["Argile Blanche", "Charbon Actif", "Extrait de Thé Vert", "Menthe"],
        stock: 12,
        relatedProducts: [1, 2, 4]
    },
    4: {
        id: 4,
        name: "Nettoyant Doux Nocturne",
        category: "Nettoyants",
        price: 45.00,
        image: "https://images.unsplash.com/photo-1571875257727-256c39da42af?w=500",
        rating: 4.6,
        reviews: 167,
        description: "Un gel nettoyant doux qui élimine efficacement le maquillage et les impuretés sans assécher. Parfait pour le rituel du soir.",
        benefits: [
            "Nettoyage en douceur",
            "Démaquille efficacement",
            "N'assèche pas la peau",
            "Sensation de fraîcheur",
            "Formule sans sulfates"
        ],
        ingredients: ["Eau de Rose", "Glycérine", "Camomille", "Aloès"],
        stock: 34,
        relatedProducts: [1, 2, 3]
    },
    5: {
        id: 5,
        name: "Huile Précieuse Stellaire",
        category: "Sérums",
        price: 95.00,
        image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=500",
        rating: 4.9,
        reviews: 198,
        description: "Une huile précieuse aux propriétés régénérantes exceptionnelles. Nourrit intensément et sublime votre peau d'un voile satiné.",
        benefits: [
            "Régénération cellulaire",
            "Nutrition intense",
            "Éclat immédiat",
            "Anti-âge puissant",
            "Texture soyeuse non grasse"
        ],
        ingredients: ["Huile d'Argan", "Huile de Jojoba", "Vitamine E", "Or 24K"],
        stock: 8,
        relatedProducts: [1, 2, 3]
    }
};

let currentProduct = null;
let currentQuantity = 1;

document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    
    if (productId && productsData[productId]) {
        currentProduct = productsData[productId];
        displayProductDetails(currentProduct);
        displayRelatedProducts(currentProduct.relatedProducts);
    } else {
        window.location.href = 'products.html';
    }
    
    initializeQuantitySelector();
    initializeAddToCart();
});

function displayProductDetails(product) {
    document.getElementById('productImage').src = product.image;
    document.getElementById('productImage').alt = product.name;
    document.getElementById('productCategory').textContent = product.category;
    document.getElementById('productTitle').textContent = product.name;
    document.getElementById('productPrice').textContent = `${product.price.toFixed(2)} DT`;
    document.getElementById('productRating').textContent = `(${product.rating}/5 - ${product.reviews} avis)`;
    document.getElementById('productDescription').textContent = product.description;
    
    const benefitsList = document.getElementById('productBenefits');
    benefitsList.innerHTML = product.benefits.map(b => `<li>${b}</li>`).join('');
    
    const ingredientsContainer = document.getElementById('productIngredients');
    ingredientsContainer.innerHTML = product.ingredients.map(i => `<span class="ingredient-tag">${i}</span>`).join('');
    
    const stockInfo = document.getElementById('stockInfo');
    if (product.stock > 10) {
        stockInfo.textContent = 'En stock';
        stockInfo.className = 'stock-info in-stock';
    } else if (product.stock > 0) {
        stockInfo.textContent = `Plus que ${product.stock} en stock`;
        stockInfo.className = 'stock-info low-stock';
    } else {
        stockInfo.textContent = 'Rupture de stock';
        stockInfo.className = 'stock-info out-of-stock';
        document.getElementById('addToCartBtn').disabled = true;
    }
}

function initializeQuantitySelector() {
    const decreaseBtn = document.getElementById('decreaseQty');
    const increaseBtn = document.getElementById('increaseQty');
    const quantityInput = document.getElementById('quantity');
    
    decreaseBtn.addEventListener('click', () => {
        if (currentQuantity > 1) {
            currentQuantity--;
            quantityInput.value = currentQuantity;
        }
    });
    
    increaseBtn.addEventListener('click', () => {
        const maxQty = Math.min(10, currentProduct.stock);
        if (currentQuantity < maxQty) {
            currentQuantity++;
            quantityInput.value = currentQuantity;
        }
    });
}

function initializeAddToCart() {
    const addToCartBtn = document.getElementById('addToCartBtn');
    addToCartBtn.addEventListener('click', () => {
        addToCart(currentProduct, currentQuantity);
    });
}

function addToCart(product, quantity) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showSuccessMessage();
    
    console.log('✅ Ajouté au panier:', product.name, 'x', quantity);
}

function showSuccessMessage() {
    const message = document.getElementById('addToCartMessage');
    message.classList.remove('hidden');
    
    setTimeout(() => {
        message.style.opacity = '1';
    }, 10);
    
    setTimeout(() => {
        message.style.opacity = '0';
        setTimeout(() => {
            message.classList.add('hidden');
        }, 300);
    }, 3000);
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.textContent = totalItems;
    }
}

function displayRelatedProducts(relatedIds) {
    const container = document.getElementById('relatedProducts');
    
    const relatedHTML = relatedIds.map(id => {
        const product = productsData[id];
        if (!product) return '';
        
        return `
            <div class="product-card" onclick="window.location.href='product-detail.html?id=${product.id}'">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-category">${product.category}</p>
                    <div class="product-footer">
                        <span class="product-price">${product.price.toFixed(2)} DT</span>
                        <button class="add-to-cart-btn-small" onclick="event.stopPropagation(); quickAddToCart(${product.id})">🛒</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    container.innerHTML = relatedHTML;
}

function quickAddToCart(productId) {
    const product = productsData[productId];
    if (product) {
        addToCart(product, 1);
    }
}

updateCartCount();
