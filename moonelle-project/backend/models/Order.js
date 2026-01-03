/**
 * Order Model
 * Moonelle E-Commerce
 * 
 * Defines the Order data structure and validation rules
 */

class Order {
    constructor(data) {
        this.order_id = data.order_id || null;
        this.user_id = data.user_id;
        this.items = data.items || [];
        this.total = parseFloat(data.total);
        this.status = data.status || 'pending';
        this.shipping_address = data.shipping_address;
        this.created_at = data.created_at || new Date().toISOString();
        this.updated_at = data.updated_at || new Date().toISOString();
    }

    // Valid order statuses
    static STATUSES = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];

    // Validation methods
    validate() {
        const errors = [];

        if (!this.user_id) {
            errors.push('ID utilisateur requis');
        }

        if (!this.items || this.items.length === 0) {
            errors.push('La commande doit contenir au moins un article');
        }

        if (!this.total || this.total <= 0) {
            errors.push('Le montant total doit être supérieur à 0');
        }

        if (!Order.STATUSES.includes(this.status)) {
            errors.push('Statut de commande invalide');
        }

        if (!this.shipping_address || this.shipping_address.trim().length < 10) {
            errors.push('Adresse de livraison invalide');
        }

        return {
            isValid: errors.length === 0,
            errors: errors
        };
    }

    // Calculate total from items
    calculateTotal() {
        return this.items.reduce((sum, item) => {
            return sum + (item.price * item.quantity);
        }, 0);
    }

    // Convert to JSON for storage
    toJSON() {
        return {
            order_id: this.order_id,
            user_id: this.user_id,
            items: this.items,
            total: this.total,
            status: this.status,
            shipping_address: this.shipping_address,
            created_at: this.created_at,
            updated_at: this.updated_at
        };
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Order;
}
