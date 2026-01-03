/**
 * User Model
 * Moonelle E-Commerce
 * 
 * Defines the User data structure and validation rules
 */

class User {
    constructor(data) {
        this.id = data.id || null;
        this.firstname = data.firstname;
        this.lastname = data.lastname;
        this.email = data.email.toLowerCase();
        this.phone = data.phone;
        this.address = data.address;
        this.password = data.password; // In production: hash with bcrypt
        this.created_at = data.created_at || new Date().toISOString();
        this.updated_at = data.updated_at || new Date().toISOString();
        this.is_admin = data.is_admin || false;
    }

    // Validation methods
    validate() {
        const errors = [];

        if (!this.firstname || this.firstname.trim().length < 2) {
            errors.push('Le prénom doit contenir au moins 2 caractères');
        }

        if (!this.lastname || this.lastname.trim().length < 2) {
            errors.push('Le nom doit contenir au moins 2 caractères');
        }

        if (!this.email || !this.isValidEmail(this.email)) {
            errors.push('Email invalide');
        }

        if (!this.phone || this.phone.trim().length < 8) {
            errors.push('Numéro de téléphone invalide');
        }

        if (!this.address || this.address.trim().length < 10) {
            errors.push('Adresse trop courte');
        }

        if (!this.password || this.password.length < 6) {
            errors.push('Le mot de passe doit contenir au moins 6 caractères');
        }

        return {
            isValid: errors.length === 0,
            errors: errors
        };
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Convert to JSON for storage
    toJSON() {
        return {
            id: this.id,
            firstname: this.firstname,
            lastname: this.lastname,
            email: this.email,
            phone: this.phone,
            address: this.address,
            password: this.password,
            created_at: this.created_at,
            updated_at: this.updated_at,
            is_admin: this.is_admin
        };
    }

    // Get user without password (for display)
    toSafeJSON() {
        const data = this.toJSON();
        delete data.password;
        return data;
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = User;
}
