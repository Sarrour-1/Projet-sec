// Signup JavaScript for Moonelle
// Handles user registration and saves to localStorage database

// Initialize database on page load
function initializeDatabase() {
    if (!localStorage.getItem('moonelle_users_db')) {
        const defaultUsers = [
            {
                id: 1,
                firstname: 'Admin',
                lastname: 'Moonelle',
                email: 'admin@moonelle.tn',
                phone: '+216 20 123 456',
                address: 'Avenue Habib Bourguiba, Tunis, Tunisie',
                password: 'admin123',
                created_at: new Date().toISOString()
            },
            {
                id: 2,
                firstname: 'Sarah',
                lastname: 'Ben Ahmed',
                email: 'sarah@moonelle.tn',
                phone: '+216 22 345 678',
                address: 'Rue de la République, Sfax, Tunisie',
                password: 'test123',
                created_at: new Date().toISOString()
            },
            {
                id: 3,
                firstname: 'Mohamed',
                lastname: 'Trabelsi',
                email: 'mohamed@moonelle.tn',
                phone: '+216 25 987 654',
                address: 'Avenue de la Liberté, Sousse, Tunisie',
                password: 'demo123',
                created_at: new Date().toISOString()
            }
        ];
        
        localStorage.setItem('moonelle_users_db', JSON.stringify(defaultUsers));
        console.log('✅ Base de données initialisée');
    }
}

// Handle Signup Form Submission
function handleSignup(event) {
    event.preventDefault();
    
    // Get form data
    const firstname = document.getElementById('firstname').value.trim();
    const lastname = document.getElementById('lastname').value.trim();
    const email = document.getElementById('email').value.trim().toLowerCase();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm_password').value;
    
    // Validation
    if (!firstname || !lastname || !email || !phone || !address || !password) {
        showNotification('Veuillez remplir tous les champs obligatoires', 'error');
        return false;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Format d\'email invalide', 'error');
        return false;
    }
    
    // Validate passwords match
    if (password !== confirmPassword) {
        showNotification('Les mots de passe ne correspondent pas', 'error');
        return false;
    }
    
    // Validate password strength
    if (password.length < 6) {
        showNotification('Le mot de passe doit contenir au moins 6 caractères', 'error');
        return false;
    }
    
    // Show loading
    showLoading('Création de votre compte...');
    
    // Simulate processing delay for realism
    setTimeout(() => {
        registerUser({
            firstname,
            lastname,
            email,
            phone,
            address,
            password
        });
    }, 1000);
    
    return false;
}

// Register new user in database
function registerUser(userData) {
    try {
        // Get existing users from database
        const usersDB = JSON.parse(localStorage.getItem('moonelle_users_db') || '[]');
        
        console.log('📊 Utilisateurs existants:', usersDB.length);
        
        // Check if email already exists
        const emailExists = usersDB.some(u => u.email.toLowerCase() === userData.email.toLowerCase());
        
        if (emailExists) {
            hideLoading();
            showNotification('Cet email est déjà utilisé. Veuillez en choisir un autre.', 'error');
            return;
        }
        
        // Generate new user ID
        const newId = usersDB.length > 0 ? Math.max(...usersDB.map(u => u.id)) + 1 : 1;
        
        // Create new user object
        const newUser = {
            id: newId,
            firstname: userData.firstname,
            lastname: userData.lastname,
            email: userData.email,
            phone: userData.phone,
            address: userData.address,
            password: userData.password, // In real app, would be hashed
            created_at: new Date().toISOString()
        };
        
        // Add to database
        usersDB.push(newUser);
        
        // Save to localStorage
        localStorage.setItem('moonelle_users_db', JSON.stringify(usersDB));
        
        console.log('✅ Nouvel utilisateur créé:', newUser);
        console.log('📊 Total utilisateurs:', usersDB.length);
        
        // Log activity
        logActivity('signup', newUser.id);
        
        hideLoading();
        
        // Show success message with user info
        showNotification(
            `Compte créé avec succès pour ${userData.firstname} ${userData.lastname}! Redirection vers la page de connexion...`, 
            'success'
        );
        
        // Redirect to login page after 2 seconds
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
        
    } catch (error) {
        hideLoading();
        console.error('❌ Erreur lors de la création du compte:', error);
        showNotification('Erreur lors de la création du compte. Veuillez réessayer.', 'error');
    }
}

// Log user activity
function logActivity(action, userId) {
    try {
        const activities = JSON.parse(localStorage.getItem('moonelle_activities') || '[]');
        activities.push({
            action: action,
            user_id: userId,
            timestamp: new Date().toISOString()
        });
        localStorage.setItem('moonelle_activities', JSON.stringify(activities));
    } catch (error) {
        console.error('Error logging activity:', error);
    }
}

// UI Helper Functions
function showLoading(message) {
    // Remove existing overlay if any
    hideLoading();
    
    const overlay = document.createElement('div');
    overlay.id = 'loadingOverlay';
    overlay.innerHTML = `
        <div class="loading-spinner">
            <div class="spinner"></div>
            <p>${message}</p>
        </div>
    `;
    document.body.appendChild(overlay);
}

function hideLoading() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.remove();
    }
}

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
    }, 5000);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    console.log('📝 Page d\'inscription chargée');
    
    // Initialize database
    initializeDatabase();
    
    // Check database stats
    const users = JSON.parse(localStorage.getItem('moonelle_users_db') || '[]');
    console.log('📊 Utilisateurs dans la base:', users.length);
});

// Add notification styles (if not already in CSS)
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 10000;
        transform: translateX(400px);
        opacity: 0;
        transition: all 0.3s ease;
        max-width: 400px;
    }
    
    .notification.show {
        transform: translateX(0);
        opacity: 1;
    }
    
    .notification-error {
        border-left: 4px solid #e74c3c;
    }
    
    .notification-success {
        border-left: 4px solid #27ae60;
    }
    
    .notification-info {
        border-left: 4px solid var(--primary);
    }
    
    .notification-icon {
        font-size: 1.5rem;
        flex-shrink: 0;
    }
    
    .notification-message {
        color: var(--text-dark);
        font-weight: 500;
        line-height: 1.4;
    }
    
    #loadingOverlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(13, 31, 45, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        backdrop-filter: blur(5px);
    }
    
    .loading-spinner {
        text-align: center;
        color: white;
    }
    
    .spinner {
        width: 50px;
        height: 50px;
        border: 4px solid rgba(255,255,255,0.3);
        border-top-color: var(--accent-light);
        border-radius: 50%;
        animation: spin 1s linear infinite;
        margin: 0 auto 20px;
    }
    
    @keyframes spin {
        to { transform: rotate(360deg); }
    }
    
    .loading-spinner p {
        font-size: 1.1rem;
        font-weight: 500;
    }
`;
document.head.appendChild(notificationStyles);
