/**
 * Validation Utilities
 * Moonelle E-Commerce
 * 
 * Common validation functions used across the application
 */

const ValidationUtils = {
    /**
     * Validate email format
     */
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },

    /**
     * Validate phone number (Tunisian format)
     */
    isValidTunisianPhone(phone) {
        // Accepts formats: +216 XX XXX XXX or XX XXX XXX
        const phoneRegex = /^(\+216)?[\s]?[0-9]{2}[\s]?[0-9]{3}[\s]?[0-9]{3}$/;
        return phoneRegex.test(phone);
    },

    /**
     * Validate password strength
     */
    isStrongPassword(password) {
        // Minimum 6 characters
        if (password.length < 6) {
            return {
                isValid: false,
                message: 'Le mot de passe doit contenir au moins 6 caractères'
            };
        }

        return {
            isValid: true,
            message: 'Mot de passe valide'
        };
    },

    /**
     * Validate URL format
     */
    isValidURL(url) {
        try {
            new URL(url);
            return true;
        } catch {
            return false;
        }
    },

    /**
     * Validate price
     */
    isValidPrice(price) {
        const numPrice = parseFloat(price);
        return !isNaN(numPrice) && numPrice > 0;
    },

    /**
     * Sanitize string (remove HTML tags)
     */
    sanitizeString(str) {
        if (typeof str !== 'string') return '';
        return str.replace(/<[^>]*>/g, '').trim();
    },

    /**
     * Validate required fields
     */
    validateRequired(fields, data) {
        const errors = [];
        
        fields.forEach(field => {
            if (!data[field] || data[field].toString().trim() === '') {
                errors.push(`Le champ ${field} est requis`);
            }
        });

        return {
            isValid: errors.length === 0,
            errors: errors
        };
    },

    /**
     * Validate string length
     */
    isValidLength(str, min, max) {
        const length = str ? str.trim().length : 0;
        return length >= min && length <= max;
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ValidationUtils;
}
