/**
 * Visual Security System
 * Affiche les warnings de détection EN DIRECT dans l'interface utilisateur
 */

class VisualSecuritySystem {
    constructor() {
        this.captchaStartTime = null;
        this.captchaAnswer = 0;
        this.captchaQuestion = '';
        this.warningsContainer = document.getElementById('security_warnings');
        
        this.init();
    }
    
    init() {
        // Générer un nouveau CAPTCHA
        this.generateCaptcha();
        
        // Écouter les événements de détection du bot-detector
        this.listenToDetections();
        
        console.log('🔒 Visual Security System activé');
    }
    
    // ═══════════════════════════════════════════════════════
    //                    CAPTCHA SYSTEM
    // ═══════════════════════════════════════════════════════
    
    generateCaptcha() {
        // Génération d'une question simple
        const num1 = Math.floor(Math.random() * 10) + 1;
        const num2 = Math.floor(Math.random() * 10) + 1;
        const operations = ['+', '-', '×'];
        const op = operations[Math.floor(Math.random() * operations.length)];
        
        this.captchaQuestion = `Combien font ${num1} ${op} ${num2} ?`;
        
        // Calculer la réponse
        switch(op) {
            case '+':
                this.captchaAnswer = num1 + num2;
                break;
            case '-':
                this.captchaAnswer = num1 - num2;
                break;
            case '×':
                this.captchaAnswer = num1 * num2;
                break;
        }
        
        // Afficher la question
        const questionEl = document.getElementById('captcha_question');
        if (questionEl) {
            questionEl.textContent = this.captchaQuestion;
        }
        
        // Démarrer le timer
        this.captchaStartTime = Date.now();
        
        console.log('🎯 CAPTCHA généré:', this.captchaQuestion, '= ?');
    }
    
    validateCaptcha(userAnswer) {
        const responseTime = (Date.now() - this.captchaStartTime) / 1000;
        const isCorrect = parseInt(userAnswer) === this.captchaAnswer;
        
        console.log('🎯 CAPTCHA Validation:');
        console.log('  Question:', this.captchaQuestion);
        console.log('  Réponse attendue:', this.captchaAnswer);
        console.log('  Réponse utilisateur:', userAnswer);
        console.log('  Correcte:', isCorrect);
        console.log('  Temps de réponse:', responseTime.toFixed(2) + 's');
        
        // Analyse du comportement
        const isSuspicious = this.analyzeCaptchaResponse(responseTime, isCorrect);
        
        return {
            isCorrect,
            responseTime,
            isSuspicious,
            reason: this.getCaptchaAnalysis(responseTime, isCorrect)
        };
    }
    
    analyzeCaptchaResponse(responseTime, isCorrect) {
        let suspicious = false;
        
        // Réponse trop rapide (< 1s) = BOT
        if (responseTime < 1) {
            this.showWarning(`🚨 BOT DÉTECTÉ: Réponse CAPTCHA en ${responseTime.toFixed(2)}s (impossible pour un humain!)`, 'critical');
            suspicious = true;
        }
        
        // Réponse très rapide (< 2s) = Suspect
        else if (responseTime < 2 && isCorrect) {
            this.showWarning(`⚠️ SUSPECT: Réponse CAPTCHA en ${responseTime.toFixed(2)}s (très rapide)`, 'high');
            suspicious = true;
        }
        
        // Réponse très lente (> 60s) = Suspect aussi
        else if (responseTime > 60) {
            this.showWarning(`⚠️ SUSPECT: Réponse CAPTCHA en ${responseTime.toFixed(0)}s (anormalement lent)`, 'medium');
            suspicious = true;
        }
        
        // Réponse incorrecte
        if (!isCorrect) {
            this.showWarning(`❌ Réponse CAPTCHA incorrecte (temps: ${responseTime.toFixed(1)}s)`, 'medium');
        }
        
        // Réponse normale - PAS DE MESSAGE (succès silencieux)
        if (responseTime >= 2 && responseTime <= 60 && isCorrect) {
            // Ne rien afficher - comportement normal
            console.log('✅ CAPTCHA valide - Comportement humain normal');
        }
        
        return suspicious;
    }
    
    getCaptchaAnalysis(responseTime, isCorrect) {
        if (responseTime < 1) {
            return 'Réponse instantanée - Impossible pour un humain';
        }
        if (responseTime < 2 && isCorrect) {
            return 'Réponse très rapide - Comportement suspect';
        }
        if (!isCorrect) {
            return 'Réponse incorrecte';
        }
        if (responseTime >= 2 && responseTime <= 30) {
            return 'Temps de réponse normal - Humain probable';
        }
        return 'Temps de réponse analysé';
    }
    
    // ═══════════════════════════════════════════════════════
    //                    VISUAL WARNINGS
    // ═══════════════════════════════════════════════════════
    
    showWarning(message, level = 'medium') {
        if (!this.warningsContainer) {
            console.warn('⚠️ Container de warnings introuvable');
            return;
        }
        
        // Rendre visible le container
        this.warningsContainer.classList.remove('hidden');
        
        // Créer l'élément de warning
        const warning = document.createElement('div');
        warning.className = `security-warning security-warning-${level}`;
        warning.innerHTML = `
            <span class="warning-icon">${this.getWarningIcon(level)}</span>
            <span class="warning-message">${message}</span>
            <span class="warning-time">${new Date().toLocaleTimeString()}</span>
        `;
        
        // Ajouter au début (les plus récents en haut)
        this.warningsContainer.insertBefore(warning, this.warningsContainer.firstChild);
        
        // Animation d'entrée
        setTimeout(() => warning.classList.add('warning-visible'), 10);
        
        // Logger dans la console aussi
        console.log(`🔒 [${level.toUpperCase()}] ${message}`);
        
        // Garder maximum 5 warnings
        const warnings = this.warningsContainer.querySelectorAll('.security-warning');
        if (warnings.length > 5) {
            warnings[warnings.length - 1].remove();
        }
    }
    
    getWarningIcon(level) {
        const icons = {
            'critical': '🚨',
            'high': '⚠️',
            'medium': '⚡',
            'low': 'ℹ️',
            'success': '✅'
        };
        return icons[level] || 'ℹ️';
    }
    
    // ═══════════════════════════════════════════════════════
    //          ÉCOUTE DES DÉTECTIONS DU BOT-DETECTOR
    // ═══════════════════════════════════════════════════════
    
    listenToDetections() {
        // Intercepter les événements du bot-detector
        window.addEventListener('botDetection', (event) => {
            const { reason, score, level } = event.detail;
            
            // Afficher avec le temps si pertinent
            let message = reason;
            
            // Ajouter des détails selon le type de détection
            if (reason.includes('mouvement')) {
                message = `🖱️ ${reason}`;
            } else if (reason.includes('clic')) {
                message = `🖱️ ${reason}`;
            } else if (reason.includes('formulaire')) {
                message = `⌨️ ${reason}`;
            } else if (reason.includes('honeypot') || reason.includes('Honeypot')) {
                message = `🍯 ${reason}`;
            } else {
                message = `🤖 ${reason}`;
            }
            
            this.showWarning(message, level);
        });
        
        // Vérifier le score périodiquement et afficher seulement si élevé
        const checkScore = () => {
            if (window.botDetector) {
                const score = window.botDetector.suspicionScore;
                const threshold = window.botDetector.thresholds;
                
                // Afficher seulement si score significatif
                if (score >= threshold.high) {
                    this.showWarning(`🔴 ALERTE CRITIQUE: Score ${score}/100 - Comportement de bot confirmé!`, 'critical');
                } else if (score >= threshold.medium) {
                    this.showWarning(`🟠 ALERTE ÉLEVÉE: Score ${score}/100 - Activité suspecte détectée`, 'high');
                }
            }
        };
        
        // Vérifier le score toutes les 10 secondes (moins fréquent)
        setInterval(checkScore, 10000);
    }
    
    // ═══════════════════════════════════════════════════════
    //                  INTÉGRATION AVEC AUTH
    // ═══════════════════════════════════════════════════════
    
    async handleLogin(email, password, captchaAnswer) {
        console.log('🔐 Tentative de connexion...');
        
        // 1. Valider le CAPTCHA
        const captchaResult = this.validateCaptcha(captchaAnswer);
        
        if (!captchaResult.isCorrect) {
            this.showWarning('❌ CAPTCHA incorrect - Connexion refusée', 'critical');
            return {
                success: false,
                message: 'Le CAPTCHA est incorrect. Réessayez.',
                reason: 'captcha_failed'
            };
        }
        
        if (captchaResult.isSuspicious) {
            this.showWarning('🚨 Comportement suspect détecté via CAPTCHA', 'critical');
        }
        
        // 2. Vérifier le score de suspicion global
        const botScore = window.botDetector ? window.botDetector.suspicionScore : 0;
        
        if (botScore >= 85) {
            this.showWarning('🚫 CONNEXION BLOQUÉE - Score de suspicion trop élevé!', 'critical');
            return {
                success: false,
                message: 'Votre compte a été bloqué pour activité suspecte.',
                reason: 'high_suspicion_score'
            };
        }
        
        // 3. Afficher le résumé de sécurité
        this.showSecuritySummary(captchaResult, botScore);
        
        // 4. Retourner le résultat pour que auth.js continue
        return {
            success: true,
            captchaResult,
            botScore,
            message: 'Vérifications de sécurité passées'
        };
    }
    
    showSecuritySummary(captchaResult, botScore) {
        console.log('\n╔════════════════════════════════════════════════════════╗');
        console.log('║           RÉSUMÉ DE SÉCURITÉ - CONNEXION             ║');
        console.log('╚════════════════════════════════════════════════════════╝');
        console.log('');
        console.log('📊 CAPTCHA:');
        console.log(`   ✓ Réponse: ${captchaResult.isCorrect ? 'Correcte ✅' : 'Incorrecte ❌'}`);
        console.log(`   ✓ Temps: ${captchaResult.responseTime.toFixed(2)}s`);
        console.log(`   ✓ Analyse: ${captchaResult.reason}`);
        console.log('');
        console.log('🤖 DÉTECTION DE BOT:');
        console.log(`   ✓ Score de suspicion: ${botScore}/100`);
        console.log(`   ✓ Status: ${botScore < 30 ? '🟢 Normal' : botScore < 60 ? '🟡 Suspect' : botScore < 85 ? '🟠 Élevé' : '🔴 Critique'}`);
        console.log('');
        console.log('═══════════════════════════════════════════════════════════');
    }
}

// ═══════════════════════════════════════════════════════
//                      INITIALISATION
// ═══════════════════════════════════════════════════════

// Initialiser le système visuel au chargement de la page
let visualSecurity = null;

document.addEventListener('DOMContentLoaded', () => {
    visualSecurity = new VisualSecuritySystem();
    
    // Rendre accessible globalement
    window.visualSecurity = visualSecurity;
    
    console.log('✅ Visual Security System prêt');
});

// ═══════════════════════════════════════════════════════
//              MODIFICATION DE handleLoginSubmit
// ═══════════════════════════════════════════════════════

// Override de la fonction de login pour intégrer le CAPTCHA
window.addEventListener('load', () => {
    const originalHandleLogin = window.handleLoginSubmit;
    
    window.handleLoginSubmit = async function(event) {
        event.preventDefault();
        
        const email = document.getElementById('login_email').value;
        const password = document.getElementById('login_password').value;
        const captchaAnswer = document.getElementById('captcha_answer').value;
        
        // Validation de sécurité
        const securityCheck = await visualSecurity.handleLogin(email, password, captchaAnswer);
        
        if (!securityCheck.success) {
            // Afficher l'erreur
            alert(securityCheck.message);
            
            // Régénérer le CAPTCHA
            visualSecurity.generateCaptcha();
            document.getElementById('captcha_answer').value = '';
            
            return false;
        }
        
        // Si les vérifications passent, continuer avec l'authentification normale
        console.log('✅ Vérifications de sécurité passées, authentification en cours...');
        
        // Appeler la fonction originale si elle existe
        if (originalHandleLogin) {
            return originalHandleLogin.call(this, event);
        }
        
        // Sinon, authentification simple
        return authenticateUser(email, password);
    };
});
