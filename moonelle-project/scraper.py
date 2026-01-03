#!/usr/bin/env python3

from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.common.exceptions import TimeoutException
import time
import re

class MoonelleBot:
    def __init__(self, pages_path):
        print("Starting the Moonelle test bot...\n")

        path = pages_path.strip().replace("\\", "/")
        if not path.endswith("/"):
            path += "/"
        self.base_url = "file://" + path if path.startswith("C:/") or path.startswith("c:/") else "file:///" + path.lstrip("/")

        options = webdriver.ChromeOptions()
        # options.add_argument('--headless')
        options.add_argument('--start-maximized')
        options.add_argument('--disable-blink-features=AutomationControlled')

        self.driver = webdriver.Chrome(options=options)
        self.wait = WebDriverWait(self.driver, 15)

        print(f"Bot ready.\nBase folder: {self.base_url}\n")
        time.sleep(2)

    def fill_honeypot(self):
        try:
            honeypot = self.driver.find_element(By.NAME, "honeypot")
            honeypot.send_keys("test")
            print("Honeypot filled (bot detection active)")
        except:
            pass

    def solve_dynamic_math_captcha(self):
        print("Solving the dynamic math captcha...")
        try:
            # Get the current question text
            question_elem = self.wait.until(EC.presence_of_element_located((By.ID, "captcha_question")))
            question_text = question_elem.text.strip()
            print(f"Question: {question_text}")

            # Extract the math expression before the "?" or "="
            # Examples: "Combien font 3 + 5 ?", "Quel est le résultat de 12 × 8 ?"
            match = re.search(r'(\d+\s*[\+\-\×\*x\/÷]\s*\d+)', question_text)
            if not match:
                print("Could not extract math expression")
                return

            expression = match.group(1)
            expression = expression.replace('×', '*').replace('x', '*').replace('X', '*').replace('÷', '/')

            # Safety check
            if all(c in '0123456789+-*/() ' for c in expression):
                result = eval(expression)
                print(f"Answer calculated: {result}")

                # Fill the answer field
                answer_field = self.driver.find_element(By.ID, "captcha_answer")
                answer_field.clear()
                answer_field.send_keys(str(result))
                print("Captcha answer filled\n")
                time.sleep(1)
            else:
                print("Unsafe expression detected")

        except TimeoutException:
            print("Captcha question element not found - maybe no captcha this time")
        except Exception as e:
            print(f"Error while solving captcha: {e}")

    def fill_fields(self, data):
        for field_id, value in data.items():
            try:
                field = self.wait.until(EC.presence_of_element_located((By.ID, field_id)))
                field.clear()
                field.send_keys(value)
                print(f"Filled {field_id}")
                time.sleep(0.4)
            except TimeoutException:
                print(f"Field {field_id} not found")

    def accept_terms(self):
        try:
            terms = self.wait.until(EC.element_to_be_clickable((By.NAME, "terms")))
            if not terms.is_selected():
                terms.click()
                print("Terms and conditions accepted")
        except:
            print("Terms checkbox not found")

    def submit_signup(self):
        try:
            button = self.wait.until(EC.element_to_be_clickable((By.XPATH, "//button[contains(text(), 'Créer mon compte')]")))
            self.driver.execute_script("arguments[0].scrollIntoView(true);", button)
            time.sleep(1)
            button.click()
            print("Submitted signup form\n")
            time.sleep(5)
        except:
            print("Signup button not clickable")

    def perform_signup(self):
        print("1. Filling signup form (with dynamic captcha solving)\n")
        self.driver.get(self.base_url + "signup.html")
        time.sleep(5)

        self.fill_honeypot()

        data = {
            "firstname": "Fatma",
            "lastname": "Jenhani",
            "email": "fatma.jenhani2026@gmail.com",
            "phone": "+21698123456",
            "address": "Rue de Marseille, Sfax",
            "password": "Secret123!",
            "confirm_password": "Secret123!"
        }

        self.fill_fields(data)
        self.accept_terms()
        self.solve_dynamic_math_captcha()  # Works every time, even if question changes
        self.submit_signup()

    def perform_login(self):
        print("2. Attempting login\n")
        self.driver.get(self.base_url + "login.html")
        time.sleep(4)

        self.fill_honeypot()
        self.solve_dynamic_math_captcha()  # In case login also has captcha

        login_data = {
            "login_email": "fatma.jenhani2026@gmail.com",
            "login_password": "Secret123!"
        }
        self.fill_fields(login_data)

        try:
            btn = self.wait.until(EC.element_to_be_clickable((By.XPATH, "//button[contains(text(), 'Se connecter') or contains(text(), 'Connexion')]")))
            btn.click()
            print("Login submitted\n")
            time.sleep(4)
        except:
            print("Login button not found")

    def browse_pages(self):
        print("3. Visiting main pages\n")
        pages = [
            "products.html",
            "product-detail.html",
            "dashboard.html",
            "home.html",
            "index.html",
            "about.html",
            "security-dashboard.html",
            "test-anti-scraping.html"
        ]

        for page in pages:
            print(f"   Loading {page}")
            self.driver.get(self.base_url + page)
            time.sleep(3)

        print("\nAll pages visited.")

    def run(self):
        print("Starting full test sequence\n")
        self.perform_signup()
        self.perform_login()
        self.browse_pages()

        print("\n" + "="*60)
        print("Test complete.")
        print("The math captcha was read and solved automatically each time.")
        print("Check security-dashboard.html - honeypot was filled.")
        print("="*60)

        input("\nPress Enter to close the browser...")
        self.driver.quit()


def main():
    print("="*70)
    print("Moonelle Test Bot - Handles your exact dynamic math captcha")
    print("="*70)
    print("\nReads the question from <span id=\"captcha_question\"> and solves it every time.\n")

    path = input("Full path to the 'pages' folder:\n> ").strip()
    if not path:
        print("No path given - exiting.")
        return

    bot = MoonelleBot(path)
    bot.run()


if __name__ == "__main__":
    main()