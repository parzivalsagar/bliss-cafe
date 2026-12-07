import unittest

from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import WebDriverWait

BASE_URL = "http://localhost:5173"
TEST_EMAIL = "test@gmail.com"
TEST_PASSWORD = "Test123"
WAIT_SECONDS = 10


class CoffeeShopTests(unittest.TestCase):
    """Small Selenium suite for Brew Bliss Cafe.

    Start the backend (port 5000) and frontend (port 5173) before running:
        python -m unittest test_coffee_shop.py -v
    """

    @classmethod
    def setUpClass(cls):
        cls.driver = webdriver.Chrome()
        cls.driver.maximize_window()
        cls.wait = WebDriverWait(cls.driver, WAIT_SECONDS)

    @classmethod
    def tearDownClass(cls):
        cls.driver.quit()

    def setUp(self):
        self.driver.get(f"{BASE_URL}/login")
        self.wait.until(EC.presence_of_element_located((By.ID, "login-btn")))

    def find(self, element_id):
        return self.wait.until(
            EC.presence_of_element_located((By.ID, element_id))
        )

    def click(self, element_id):
        self.wait.until(EC.element_to_be_clickable((By.ID, element_id))).click()

    def login(self, email=TEST_EMAIL, password=TEST_PASSWORD):
        self.find("email").send_keys(email)
        self.find("password").send_keys(password)
        self.click("login-btn")
        self.wait.until(EC.url_contains("/home"))

    def test_01_login_page_loads(self):
        for element_id in ("email", "password", "login-btn", "register-tab-btn"):
            self.assertTrue(self.find(element_id).is_displayed())

    def test_02_empty_login_validation(self):
        self.click("login-btn")
        self.assertEqual(self.find("form-error").text, "Email is required.")

    def test_03_invalid_credentials(self):
        self.login("wrong@gmail.com", "wrong123")
        self.assertIn("Invalid email or password", self.find("form-error").text)

    def test_04_successful_login_and_welcome(self):
        self.login()
        self.assertIn("/home", self.driver.current_url)
        self.assertTrue(self.find("welcome-message").is_displayed())

    def test_05_show_hide_password(self):
        self.find("password").send_keys("Test123")
        self.click("show-password-btn")
        self.assertEqual(self.find("password").get_attribute("type"), "text")
        self.click("show-password-btn")
        self.assertEqual(self.find("password").get_attribute("type"), "password")

    def test_06_add_to_cart_and_total(self):
        self.login()
        self.click("nav-menu")
        self.wait.until(EC.presence_of_element_located((By.ID, "coffee-menu")))
        self.click("add-to-cart-3")
        self.click("add-to-cart-5")
        self.click("cart-btn")
        self.wait.until(EC.presence_of_element_located((By.ID, "cart-table")))
        self.assertEqual(self.find("cart-total").text, "₹300")
        self.click("remove-from-cart-3")
        self.click("remove-from-cart-5")
        self.wait.until(EC.presence_of_element_located((By.ID, "empty-cart-message")))

    def test_07_checkout_and_order_history(self):
        self.login()
        self.click("nav-menu")
        self.click("add-to-cart-1")
        self.click("cart-btn")
        self.click("checkout-btn")
        confirmation = self.find("order-confirmation").text
        self.assertIn("placed successfully", confirmation)
        self.click("nav-orders")
        table = self.wait.until(EC.presence_of_element_located((By.ID, "orders-table")))
        self.assertIn("Cappuccino", table.text)
        self.assertIn("Pending", table.text)

    def test_08_logout_and_protected_route(self):
        self.login()
        self.click("logout-btn")
        self.wait.until(EC.url_contains("/login"))
        self.driver.get(f"{BASE_URL}/cart")
        self.wait.until(EC.url_contains("/login"))
        self.assertTrue(self.find("email").is_displayed())


if __name__ == "__main__":
    unittest.main()
