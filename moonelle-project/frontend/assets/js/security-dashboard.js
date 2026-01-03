/**
 * Security Dashboard JavaScript
 * Moonelle E-Commerce - Admin Security Monitoring
 */

document.addEventListener('DOMContentLoaded', function() {
    // Check admin access
    checkAdminSecurity();
    
    // Load alerts
    loadAlerts();
    
    // Auto-refresh every 10 seconds
    setInterval(loadAlerts, 10000);
});

function checkAdminSecurity() {
    const session = localStorage.getItem('moonelleSession');
    
    if (!session) {
        window.location.href = 'login.html';
        return;
    }
    
    const user = JSON.parse(session);
    
    if (user.email !== 'admin@moonelle.tn') {
        alert('Accès refusé. Cette page est réservée aux administrateurs.');
        window.location.href = 'home.html';
        return;
    }
    
    // Update user profile
    const userProfile = document.getElementById('userProfile');
    if (userProfile) {
        userProfile.textContent = '👤 ' + user.firstname;
        userProfile.onclick = function(e) {
            e.preventDefault();
            if (confirm('Voulez-vous vous déconnecter?')) {
                localStorage.removeItem('moonelleSession');
                window.location.href = 'login.html';
            }
        };
    }
}

function loadAlerts() {
    const alerts = JSON.parse(localStorage.getItem('admin_alerts') || '[]');
    
    // Sort by timestamp (most recent first)
    alerts.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    // Update statistics
    updateStatistics(alerts);
    
    // Display alerts
    displayAlerts(alerts);
}

function updateStatistics(alerts) {
    const stats = {
        critical: 0,
        high: 0,
        medium: 0,
        low: 0
    };
    
    alerts.forEach(alert => {
        if (!alert.resolved) {
            stats[alert.level]++;
        }
    });
    
    document.getElementById('criticalCount').textContent = stats.critical || 0;
    document.getElementById('highCount').textContent = stats.high || 0;
    document.getElementById('mediumCount').textContent = stats.medium || 0;
    document.getElementById('lowCount').textContent = stats.low || 0;
}

function displayAlerts(alerts, filter = 'all') {
    const container = document.getElementById('alertsList');
    
    // Filter alerts
    let filteredAlerts = alerts;
    
    if (filter === 'unresolved') {
        filteredAlerts = alerts.filter(a => !a.resolved);
    } else if (filter !== 'all') {
        filteredAlerts = alerts.filter(a => a.level === filter);
    }
    
    // Check if empty
    if (filteredAlerts.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">✅</div>
                <h3>Aucune alerte à afficher</h3>
                <p>Tout est sécurisé !</p>
            </div>
        `;
        return;
    }
    
    // Build HTML
    container.innerHTML = filteredAlerts.map(alert => createAlertHTML(alert)).join('');
}

function createAlertHTML(alert) {
    const date = new Date(alert.timestamp);
    const timeString = date.toLocaleString('fr-FR');
    
    const levelIcons = {
        critical: '🔴',
        high: '🟠',
        medium: '🟡',
        low: '🔵'
    };
    
    const levelLabels = {
        critical: 'CRITIQUE',
        high: 'HAUTE',
        medium: 'MOYENNE',
        low: 'BASSE'
    };
    
    const user = alert.userSession.email || 'Utilisateur inconnu';
    const page = alert.page || 'N/A';
    const score = alert.suspicionScore || 0;
    
    return `
        <div class="alert-item ${alert.level}" data-alert-id="${alert.id}" data-level="${alert.level}">
            <div class="alert-header">
                <span class="alert-level ${alert.level}">
                    ${levelIcons[alert.level]} ${levelLabels[alert.level]}
                </span>
                <span style="color: var(--ocean); font-size: 0.9rem;">
                    ${timeString}
                </span>
            </div>
            
            <div class="alert-message">
                <strong>${alert.message}</strong>
            </div>
            
            <div class="alert-details">
                <div>
                    <strong>👤 Utilisateur:</strong><br>
                    ${user}
                </div>
                <div>
                    <strong>📄 Page:</strong><br>
                    ${page}
                </div>
                <div>
                    <strong>📊 Score de Suspicion:</strong><br>
                    ${score}/100
                </div>
                <div>
                    <strong>🔍 Statut:</strong><br>
                    ${alert.resolved ? '✅ Résolu' : '⚠️ Non résolu'}
                </div>
            </div>
            
            ${createMetricsHTML(alert.metrics)}
            
            ${createFingerprintHTML(alert.fingerprint)}
            
            <div class="alert-actions">
                ${!alert.resolved ? `
                    <button class="btn-resolve" onclick="resolveAlert(${alert.id})">
                        ✅ Résoudre
                    </button>
                    <button class="btn-block" onclick="blockUserFromAlert('${user}', ${alert.id})">
                        🚫 Bloquer Utilisateur
                    </button>
                ` : ''}
                <button class="btn-details" onclick="showAlertDetails(${alert.id})">
                    📋 Détails Complets
                </button>
            </div>
        </div>
    `;
}

function createMetricsHTML(metrics) {
    if (!metrics) return '';
    
    return `
        <div style="margin-top: 15px; padding: 15px; background: white; border-radius: 10px;">
            <strong>📈 Métriques Comportementales:</strong>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; margin-top: 10px; font-size: 0.9rem;">
                <div>🖱️ Mouvements souris: ${metrics.mouseMovements || 0}</div>
                <div>👆 Clics: ${metrics.clicks || 0}</div>
                <div>📜 Scrolls: ${metrics.scrolls || 0}</div>
                <div>⌨️ Frappes clavier: ${metrics.keypresses || 0}</div>
                <div>⏱️ Temps sur page: ${metrics.timeOnPage || 'N/A'}</div>
                <div>📝 Temps formulaire: ${metrics.formFillTime || 0}ms</div>
                <div>📡 Requêtes: ${metrics.requestCount || 0}</div>
            </div>
        </div>
    `;
}

function createFingerprintHTML(fingerprint) {
    if (!fingerprint) return '';
    
    return `
        <div style="margin-top: 15px; padding: 15px; background: white; border-radius: 10px;">
            <strong>🔍 Browser Fingerprint:</strong>
            <div style="font-size: 0.85rem; margin-top: 10px; color: var(--ocean);">
                <div><strong>User-Agent:</strong> ${fingerprint.userAgent || 'N/A'}</div>
                <div><strong>Platform:</strong> ${fingerprint.platform || 'N/A'}</div>
                <div><strong>Language:</strong> ${fingerprint.language || 'N/A'}</div>
                <div><strong>Screen:</strong> ${fingerprint.screenResolution || 'N/A'}</div>
                <div><strong>Timezone:</strong> ${fingerprint.timezone || 'N/A'}</div>
            </div>
        </div>
    `;
}

function filterAlerts(level) {
    // Update active tab
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Load and filter alerts
    const alerts = JSON.parse(localStorage.getItem('admin_alerts') || '[]');
    alerts.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    displayAlerts(alerts, level);
}

function resolveAlert(alertId) {
    const alerts = JSON.parse(localStorage.getItem('admin_alerts') || '[]');
    const alert = alerts.find(a => a.id === alertId);
    
    if (alert) {
        alert.resolved = true;
        alert.resolvedAt = new Date().toISOString();
        alert.resolvedBy = 'admin@moonelle.tn';
        
        localStorage.setItem('admin_alerts', JSON.stringify(alerts));
        
        showNotification('Alerte résolue avec succès', 'success');
        loadAlerts();
    }
}

function blockUserFromAlert(userEmail, alertId) {
    if (userEmail === 'admin@moonelle.tn') {
        showNotification('Impossible de bloquer le compte administrateur', 'error');
        return;
    }
    
    if (confirm(`Êtes-vous sûr de vouloir bloquer l'utilisateur ${userEmail} ?`)) {
        // Get blocked users list
        const blockedUsers = JSON.parse(localStorage.getItem('blocked_users') || '[]');
        
        if (!blockedUsers.includes(userEmail)) {
            blockedUsers.push(userEmail);
            localStorage.setItem('blocked_users', JSON.stringify(blockedUsers));
        }
        
        // Mark alert as resolved
        resolveAlert(alertId);
        
        showNotification(`Utilisateur ${userEmail} bloqué avec succès`, 'success');
    }
}

function showAlertDetails(alertId) {
    const alerts = JSON.parse(localStorage.getItem('admin_alerts') || '[]');
    const alert = alerts.find(a => a.id === alertId);
    
    if (!alert) return;
    
    // Create modal with full details
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'flex';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 800px; max-height: 80vh; overflow-y: auto;">
            <span class="close-modal" onclick="this.parentElement.parentElement.remove()">&times;</span>
            <h2>📋 Détails Complets de l'Alerte</h2>
            
            <div style="margin-top: 20px;">
                <h3>Informations Générales</h3>
                <pre style="background: #f5f5f5; padding: 15px; border-radius: 10px; overflow-x: auto;">${JSON.stringify({
                    id: alert.id,
                    level: alert.level,
                    message: alert.message,
                    timestamp: alert.timestamp,
                    suspicionScore: alert.suspicionScore,
                    page: alert.page,
                    resolved: alert.resolved
                }, null, 2)}</pre>
            </div>
            
            <div style="margin-top: 20px;">
                <h3>Métriques</h3>
                <pre style="background: #f5f5f5; padding: 15px; border-radius: 10px; overflow-x: auto;">${JSON.stringify(alert.metrics || {}, null, 2)}</pre>
            </div>
            
            <div style="margin-top: 20px;">
                <h3>Fingerprint</h3>
                <pre style="background: #f5f5f5; padding: 15px; border-radius: 10px; overflow-x: auto;">${JSON.stringify(alert.fingerprint || {}, null, 2)}</pre>
            </div>
            
            <div style="margin-top: 20px;">
                <h3>Session Utilisateur</h3>
                <pre style="background: #f5f5f5; padding: 15px; border-radius: 10px; overflow-x: auto;">${JSON.stringify(alert.userSession || {}, null, 2)}</pre>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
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
    }, 3000);
}

// Export pour tests
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        loadAlerts,
        resolveAlert,
        blockUserFromAlert
    };
}
