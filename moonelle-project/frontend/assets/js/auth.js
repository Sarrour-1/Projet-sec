// Authentication JavaScript for Moonelle
// Pure frontend implementation with localStorage (no PHP required)

// Initialize database on first load
function initializeDatabase() {
    // Check if database exists
    if (!localStorage.getItem('moonelle_users_db')) {
        const defaultUsers = [
            {
                id: 1,
                firstname: 'Admin',
                lastname: 'Moonelle',
                email: 'admin@moonelle.tn',
                phone: '+216 20 123 456',
                address: 'Avenue Habib Bourguiba, Tunis, Tunisie',
                password: 'admin123', // In real app, would be hashed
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
        console.log('✅ Base de données initialisée avec', defaultUsers.length, 'utilisateurs');
    }
    
    // Initialize orders database
    if (!localStorage.getItem('moonelle_orders_db')) {
        localStorage.setItem('moonelle_orders_db', JSON.stringify([]));
    }
}

// Switch between login and signup forms
function switchToSignup() {
    document.getElementById('loginForm').classList.add('hidden');
    document.getElementById('signupForm').classList.remove('hidden');
}

function switchToLogin() {
    document.getElementById('signupForm').classList.add('hidden');
    document.getElementById('loginForm').classList.remove('hidden');
}

// Handle Login Form Submission
function handleLoginSubmit(event) {
    event.preventDefault();
    
    const email = document.getElementById('login_email').value;
    const password = document.getElementById('login_password').value;
    
    // Show loading
    showLoading('Vérification des identifiants...');
    
    // Simulate server delay for realism
    setTimeout(() => {
        authenticateUser(email, password);
    }, 800);
    
    return false;
}

// Handle Signup Form Submission
function handleSignupSubmit(event) {
    event.preventDefault();
    
    const firstname = document.getElementById('signup_firstname').value;
    const lastname = document.getElementById('signup_lastname').value;
    const email = document.getElementById('signup_email').value;
    const phone = document.getElementById('signup_phone').value;
    const address = document.getElementById('signup_address').value;
    const password = document.getElementById('signup_password').value;
    const confirmPassword = document.getElementById('signup_confirm_password').value;
    
    // Validate passwords match
    if (password !== confirmPassword) {
        showError('Les mots de passe ne correspondent pas');
        return false;
    }
    
    // Validate password strength
    if (password.length < 6) {
        showError('Le mot de passe doit contenir au moins 6 caractères');
        return false;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showError('Format d\'email invalide');
        return false;
    }
    
    // Show loading
    showLoading('Création de votre compte...');
    
    // Simulate server delay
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

// Authenticate user with localStorage database
function authenticateUser(email, password) {
    try {
        // === SECURITY: Check blocked users ===
        const blockedUsers = JSON.parse(localStorage.getItem('blocked_users') || '[]');
        if (blockedUsers.includes(email.toLowerCase())) {
            hideLoading();
            showError('❌ Votre compte a été bloqué pour activité suspecte. Contactez l\'administrateur.');
            console.warn('🚫 Tentative de connexion avec compte bloqué:', email);
            return;
        }
        // === END SECURITY CHECK ===
        
        const usersDB = JSON.parse(localStorage.getItem('moonelle_users_db') || '[]');
        
        // Find user by email and password
        const user = usersDB.find(u => 
            u.email.toLowerCase() === email.toLowerCase() && 
            u.password === password
        );
        
        if (user) {
            // Create session
            const session = {
                user_id: user.id,
                email: user.email,
                firstname: user.firstname,
                lastname: user.lastname,
                phone: user.phone,
                address: user.address,
                loginTime: new Date().toISOString()
            };
            
            // Store session
            localStorage.setItem('moonelleSession', JSON.stringify(session));
            
            hideLoading();
            showSuccess(`Bienvenue ${user.firstname} ! Connexion réussie`);
            
            // Log activity
            logActivity('login', user.id);
            
            // Redirect to home page
            setTimeout(() => {
                window.location.href = 'home.html';
            }, 1200);
        } else {
            hideLoading();
            showError('Email ou mot de passe incorrect');
        }
    } catch (error) {
        hideLoading();
        showError('Erreur lors de la connexion. Veuillez réessayer.');
        console.error('Login error:', error);
    }
}

// Register new user
function registerUser(userData) {
    try {
        const usersDB = JSON.parse(localStorage.getItem('moonelle_users_db') || '[]');
        
        // Check if email already exists
        if (usersDB.some(u => u.email.toLowerCase() === userData.email.toLowerCase())) {
            hideLoading();
            showError('Cet email est déjà utilisé. Veuillez en choisir un autre.');
            return;
        }
        
        // Create new user
        const newUser = {
            id: usersDB.length > 0 ? Math.max(...usersDB.map(u => u.id)) + 1 : 1,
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
        localStorage.setItem('moonelle_users_db', JSON.stringify(usersDB));
        
        hideLoading();
        showSuccess('Compte créé avec succès ! Vous pouvez maintenant vous connecter.');
        
        // Log activity
        logActivity('signup', newUser.id);
        
        // Switch to login form and pre-fill email
        setTimeout(() => {
            switchToLogin();
            document.getElementById('login_email').value = userData.email;
            document.getElementById('login_email').focus();
        }, 1500);
        
    } catch (error) {
        hideLoading();
        showError('Erreur lors de la création du compte. Veuillez réessayer.');
        console.error('Signup error:', error);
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

function showError(message) {
    showNotification(message, 'error');
}

function showSuccess(message) {
    showNotification(message, 'success');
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
    }, 4000);
}

// Check authentication on page load
document.addEventListener('DOMContentLoaded', function() {
    // Initialize database
    initializeDatabase();
    
    // Show database stats in console for debugging
    const users = JSON.parse(localStorage.getItem('moonelle_users_db') || '[]');
    console.log('📊 Statistiques de la base de données:');
    console.log('   - Nombre d\'utilisateurs:', users.length);
    console.log('   - Comptes disponibles:', users.map(u => u.email).join(', '));
});

// Add notification styles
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
