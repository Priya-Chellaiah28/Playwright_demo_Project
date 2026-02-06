# Demoblaze Signup/Signin/AddToCart Test Plan

## Application Overview

Test plan for Demoblaze (https://demoblaze.com) covering Sign Up, Sign In, and Add to Cart functionalities. Assumptions: tests start from a fresh browser state with cleared cookies/localStorage; the application is reachable at https://demoblaze.com; tests are independent and can be run in any order. Success criteria: each scenario clearly defines expected behavior; failure conditions specify observable mismatches (alerts not shown, UI not updating, incorrect cart contents).

## Test Scenarios

### 1. Demoblaze - Auth & Cart

**Seed:** `tests/seed.spec.ts`

#### 1.1. Sign Up - Happy Path

**File:** `specs/demoblaze_test_plan.md`

**Steps:**
  1. Open https://demoblaze.com
    - expect: Homepage loads with visible navigation and 'Sign up' button
  2. Click 'Sign up' in the nav
    - expect: Sign up modal appears with 'Username' and 'Password' inputs and 'Sign up' button
  3. Enter a unique username and a valid password, then click 'Sign up'
    - expect: A success alert appears indicating signup completed OR a confirmation that account was created
    - expect: Sign up modal closes or becomes inactive
    - expect: New credentials can be used to sign in in a subsequent scenario

#### 1.2. Sign Up - Duplicate Username

**File:** `specs/demoblaze_test_plan.md`

**Steps:**
  1. Ensure a known user exists (use seed account or create one in setup)
    - expect: Known user is available for duplicate test
  2. Open Sign up modal, enter the existing username and any password, click 'Sign up'
    - expect: An alert/error is shown indicating the user already exists or signup failed
    - expect: Sign up modal remains open for correction

#### 1.3. Sign Up - Validation (Empty Fields)

**File:** `specs/demoblaze_test_plan.md`

**Steps:**
  1. Open Sign up modal and submit with empty Username and/or Password
    - expect: An alert or inline validation appears requesting required fields
    - expect: No account is created

#### 1.4. Sign In - Happy Path

**File:** `specs/demoblaze_test_plan.md`

**Steps:**
  1. Open https://demoblaze.com and click 'Log in'
    - expect: Log in modal appears with 'Username' and 'Password' inputs and 'Log in' button
  2. Enter valid credentials (from Sign Up happy path or seed account) and click 'Log in'
    - expect: Successful login results in UI change (e.g., 'Welcome <username>' or 'Log out' visible)
    - expect: User-specific actions (like accessing 'Cart' or placing order) become available

#### 1.5. Sign In - Invalid Credentials

**File:** `specs/demoblaze_test_plan.md`

**Steps:**
  1. Open Log in modal and enter an existing username with incorrect password, then submit
    - expect: An alert/error is shown indicating login failed or wrong credentials
    - expect: User is not logged in and login modal remains available

#### 1.6. Sign In - Non-existent User

**File:** `specs/demoblaze_test_plan.md`

**Steps:**
  1. Open Log in modal, enter non-existent username and any password, submit
    - expect: An alert/error is shown indicating user does not exist or login failed
    - expect: No user session is created

#### 1.7. Sign In - Validation (Empty Fields)

**File:** `specs/demoblaze_test_plan.md`

**Steps:**
  1. Open Log in modal and submit with empty Username and/or Password
    - expect: An alert or inline validation appears requesting required fields
    - expect: No login attempt is made

#### 1.8. Add To Cart - Happy Path (single item)

**File:** `specs/demoblaze_test_plan.md`

**Steps:**
  1. From homepage, open a product detail (click any product)
    - expect: Product detail page loads with 'Add to cart' button visible and product price/info displayed
  2. Click 'Add to cart'
    - expect: An alert/confirmation appears indicating the product was added to cart
    - expect: Navigating to 'Cart' shows the item with correct name and price

#### 1.9. Add To Cart - Multiple Items

**File:** `specs/demoblaze_test_plan.md`

**Steps:**
  1. Add two different products to cart (repeat add steps for each)
    - expect: Each added product is confirmed by alerts
    - expect: Cart shows both items and the total equals sum of item prices

#### 1.10. Add To Cart - Same Item Multiple Times

**File:** `specs/demoblaze_test_plan.md`

**Steps:**
  1. Add the same product to cart multiple times (e.g., click 'Add to cart' twice)
    - expect: Application either shows multiple entries or increments quantity for that product in cart
    - expect: Cart total correctly reflects quantity * unit price

#### 1.11. Add To Cart - As Anonymous User

**File:** `specs/demoblaze_test_plan.md`

**Steps:**
  1. Ensure no user is logged in, add an item to cart
    - expect: Item can be added without signing in (if application supports anonymous carts)
    - expect: Cart persists for the session; navigating to 'Cart' shows the item

#### 1.12. Add To Cart - Cart Persistence After Login

**File:** `specs/demoblaze_test_plan.md`

**Steps:**
  1. As anonymous user add items to cart, then sign in using valid credentials
    - expect: Cart either retains anonymous items after login or application shows expected behavior per product spec
    - expect: No items are unexpectedly lost unless documented behavior differs

#### 1.13. Cart - Remove Item and Update Total

**File:** `specs/demoblaze_test_plan.md`

**Steps:**
  1. In Cart page, remove one item (if remove button exists) or change quantity if supported
    - expect: Item is removed or quantity updated and total price updates accordingly
    - expect: UI updates reflect current cart state
