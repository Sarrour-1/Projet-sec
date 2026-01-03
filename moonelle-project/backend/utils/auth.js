/**
 * Authentication Utilities
 * Moonelle E-Commerce
 * 
 * Functions for handling authentication and session management
 */

const AuthUtils = {
    /**
     * Hash password (placeholder - in production use bcrypt)
     */
    hashPassword(password) {
        // In production: use bcrypt.hash(password, 10)
        // For now, returning plain password (NOT SECURE - DEMO ONLY)
        return password;
    },

    /**
     * Verify password (placeholder - in production use bcrypt)
     */
    verifyPassword(password, hash) {
        // In production: use bcrypt.compare(password, hash)
        // For now, simple comparison (NOT SECURE - DEMO ONLY)
        return password === hash;
    },

    /**
     * Generate session token
     */
    generateSessionToken() {
        return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    },

    /**
     * Create user session
     */
    createSession(user) {
        const session = {
            user_id: user.id,
            email: user.email,
            firstname: user.firstname,
            lastname: user.lastname,
            phone: user.phone,
            address: user.address,
            is_admin: user.email === 'admin@moonelle.tn',
            loginTime: new Date().toISOString(),
            token: this.generateSessionToken()
        };

        return session;
    },

    /**
     * Validate session
     */
    isSessionValid(session, maxAge = 3600000) {
        if (!session || !session.loginTime) {
            return false;
        }

        const loginTime = new Date(session.loginTime).getTime();
        const now = Date.now();
        const age = now - loginTime;

        return age < maxAge;
    },

    /**
     * Check if user is admin
     */
    isAdmin(user) {
        return user && user.email === 'admin@moonelle.tn';
    },

    /**
     * Sanitize user data (remove sensitive fields)
     */
    sanitizeUser(user) {
        const sanitized = { ...user };
        delete sanitized.password;
        return sanitized;
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AuthUtils;
}
