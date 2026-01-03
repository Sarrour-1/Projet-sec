/**
 * Moonelle Bot Scraper - Version Node.js/Puppeteer
 * Script de test automatisé pour déclencher les détections anti-scraping
 */

const puppeteer = require('puppeteer');
const path = require('path');

class MoonelleBotScraper {
    constructor(projectPath) {
        this.projectPath = projectPath;
        this.browser = null;
        this.page = null;
    }

    async init() {
        console.log('🤖 Initialisation du Bot Scraper Moonelle...\n');
        
        this.browser = await puppeteer.launch({
            headless: false,  // Afficher le navigateur
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });
        
        this.page = await this.browser.newPage();
        
        // Ajouter un délai minimal entre actions
        this.page.setDefaultTimeout(5000);
        
        console.log('✅ Bot initialisé avec succès');
        console.log(`📁 Chemin projet: ${this.projectPath}\n`);
    }

    async rapidClicks(selector, count = 20) {
        console.log(`⚡ Clics rapides: ${count} clics sur ${selector}...`);
        
        try {
            for (let i = 0; i < count; i++) {
                await this.page.click(selector);
                await this.page.waitForTimeout(10);  // 10ms entre chaque clic
            }
            console.log(`✅ ${count} clics effectués en ${count * 10}ms\n`);
        } catch (error) {
            console.log(`⚠️  Erreur lors des clics: ${error.message}\n`);
        }
    }

    async fillFormInstantly(formData) {
        console.log('⚡ Remplissage instantané du formulaire...');
        const startTime = Date.now();
        
        for (const [fieldId, value] of Object.entries(formData)) {
            try {
                await this.page.type(`#${fieldId}`, value, { delay: 0 });  // Pas de délai
            } catch (error) {
                console.log(`⚠️  Champ ${fieldId} introuvable`);
            }
        }
        
        const elapsed = Date.now() - startTime;
        console.log(`✅ Formulaire rempli en ${elapsed}ms`);
        
        if (elapsed < 1000) {
            console.log('🚨 ALERTE: Formulaire rempli trop rapidement (< 1s) - BOT DÉTECTÉ!\n');
        }
        
        return elapsed;
    }

    async fillHoneypot() {
        console.log('🍯 Tentative de remplissage du honeypot...');
        
        try {
            await this.page.type('input[name="honeypot"]', 'bot_was_here');
            console.log('🚨 HONEYPOT REMPLI - BOT CONFIRMÉ!\n');
            return true;
        } catch (error) {
            console.log('⚠️  Honeypot non trouvé\n');
            return false;
        }
    }

    async noMouseMovement(duration = 10) {
        console.log(`🖱️ Pas de mouvement de souris pendant ${duration}s...`);
        await this.page.waitForTimeout(duration * 1000);
        console.log('✅ Test terminé - Aucun mouvement de souris\n');
    }

    async spamRequests(count = 20) {
        console.log(`📡 Spam de ${count} requêtes...`);
        const startTime = Date.now();
        
        for (let i = 0; i < count; i++) {
            await this.page.evaluate(() => {
                fetch(window.location.href).then(r => console.log('Request sent'));
            });
        }
        
        const elapsed = Date.now() - startTime;
        console.log(`✅ ${count} requêtes en ${elapsed}ms`);
        
        if (elapsed < 2000) {
            console.log('🚨 ALERTE: Trop de requêtes trop rapidement - RATE LIMITING!\n');
        }
    }

    async scrapeAllData() {
        console.log('📊 Scraping de toutes les données...');
        
        try {
            const productData = await this.page.evaluate(() => {
                const products = document.querySelectorAll('.product-card');
                const data = [];
                
                products.forEach(product => {
                    try {
                        const name = product.querySelector('.product-name')?.textContent;
                        const price = product.querySelector('.product-price')?.textContent;
                        data.push({ name, price });
                    } catch (e) {}
                });
                
                return data;
            });
            
            console.log(`📦 Produits trouvés: ${productData.length}`);
            productData.forEach((p, i) => {
                console.log(`  ${i + 1}. ${p.name} - ${p.price}`);
            });
            console.log(`✅ ${productData.length} produits scrapés\n`);
            
            return productData;
        } catch (error) {
            console.log(`❌ Erreur de scraping: ${error.message}\n`);
            return [];
        }
    }

    async testScenario1_LoginAttack() {
        console.log('\n' + '='.repeat(60));
        console.log('🔴 SCÉNARIO 1: ATTAQUE LOGIN');
        console.log('='.repeat(60) + '\n');
        
        const loginUrl = `file://${this.projectPath}/frontend/pages/login.html`;
        console.log(`🌐 Ouverture de ${loginUrl}\n`);
        
        await this.page.goto(loginUrl);
        await this.page.waitForTimeout(1000);
        
        // 1. Pas de mouvement de souris
        await this.noMouseMovement(5);
        
        // 2. Remplir honeypot
        await this.fillHoneypot();
        
        // 3. Remplir formulaire très rapidement
        const formData = {
            'login_email': 'bot@attacker.com',
            'login_password': 'password123'
        };
        await this.fillFormInstantly(formData);
        
        // 4. Clics rapides sur le bouton
        try {
            await this.rapidClicks('button[type="submit"]', 10);
        } catch (error) {
            console.log('⚠️  Bouton submit introuvable\n');
        }
        
        await this.page.waitForTimeout(3000);
        
        console.log('✅ Scénario 1 terminé');
        console.log('📊 Score de suspicion attendu: 100+ (BLOCAGE)\n');
    }

    async testScenario2_SignupSpam() {
        console.log('\n' + '='.repeat(60));
        console.log('🔴 SCÉNARIO 2: SPAM SIGNUP');
        console.log('='.repeat(60) + '\n');
        
        const signupUrl = `file://${this.projectPath}/frontend/pages/signup.html`;
        
        for (let i = 0; i < 5; i++) {
            console.log(`🤖 Création du compte ${i + 1}/5...\n`);
            
            await this.page.goto(signupUrl);
            await this.page.waitForTimeout(500);
            
            // Remplir honeypot
            await this.fillHoneypot();
            
            // Remplir formulaire instantanément
            const formData = {
                'firstname': `Bot${i}`,
                'lastname': `Scraper${i}`,
                'email': `bot${i}@attacker.com`,
                'phone': `+21620${String(i).padStart(6, '0')}`,
                'address': `Bot Street ${i}`,
                'password': 'bot123',
                'confirmPassword': 'bot123'
            };
            
            await this.fillFormInstantly(formData);
            
            // Soumettre
            try {
                await this.page.click('button[type="submit"]');
                await this.page.waitForTimeout(300);
            } catch (error) {
                console.log(`⚠️  Erreur soumission: ${error.message}\n`);
            }
        }
        
        console.log('✅ Scénario 2 terminé');
        console.log('📊 5 comptes créés en moins de 10s\n');
    }

    async testScenario3_ProductScraping() {
        console.log('\n' + '='.repeat(60));
        console.log('🔴 SCÉNARIO 3: SCRAPING PRODUITS');
        console.log('='.repeat(60) + '\n');
        
        const productsUrl = `file://${this.projectPath}/frontend/pages/products.html`;
        console.log(`🌐 Ouverture de ${productsUrl}\n`);
        
        await this.page.goto(productsUrl);
        await this.page.waitForTimeout(2000);
        
        // 1. Pas de mouvement de souris
        await this.noMouseMovement(3);
        
        // 2. Scraper tous les produits
        await this.scrapeAllData();
        
        // 3. Spam de requêtes
        await this.spamRequests(25);
        
        // 4. Cliquer sur tous les produits très rapidement
        console.log('⚡ Clics rapides sur tous les produits...');
        try {
            const products = await this.page.$$('.product-card');
            
            for (let i = 0; i < Math.min(10, products.length); i++) {
                try {
                    await products[i].click();
                    await this.page.waitForTimeout(50);
                    await this.page.goBack();
                    await this.page.waitForTimeout(50);
                    console.log(`  Produit ${i + 1}/10 cliqué`);
                } catch (error) {}
            }
        } catch (error) {
            console.log(`⚠️  Erreur lors des clics produits: ${error.message}`);
        }
        
        console.log('\n✅ Scénario 3 terminé');
        console.log('📊 Scraping massif détecté\n');
    }

    async testScenario4_FormMarathon() {
        console.log('\n' + '='.repeat(60));
        console.log('🔴 SCÉNARIO 4: MARATHON FORMULAIRES');
        console.log('='.repeat(60) + '\n');
        
        const scenarios = [
            {
                page: 'signup.html',
                data: {
                    'firstname': 'Rapid',
                    'lastname': 'Filler',
                    'email': 'rapid@bot.com',
                    'phone': '+216987654321',
                    'address': 'Bot Avenue',
                    'password': 'fast123',
                    'confirmPassword': 'fast123'
                }
            },
            {
                page: 'login.html',
                data: {
                    'login_email': 'test@test.com',
                    'login_password': 'test123'
                }
            }
        ];
        
        for (const scenario of scenarios) {
            const url = `file://${this.projectPath}/frontend/pages/${scenario.page}`;
            console.log(`📄 Page: ${scenario.page}`);
            
            await this.page.goto(url);
            await this.page.waitForTimeout(300);
            
            await this.fillHoneypot();
            await this.fillFormInstantly(scenario.data);
            await this.page.waitForTimeout(500);
        }
        
        console.log('\n✅ Scénario 4 terminé');
        console.log('📊 Plusieurs formulaires remplis trop rapidement\n');
    }

    async testScenario5_SystematicNavigation() {
        console.log('\n' + '='.repeat(60));
        console.log('🔴 SCÉNARIO 5: NAVIGATION SYSTÉMATIQUE');
        console.log('='.repeat(60) + '\n');
        
        const pages = ['home.html', 'products.html', 'about.html', 'dashboard.html'];
        
        console.log('🤖 Navigation séquentielle prévisible...\n');
        
        for (let i = 0; i < pages.length; i++) {
            const url = `file://${this.projectPath}/frontend/pages/${pages[i]}`;
            console.log(`${i + 1}. Visite: ${pages[i]}`);
            
            await this.page.goto(url);
            await this.page.waitForTimeout(500);  // Temps fixe entre pages
            
            // Scraper rapidement
            try {
                const linkCount = await this.page.evaluate(() => {
                    return document.querySelectorAll('a').length;
                });
                console.log(`   Liens trouvés: ${linkCount}`);
            } catch (error) {}
        }
        
        console.log('\n✅ Scénario 5 terminé');
        console.log('📊 Pattern de navigation prévisible détecté\n');
    }

    async runAllAttackScenarios() {
        console.log('\n' + '='.repeat(70));
        console.log('🤖 DÉMARRAGE DE TOUS LES SCÉNARIOS D\'ATTAQUE');
        console.log('='.repeat(70));
        console.log('\n⚠️  Ce script va déclencher toutes les protections anti-scraping!');
        console.log('⚠️  Les alertes admin vont se remplir rapidement!\n');
        
        await this.page.waitForTimeout(2000);
        
        try {
            await this.testScenario1_LoginAttack();
            await this.page.waitForTimeout(2000);
            
            await this.testScenario2_SignupSpam();
            await this.page.waitForTimeout(2000);
            
            await this.testScenario3_ProductScraping();
            await this.page.waitForTimeout(2000);
            
            await this.testScenario4_FormMarathon();
            await this.page.waitForTimeout(2000);
            
            await this.testScenario5_SystematicNavigation();
            
            console.log('\n' + '='.repeat(70));
            console.log('✅ TOUS LES SCÉNARIOS TERMINÉS');
            console.log('='.repeat(70));
            console.log('\n📊 RÉSULTATS ATTENDUS:');
            console.log('  🔴 Score de suspicion: 100+');
            console.log('  🚨 Alertes admin: 10+');
            console.log('  🚫 Utilisateur bloqué: OUI');
            console.log('  🍯 Honeypot déclenché: OUI');
            console.log('  ⏱️  Rate limiting: OUI');
            console.log('\n💡 Allez sur security-dashboard.html pour voir toutes les alertes!\n');
            
        } catch (error) {
            console.log(`\n❌ Erreur: ${error.message}\n`);
        }
        
        console.log('⏸️  Le navigateur restera ouvert. Fermez-le manuellement.');
        console.log('🔍 Ouvrez la console (F12) pour voir les logs du bot-detector.\n');
    }

    async close() {
        if (this.browser) {
            console.log('🔒 Fermeture du navigateur...');
            await this.browser.close();
            console.log('✅ Navigateur fermé\n');
        }
    }
}

// Fonction principale
async function main() {
    console.log('='.repeat(70));
    console.log('🤖 MOONELLE BOT SCRAPER - VERSION NODE.JS/PUPPETEER');
    console.log('='.repeat(70));
    console.log('\nCe script va simuler un bot malveillant pour tester');
    console.log('le système de détection anti-scraping de Moonelle.\n');
    
    // Configuration du chemin
    const readline = require('readline').createInterface({
        input: process.stdin,
        output: process.stdout
    });
    
    console.log('📁 Configuration du chemin du projet:');
    console.log('   Entrez le chemin ABSOLU vers le dossier moonelle-project/');
    console.log('\n   Exemples:');
    console.log('   • macOS/Linux: /Users/nom/moonelle-project');
    console.log('   • Windows: C:/Users/nom/moonelle-project\n');
    
    const projectPath = await new Promise(resolve => {
        readline.question('Chemin du projet: ', answer => {
            readline.close();
            resolve(answer.trim() || process.cwd());
        });
    });
    
    console.log(`\n📁 Chemin utilisé: ${projectPath}`);
    console.log('\n⚠️  ATTENTION:');
    console.log('   • Ce script va générer beaucoup d\'alertes!');
    console.log('   • Le navigateur va s\'ouvrir et exécuter les tests');
    console.log('   • Pressez Ctrl+C pour arrêter à tout moment\n');
    
    const bot = new MoonelleBotScraper(projectPath);
    
    try {
        await bot.init();
        await bot.runAllAttackScenarios();
        
        // Attendre avant de fermer
        await new Promise(resolve => {
            const rl = require('readline').createInterface({
                input: process.stdin,
                output: process.stdout
            });
            rl.question('\nAppuyez sur Entrée pour fermer...', () => {
                rl.close();
                resolve();
            });
        });
        
    } catch (error) {
        console.error(`\n❌ Erreur fatale: ${error.message}`);
    } finally {
        await bot.close();
    }
}

// Lancer le script
if (require.main === module) {
    main().catch(console.error);
}

module.exports = MoonelleBotScraper;
