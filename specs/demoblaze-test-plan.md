# Demoblaze E-Commerce Test Plan

## Application Overview

Demoblaze is an e-commerce platform that allows users to browse products across multiple categories (Phones, Laptops, Monitors), create user accounts, log in, add products to cart, and place orders. The application features user authentication (Sign Up and Log In), product browsing with filtering by category, product details pages, shopping cart management, and additional features like Contact form and About Us section.

## Test Scenarios

### 1. Sign Up Functionality

**Seed:** `tests/seed.spec.js`

#### 1.1. Valid Sign Up Registration

**File:** `tests/signup/valid-signup.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
    - expect: Home page loads successfully
    - expect: Sign up link is visible in the navigation menu
  2. Click on 'Sign up' link in the navigation menu
    - expect: Sign up modal dialog appears with heading 'Sign up'
    - expect: Modal contains Username and Password input fields
    - expect: Close button (×) and Sign up button are visible
  3. Enter a unique username in the Username field (e.g., 'testuser123')
    - expect: Username is entered in the input field without errors
  4. Enter a valid password in the Password field (e.g., 'password123')
    - expect: Password is entered in the input field
  5. Click the 'Sign up' button
    - expect: Success alert dialog appears with message 'Sign up successful'
    - expect: Modal closes automatically after alert is dismissed
  6. Click OK on the success alert
    - expect: Alert is dismissed
    - expect: User is back on the home page

#### 1.2. Sign Up with Empty Username

**File:** `tests/signup/empty-username.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
    - expect: Home page loads successfully
  2. Click on 'Sign up' link
    - expect: Sign up modal appears
  3. Leave Username field empty and enter a password (e.g., 'password123')
    - expect: Password is entered while username remains empty
  4. Click the 'Sign up' button
    - expect: Error alert appears with message 'Please fill out Username and password'
    - expect: Modal remains open for user to correct input

#### 1.3. Sign Up with Empty Password

**File:** `tests/signup/empty-password.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
    - expect: Home page loads successfully
  2. Click on 'Sign up' link
    - expect: Sign up modal appears
  3. Enter a username (e.g., 'testuser456') and leave Password field empty
    - expect: Username is entered while password remains empty
  4. Click the 'Sign up' button
    - expect: Error alert appears with message 'Please fill out Username and password'
    - expect: Modal remains open

#### 1.4. Sign Up with Duplicate Username

**File:** `tests/signup/duplicate-username.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/ (assuming a user 'existinguser' already exists)
    - expect: Home page loads successfully
  2. Click on 'Sign up' link
    - expect: Sign up modal appears
  3. Enter an existing username (e.g., 'existinguser') and a password
    - expect: Username and password are filled in
  4. Click the 'Sign up' button
    - expect: Error alert appears with message 'This user already exist'
    - expect: Modal remains open

#### 1.5. Close Sign Up Modal Without Submitting

**File:** `tests/signup/close-modal.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
    - expect: Home page loads successfully
  2. Click on 'Sign up' link
    - expect: Sign up modal appears
  3. Enter some data in Username and Password fields
    - expect: Fields are populated with test data
  4. Click the 'Close' button (×) or 'Close' button in the footer
    - expect: Modal closes
    - expect: No sign up request is processed
    - expect: User remains on home page

### 2. Sign In (Log In) Functionality

**Seed:** `tests/seed.spec.js`

#### 2.1. Valid Log In with Correct Credentials

**File:** `tests/signin/valid-login.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
    - expect: Home page loads successfully
  2. Click on 'Log in' link in the navigation menu
    - expect: Log in modal dialog appears with heading 'Log in'
    - expect: Modal contains Username and Password input fields
    - expect: Close button and Log in button are visible
  3. Enter a valid registered username (e.g., 'testuser123')
    - expect: Username is entered in the Username field
  4. Enter the correct password for that username (e.g., 'password123')
    - expect: Password is entered in the Password field
  5. Click the 'Log in' button
    - expect: Success alert appears with message 'Welcome <username>'
    - expect: Modal closes after alert is dismissed
  6. Click OK on the welcome alert
    - expect: Alert is dismissed
    - expect: User is logged in and viewing the home page
    - expect: 'Welcome' text or logged-in user indication appears in navigation

#### 2.2. Log In with Incorrect Password

**File:** `tests/signin/incorrect-password.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
    - expect: Home page loads successfully
  2. Click on 'Log in' link
    - expect: Log in modal appears
  3. Enter a valid username (e.g., 'testuser123')
    - expect: Username is entered
  4. Enter an incorrect password (e.g., 'wrongpassword')
    - expect: Password is entered
  5. Click the 'Log in' button
    - expect: Error alert appears with message 'Wrong password'
    - expect: Modal remains open
    - expect: User is not logged in

#### 2.3. Log In with Non-Existent Username

**File:** `tests/signin/nonexistent-user.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
    - expect: Home page loads successfully
  2. Click on 'Log in' link
    - expect: Log in modal appears
  3. Enter a non-existent username (e.g., 'nonexistentuser999')
    - expect: Username is entered
  4. Enter any password (e.g., 'password123')
    - expect: Password is entered
  5. Click the 'Log in' button
    - expect: Error alert appears with message 'User does not exist'
    - expect: Modal remains open

#### 2.4. Log In with Empty Username

**File:** `tests/signin/empty-username.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
    - expect: Home page loads successfully
  2. Click on 'Log in' link
    - expect: Log in modal appears
  3. Leave Username field empty and enter a password
    - expect: Password is entered while username remains empty
  4. Click the 'Log in' button
    - expect: Error alert appears with message indicating username is required
    - expect: Modal remains open

#### 2.5. Log In with Empty Password

**File:** `tests/signin/empty-password.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
    - expect: Home page loads successfully
  2. Click on 'Log in' link
    - expect: Log in modal appears
  3. Enter a username and leave Password field empty
    - expect: Username is entered while password remains empty
  4. Click the 'Log in' button
    - expect: Error alert appears with message indicating password is required
    - expect: Modal remains open

#### 2.6. Close Log In Modal Without Submitting

**File:** `tests/signin/close-modal.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
    - expect: Home page loads successfully
  2. Click on 'Log in' link
    - expect: Log in modal appears
  3. Enter username and password
    - expect: Fields are populated
  4. Click the 'Close' button (×) or 'Close' button in footer
    - expect: Modal closes
    - expect: No login attempt is processed
    - expect: User is not logged in
    - expect: User remains on home page

### 3. Add to Cart Functionality

**Seed:** `tests/seed.spec.js`

#### 3.1. Add Single Product to Cart

**File:** `tests/cart/add-single-product.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
    - expect: Home page loads successfully
    - expect: Product list is displayed with multiple products
  2. Click on a product (e.g., 'Samsung galaxy s6')
    - expect: Product details page loads
    - expect: Product name, price ($360), and description are displayed
    - expect: 'Add to cart' link is visible
  3. Click on the 'Add to cart' link
    - expect: Alert dialog appears with message 'Product added'
    - expect: Product is added to the shopping cart
  4. Click OK on the alert
    - expect: Alert is dismissed
    - expect: User remains on the product details page
  5. Navigate to Cart by clicking 'Cart' link in navigation
    - expect: Cart page loads showing the shopping cart table
    - expect: Added product appears in the cart with columns: Pic, Title, Price, and x (delete button)
    - expect: Product price is correctly displayed

#### 3.2. Add Multiple Different Products to Cart

**File:** `tests/cart/add-multiple-products.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
    - expect: Home page loads successfully
  2. Click on first product (e.g., 'Samsung galaxy s6') and click 'Add to cart'
    - expect: 'Product added' alert appears
    - expect: Alert is dismissed
  3. Go back to home page by clicking 'Home' link
    - expect: Home page loads with product list
  4. Click on second product (e.g., 'Nokia lumia 1520') and click 'Add to cart'
    - expect: 'Product added' alert appears
    - expect: Alert is dismissed
  5. Go back to home page and click on a third product (e.g., 'Nexus 6') and click 'Add to cart'
    - expect: 'Product added' alert appears
  6. Navigate to Cart
    - expect: Cart page displays all three products
    - expect: Each product shows: picture/name, price, and delete button
    - expect: Cart is not empty and contains correct items

#### 3.3. Add Product Multiple Times to Cart

**File:** `tests/cart/add-same-product-twice.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
    - expect: Home page loads successfully
  2. Click on a product (e.g., 'Samsung galaxy s6')
    - expect: Product details page loads
  3. Click 'Add to cart' button
    - expect: 'Product added' alert appears
  4. Click OK on the alert
    - expect: Alert is dismissed
    - expect: User is still on product details page
  5. Click 'Add to cart' again for the same product
    - expect: 'Product added' alert appears again
  6. Click OK and navigate to Cart
    - expect: Cart shows the same product added twice as separate items
    - expect: Cart displays both instances of the product

#### 3.4. Add to Cart from Different Product Categories

**File:** `tests/cart/add-from-categories.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
    - expect: Home page loads with categories visible: Phones, Laptops, Monitors
  2. Click on 'Phones' category
    - expect: Product list filters to show phones only
  3. Click on a phone product and add it to cart
    - expect: 'Product added' alert appears
  4. Go back to home and click on 'Laptops' category
    - expect: Product list filters to show laptops only
  5. Click on a laptop product and add it to cart
    - expect: 'Product added' alert appears
  6. Navigate to Cart
    - expect: Cart displays both products: one phone and one laptop
    - expect: Products from different categories are correctly stored in cart

#### 3.5. Remove Product from Cart

**File:** `tests/cart/remove-product.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/ and add a product to cart
    - expect: Product is added to cart
  2. Navigate to Cart page
    - expect: Cart displays the added product with columns including an 'x' (delete) column
  3. Click on the 'x' button in the delete column for the product
    - expect: Product is removed from the cart
    - expect: Cart table is updated without the product
    - expect: If cart is now empty, appropriate message is displayed

#### 3.6. View Cart Total Price

**File:** `tests/cart/view-total.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/ and add product(s) to cart
    - expect: Product(s) added successfully
  2. Navigate to Cart page
    - expect: Cart page displays a 'Total' section below the products table
    - expect: Total price is calculated and displayed
  3. Verify the total price calculation
    - expect: Total is correctly calculated as the sum of all product prices in the cart

#### 3.7. Place Order from Cart

**File:** `tests/cart/place-order.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/ and add product(s) to cart
    - expect: Products added successfully
  2. Navigate to Cart page
    - expect: Cart displays products and 'Total' section
    - expect: 'Place Order' button is visible
  3. Click the 'Place Order' button
    - expect: Order placement modal or confirmation page appears
    - expect: User can proceed with order checkout

#### 3.8. Add to Cart Without Login

**File:** `tests/cart/add-without-login.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/ without logging in
    - expect: Home page loads
    - expect: User is not authenticated
  2. Click on any product
    - expect: Product details page loads
  3. Click 'Add to cart'
    - expect: 'Product added' alert appears
    - expect: Product is added to cart without requiring login
    - expect: User can continue shopping without authentication
  4. Navigate to Cart
    - expect: Cart contains the added product
    - expect: User can view and manage cart without being logged in
