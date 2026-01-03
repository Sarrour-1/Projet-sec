/**
 * Database Configuration
 * Moonelle E-Commerce
 * 
 * This file contains the database configuration for the application.
 * Currently using localStorage as a simulated database.
 * In production, replace with actual MySQL/PostgreSQL connection.
 */

const DB_CONFIG = {
    // LocalStorage Configuration (Current Implementation)
    storage: {
        users_table: 'moonelle_users_db',
        products_table: 'moonelle_products',
        orders_table: 'moonelle_orders_db',
        cart_table: 'moonelleCart',
        session_table: 'moonelleSession',
        activities_table: 'moonelle_activities'
    },

    // MySQL Configuration (For Production)
    mysql: {
        host: 'localhost',
        user: 'root',
        password: '',
        database: 'moonelle_db',
        port: 3306,
        charset: 'utf8mb4'
    },

    // Application Settings
    settings: {
        session_timeout: 3600000, // 1 hour in milliseconds
        password_min_length: 6,
        max_login_attempts: 5,
        items_per_page: 10
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DB_CONFIG;
}
