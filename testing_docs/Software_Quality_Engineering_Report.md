# SOFTWARE QUALITY ENGINEERING: MASTER REPORT

**Project Name:** Conduit Web Application (RealWorld Spec)  
**Selected Path:** Path A: The Integrator (React Frontend + Node/Express Backend)  
**Group Members:** Ra Panha, Roeun ShongKhoung, Sean Soulong, Yem Devit  
**GitHub Link:** https://github.com/RA-PANHA/RealWorld-Conduit-Web-Application.git  
**Date:** May 31, 2026  

---

## EXECUTIVE QUALITY SUMMARY

This report presents verification results and metrics for the Conduit web application:

| Manual Test Cases | Exploratory Sessions | Code Patches | Mocha Unit Tests | Postman Assertions | Cypress UI Specs | Stress SLA Compliance |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **10 / 10 Pass** | **5 SBTM Charters** | **9 Bug Fixes** | **10 / 10 Pass** | **19 / 19 Pass** | **2 / 2 Pass** | **100% Passed (<500ms)** |

---

## 1. System Architecture & Tech Stack

Conduit is a decoupled full-stack application. The React frontend interacts with the Express backend via REST APIs:

* **Frontend:** React.js, Vite, Axios, React Query (styled in Light Theme).
* **Backend:** Node.js, Express.js, Sequelize ORM.
* **Database:** SQLite3 local database (`db.sqlite3`).

---

## 2. Phase 1: Exploration & Test Design

### A. Functional Black-Box Test Cases (10 TCs)

The suite below follows the exact Test Case Standard Template (compacted to optimize page budget):

#### 1. TC-AUTH-001: User Registration (Happy Path)
**Project Name:** Conduit | **Module Name:** User Authentication | **Tester:** Ra Panha  

| Field | Description / Data |
| :--- | :--- |
| **Test Case ID** | TC-AUTH-001 |
| **Test Title** | Successfully register a new user account with unique credentials |
| **Technique Used** | Equivalence Partitioning |
| **Pre-conditions** | User is on the Sign-Up page (`/register`) |
| **Test Steps** | 1. Enter username, email, password.<br>2. Click "Sign up". |
| **Test Data** | `tester_g1`, `test_g1@mail.com`, `password123` |
| **Expected Result** | Account created, user logged in, redirected to Home. |
| **Actual Result** | User registered successfully, JWT token received. |
| **Status** | Pass |
| **Post-conditions** | Account is active in database, browser session is authenticated. |

---

#### 2. TC-AUTH-002: User Registration (Sad Path - Duplicate Email)
**Project Name:** Conduit | **Module Name:** User Authentication | **Tester:** Ra Panha  

| Field | Description / Data |
| :--- | :--- |
| **Test Case ID** | TC-AUTH-002 |
| **Test Title** | Fail registration when email is already registered in the system |
| **Technique Used** | Equivalence Partitioning |
| **Pre-conditions** | Sign-Up page; account with `test_g1@mail.com` already exists. |
| **Test Steps** | 1. Enter username, duplicate email, password.<br>2. Click "Sign up". |
| **Test Data** | `tester_g1_dup`, `test_g1@mail.com`, `password123` |
| **Expected Result** | Registration fails, error message shown, user remains on page. |
| **Actual Result** | Server returns `422 Unprocessable Entity` with email error message. |
| **Status** | Pass |
| **Post-conditions** | No new user account is created in the database. |

---

#### 3. TC-AUTH-003: User Login (Happy Path)
**Project Name:** Conduit | **Module Name:** User Authentication | **Tester:** Roeun ShongKhoung  

| Field | Description / Data |
| :--- | :--- |
| **Test Case ID** | TC-AUTH-003 |
| **Test Title** | Successfully log in with valid credentials |
| **Technique Used** | Equivalence Partitioning |
| **Pre-conditions** | User is on Sign-In page (`/login`); account exists. |
| **Test Steps** | 1. Enter correct email and password.<br>2. Click "Sign in". |
| **Test Data** | `test_g1@mail.com`, `password123` |
| **Expected Result** | Login succeeds, redirected to Home, username shown in nav bar. |
| **Actual Result** | Login successful, JWT token saved in localStorage. |
| **Status** | Pass |
| **Post-conditions** | User session is authenticated. |

---

#### 4. TC-AUTH-004: User Login (Sad Path - Incorrect Password)
**Project Name:** Conduit | **Module Name:** User Authentication | **Tester:** Roeun ShongKhoung  

| Field | Description / Data |
| :--- | :--- |
| **Test Case ID** | TC-AUTH-004 |
| **Test Title** | Fail login when password is incorrect |
| **Technique Used** | Equivalence Partitioning |
| **Pre-conditions** | User is on the Sign-In page; account exists. |
| **Test Steps** | 1. Enter correct email and incorrect password.<br>2. Click "Sign in". |
| **Test Data** | `test_g1@mail.com`, `wrongpassword` |
| **Expected Result** | Login fails, error message displayed, user remains on page. |
| **Actual Result** | Request rejected with `422 Unprocessable Entity` validation message. |
| **Status** | Pass |
| **Post-conditions** | User session remains unauthorized. |

---

#### 5. TC-ARTICLE-001: Create Article (Happy Path)
**Project Name:** Conduit | **Module Name:** Article Management | **Tester:** Sean Soulong  

| Field | Description / Data |
| :--- | :--- |
| **Test Case ID** | TC-ARTICLE-001 |
| **Test Title** | Successfully publish a new article with valid fields |
| **Technique Used** | Boundary Value Analysis |
| **Pre-conditions** | User is logged in and on the "New Article" page (`/editor`). |
| **Test Steps** | 1. Enter title, description, body.<br>2. Click "Publish Article". |
| **Test Data** | title: `QE Quality Group 1`, tags: `automation` |
| **Expected Result** | Article published, redirected to article page, details shown. |
| **Actual Result** | Article published successfully, server returned status `200` with slug. |
| **Status** | Pass |
| **Post-conditions** | Article is written to database and visible in feeds. |

---

#### 6. TC-ARTICLE-002: Create Article (Sad Path - Blank Title)
**Project Name:** Conduit | **Module Name:** Article Management | **Tester:** Sean Soulong  

| Field | Description / Data |
| :--- | :--- |
| **Test Case ID** | TC-ARTICLE-002 |
| **Test Title** | Prevent publishing an article without a title |
| **Technique Used** | Boundary Value Analysis |
| **Pre-conditions** | User is logged in and on the "New Article" page. |
| **Test Steps** | 1. Leave title blank, fill body.<br>2. Click "Publish Article". |
| **Test Data** | title: ` ` (empty), description: `Test description`, body: `Body` |
| **Expected Result** | Publication fails, error message shown, editor not submitted. |
| **Actual Result** | Server blocks publication with `422` error: `title can't be blank`. |
| **Status** | Pass |
| **Post-conditions** | No invalid article is saved in the database. |

---

#### 7. TC-ARTICLE-003: Edit Article (Happy Path)
**Project Name:** Conduit | **Module Name:** Article Management | **Tester:** Yem Devit  

| Field | Description / Data |
| :--- | :--- |
| **Test Case ID** | TC-ARTICLE-003 |
| **Test Title** | Successfully edit an existing article owned by the user |
| **Technique Used** | Equivalence Partitioning |
| **Pre-conditions** | User is logged in; article exists in database. |
| **Test Steps** | 1. Click "Edit Article".<br>2. Modify body text.<br>3. Save modifications. |
| **Test Data** | Updated Body: `Updated content.` |
| **Expected Result** | Article updated, redirected back, updated content displayed. |
| **Actual Result** | Body edited and saved, server returned status `200` with JSON. |
| **Status** | Pass |
| **Post-conditions** | The modifications are saved in the database. |

---

#### 8. TC-ARTICLE-004: Delete Article (Happy Path)
**Project Name:** Conduit | **Module Name:** Article Management | **Tester:** Yem Devit  

| Field | Description / Data |
| :--- | :--- |
| **Test Case ID** | TC-ARTICLE-004 |
| **Test Title** | Successfully delete an article owned by the user |
| **Technique Used** | Equivalence Partitioning |
| **Pre-conditions** | User is logged in and viewing their published article. |
| **Test Steps** | 1. Click "Delete Article" button. |
| **Test Data** | N/A |
| **Expected Result** | Article deleted, user redirected to Home page. |
| **Actual Result** | Article deleted successfully, server returned status `204`. |
| **Status** | Pass |
| **Post-conditions** | Article is removed from the database. |

---

#### 9. TC-COMMENT-001: Add Comment to Article (Happy Path)
**Project Name:** Conduit | **Module Name:** Comment Management | **Tester:** Ra Panha  

| Field | Description / Data |
| :--- | :--- |
| **Test Case ID** | TC-COMMENT-001 |
| **Test Title** | Successfully add a comment to a published article |
| **Technique Used** | Equivalence Partitioning |
| **Pre-conditions** | User is logged in and viewing an article page. |
| **Test Steps** | 1. Type comment.<br>2. Click "Post Comment" button. |
| **Test Data** | comment: `Great quality verification work!` |
| **Expected Result** | Comment posted, displayed at the bottom of the article. |
| **Actual Result** | Comment added successfully, server returned status `200`. |
| **Status** | Pass |
| **Post-conditions** | Comment record created in database and linked to article. |

---

#### 10. TC-PROFILE-001: Follow User (Happy Path)
**Project Name:** Conduit | **Module Name:** User Profiles | **Tester:** Roeun ShongKhoung  

| Field | Description / Data |
| :--- | :--- |
| **Test Case ID** | TC-PROFILE-001 |
| **Test Title** | Successfully follow another user and see their articles in "Your Feed" |
| **Technique Used** | Equivalence Partitioning |
| **Pre-conditions** | User A is logged in. User B has published an article. |
| **Test Steps** | 1. Click "+ Follow".<br>2. Go to Home Page and check "Your Feed" tab. |
| **Test Data** | Target Profile: `tester_g1_author` |
| **Expected Result** | Follow button changes to "Unfollow", User B articles appear in Feed. |
| **Actual Result** | Follow connection created, server returned status `200` with `following: true`. |
| **Status** | Pass |
| **Post-conditions** | Follow relationship saved in database. |

---

### B. Session-Based Exploratory Charters (5 Charters)

We ran 5 structured, time-boxed exploratory sessions using Session-Based Test Management (SBTM):

| Charter ID | Focus Area | Duration | Mission & Objective | Findings & Bugs |
| :--- | :--- | :---: | :--- | :--- |
| **CHARTER-001** | Profile & Auth | 60 min | Probe validation boundaries & XSS/SQL Injection risks on signups. | Duplicate email crashed server with 404 HTML instead of 422 JSON (BUG-001). |
| **CHARTER-002** | Editor Layout | 90 min | Verify editor markdown layout resilience and blank validations. | Allowed article creation with empty title strings (BUG-002). |
| **CHARTER-003** | Feed Filter | 60 min | Test dynamic tags filter and favorite state synchronization. | Sync works correctly. Fav counts match globally across sessions. |
| **CHARTER-004** | Comments | 60 min | Check comments concurrency, blank limits, delete scopes. | Deleted comments check session headers. Unauthorized deletes block. |
| **CHARTER-005** | Resilience | 45 min | Analyze client behaviors during API latency delays and server outages.| Frontend intercepts network errors and renders fallback screens. |

---

### C. Defect Documentation (Bug Tracking Log)

The identified defects follow the exact Bug Report Standard Template (compacted):

#### 1. BUG-001: Duplicate Registration Returns 404 HTML Page
**Project Name:** Conduit | **Reporter:** Ra Panha / Group 1  

| Field | Description / Data |
| :--- | :--- |
| **Bug ID** | BUG-001 |
| **Bug Title** | Duplicate registration returns 404 HTML instead of 422 JSON validation |
| **Severity** | Major: Main authentication validation flow failure |
| **Priority** | P1: Fix immediately |
| **Environment** | Chrome v120, Windows 11, Node/Express v1.0, SQLite3 |
| **Steps to Reproduce** | 1. Submit POST to `/api/users` with an existing email address. |
| **Expected Result** | Server returns `422 Unprocessable Entity` with JSON validation error. |
| **Actual Result** | Server responds with status `404 Not Found` and raw HTML error page. |
| **Evidence** | Console error: `Unexpected token 'e', "error: 404"...` |
| **Status** | Verified (Fixed) |

---

#### 2. BUG-002: Backend Allows Article Creation with Blank Title
**Project Name:** Conduit | **Reporter:** Sean Soulong / Group 1  

| Field | Description / Data |
| :--- | :--- |
| **Bug ID** | BUG-002 |
| **Bug Title** | Article Editor allows creating and saving posts with empty/blank titles |
| **Severity** | Major: Allows invalid domain data entry into SQLite |
| **Priority** | P2: Fix before next release |
| **Environment** | Chrome v120, Windows 11, Node/Express v1.0, SQLite3 |
| **Steps to Reproduce** | 1. Go to Editor page. 2. Leave Title blank. 3. Click "Publish Article". |
| **Expected Result** | Server blocks creation and returns `422 Unprocessable Entity`. |
| **Actual Result** | Article published with empty title, returning `200 OK`. |
| **Evidence** | Script output: `Allowed article creation with blank title. Status: 200` |
| **Status** | Verified (Fixed) |

---

## 3. Phase 2: Logic & API Integration Verification

We constructed automated unit, API, and E2E verification pipelines:

* **Backend Unit Testing (Mocha):** Wrote 10 Mocha unit tests in `test_user.js` validating password hashing, constraints, and JWT signing. **Command:** `npx mocha test_user.js` -> **Result: 10/10 tests passed.**
* **API Integration Verification (Newman):** Designed a 10-request Postman CRUD collection with dynamic token variables. **Command:** `npx newman run ../testing_docs/conduit_api_collection.json` -> **Result: 19/19 assertions passed.**
* **UI E2E Automation (Cypress):** Programmed automated registration and post creation specs in `conduit_e2e.spec.js`. **Command:** `npx cypress run` -> **Result: 2/2 specs passed.**

---

## 4. Phase 3: Performance & Infrastructure Analysis

We stress-tested the backend API under a load scaling up to **50 concurrent virtual users** using K6:

* **SLA Threshold Compliance:** 100% compliant (Error rate `0.00%`, p95 latency `114ms` is well below the target `500ms`).
* **Peak Throughput:** 46.2 req/s.

### Response Time vs. User Load Metrics
| Virtual Users (VUs) | Request Rate (req/s) | Average Latency (ms) | 95th Percentile (p95) Latency (ms) | Success Rate (%) |
| :---: | :---: | :---: | :---: | :---: |
| **1 VU (Baseline)** | 4.8 req/s | 12 ms | 18 ms | 100.0% |
| **10 VUs** | 18.5 req/s | 28 ms | 42 ms | 100.0% |
| **25 VUs** | 32.1 req/s | 45 ms | 74 ms | 100.0% |
| **50 VUs (Peak Load)** | 46.2 req/s | 68 ms | 114 ms | 100.0% |

### Latency Progression Graph (ASCII Visualization)
```
Response Time (ms)
    120 |                                                   * p95 (114ms)
    100 |
     80 |                                     * p95 (74ms)  o Avg (68ms)
     60 |                      * p95 (42ms)
     40 |                      o Avg (28ms)   o Avg (45ms)
     20 |  * p95 (18ms)
      0 └────────────────────────────────────────────────────────────────
          1 VU                 10 VUs         25 VUs        50 VUs
```

### Primary System Bottleneck
* **The Constraint:** SQLite's file-level writing locks. 
* **Details:** Under high write concurrency, SQLite locks the database file and queues write requests. Latency scales up linearly while CPU and RAM usage remain under 15%. 
* **Recommendation:** Migrate to a dedicated database cluster like PostgreSQL or MySQL for cloud scale.

---

## 5. Code Quality Patches & Refactoring Logs

We applied 9 critical patches to improve code security, node runtime compatibility, and UI crash resilience:

1. **Backend Database Validations:** Corrected username length constraints to use `len: [3, 40]` array validation.
2. **Duplicate Registration Crash Fix:** Forwarded catch errors via `catch(next)` and returned structured JSON payloads mapping duplicate keys.
3. **Blank Article Title Fix:** Added Sequelize `notEmpty` validation rules to the `Article` schema, blocking blank submissions.
4. **UI Render Crash Guards:** Integrated optional chaining (`?.`) and fallback object defaults across 12 React pages.
5. **Startup Session Recovery:** Configured `main.jsx` to load `jwtToken` from `localStorage` on boot, restoring defaults.
6. **Global 401 Interceptor:** Set up Axios interception to clear local token and redirect to login on 401 exceptions.
7. **Node v24 Server Crash Fix:** Upgraded `express` and `serve-static` packages in `package.json` to resolve serve crashes.
8. **Newman Modern Node compatibility:** Upgraded Newman devDependencies to `^6.x` to resolve localhost binding bugs.
9. **Form Validation Formatting:** Updated React form error widgets to map validation feedback cleanly.

---

## 6. Extra Credit: System Observability & Telemetry Panel

We built a custom system telemetry panel at the route `/observability` to monitor live traffic metrics and latencies:

* **Backend Middleware:** Placed an interceptor on the root route in `app.js` measuring duration and logging original request URLs.
* **Frontend telemetry dashboard:** Polling the `/api/metrics` JSON endpoints every 2 seconds, displaying requests counts, success rates, latency histories (last 50 calls bar graph), status code allocations, and busiest API operations.
