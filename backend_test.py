import requests
import sys
import json
from datetime import datetime

class HopeAccountancyAPITester:
    def __init__(self, base_url="https://luxury-fintech-hope.preview.emergentagent.com/api"):
        self.base_url = base_url
        self.token = None
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_test(self, name, success, details=""):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {name} - PASSED")
        else:
            print(f"❌ {name} - FAILED: {details}")
        
        self.test_results.append({
            "test": name,
            "success": success,
            "details": details
        })

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        test_headers = {'Content-Type': 'application/json'}
        
        if self.token:
            test_headers['Authorization'] = f'Bearer {self.token}'
        
        if headers:
            test_headers.update(headers)

        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=test_headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=test_headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=test_headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=test_headers, timeout=10)

            success = response.status_code == expected_status
            details = f"Status: {response.status_code}"
            
            if not success:
                details += f" (Expected: {expected_status})"
                try:
                    error_data = response.json()
                    details += f" - {error_data.get('detail', 'Unknown error')}"
                except:
                    details += f" - {response.text[:100]}"

            self.log_test(name, success, details)
            
            if success:
                try:
                    return response.json()
                except:
                    return {"status": "success"}
            return None

        except Exception as e:
            self.log_test(name, False, f"Exception: {str(e)}")
            return None

    def test_root_endpoint(self):
        """Test API root endpoint"""
        return self.run_test("API Root", "GET", "", 200)

    def test_admin_login(self):
        """Test admin login with correct credentials"""
        response = self.run_test(
            "Admin Login", 
            "POST", 
            "auth/login", 
            200,
            data={"username": "admin", "password": "HopeAdmin2026!"}
        )
        
        if response and 'access_token' in response:
            self.token = response['access_token']
            print(f"   ✅ Token obtained: {self.token[:20]}...")
            return True
        return False

    def test_admin_login_invalid(self):
        """Test admin login with invalid credentials"""
        return self.run_test(
            "Admin Login (Invalid)", 
            "POST", 
            "auth/login", 
            401,
            data={"username": "admin", "password": "wrongpassword"}
        )

    def test_auth_verify(self):
        """Test token verification"""
        if not self.token:
            self.log_test("Auth Verify", False, "No token available")
            return False
        
        return self.run_test("Auth Verify", "GET", "auth/verify", 200)

    def test_blog_posts_public(self):
        """Test getting published blog posts (public)"""
        # Temporarily remove token for public test
        temp_token = self.token
        self.token = None
        result = self.run_test("Get Published Posts", "GET", "blog/posts", 200)
        self.token = temp_token
        return result

    def test_blog_posts_admin(self):
        """Test getting all blog posts (admin)"""
        if not self.token:
            self.log_test("Get All Posts (Admin)", False, "No token available")
            return False
        
        return self.run_test("Get All Posts (Admin)", "GET", "blog/posts?published_only=false", 200)

    def test_create_blog_post(self):
        """Test creating a new blog post"""
        if not self.token:
            self.log_test("Create Blog Post", False, "No token available")
            return None
        
        test_post = {
            "title": f"Test Post {datetime.now().strftime('%H%M%S')}",
            "slug": f"test-post-{datetime.now().strftime('%H%M%S')}",
            "excerpt": "This is a test post excerpt for API testing",
            "content": "<p>This is test content for the blog post. It includes <strong>HTML formatting</strong>.</p>",
            "published": False
        }
        
        response = self.run_test(
            "Create Blog Post", 
            "POST", 
            "blog/posts", 
            200,
            data=test_post
        )
        
        if response and 'id' in response:
            print(f"   ✅ Created post with ID: {response['id']}")
            return response
        return None

    def test_update_blog_post(self, post_id):
        """Test updating a blog post"""
        if not self.token or not post_id:
            self.log_test("Update Blog Post", False, "No token or post ID available")
            return False
        
        update_data = {
            "title": "Updated Test Post",
            "published": True
        }
        
        return self.run_test(
            "Update Blog Post", 
            "PUT", 
            f"blog/posts/{post_id}", 
            200,
            data=update_data
        )

    def test_get_blog_post_by_slug(self, slug):
        """Test getting a specific blog post by slug"""
        if not slug:
            self.log_test("Get Post by Slug", False, "No slug available")
            return False
        
        # Test without token (public access)
        temp_token = self.token
        self.token = None
        result = self.run_test("Get Post by Slug", "GET", f"blog/posts/{slug}", 200)
        self.token = temp_token
        return result

    def test_delete_blog_post(self, post_id):
        """Test deleting a blog post"""
        if not self.token or not post_id:
            self.log_test("Delete Blog Post", False, "No token or post ID available")
            return False
        
        return self.run_test(
            "Delete Blog Post", 
            "DELETE", 
            f"blog/posts/{post_id}", 
            200
        )

    def test_status_endpoints(self):
        """Test status check endpoints"""
        # Test creating a status check
        status_data = {
            "client_name": f"Test Client {datetime.now().strftime('%H%M%S')}"
        }
        
        create_result = self.run_test(
            "Create Status Check", 
            "POST", 
            "status", 
            200,
            data=status_data
        )
        
        # Test getting status checks
        get_result = self.run_test("Get Status Checks", "GET", "status", 200)
        
        return create_result and get_result

    def run_comprehensive_test(self):
        """Run all tests in sequence"""
        print("🚀 Starting Hope Accountancy API Tests")
        print("=" * 50)
        
        # Basic API tests
        self.test_root_endpoint()
        
        # Status endpoints
        self.test_status_endpoints()
        
        # Authentication tests
        login_success = self.test_admin_login()
        self.test_admin_login_invalid()
        
        if login_success:
            self.test_auth_verify()
            
            # Blog tests
            self.test_blog_posts_public()
            self.test_blog_posts_admin()
            
            # Create, update, and delete blog post
            created_post = self.test_create_blog_post()
            if created_post:
                post_id = created_post.get('id')
                slug = created_post.get('slug')
                
                if post_id:
                    self.test_update_blog_post(post_id)
                    
                if slug:
                    self.test_get_blog_post_by_slug(slug)
                
                if post_id:
                    self.test_delete_blog_post(post_id)
        
        # Print final results
        print("\n" + "=" * 50)
        print(f"📊 Test Results: {self.tests_passed}/{self.tests_run} passed")
        
        if self.tests_passed == self.tests_run:
            print("🎉 All tests passed!")
            return 0
        else:
            print("⚠️  Some tests failed. Check the details above.")
            return 1

def main():
    tester = HopeAccountancyAPITester()
    return tester.run_comprehensive_test()

if __name__ == "__main__":
    sys.exit(main())