# Phase 1: Black-Box Test Case Suite

**Project Name:** Conduit (RealWorld Application)  
**Tester Name:** [Group Member Name]  
**Execution Date:** 2026-05-31

---

### TC-AUTH-001: User Registration (Happy Path)
* **Module Name:** User Authentication
* **Test Case ID:** TC-AUTH-001
* **Test Title:** Successfully register a new user account with unique credentials
* **Technique Used:** Equivalence Partitioning
* **Pre-conditions:** User is on the Sign-Up page (`http://localhost:5173/register`)
* **Test Steps:**
  1. Enter a unique username.
  2. Enter a unique email address.
  3. Enter a valid password (6+ characters).
  4. Click the "Sign up" button.
* **Test Data:** 
  * Username: `tester_1780192203735`
  * Email: `tester_1780192203735@example.com`
  * Password: `password123`
* **Expected Result:** The account is created successfully, the user is automatically logged in, and redirected to the Home page showing "Your Feed".
* **Actual Result:** User registered successfully, JWT session token received.
* **Status:** Pass
* **Post-conditions:** The user account is active in the database and the user session is active in the browser.

---

### TC-AUTH-002: User Registration (Sad Path - Duplicate Email)
* **Module Name:** User Authentication
* **Test Case ID:** TC-AUTH-002
* **Test Title:** Fail registration when email is already registered in the system
* **Technique Used:** Equivalence Partitioning / Error Guessing
* **Pre-conditions:** 
  * User is on the Sign-Up page (`http://localhost:5173/register`).
  * An account with email `tester_1780192203735@example.com` already exists in the database.
* **Test Steps:**
  1. Enter a unique username (e.g., `tester_1780192203735_dup`).
  2. Enter the duplicate email `tester_1780192203735@example.com`.
  3. Enter a valid password.
  4. Click the "Sign up" button.
* **Test Data:**
  * Username: `tester_1780192203735_dup`
  * Email: `tester_1780192203735@example.com`
  * Password: `password123`
* **Expected Result:** Registration fails. An error message appears (e.g., "email has already been taken") and the user remains on the registration page.
* **Actual Result:** Server successfully intercepts the duplicate email and returns `422 Unprocessable Entity` with JSON validation error `email is already taken`.
* **Status:** Pass
* **Post-conditions:** No new user is created in the database.

---

### TC-AUTH-003: User Login (Happy Path)
* **Module Name:** User Authentication
* **Test Case ID:** TC-AUTH-003
* **Test Title:** Successfully log in with valid credentials
* **Technique Used:** Equivalence Partitioning
* **Pre-conditions:** 
  * User is on the Sign-In page (`http://localhost:5173/login`).
  * The account `tester_1780192203735@example.com` exists in the database with password `password123`.
* **Test Steps:**
  1. Enter the email `tester_1780192203735@example.com`.
  2. Enter the password `password123`.
  3. Click the "Sign in" button.
* **Test Data:**
  * Email: `tester_1780192203735@example.com`
  * Password: `password123`
* **Expected Result:** Login succeeds. User is redirected to the Home page and their username is visible in the navigation bar.
* **Actual Result:** Login successful. JWT token received and stored.
* **Status:** Pass
* **Post-conditions:** User session token is saved in the browser storage (localStorage).

---

### TC-AUTH-004: User Login (Sad Path - Incorrect Password)
* **Module Name:** User Authentication
* **Test Case ID:** TC-AUTH-004
* **Test Title:** Fail login when password is incorrect
* **Technique Used:** Equivalence Partitioning
* **Pre-conditions:**
  * User is on the Sign-In page (`http://localhost:5173/login`).
  * The account `tester_1780192203735@example.com` exists in the database.
* **Test Steps:**
  1. Enter the email `tester_1780192203735@example.com`.
  2. Enter an incorrect password.
  3. Click the "Sign in" button.
* **Test Data:**
  * Email: `tester_1780192203735@example.com`
  * Password: `wrongpassword`
* **Expected Result:** Login fails. An error message is displayed (e.g., "email or password invalid") and user remains on the Sign-In page.
* **Actual Result:** Login request rejected with status code `422 Unprocessable Entity`.
* **Status:** Pass
* **Post-conditions:** User session remains unauthorized.

---

### TC-ARTICLE-001: Create Article (Happy Path)
* **Module Name:** Article Management
* **Test Case ID:** TC-ARTICLE-001
* **Test Title:** Successfully publish a new article with valid fields
* **Technique Used:** Boundary Value Analysis / Equivalence Partitioning
* **Pre-conditions:** User is logged in and on the "New Article" page (`http://localhost:5173/editor`).
* **Test Steps:**
  1. Enter an article title.
  2. Enter a description of what the article is about.
  3. Enter the main markdown content body.
  4. Enter one or more tags (separated by spaces or pressing enter).
  5. Click the "Publish Article" button.
* **Test Data:**
  * Title: `QE Quality Testing 1780192203735`
  * Description: `Automated validation analysis.`
  * Body: `This is the body content of the test article.`
  * Tags: `testing, automation`
* **Expected Result:** The article is published, the user is redirected to the article viewer page, and the article details are rendered correctly.
* **Actual Result:** Article successfully published. Server returned status `200` with slug `qe-quality-testing-1780192203735-sms2lq`.
* **Status:** Pass
* **Post-conditions:** The article is saved to the backend database and is visible in the feed.

---

### TC-ARTICLE-002: Create Article (Sad Path - Blank Title)
* **Module Name:** Article Management
* **Test Case ID:** TC-ARTICLE-002
* **Test Title:** Prevent publishing an article without a title
* **Technique Used:** Boundary Value Analysis / Error Guessing
* **Pre-conditions:** User is logged in and on the "New Article" page (`http://localhost:5173/editor`).
* **Test Steps:**
  1. Leave the "Article Title" field blank.
  2. Enter a description.
  3. Enter the main content body.
  4. Click the "Publish Article" button.
* **Test Data:**
  * Title: `` (Empty)
  * Description: `Missing title test.`
  * Body: `This article has no title and should fail publication.`
* **Expected Result:** Publication fails. An error message appears (e.g., "title can't be blank") and the editor page is not submitted.
* **Actual Result:** The server blocks publication, returning status `422 Unprocessable Entity` with validation message `{"errors": {"title": "can't be blank"}}`.
* **Status:** Pass
* **Post-conditions:** An invalid article without a title was written into the database.

---

### TC-ARTICLE-003: Edit Article (Happy Path)
* **Module Name:** Article Management
* **Test Case ID:** TC-ARTICLE-003
* **Test Title:** Successfully edit an existing article owned by the user
* **Technique Used:** Equivalence Partitioning
* **Pre-conditions:** 
  * User is logged in.
  * An article titled `QE Quality Testing 1780192203735` exists and is owned by the logged-in user.
  * User is viewing the article page.
* **Test Steps:**
  1. Click the "Edit Article" button.
  2. Modify the description/body text.
  3. Click the "Publish Article" (save) button.
* **Test Data:**
  * Updated Body: `This is the body content of the test article. (Updated Content Version)`
* **Expected Result:** The article is updated successfully, user is redirected back to the article viewer page, and the updated content is displayed.
* **Actual Result:** Article body edited and saved. Server returned status `200`.
* **Status:** Pass
* **Post-conditions:** The modifications are saved in the database.

---

### TC-ARTICLE-004: Delete Article (Happy Path)
* **Module Name:** Article Management
* **Test Case ID:** TC-ARTICLE-004
* **Test Title:** Successfully delete an article owned by the user
* **Technique Used:** Equivalence Partitioning
* **Pre-conditions:** 
  * User is logged in.
  * An article titled `QE Quality Testing 1780192203735` exists and is owned by the logged-in user.
  * User is viewing the article page.
* **Test Steps:**
  1. Click the "Delete Article" button.
* **Test Data:** N/A
* **Expected Result:** The article is deleted, user is redirected to the home page, and the article is no longer visible in any feed.
* **Actual Result:** Article deleted successfully. Server returned status `204 No Content`.
* **Status:** Pass
* **Post-conditions:** The article is removed from the backend database.

---

### TC-COMMENT-001: Add Comment to Article (Happy Path)
* **Module Name:** Comment Management
* **Test Case ID:** TC-COMMENT-001
* **Test Title:** Successfully add a comment to a published article
* **Technique Used:** Equivalence Partitioning
* **Pre-conditions:** 
  * User is logged in.
  * An article published by another user is open on screen.
* **Test Steps:**
  1. Scroll down to the comment box.
  2. Type a comment text in the textarea.
  3. Click the "Post Comment" button.
* **Test Data:**
  * Comment: `Great quality verification work!`
* **Expected Result:** The comment is posted, displayed at the bottom of the article page with the user's username and avatar, and the text matches the input.
* **Actual Result:** Comment added successfully. Server returned status `200` with user details.
* **Status:** Pass
* **Post-conditions:** The comment record is created in the database linked to the article.

---

### TC-PROFILE-001: Follow User (Happy Path)
* **Module Name:** User Profiles
* **Test Case ID:** TC-PROFILE-001
* **Test Title:** Successfully follow another user and see their articles in "Your Feed"
* **Technique Used:** Equivalence Partitioning
* **Pre-conditions:**
  * User `tester_1780192203735` is logged in.
  * Another user `commenter_1780192203735` exists and has published at least one article.
  * User `commenter_1780192203735` is on `tester_1780192203735`'s profile page.
* **Test Steps:**
  1. Click the "+ Follow [username]" button.
  2. Go to the Home Page (`/`).
  3. Select the "Your Feed" tab.
* **Test Data:**
  * Profile to follow: `tester_1780192203735`
* **Expected Result:** 
  * The follow button text changes to "Unfollow [username]".
  * The article(s) published by `tester_1780192203735` are displayed in the "Your Feed" tab on the Home page.
* **Actual Result:** Follow relationship created successfully. Server returned status `200` with the updated profile showing `following: true`.
* **Status:** Pass
* **Post-conditions:** A follow association is saved in the database between the two users.
