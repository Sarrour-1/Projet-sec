// Dashboard JavaScript - Admin Panel with CRUD Operations

// Load products from localStorage or use default
let products = [];

document.addEventListener('DOMContentLoaded', function() {
    // Load products from localStorage
    const storedProducts = localStorage.getItem('moonelle_products');
    if (storedProducts) {
        products = JSON.parse(storedProducts);
    } else {
        // If no products in localStorage, load from main script
        // This will be populated by script.js
        products = window.products || [];
    }
    
    // Check if user is admin
    checkAdminAccess();
    
    // Load dashboard data
    loadDashboardStats();
    loadProductsTable();
    loadUsersTable();
    loadOrdersTable();
});

// Check if user is admin
function checkAdminAccess() {
    const session = localStorage.getItem('moonelleSession');
    
    if (!session) {
        alert('Accès non autorisé. Veuillez vous connecter.');
        window.location.href = 'login.html';
        return;
    }
    
    const user = JSON.parse(session);
    
    // Check if user is admin (admin@moonelle.tn)
    if (user.email !== 'admin@moonelle.tn') {
        alert('Accès refusé. Cette page est réservée aux administrateurs.');
        window.location.href = 'home.html';
        return;
    }
    
    console.log('✅ Accès administrateur confirmé');
}

// Switch between dashboard tabs
function switchDashboardTab(tabName) {
    // Update buttons
    document.querySelectorAll('.dashboard-tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Update content
    document.querySelectorAll('.dashboard-tab-content').forEach(content => {
        content.classList.add('hidden');
    });
    document.getElementById(tabName + '-tab').classList.remove('hidden');
}

// Load Dashboard Statistics
function loadDashboardStats() {
    // Ensure we have products
    if (!products || products.length === 0) {
        products = window.products || [];
    }
    
    const users = JSON.parse(localStorage.getItem('moonelle_users_db') || '[]');
    const orders = JSON.parse(localStorage.getItem('moonelle_orders_db') || '[]');
    
    // Calculate total revenue
    const totalRevenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);
    
    document.getElementById('totalProducts').textContent = products.length;
    document.getElementById('totalUsers').textContent = users.length;
    document.getElementById('totalOrders').textContent = orders.length;
    document.getElementById('totalRevenue').textContent = totalRevenue.toFixed(2);
}

// ========== PRODUCTS CRUD ==========

// Load Products Table
function loadProductsTable() {
    // Ensure we have products
    if (!products || products.length === 0) {
        products = window.products || [];
    }
    
    const tbody = document.getElementById('productsTableBody');
    tbody.innerHTML = '';
    
    if (products.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 40px;">Aucun produit disponible</td></tr>';
        return;
    }
    
    products.forEach(product => {
        const row = createProductRow(product);
        tbody.appendChild(row);
    });
}

// Create Product Row
function createProductRow(product) {
    const row = document.createElement('tr');
    
    const categoryNames = {
        'cleansers': 'Nettoyants',
        'serums': 'Sérums',
        'moisturizers': 'Hydratants',
        'masks': 'Masques'
    };
    
    // Truncate description if too long
    const shortDescription = product.description.length > 50 
        ? product.description.substring(0, 50) + '...' 
        : product.description;
    
    row.innerHTML = `
        <td><strong>#${product.id}</strong></td>
        <td>
            <img src="${product.image}" 
                 alt="${product.name}" 
                 class="table-img"
                 onerror="this.src='https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=400&fit=crop'">
        </td>
        <td><strong>${product.name}</strong></td>
        <td><span class="badge badge-${product.category}">${categoryNames[product.category] || product.category}</span></td>
        <td><strong style="color: var(--primary);">${product.price.toFixed(2)} DT</strong></td>
        <td class="description-cell" title="${product.description}">${shortDescription}</td>
        <td class="actions-cell">
            <button class="btn-edit" onclick="editProduct(${product.id})" title="Modifier">✏️</button>
            <button class="btn-delete" onclick="deleteProduct(${product.id})" title="Supprimer">🗑️</button>
        </td>
    `;
    
    return row;
}

// Filter Products
function filterProducts() {
    const searchTerm = document.getElementById('searchProducts').value.toLowerCase();
    const category = document.getElementById('filterCategory').value;
    
    const rows = document.querySelectorAll('#productsTableBody tr');
    
    rows.forEach(row => {
        const name = row.cells[2].textContent.toLowerCase();
        const productCategory = row.cells[3].textContent;
        
        const matchesSearch = name.includes(searchTerm);
        const matchesCategory = category === '' || productCategory.includes(category);
        
        if (matchesSearch && matchesCategory) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

// Open Product Modal
function openProductModal(mode, productId = null) {
    const modal = document.getElementById('productModal');
    const form = document.getElementById('productForm');
    const title = document.getElementById('productModalTitle');
    
    form.reset();
    
    if (mode === 'create') {
        title.textContent = 'Ajouter un Produit';
        document.getElementById('product_id').value = '';
    } else if (mode === 'edit' && productId) {
        title.textContent = 'Modifier le Produit';
        const product = products.find(p => p.id === productId);
        
        if (product) {
            document.getElementById('product_id').value = product.id;
            document.getElementById('product_name').value = product.name;
            document.getElementById('product_category').value = product.category;
            document.getElementById('product_price').value = product.price;
            document.getElementById('product_description').value = product.description;
            document.getElementById('product_image').value = product.image;
        }
    }
    
    modal.classList.remove('hidden');
}

function closeProductModal() {
    document.getElementById('productModal').classList.add('hidden');
}

// Handle Product Form Submit
function handleProductSubmit(event) {
    event.preventDefault();
    
    const id = document.getElementById('product_id').value;
    const name = document.getElementById('product_name').value;
    const category = document.getElementById('product_category').value;
    const price = parseFloat(document.getElementById('product_price').value);
    const description = document.getElementById('product_description').value;
    const image = document.getElementById('product_image').value;
    
    // Ensure we're working with the global products array
    if (!window.products) {
        window.products = products;
    }
    
    if (id) {
        // Update existing product
        const index = products.findIndex(p => p.id === parseInt(id));
        if (index !== -1) {
            products[index] = {
                ...products[index],
                name,
                category,
                price,
                description,
                image
            };
            // Update global array too
            if (window.products) {
                window.products[index] = products[index];
            }
            showNotification('Produit modifié avec succès', 'success');
        }
    } else {
        // Create new product
        const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
        const newProduct = {
            id: newId,
            name,
            category,
            price,
            description,
            image
        };
        products.push(newProduct);
        // Add to global array too
        if (window.products) {
            window.products.push(newProduct);
        }
        showNotification('Produit ajouté avec succès', 'success');
    }
    
    // Save to localStorage
    localStorage.setItem('moonelle_products', JSON.stringify(products));
    
    loadProductsTable();
    loadDashboardStats();
    closeProductModal();
    
    return false;
}

// Edit Product
function editProduct(productId) {
    openProductModal('edit', productId);
}

// Delete Product
function deleteProduct(productId) {
    const product = products.find(p => p.id === productId);
    
    if (!product) return;
    
    if (confirm(`Êtes-vous sûr de vouloir supprimer "${product.name}" ?`)) {
        const index = products.findIndex(p => p.id === productId);
        if (index !== -1) {
            products.splice(index, 1);
            // Update global array too
            if (window.products) {
                const globalIndex = window.products.findIndex(p => p.id === productId);
                if (globalIndex !== -1) {
                    window.products.splice(globalIndex, 1);
                }
            }
            localStorage.setItem('moonelle_products', JSON.stringify(products));
            loadProductsTable();
            loadDashboardStats();
            showNotification('Produit supprimé avec succès', 'success');
        }
    }
}

// ========== USERS CRUD ==========

// Load Users Table
function loadUsersTable() {
    const users = JSON.parse(localStorage.getItem('moonelle_users_db') || '[]');
    const tbody = document.getElementById('usersTableBody');
    tbody.innerHTML = '';
    
    users.forEach(user => {
        const row = createUserRow(user);
        tbody.appendChild(row);
    });
}

// Create User Row
function createUserRow(user) {
    const row = document.createElement('tr');
    const date = new Date(user.created_at).toLocaleDateString('fr-FR');
    
    row.innerHTML = `
        <td>${user.id}</td>
        <td>${user.firstname}</td>
        <td>${user.lastname}</td>
        <td>${user.email}</td>
        <td>${user.phone}</td>
        <td class="description-cell">${user.address}</td>
        <td>${date}</td>
        <td class="actions-cell">
            <button class="btn-edit" onclick="editUser(${user.id})" title="Modifier">✏️</button>
            <button class="btn-delete" onclick="deleteUser(${user.id})" title="Supprimer">🗑️</button>
        </td>
    `;
    
    return row;
}

// Filter Users
function filterUsers() {
    const searchTerm = document.getElementById('searchUsers').value.toLowerCase();
    const rows = document.querySelectorAll('#usersTableBody tr');
    
    rows.forEach(row => {
        const firstname = row.cells[1].textContent.toLowerCase();
        const lastname = row.cells[2].textContent.toLowerCase();
        const email = row.cells[3].textContent.toLowerCase();
        
        const matches = firstname.includes(searchTerm) || 
                       lastname.includes(searchTerm) || 
                       email.includes(searchTerm);
        
        row.style.display = matches ? '' : 'none';
    });
}

// Open User Modal
function openUserModal(mode, userId = null) {
    const modal = document.getElementById('userModal');
    const form = document.getElementById('userForm');
    const title = document.getElementById('userModalTitle');
    const passwordGroup = document.getElementById('passwordGroup');
    const passwordInput = document.getElementById('user_password');
    
    form.reset();
    
    if (mode === 'create') {
        title.textContent = 'Ajouter un Utilisateur';
        document.getElementById('user_id').value = '';
        passwordInput.required = true;
        passwordGroup.style.display = 'block';
    } else if (mode === 'edit' && userId) {
        title.textContent = 'Modifier l\'Utilisateur';
        const users = JSON.parse(localStorage.getItem('moonelle_users_db') || '[]');
        const user = users.find(u => u.id === userId);
        
        if (user) {
            document.getElementById('user_id').value = user.id;
            document.getElementById('user_firstname').value = user.firstname;
            document.getElementById('user_lastname').value = user.lastname;
            document.getElementById('user_email').value = user.email;
            document.getElementById('user_phone').value = user.phone;
            document.getElementById('user_address').value = user.address;
            passwordInput.required = false;
            passwordGroup.style.display = 'none';
        }
    }
    
    modal.classList.remove('hidden');
}

function closeUserModal() {
    document.getElementById('userModal').classList.add('hidden');
}

// Handle User Form Submit
function handleUserSubmit(event) {
    event.preventDefault();
    
    const users = JSON.parse(localStorage.getItem('moonelle_users_db') || '[]');
    const id = document.getElementById('user_id').value;
    const firstname = document.getElementById('user_firstname').value;
    const lastname = document.getElementById('user_lastname').value;
    const email = document.getElementById('user_email').value;
    const phone = document.getElementById('user_phone').value;
    const address = document.getElementById('user_address').value;
    const password = document.getElementById('user_password').value;
    
    if (id) {
        // Update existing user
        const index = users.findIndex(u => u.id === parseInt(id));
        if (index !== -1) {
            users[index] = {
                ...users[index],
                firstname,
                lastname,
                email,
                phone,
                address
            };
            showNotification('Utilisateur modifié avec succès', 'success');
        }
    } else {
        // Check if email already exists
        if (users.some(u => u.email === email)) {
            showNotification('Cet email est déjà utilisé', 'error');
            return false;
        }
        
        // Create new user
        const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
        const newUser = {
            id: newId,
            firstname,
            lastname,
            email,
            phone,
            address,
            password,
            created_at: new Date().toISOString()
        };
        users.push(newUser);
        showNotification('Utilisateur ajouté avec succès', 'success');
    }
    
    localStorage.setItem('moonelle_users_db', JSON.stringify(users));
    
    loadUsersTable();
    loadDashboardStats();
    closeUserModal();
    
    return false;
}

// Edit User
function editUser(userId) {
    openUserModal('edit', userId);
}

// Delete User
function deleteUser(userId) {
    const users = JSON.parse(localStorage.getItem('moonelle_users_db') || '[]');
    const user = users.find(u => u.id === userId);
    
    if (!user) return;
    
    // Prevent deleting admin
    if (user.email === 'admin@moonelle.tn') {
        showNotification('Impossible de supprimer le compte administrateur', 'error');
        return;
    }
    
    if (confirm(`Êtes-vous sûr de vouloir supprimer l'utilisateur "${user.firstname} ${user.lastname}" ?`)) {
        const index = users.findIndex(u => u.id === userId);
        if (index !== -1) {
            users.splice(index, 1);
            localStorage.setItem('moonelle_users_db', JSON.stringify(users));
            loadUsersTable();
            loadDashboardStats();
            showNotification('Utilisateur supprimé avec succès', 'success');
        }
    }
}

// ========== ORDERS MANAGEMENT ==========

// Load Orders Table
function loadOrdersTable() {
    const orders = JSON.parse(localStorage.getItem('moonelle_orders_db') || '[]');
    const users = JSON.parse(localStorage.getItem('moonelle_users_db') || '[]');
    const tbody = document.getElementById('ordersTableBody');
    tbody.innerHTML = '';
    
    if (orders.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 40px;">Aucune commande pour le moment</td></tr>';
        return;
    }
    
    orders.forEach(order => {
        const user = users.find(u => u.id === order.user_id);
        const row = createOrderRow(order, user);
        tbody.appendChild(row);
    });
}

// Create Order Row
function createOrderRow(order, user) {
    const row = document.createElement('tr');
    const date = new Date(order.created_at).toLocaleDateString('fr-FR');
    const userName = user ? `${user.firstname} ${user.lastname}` : 'Utilisateur inconnu';
    
    const statusColors = {
        'pending': 'warning',
        'confirmed': 'info',
        'shipped': 'primary',
        'delivered': 'success',
        'cancelled': 'danger'
    };
    
    const statusLabels = {
        'pending': 'En attente',
        'confirmed': 'Confirmée',
        'shipped': 'Expédiée',
        'delivered': 'Livrée',
        'cancelled': 'Annulée'
    };
    
    row.innerHTML = `
        <td>${order.order_id}</td>
        <td>${userName}</td>
        <td><strong>${order.total.toFixed(2)} DT</strong></td>
        <td>${order.items.length} article(s)</td>
        <td><span class="badge badge-${statusColors[order.status]}">${statusLabels[order.status]}</span></td>
        <td>${date}</td>
        <td class="actions-cell">
            <button class="btn-view" onclick="viewOrderDetails(${order.order_id})" title="Voir détails">👁️</button>
            <button class="btn-delete" onclick="deleteOrder(${order.order_id})" title="Supprimer">🗑️</button>
        </td>
    `;
    
    return row;
}

// View Order Details
function viewOrderDetails(orderId) {
    const orders = JSON.parse(localStorage.getItem('moonelle_orders_db') || '[]');
    const order = orders.find(o => o.order_id === orderId);
    
    if (!order) return;
    
    const itemsList = order.items.map(item => 
        `• ${item.name} (${item.quantity}x) - ${(item.price * item.quantity).toFixed(2)} DT`
    ).join('\n');
    
    alert(`Détails de la commande #${order.order_id}\n\n${itemsList}\n\nTotal: ${order.total.toFixed(2)} DT`);
}

// Delete Order
function deleteOrder(orderId) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette commande ?')) {
        const orders = JSON.parse(localStorage.getItem('moonelle_orders_db') || '[]');
        const index = orders.findIndex(o => o.order_id === orderId);
        
        if (index !== -1) {
            orders.splice(index, 1);
            localStorage.setItem('moonelle_orders_db', JSON.stringify(orders));
            loadOrdersTable();
            loadDashboardStats();
            showNotification('Commande supprimée avec succès', 'success');
        }
    }
}

// Show Notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span class="notification-icon">${type === 'error' ? '⚠️' : type === 'success' ? '✅' : 'ℹ️'}</span>
        <span class="notification-message">${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}
