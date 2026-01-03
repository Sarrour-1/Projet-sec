/**
 * Product Model
 * Moonelle E-Commerce
 * 
 * Defines the Product data structure and validation rules
 */

class Product {
    constructor(data) {
        this.id = data.id || null;
        this.name = data.name;
        this.category = data.category;
        this.price = parseFloat(data.price);
        this.description = data.description;
        this.image = data.image;
        this.image2 = data.image2 || null;
        this.image3 = data.image3 || null;
        this.image4 = data.image4 || null;
        this.stock_quantity = data.stock_quantity || 100;
        this.is_active = data.is_active !== false;
        this.created_at = data.created_at || new Date().toISOString();
        this.updated_at = data.updated_at || new Date().toISOString();
    }

    // Valid categories
    static CATEGORIES = ['cleansers', 'serums', 'moisturizers', 'masks'];

    // Validation methods
    validate() {
        const errors = [];

        if (!this.name || this.name.trim().length < 3) {
            errors.push('Le nom du produit doit contenir au moins 3 caractères');
        }

        if (!Product.CATEGORIES.includes(this.category)) {
            errors.push('Catégorie invalide');
        }

        if (!this.price || this.price <= 0) {
            errors.push('Le prix doit être supérieur à 0');
        }

        if (!this.description || this.description.trim().length < 10) {
            errors.push('La description doit contenir au moins 10 caractères');
        }

        if (!this.image || !this.isValidURL(this.image)) {
            errors.push('URL d\'image invalide');
        }

        return {
            isValid: errors.length === 0,
            errors: errors
        };
    }

    isValidURL(url) {
        try {
            new URL(url);
            return true;
        } catch {
            return false;
        }
    }

    // Convert to JSON for storage
    toJSON() {
        return {
            id: this.id,
            name: this.name,
            category: this.category,
            price: this.price,
            description: this.description,
            image: this.image,
            image2: this.image2,
            image3: this.image3,
            image4: this.image4,
            stock_quantity: this.stock_quantity,
            is_active: this.is_active,
            created_at: this.created_at,
            updated_at: this.updated_at
        };
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Product;
}
