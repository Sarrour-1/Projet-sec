# Ghost in the Browser - Concept et Protection Anti-Scraping 👻

## 🎯 Qu'est-ce que "Ghost in the Browser" ?

Le concept **"Ghost in the Browser"** fait référence à l'idée que le navigateur devient un **point de contrôle et de défense** plutôt qu'un simple vecteur d'attaque. Le "fantôme" représente les mécanismes de détection invisibles qui surveillent le comportement de l'utilisateur pour distinguer un humain d'un bot.

### Vision Traditionnelle vs. Ghost in the Browser

```
AVANT (Navigateur = Vecteur d'attaque) :
Bot/Scraper → Navigateur → Serveur → Données volées ❌

APRÈS (Ghost in the Browser - Défense) :
Bot/Scraper → Navigateur [DÉTECTION] → Blocage → Protection ✅
                          ↓
                    Alertes Admin
```

---

## 🔍 Différences : Humain vs. Automatisation

### 1. **Navigation et Comportement**

| Caractéristique | Humain 👤 | Bot/Scraper 🤖 |
|----------------|-----------|----------------|
| Mouvement de souris | Aléatoire, courbes naturelles | Absent ou linéaire |
| Vitesse de clic | Variable (200-800ms) | Constant ou très rapide (<50ms) |
| Scroll | Progressif, irrégulier | Régulier ou absent |
| Temps sur page | Variable (5-60s) | Très court (<1s) |
| Pattern de navigation | Imprévisible | Séquentiel, prévisible |

### 2. **Requêtes HTTP**

| Caractéristique | Humain 👤 | Bot/Scraper 🤖 |
|----------------|-----------|----------------|
| User-Agent | Cohérent avec le navigateur | Souvent générique ou absent |
| Headers HTTP | Complets | Incomplets ou incohérents |
| Cookies | Acceptés et persistants | Absents ou non persistants |
| JavaScript | Activé et fonctionnel | Désactivé ou limité |
| Fingerprint | Stable dans une session | Change fréquemment |

### 3. **Interactions avec le DOM**

| Caractéristique | Humain 👤 | Bot/Scraper 🤖 |
|----------------|-----------|----------------|
| Events JavaScript | Focus, blur, mousemove | Absents |
| Timing d'interaction | Variable | Trop rapide ou trop régulier |
| Ordre des actions | Logique mais varié | Séquentiel strict |

---

## 🛡️ Techniques de Protection Anti-Scraping

### **Niveau 1 : Détection Passive** (Observation)

#### A. Analyse du Comportement de Navigation
```javascript
// Détecte l'absence de mouvement de souris
let mouseMovements = 0;
document.addEventListener('mousemove', () => mouseMovements++);

// Après 5 secondes, vérifie
setTimeout(() => {
    if (mouseMovements < 5) {
        // Suspect : comportement de bot
        reportSuspiciousActivity('no_mouse_movement');
    }
}, 5000);
```

#### B. Analyse du Timing
```javascript
// Mesure le temps entre les clics
let lastClickTime = 0;
document.addEventListener('click', (e) => {
    const now = Date.now();
    const timeDiff = now - lastClickTime;
    
    if (timeDiff < 50) {
        // Clics trop rapides (bot)
        reportSuspiciousActivity('rapid_clicking');
    }
    lastClickTime = now;
});
```

#### C. Browser Fingerprinting
```javascript
// Collecte des informations du navigateur
const fingerprint = {
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    language: navigator.language,
    screenResolution: `${screen.width}x${screen.height}`,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    plugins: Array.from(navigator.plugins).map(p => p.name),
    canvas: getCanvasFingerprint(),
    webGL: getWebGLFingerprint()
};
```

### **Niveau 2 : Détection Active** (Challenges)

#### A. CAPTCHA
- **Google reCAPTCHA v3** : Score de confiance (0-1)
- **hCaptcha** : Challenge visuel
- **Custom CAPTCHA** : Questions personnalisées

#### B. Honeypots (Pièges)
```html
<!-- Champ invisible pour les humains, visible pour les bots -->
<input type="text" name="honeypot" style="display: none;">
```

#### C. Timing Challenges
```javascript
// Mesure le temps de remplissage d'un formulaire
const formStartTime = Date.now();

form.addEventListener('submit', (e) => {
    const fillTime = Date.now() - formStartTime;
    
    if (fillTime < 2000) {
        // Formulaire rempli trop vite (bot)
        e.preventDefault();
        showCaptcha();
    }
});
```

### **Niveau 3 : Protection Active** (Blocage)

#### A. Rate Limiting
```javascript
// Limite le nombre de requêtes par minute
const requestCounts = new Map();

function checkRateLimit(userId) {
    const now = Date.now();
    const userRequests = requestCounts.get(userId) || [];
    
    // Garde seulement les requêtes de la dernière minute
    const recentRequests = userRequests.filter(time => now - time < 60000);
    
    if (recentRequests.length >= 20) {
        // Trop de requêtes
        return false; // Bloqué
    }
    
    recentRequests.push(now);
    requestCounts.set(userId, recentRequests);
    return true; // Autorisé
}
```

#### B. Obfuscation des Données
```javascript
// Rend les données difficiles à extraire
function obfuscateData(data) {
    // Mélange l'ordre des éléments
    // Ajoute du contenu factice
    // Encode en base64
    // Utilise des classes CSS aléatoires
}
```

#### C. Watermarking
```javascript
// Ajoute des identifiants uniques aux données
function watermarkContent(content, userId) {
    return content + `<!-- User:${userId} Time:${Date.now()} -->`;
}
```

---

## 🚨 Système d'Alertes Admin

### Types d'Alertes

1. **Alerte Basse** 🟡
   - Comportement légèrement suspect
   - Augmentation du monitoring

2. **Alerte Moyenne** 🟠
   - Comportement suspect confirmé
   - Challenge CAPTCHA déclenché

3. **Alerte Haute** 🔴
   - Activité malveillante détectée
   - Blocage immédiat
   - Notification admin

### Dashboard Admin d'Alertes

```
┌─────────────────────────────────────────┐
│  🚨 Alertes de Sécurité - Moonelle     │
├─────────────────────────────────────────┤
│  🔴 Haute   : 3 alertes                │
│  🟠 Moyenne : 12 alertes               │
│  🟡 Basse   : 45 alertes               │
├─────────────────────────────────────────┤
│  IP Bloquées : 8                       │
│  Utilisateurs Suspendus : 2            │
│  CAPTCHAs Résolus : 156 / 180 (87%)   │
└─────────────────────────────────────────┘

Dernières Activités Suspectes :
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🔴 2026-01-02 16:45  IP: 192.168.1.100
   └─ Tentative de scraping détectée
   └─ 500 requêtes en 10 secondes
   └─ Action: IP bloquée

🟠 2026-01-02 16:40  User: alice@example.com
   └─ CAPTCHA échoué 3 fois
   └─ Temps de réponse: <1s (suspect)
   └─ Action: Compte temporairement suspendu
```

---

## 🎯 Stratégies de Défense Progressive

### Niveau 1 : Observation Silencieuse
- Collecter les métriques
- Score de confiance
- Pas d'intervention

### Niveau 2 : Friction Douce
- Ajouter des délais
- Demander une action supplémentaire
- Limiter légèrement l'accès

### Niveau 3 : Challenge Actif
- CAPTCHA
- Vérification email/SMS
- Questions de sécurité

### Niveau 4 : Blocage Partiel
- Limiter les fonctionnalités
- Masquer certaines données
- Réduire la vitesse

### Niveau 5 : Blocage Total
- Bannir l'IP
- Suspendre le compte
- Rediriger vers page d'erreur

---

## 💡 Limites des Protections

### Côté Client (JavaScript)
❌ Peut être désactivé
❌ Code visible et analysable
❌ Contournable avec des navigateurs headless avancés

### Côté Serveur
❌ Ne voit pas le comportement dans le navigateur
❌ Peut être trompé avec des proxies/VPN
❌ Difficile de distinguer bot sophistiqué d'humain

### Solution Hybride ✅
Combiner les deux approches pour une défense en profondeur

---

## 🔐 Bonnes Pratiques

1. **Ne jamais faire confiance au client seul**
2. **Valider côté serveur**
3. **Logger toutes les tentatives suspectes**
4. **Adapter les protections au niveau de menace**
5. **Éviter de révéler les mécanismes de détection**
6. **Mettre à jour régulièrement les défenses**
7. **Équilibrer sécurité et expérience utilisateur**

---

## 📚 Résumé

Le concept **Ghost in the Browser** transforme le navigateur en gardien intelligent qui :

✅ **Observe** le comportement en silence
✅ **Détecte** les patterns de bots
✅ **Challenge** les utilisateurs suspects
✅ **Protège** les données sensibles
✅ **Alerte** les administrateurs
✅ **Bloque** les menaces confirmées

**Le navigateur n'est plus une simple fenêtre vers les données, mais un rempart intelligent contre l'automatisation abusive.** 👻🛡️

---

© 2026 Moonelle - Documentation Anti-Scraping
