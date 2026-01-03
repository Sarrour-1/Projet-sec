/**
 * Test Anti-Scraping JavaScript
 * Demonstrates bot detection mechanisms
 */

// Update display every second
setInterval(updateDisplay, 1000);

function updateDisplay() {
    if (!window.botDetector) return;
    
    const report = window.botDetector.generateReport();
    
    // Update score
    document.getElementById('currentScore').textContent = report.suspicionScore;
    
    // Update label based on level
    const label = document.getElementById('scoreLabel');
    label.textContent = `Score de Suspicion: ${report.level}`;
    
    // Update score display color
    const scoreDisplay = document.getElementById('scoreDisplay');
    if (report.suspicionScore >= 85) {
        scoreDisplay.style.background = 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)';
    } else if (report.suspicionScore >= 60) {
        scoreDisplay.style.background = 'linear-gradient(135deg, #e67e22 0%, #d35400 100%)';
    } else if (report.suspicionScore >= 30) {
        scoreDisplay.style.background = 'linear-gradient(135deg, #f39c12 0%, #e67e22 100%)';
    } else {
        scoreDisplay.style.background = 'linear-gradient(135deg, #27ae60 0%, #229954 100%)';
    }
    
    // Update metrics
    document.getElementById('mouseCount').textContent = report.metrics.mouseMovements;
    document.getElementById('clickCount').textContent = report.metrics.clicks;
    document.getElementById('scrollCount').textContent = report.metrics.scrolls;
    document.getElementById('keyCount').textContent = report.metrics.keypresses;
    document.getElementById('timeOnPage').textContent = report.metrics.timeOnPage;
}

// Test 1: Rapid Clicking
let rapidClickCount = 0;
let rapidClickTimer = null;

function rapidClickTest() {
    rapidClickCount++;
    
    if (!rapidClickTimer) {
        rapidClickTimer = setTimeout(() => {
            const result = document.getElementById('rapidClickResult');
            result.style.display = 'block';
            result.innerHTML = `
                <strong>Résultat:</strong> ${rapidClickCount} clics en moins de 100ms<br>
                ${rapidClickCount > 3 ? '🚨 Comportement de bot détecté !' : '✅ Comportement normal'}
            `;
            rapidClickCount = 0;
            rapidClickTimer = null;
        }, 100);
    }
}

// Test 2: Form Filling Speed
let formStartTime = null;

document.getElementById('testForm')?.addEventListener('focus', () => {
    if (!formStartTime) {
        formStartTime = Date.now();
    }
}, true);

function testFormSubmit(event) {
    event.preventDefault();
    
    if (formStartTime) {
        const fillTime = Date.now() - formStartTime;
        const result = document.getElementById('formTestResult');
        result.style.display = 'block';
        
        if (fillTime < 2000) {
            result.innerHTML = `
                <strong>⚠️ ALERTE:</strong> Formulaire rempli en ${fillTime}ms (< 2000ms)<br>
                🚨 Comportement suspect - CAPTCHA devrait être déclenché !
            `;
            result.style.borderColor = '#e74c3c';
            
            // Trigger CAPTCHA in real scenario
            if (window.botDetector) {
                window.botDetector.showCaptchaChallenge(document.getElementById('testForm'));
            }
        } else {
            result.innerHTML = `
                <strong>✅ OK:</strong> Formulaire rempli en ${fillTime}ms<br>
                Temps normal pour un humain
            `;
            result.style.borderColor = '#27ae60';
        }
        
        formStartTime = null;
    }
}

// Test 3: Honeypot
function fillHoneypot() {
    const honeypot = document.querySelector('input[name="honeypot"]');
    honeypot.value = 'bot filled this';
    honeypot.dispatchEvent(new Event('input'));
    
    const result = document.getElementById('honeypotResult');
    result.style.display = 'block';
    result.innerHTML = `
        <strong>🚫 BOT DÉTECTÉ:</strong> Le honeypot a été rempli !<br>
        Un bot réel serait immédiatement bloqué.
    `;
    result.style.borderColor = '#e74c3c';
    
    logActivity('🚨 Honeypot rempli - Bot confirmé');
}

// Test 4: Request Rate
function spamRequests() {
    const result = document.getElementById('requestTestResult');
    result.style.display = 'block';
    result.innerHTML = '<strong>Envoi de 20 requêtes...</strong>';
    
    let completed = 0;
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            // Simulate request
            if (window.botDetector) {
                window.botDetector.metrics.requestCount++;
                window.botDetector.checkRequestRate([Date.now()]);
            }
            
            completed++;
            result.innerHTML = `<strong>Requêtes envoyées: ${completed}/20</strong>`;
            
            if (completed === 20) {
                result.innerHTML += `<br>🚨 <strong>ALERTE:</strong> Rate limiting devrait être déclenché !`;
                result.style.borderColor = '#e74c3c';
                logActivity('🚨 20 requêtes rapides détectées - Rate limiting');
            }
        }, i * 100); // 100ms entre chaque
    }
}

// Test 5: No Mouse Movement
let noMouseTimer = null;
let noMouseDetected = false;

function startNoMouseTest() {
    const result = document.getElementById('noMouseResult');
    result.style.display = 'block';
    result.innerHTML = '<strong>Test en cours...</strong> Ne bougez pas la souris pendant 10 secondes !';
    result.style.borderColor = '#3498db';
    
    const initialMouseCount = window.botDetector?.metrics.mouseMovements || 0;
    
    let countdown = 10;
    const countdownInterval = setInterval(() => {
        countdown--;
        result.innerHTML = `<strong>Temps restant: ${countdown}s</strong><br>Ne bougez pas la souris !`;
    }, 1000);
    
    noMouseTimer = setTimeout(() => {
        clearInterval(countdownInterval);
        const finalMouseCount = window.botDetector?.metrics.mouseMovements || 0;
        const movements = finalMouseCount - initialMouseCount;
        
        if (movements < 5) {
            result.innerHTML = `
                <strong>🚨 ALERTE:</strong> Seulement ${movements} mouvements de souris en 10s !<br>
                Comportement de bot suspect détecté.
            `;
            result.style.borderColor = '#e74c3c';
            logActivity('🚨 Absence de mouvement de souris détectée');
        } else {
            result.innerHTML = `
                <strong>✅ OK:</strong> ${movements} mouvements de souris détectés.<br>
                Comportement humain normal.
            `;
            result.style.borderColor = '#27ae60';
        }
    }, 10000);
}

// Test 6: Show CAPTCHA
function showTestCaptcha() {
    if (window.botDetector) {
        window.botDetector.showCaptchaChallenge();
    } else {
        alert('Bot detector non initialisé');
    }
}

// Test 7: Browser Features
function checkBrowserFeatures() {
    const features = {
        userAgent: navigator.userAgent,
        platform: navigator.platform,
        language: navigator.language,
        languages: navigator.languages,
        webdriver: navigator.webdriver,
        plugins: navigator.plugins?.length || 0,
        cookieEnabled: navigator.cookieEnabled,
        hardwareConcurrency: navigator.hardwareConcurrency,
        deviceMemory: navigator.deviceMemory || 'N/A',
        screenResolution: `${screen.width}x${screen.height}`,
        colorDepth: screen.colorDepth,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
    };
    
    const result = document.getElementById('browserFeaturesResult');
    result.style.display = 'block';
    
    let html = '<strong>🔍 Fonctionnalités du Navigateur:</strong><br><br>';
    
    for (const [key, value] of Object.entries(features)) {
        const displayValue = typeof value === 'object' ? JSON.stringify(value) : value;
        html += `<strong>${key}:</strong> ${displayValue}<br>`;
    }
    
    // Check for suspicious features
    if (features.webdriver) {
        html += '<br>🚨 <strong>ALERTE:</strong> WebDriver détecté (Selenium/Puppeteer) !';
        result.style.borderColor = '#e74c3c';
    } else {
        html += '<br>✅ Aucun outil d\'automatisation détecté.';
        result.style.borderColor = '#27ae60';
    }
    
    result.innerHTML = html;
}

// Reset Score
function resetScore() {
    if (window.botDetector) {
        window.botDetector.suspicionScore = 0;
        window.botDetector.metrics = {
            mouseMovements: 0,
            clicks: 0,
            scrolls: 0,
            keypresses: 0,
            timeOnPage: 0,
            formFillTime: 0,
            clickTimings: [],
            requestCount: 0
        };
        
        alert('✅ Score réinitialisé !');
        logActivity('🔄 Score réinitialisé');
    }
}

// Activity Logger
function logActivity(message) {
    const log = document.getElementById('activityLog');
    const timestamp = new Date().toLocaleTimeString('fr-FR');
    
    const entry = document.createElement('div');
    entry.style.padding = '10px';
    entry.style.borderBottom = '1px solid #ddd';
    entry.innerHTML = `<strong>[${timestamp}]</strong> ${message}`;
    
    log.insertBefore(entry, log.firstChild);
    
    // Keep only last 20 entries
    if (log.children.length > 20) {
        log.removeChild(log.lastChild);
    }
}

// Listen to bot detector events
if (window.botDetector) {
    // Override logSuspiciousActivity to also update our UI
    const originalLog = window.botDetector.logSuspiciousActivity.bind(window.botDetector);
    window.botDetector.logSuspiciousActivity = function(reason, score) {
        originalLog(reason, score);
        logActivity(`${reason} (+${score} points)`);
    };
}

// Initial log
logActivity('✅ Système de détection initialisé');
