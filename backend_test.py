#!/usr/bin/env python3

import requests
import sys
import json
from datetime import datetime
from typing import Dict, Any, Optional

class FeminaGlowAPITester:
    def __init__(self, base_url="https://haircare-shop-2.preview.emergentagent.com/api"):
        self.base_url = base_url
        self.token = None
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []
        self.session = requests.Session()
        
        # Test data storage
        self.test_category_id = None
        self.test_product_id = None
        self.test_order_id = None
        self.test_coupon_id = None
        self.test_review_id = None

    def log(self, message: str, level: str = "INFO"):
        """Log test messages with timestamp"""
        timestamp = datetime.now().strftime("%H:%M:%S")
        print(f"[{timestamp}] {level}: {message}")

    def run_test(self, name: str, method: str, endpoint: str, expected_status: int, 
                 data: Optional[Dict] = None, headers: Optional[Dict] = None) -> tuple[bool, Dict]:
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint.lstrip('/')}"
        test_headers = {'Content-Type': 'application/json'}
        
        if self.token:
            test_headers['Authorization'] = f'Bearer {self.token}'
        
        if headers:
            test_headers.update(headers)

        self.tests_run += 1
        self.log(f"Testing {name}... ({method} {endpoint})")
        
        try:
            if method == 'GET':
                response = self.session.get(url, headers=test_headers)
            elif method == 'POST':
                response = self.session.post(url, json=data, headers=test_headers)
            elif method == 'PUT':
                response = self.session.put(url, json=data, headers=test_headers)
            elif method == 'DELETE':
                response = self.session.delete(url, headers=test_headers)
            else:
                raise ValueError(f"Unsupported method: {method}")

            success = response.status_code == expected_status
            
            if success:
                self.tests_passed += 1
                self.log(f"✅ PASSED - Status: {response.status_code}", "SUCCESS")
                try:
                    return True, response.json() if response.content else {}
                except:
                    return True, {}
            else:
                self.log(f"❌ FAILED - Expected {expected_status}, got {response.status_code}", "ERROR")
                try:
                    error_detail = response.json()
                    self.log(f"   Error details: {error_detail}", "ERROR")
                except:
                    self.log(f"   Response text: {response.text[:200]}", "ERROR")
                
                self.failed_tests.append({
                    'name': name,
                    'endpoint': endpoint,
                    'expected': expected_status,
                    'actual': response.status_code,
                    'error': response.text[:200]
                })
                return False, {}

        except Exception as e:
            self.log(f"❌ FAILED - Exception: {str(e)}", "ERROR")
            self.failed_tests.append({
                'name': name,
                'endpoint': endpoint,
                'expected': expected_status,
                'actual': 'Exception',
                'error': str(e)
            })
            return False, {}

    def test_health_check(self):
        """Test basic API health"""
        self.log("=== Testing API Health ===")
        success, response = self.run_test("API Health Check", "GET", "/", 200)
        if success:
            self.log(f"API Response: {response.get('message', 'No message')}")
        return success

    def test_authentication(self):
        """Test admin authentication"""
        self.log("=== Testing Authentication ===")
        
        # Test login with correct credentials
        login_data = {"username": "admin", "password": "admin123"}
        success, response = self.run_test("Admin Login", "POST", "/auth/login", 200, login_data)
        
        if success and 'token' in response:
            self.token = response['token']
            self.log(f"✅ Login successful, token received")
            return True
        else:
            self.log("❌ Login failed - no token received")
            return False

    def test_categories(self):
        """Test category management"""
        self.log("=== Testing Categories ===")
        
        # Get categories
        success, categories = self.run_test("Get Categories", "GET", "/categories", 200)
        if success:
            self.log(f"Found {len(categories)} categories")
        
        # Create test category
        category_data = {
            "name": "Test Category",
            "name_ar": "فئة تجريبية",
            "image": "https://images.unsplash.com/photo-1755034074327-9dcbdaf36981?w=400"
        }
        success, response = self.run_test("Create Category", "POST", "/categories", 200, category_data)
        if success and 'id' in response:
            self.test_category_id = response['id']
            self.log(f"✅ Created test category with ID: {self.test_category_id}")
        
        return success

    def test_products(self):
        """Test product management"""
        self.log("=== Testing Products ===")
        
        # Get products
        success, products = self.run_test("Get Products", "GET", "/products", 200)
        if success:
            self.log(f"Found {len(products)} products")
        
        # Create test product (requires category)
        if self.test_category_id:
            product_data = {
                "name": "Test Product",
                "name_ar": "منتج تجريبي",
                "description": "Test product description",
                "description_ar": "وصف المنتج التجريبي",
                "price": 99.99,
                "category_id": self.test_category_id,
                "stock": 10,
                "image": "https://images.unsplash.com/photo-1747858989102-cca0f4dc4a11?w=400"
            }
            success, response = self.run_test("Create Product", "POST", "/products", 200, product_data)
            if success and 'id' in response:
                self.test_product_id = response['id']
                self.log(f"✅ Created test product with ID: {self.test_product_id}")
                
                # Test get single product
                self.run_test("Get Single Product", "GET", f"/products/{self.test_product_id}", 200)
        
        # Test product search and filtering
        self.run_test("Search Products", "GET", "/products?search=test", 200)
        self.run_test("Filter by Price", "GET", "/products?min_price=50&max_price=150", 200)
        
        return success

    def test_reviews(self):
        """Test review system"""
        self.log("=== Testing Reviews ===")
        
        if not self.test_product_id:
            self.log("⚠️ Skipping reviews test - no test product available")
            return True
        
        # Get reviews for product
        success, reviews = self.run_test("Get Product Reviews", "GET", f"/products/{self.test_product_id}/reviews", 200)
        if success:
            self.log(f"Found {len(reviews)} reviews for test product")
        
        # Create test review
        review_data = {
            "customer_name": "Test Customer",
            "rating": 5,
            "comment": "Great product! Highly recommended."
        }
        success, response = self.run_test("Create Review", "POST", f"/products/{self.test_product_id}/reviews", 200, review_data)
        if success and 'id' in response:
            self.test_review_id = response['id']
            self.log(f"✅ Created test review with ID: {self.test_review_id}")
        
        return success

    def test_coupons(self):
        """Test coupon management"""
        self.log("=== Testing Coupons ===")
        
        # Get coupons (requires auth)
        success, coupons = self.run_test("Get Coupons", "GET", "/coupons", 200)
        if success:
            self.log(f"Found {len(coupons)} coupons")
        
        # Create test coupon
        coupon_data = {
            "code": "TEST20",
            "discount_percentage": 20.0,
            "min_purchase": 100.0,
            "max_uses": 10,
            "active": True
        }
        success, response = self.run_test("Create Coupon", "POST", "/coupons", 200, coupon_data)
        if success and 'id' in response:
            self.test_coupon_id = response['id']
            self.log(f"✅ Created test coupon with ID: {self.test_coupon_id}")
        
        # Test coupon validation
        self.run_test("Validate Coupon", "GET", "/coupons/validate/TEST20", 200)
        self.run_test("Validate Invalid Coupon", "GET", "/coupons/validate/INVALID", 404)
        
        return success

    def test_orders(self):
        """Test order management"""
        self.log("=== Testing Orders ===")
        
        # Create test order
        order_data = {
            "customer_name": "Test Customer",
            "phone": "0501234567",
            "address": "Test Address, Riyadh, Saudi Arabia",
            "notes": "Test order notes",
            "items": [
                {
                    "product_id": self.test_product_id or "test-product-id",
                    "product_name": "Test Product",
                    "price": 99.99,
                    "quantity": 2
                }
            ],
            "subtotal": 199.98,
            "discount": 0.0,
            "total": 199.98,
            "coupon_code": None,
            "status": "new"
        }
        success, response = self.run_test("Create Order", "POST", "/orders", 200, order_data)
        if success and 'id' in response:
            self.test_order_id = response['id']
            self.log(f"✅ Created test order with ID: {self.test_order_id}")
        
        # Get orders (requires auth)
        success, orders = self.run_test("Get Orders", "GET", "/orders", 200)
        if success:
            self.log(f"Found {len(orders)} orders")
        
        # Test order status update
        if self.test_order_id:
            # Note: This endpoint expects form data, not JSON
            headers = {'Content-Type': 'application/x-www-form-urlencoded'}
            import urllib.parse
            form_data = urllib.parse.urlencode({'status': 'processing'})
            
            try:
                url = f"{self.base_url}/orders/{self.test_order_id}/status"
                response = self.session.put(url, data=form_data, headers={
                    'Authorization': f'Bearer {self.token}',
                    'Content-Type': 'application/x-www-form-urlencoded'
                })
                if response.status_code == 200:
                    self.tests_passed += 1
                    self.log("✅ Order status update successful")
                else:
                    self.log(f"❌ Order status update failed: {response.status_code}")
                self.tests_run += 1
            except Exception as e:
                self.log(f"❌ Order status update exception: {e}")
                self.tests_run += 1
        
        return success

    def test_file_upload(self):
        """Test file upload functionality"""
        self.log("=== Testing File Upload ===")
        
        # Create a simple test file
        test_file_content = b"fake image content"
        files = {'file': ('test.jpg', test_file_content, 'image/jpeg')}
        
        try:
            url = f"{self.base_url}/upload"
            response = self.session.post(url, files=files, headers={
                'Authorization': f'Bearer {self.token}'
            })
            
            self.tests_run += 1
            if response.status_code == 200:
                self.tests_passed += 1
                self.log("✅ File upload successful")
                try:
                    result = response.json()
                    self.log(f"   Upload URL: {result.get('url', 'No URL returned')}")
                except:
                    pass
                return True
            else:
                self.log(f"❌ File upload failed: {response.status_code}")
                return False
        except Exception as e:
            self.log(f"❌ File upload exception: {e}")
            self.tests_run += 1
            return False

    def cleanup_test_data(self):
        """Clean up test data"""
        self.log("=== Cleaning Up Test Data ===")
        
        # Delete test coupon
        if self.test_coupon_id:
            self.run_test("Delete Test Coupon", "DELETE", f"/coupons/{self.test_coupon_id}", 200)
        
        # Delete test product
        if self.test_product_id:
            self.run_test("Delete Test Product", "DELETE", f"/products/{self.test_product_id}", 200)
        
        # Delete test category
        if self.test_category_id:
            self.run_test("Delete Test Category", "DELETE", f"/categories/{self.test_category_id}", 200)

    def run_all_tests(self):
        """Run all API tests"""
        self.log("🚀 Starting Femina Glow API Tests")
        self.log(f"Testing against: {self.base_url}")
        
        # Test sequence
        tests = [
            ("API Health", self.test_health_check),
            ("Authentication", self.test_authentication),
            ("Categories", self.test_categories),
            ("Products", self.test_products),
            ("Reviews", self.test_reviews),
            ("Coupons", self.test_coupons),
            ("Orders", self.test_orders),
            ("File Upload", self.test_file_upload),
        ]
        
        for test_name, test_func in tests:
            try:
                success = test_func()
                if not success and test_name in ["API Health", "Authentication"]:
                    self.log(f"❌ Critical test '{test_name}' failed. Stopping tests.")
                    break
            except Exception as e:
                self.log(f"❌ Test '{test_name}' crashed: {e}", "ERROR")
        
        # Cleanup
        self.cleanup_test_data()
        
        # Print summary
        self.print_summary()
        
        return self.tests_passed == self.tests_run

    def print_summary(self):
        """Print test summary"""
        self.log("=" * 50)
        self.log("📊 TEST SUMMARY")
        self.log("=" * 50)
        self.log(f"Total Tests: {self.tests_run}")
        self.log(f"Passed: {self.tests_passed}")
        self.log(f"Failed: {len(self.failed_tests)}")
        
        if self.failed_tests:
            self.log("\n❌ FAILED TESTS:")
            for test in self.failed_tests:
                self.log(f"  • {test['name']} ({test['endpoint']})")
                self.log(f"    Expected: {test['expected']}, Got: {test['actual']}")
                if test['error']:
                    self.log(f"    Error: {test['error'][:100]}...")
        
        success_rate = (self.tests_passed / self.tests_run * 100) if self.tests_run > 0 else 0
        self.log(f"\n🎯 Success Rate: {success_rate:.1f}%")
        
        if success_rate >= 90:
            self.log("🎉 Excellent! API is working well.")
        elif success_rate >= 70:
            self.log("⚠️  Good, but some issues need attention.")
        else:
            self.log("🚨 Critical issues detected. API needs fixes.")

def main():
    """Main test runner"""
    tester = FeminaGlowAPITester()
    
    try:
        success = tester.run_all_tests()
        return 0 if success else 1
    except KeyboardInterrupt:
        tester.log("\n⚠️ Tests interrupted by user")
        return 1
    except Exception as e:
        tester.log(f"\n💥 Test runner crashed: {e}", "ERROR")
        return 1

if __name__ == "__main__":
    sys.exit(main())