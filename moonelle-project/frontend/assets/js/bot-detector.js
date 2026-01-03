/**
 * Bot Detection System - Moonelle E-Commerce
 * Détecte les comportements automatisés et protège contre le scraping
 */

class BotDetector {
    constructor() {
        this.suspicionScore = 0;
        this.metrics = {
            mouseMovements: 0,
            clicks: 0,
            scrolls: 0,
            keypresses: 0,
            timeOnPage: 0,
            formFillTime: 0,
            clickTimings: [],
            requestCount: 0
        };
        
        this.thresholds = {
            low: 30,      // Suspicion faible
            medium: 60,   // Suspicion moyenne
            high: 85      // Suspicion haute
        };
        
        this.startTime = Date.now();
        this.lastClickTime = 0;
        this.lastRequestTime = 0;
        
        this.init();
    }
    
    init() {
        console.log('🔍 Bot Detection System activé');
        
        // Démarre la surveillance
        this.monitorMouseMovement();
        this.monitorClicks();
        this.monitorScroll();
        this.monitorKeypress();
        this.monitorFormFilling();
        this.checkBrowserFeatures();
        this.monitorRequestRate();
        
        // Vérifie périodiquement
        setInterval(() => this.evaluateBehavior(), 5000);
    }
    
    // ========== SURVEILLANCE DES ÉVÉNEMENTS ==========
    
    monitorMouseMovement() {
        document.addEventListener('mousemove', (e) => {
            this.metrics.mouseMovements++;
            this.suspicionScore = Math.max(0, this.suspicionScore - 1); // Réduit suspicion
        });
        
        // Vérifie après 5 secondes
        setTimeout(() => {
            if (this.metrics.mouseMovements < 5) {
                this.addSuspicion(15, 'Aucun mouvement de souris détecté');
            }
        }, 5000);
    }
    
    monitorClicks() {
        document.addEventListener('click', (e) => {
            const now = Date.now();
            const timeDiff = now - this.lastClickTime;
            
            this.metrics.clicks++;
            this.metrics.clickTimings.push(timeDiff);
            
            // Clics trop rapides (< 50ms entre deux clics)
            if (timeDiff < 50 && this.lastClickTime > 0) {
                this.addSuspicion(20, 'Clics trop rapides détectés');
            }
            
            // Pattern trop régulier
            if (this.metrics.clickTimings.length > 5) {
                const recent = this.metrics.clickTimings.slice(-5);
                const avgTiming = recent.reduce((a, b) => a + b) / recent.length;
                const variance = recent.reduce((sum, time) => sum + Math.pow(time - avgTiming, 2), 0) / recent.length;
                
                // Variance très faible = pattern de bot
                if (variance < 100) {
                    this.addSuspicion(15, 'Pattern de clics régulier (bot suspect)');
                }
            }
            
            this.lastClickTime = now;
        });
    }
    
    monitorScroll() {
        let scrollCount = 0;
        let lastScrollTime = 0;
        
        window.addEventListener('scroll', () => {
            scrollCount++;
            this.metrics.scrolls++;
            
            const now = Date.now();
            const scrollSpeed = now - lastScrollTime;
            
            // Scroll trop régulier
            if (scrollSpeed < 10 && lastScrollTime > 0) {
                this.addSuspicion(10, 'Scroll automatisé détecté');
            }
            
            lastScrollTime = now;
        });
        
        // Vérifie après 10 secondes
        setTimeout(() => {
            if (scrollCount === 0 && document.body.scrollHeight > window.innerHeight) {
                this.addSuspicion(10, 'Aucun scroll sur page longue');
            }
        }, 10000);
    }
    
    monitorKeypress() {
        let lastKeyTime = 0;
        let keyTimings = [];
        
        document.addEventListener('keydown', (e) => {
            this.metrics.keypresses++;
            
            const now = Date.now();
            const timeDiff = now - lastKeyTime;
            
            keyTimings.push(timeDiff);
            
            // Frappe trop rapide ou trop régulière
            if (timeDiff < 20 && lastKeyTime > 0) {
                this.addSuspicion(15, 'Frappe clavier trop rapide');
            }
            
            // Pattern trop régulier
            if (keyTimings.length > 10) {
                const recent = keyTimings.slice(-10);
                const avgTiming = recent.reduce((a, b) => a + b) / recent.length;
                const variance = recent.reduce((sum, time) => sum + Math.pow(time - avgTiming, 2), 0) / recent.length;
                
                if (variance < 50) {
                    this.addSuspicion(20, 'Pattern de frappe régulier (bot suspect)');
                }
            }
            
            lastKeyTime = now;
        });
    }
    
    monitorFormFilling() {
        const forms = document.querySelectorAll('form');
        
        forms.forEach(form => {
            let formStartTime = null;
            
            form.addEventListener('focus', () => {
                if (!formStartTime) {
                    formStartTime = Date.now();
                }
            }, true);
            
            form.addEventListener('submit', (e) => {
                if (formStartTime) {
                    const fillTime = Date.now() - formStartTime;
                    this.metrics.formFillTime = fillTime;
                    
                    // Formulaire rempli trop vite (< 2 secondes)
                    if (fillTime < 2000) {
                        this.addSuspicion(30, `Formulaire rempli trop vite (${fillTime}ms)`);
                        
                        // Affiche CAPTCHA
                        if (this.suspicionScore > this.thresholds.medium) {
                            e.preventDefault();
                            this.showCaptchaChallenge(form);
                        }
                    }
                }
            });
        });
        
        // Détecte les champs honeypot
        this.checkHoneypots();
    }
    
    checkHoneypots() {
        // Champ caché que seuls les bots remplissent
        const honeypots = document.querySelectorAll('input[name="honeypot"], input.honeypot');
        
        honeypots.forEach(honeypot => {
            honeypot.addEventListener('input', () => {
                this.addSuspicion(50, 'Honeypot rempli - Bot confirmé');
                this.blockUser('honeypot_filled');
            });
        });
    }
    
    checkBrowserFeatures() {
        const features = {
            webdriver: navigator.webdriver,
            languages: navigator.languages?.length > 0,
            plugins: navigator.plugins?.length > 0,
            cookieEnabled: navigator.cookieEnabled,
            doNotTrack: navigator.doNotTrack,
            hardwareConcurrency: navigator.hardwareConcurrency
        };
        
        // WebDriver détecté (Selenium, Puppeteer, etc.)
        if (features.webdriver) {
            this.addSuspicion(40, 'WebDriver détecté (automation)');
        }
        
        // Pas de plugins (suspect)
        if (!features.plugins) {
            this.addSuspicion(10, 'Aucun plugin navigateur');
        }
        
        // Cookies désactivés
        if (!features.cookieEnabled) {
            this.addSuspicion(15, 'Cookies désactivés');
        }
        
        // Fingerprint du navigateur
        this.generateFingerprint();
    }
    
    generateFingerprint() {
        const fingerprint = {
            userAgent: navigator.userAgent,
            platform: navigator.platform,
            language: navigator.language,
            screenResolution: `${screen.width}x${screen.height}`,
            colorDepth: screen.colorDepth,
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            timezoneOffset: new Date().getTimezoneOffset(),
            plugins: Array.from(navigator.plugins || []).map(p => p.name).join(','),
            canvas: this.getCanvasFingerprint(),
            webGL: this.getWebGLFingerprint()
        };
        
        // Sauvegarde le fingerprint
        this.fingerprint = fingerprint;
        
        // Détecte les incohérences
        this.checkFingerprintConsistency(fingerprint);
    }
    
    getCanvasFingerprint() {
        try {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            ctx.textBaseline = 'top';
            ctx.font = '14px Arial';
            ctx.fillText('Moonelle🌙', 2, 2);
            return canvas.toDataURL().substring(0, 50);
        } catch {
            return 'unavailable';
        }
    }
    
    getWebGLFingerprint() {
        try {
            const canvas = document.createElement('canvas');
            const gl = canvas.getContext('webgl');
            const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
            return gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL).substring(0, 50);
        } catch {
            return 'unavailable';
        }
    }
    
    checkFingerprintConsistency(fingerprint) {
        // User-Agent vs Platform
        const ua = fingerprint.userAgent.toLowerCase();
        const platform = fingerprint.platform.toLowerCase();
        
        if (ua.includes('windows') && !platform.includes('win')) {
            this.addSuspicion(20, 'Incohérence User-Agent / Platform');
        }
        
        // Canvas/WebGL unavailable (suspect)
        if (fingerprint.canvas === 'unavailable') {
            this.addSuspicion(15, 'Canvas fingerprint indisponible');
        }
    }
    
    monitorRequestRate() {
        // Compte les requêtes AJAX
        const originalFetch = window.fetch;
        const originalXHR = window.XMLHttpRequest.prototype.open;
        let requestTimestamps = [];
        
        window.fetch = (...args) => {
            this.metrics.requestCount++;
            requestTimestamps.push(Date.now());
            
            // Vérifie le rate
            this.checkRequestRate(requestTimestamps);
            
            return originalFetch.apply(window, args);
        };
        
        window.XMLHttpRequest.prototype.open = function(...args) {
            this.metrics.requestCount++;
            requestTimestamps.push(Date.now());
            
            this.checkRequestRate(requestTimestamps);
            
            return originalXHR.apply(this, args);
        }.bind(this);
    }
    
    checkRequestRate(timestamps) {
        const now = Date.now();
        const recent = timestamps.filter(t => now - t < 10000); // Dernières 10 secondes
        
        // Plus de 10 requêtes en 10 secondes
        if (recent.length > 10) {
            this.addSuspicion(25, `Trop de requêtes (${recent.length} en 10s)`);
        }
        
        // Plus de 50 requêtes en 1 minute
        const lastMinute = timestamps.filter(t => now - t < 60000);
        if (lastMinute.length > 50) {
            this.addSuspicion(40, `Scraping suspect (${lastMinute.length} requêtes/min)`);
            this.blockUser('excessive_requests');
        }
    }
    
    // ========== ÉVALUATION ET ACTIONS ==========
    
    addSuspicion(points, reason) {
        this.suspicionScore = Math.min(100, this.suspicionScore + points);
        
        console.warn(`🚨 Suspicion +${points}: ${reason} (Score: ${this.suspicionScore})`);
        
        // Émettre un événement pour le système visuel
        this.emitVisualWarning(reason, points);
        
        // Enregistre l'activité
        this.logSuspiciousActivity(reason, points);
        
        // Alerte admin si score élevé
        if (this.suspicionScore >= this.thresholds.high) {
            this.alertAdmin('high', reason);
        } else if (this.suspicionScore >= this.thresholds.medium) {
            this.alertAdmin('medium', reason);
        }
    }
    
    emitVisualWarning(reason, score) {
        // Déterminer le niveau selon le score
        let level = 'low';
        if (score >= 40) level = 'critical';
        else if (score >= 25) level = 'high';
        else if (score >= 15) level = 'medium';
        
        // Émettre l'événement personnalisé
        const event = new CustomEvent('botDetection', {
            detail: {
                reason,
                score,
                level,
                totalScore: this.suspicionScore
            }
        });
        window.dispatchEvent(event);
    }
    
    evaluateBehavior() {
        const timeOnPage = (Date.now() - this.startTime) / 1000; // en secondes
        this.metrics.timeOnPage = timeOnPage;
        
        // Sur la page depuis longtemps mais aucune interaction
        if (timeOnPage > 30 && this.metrics.mouseMovements < 10 && this.metrics.clicks < 2) {
            this.addSuspicion(15, 'Longue présence sans interaction');
        }
        
        // Génère le rapport
        const report = this.generateReport();
        
        // Applique les protections selon le score
        this.applyProtections();
        
        return report;
    }
    
    applyProtections() {
        if (this.suspicionScore >= this.thresholds.high) {
            // Protection maximale
            this.limitDataAccess();
            this.addDelays();
            this.obfuscateContent();
            
        } else if (this.suspicionScore >= this.thresholds.medium) {
            // Protection moyenne
            this.addDelays();
            this.limitRequests();
            
        } else if (this.suspicionScore >= this.thresholds.low) {
            // Surveillance accrue
            console.log('⚠️ Surveillance accrue activée');
        }
    }
    
    limitDataAccess() {
        console.log('🛡️ Limitation d\'accès aux données activée');
        
        // Masque certaines données
        document.querySelectorAll('.product-price, .user-email, .phone').forEach(el => {
            if (Math.random() > 0.5) {
                el.textContent = '***';
            }
        });
        
        // Désactive certains boutons
        document.querySelectorAll('.add-to-cart, .btn-primary').forEach(btn => {
            btn.disabled = true;
            btn.title = 'Veuillez vérifier que vous êtes humain';
        });
    }
    
    limitRequests() {
        console.log('⏱️ Limitation de requêtes activée');
        
        // Ajoute des délais artificiels
        const originalFetch = window.fetch;
        window.fetch = async (...args) => {
            await new Promise(resolve => setTimeout(resolve, 2000)); // Délai de 2s
            return originalFetch.apply(window, args);
        };
    }
    
    addDelays() {
        // Ajoute des délais aux actions
        document.querySelectorAll('button, a').forEach(el => {
            el.addEventListener('click', (e) => {
                e.preventDefault();
                setTimeout(() => {
                    window.location = el.href || '#';
                }, 1000);
            });
        });
    }
    
    obfuscateContent() {
        console.log('🔒 Obfuscation du contenu activée');
        
        // Mélange l'ordre des produits
        const containers = document.querySelectorAll('.products-grid, #allProducts');
        containers.forEach(container => {
            const items = Array.from(container.children);
            items.sort(() => Math.random() - 0.5);
            items.forEach(item => container.appendChild(item));
        });
    }
    
    showCaptchaChallenge(form) {
        // Affiche un CAPTCHA personnalisé
        const captchaDiv = document.createElement('div');
        captchaDiv.className = 'captcha-challenge';
        captchaDiv.innerHTML = `
            <div class="captcha-overlay">
                <div class="captcha-box">
                    <h3>🛡️ Vérification de Sécurité</h3>
                    <p>Pour continuer, veuillez résoudre ce challenge :</p>
                    <div class="captcha-question">
                        <p><strong>Combien font 5 + 3 ?</strong></p>
                        <input type="number" id="captchaAnswer" required>
                    </div>
                    <button onclick="window.botDetector.verifyCaptcha(8, this.parentElement.parentElement)">
                        Vérifier
                    </button>
                    <p class="captcha-error" style="color: red; display: none;">
                        Réponse incorrecte. Veuillez réessayer.
                    </p>
                </div>
            </div>
        `;
        
        document.body.appendChild(captchaDiv);
    }
    
    verifyCaptcha(correctAnswer, captchaDiv) {
        const userAnswer = parseInt(document.getElementById('captchaAnswer').value);
        const startTime = captchaDiv.dataset.startTime || Date.now();
        const solveTime = Date.now() - startTime;
        
        if (!captchaDiv.dataset.startTime) {
            captchaDiv.dataset.startTime = Date.now();
            return;
        }
        
        // Vérifie la réponse
        if (userAnswer === correctAnswer) {
            // Vérifie le temps de résolution
            if (solveTime < 1000) {
                // Résolu trop vite (bot)
                this.addSuspicion(30, `CAPTCHA résolu trop vite (${solveTime}ms)`);
                document.querySelector('.captcha-error').style.display = 'block';
                document.querySelector('.captcha-error').textContent = 'Temps de résolution suspect. Veuillez réessayer.';
            } else {
                // Succès !
                this.suspicionScore = Math.max(0, this.suspicionScore - 30);
                captchaDiv.remove();
                alert('✅ Vérification réussie !');
            }
        } else {
            // Réponse incorrecte
            document.querySelector('.captcha-error').style.display = 'block';
            this.addSuspicion(10, 'CAPTCHA échoué');
        }
    }
    
    blockUser(reason) {
        console.error(`🚫 UTILISATEUR BLOQUÉ - Raison: ${reason}`);
        
        // Alerte admin
        this.alertAdmin('critical', `Utilisateur bloqué - ${reason}`);
        
        // Redirige vers page de blocage
        setTimeout(() => {
            document.body.innerHTML = `
                <div style="display: flex; align-items: center; justify-content: center; height: 100vh; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; font-family: Arial; text-align: center;">
                    <div>
                        <h1 style="font-size: 4rem;">🚫</h1>
                        <h2>Accès Bloqué</h2>
                        <p>Activité suspecte détectée.</p>
                        <p>Si vous pensez qu'il s'agit d'une erreur, contactez l'administrateur.</p>
                        <p style="margin-top: 30px; font-size: 0.9rem; opacity: 0.8;">
                            Référence: ${Date.now()}
                        </p>
                    </div>
                </div>
            `;
        }, 1000);
    }
    
    logSuspiciousActivity(reason, score) {
        const activities = JSON.parse(localStorage.getItem('suspicious_activities') || '[]');
        
        activities.push({
            timestamp: new Date().toISOString(),
            reason: reason,
            score: score,
            totalScore: this.suspicionScore,
            metrics: { ...this.metrics },
            fingerprint: this.fingerprint,
            page: window.location.pathname
        });
        
        // Garde seulement les 100 dernières activités
        if (activities.length > 100) {
            activities.shift();
        }
        
        localStorage.setItem('suspicious_activities', JSON.stringify(activities));
    }
    
    alertAdmin(level, message) {
        const alerts = JSON.parse(localStorage.getItem('admin_alerts') || '[]');
        
        const alert = {
            id: Date.now(),
            level: level, // 'low', 'medium', 'high', 'critical'
            message: message,
            timestamp: new Date().toISOString(),
            suspicionScore: this.suspicionScore,
            userSession: JSON.parse(localStorage.getItem('moonelleSession') || '{}'),
            metrics: { ...this.metrics },
            fingerprint: this.fingerprint,
            page: window.location.pathname,
            resolved: false
        };
        
        alerts.push(alert);
        
        localStorage.setItem('admin_alerts', JSON.stringify(alerts));
        
        console.warn(`🚨 Alerte Admin [${level.toUpperCase()}]: ${message}`);
    }
    
    generateReport() {
        const timeOnPage = (Date.now() - this.startTime) / 1000;
        
        return {
            suspicionScore: this.suspicionScore,
            level: this.getSuspicionLevel(),
            metrics: {
                ...this.metrics,
                timeOnPage: timeOnPage.toFixed(2) + 's'
            },
            fingerprint: this.fingerprint,
            timestamp: new Date().toISOString()
        };
    }
    
    getSuspicionLevel() {
        if (this.suspicionScore >= this.thresholds.high) return '🔴 HAUTE';
        if (this.suspicionScore >= this.thresholds.medium) return '🟠 MOYENNE';
        if (this.suspicionScore >= this.thresholds.low) return '🟡 BASSE';
        return '🟢 NORMALE';
    }
}

// Initialize bot detector
window.botDetector = new BotDetector();

// Export pour utilisation dans d'autres modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BotDetector;
}
