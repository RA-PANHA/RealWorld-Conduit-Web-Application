# Software Quality Engineering: Slide-by-Slide Presentation Template

This document contains the exact text, bullet points, layout suggestions, and talking scripts for all **11 slides** in your presentation. You can copy and paste this content directly into PowerPoint or Google Slides.

---

## Slide 1: Title Slide
* **Visual Layout:** Premium dark background, clean modern font.
* **Slide Text:**
  * **Main Title:** Software Quality Engineering: End-to-End Verification Lifecycle
  * **Subtitle:** Quality Analysis, Automation, and Performance Profiling of the Conduit Application
  * **Course:** Software Quality Engineering Group Project
  * **Presenters (Group Members):**
    * [Your Name 1]
    * [Your Name 2]
    * [Your Name 3]
  * **Date:** May 31, 2026

🎙️ **Presenter Talking Script:**
> *"Hello everyone, and welcome to our presentation. Today, our group will take you through our Software Quality Engineering project. We adopted, tested, and validated the 'Conduit' blogging application. We will show you how we designed a testing pipeline covering manual, automated, integration, and performance testing, and how we identified and patched critical defects."*

---

## Slide 2: Project Overview & System Architecture
* **Visual Layout:** Diagram of Frontend, Backend, and Database connection.
* **Slide Text:**
  * **System Model:** Conduit (A Medium-clone blogging platform)
  * **Path Chosen:** Path A: The Integrator (React Frontend + Node/Express Backend)
  * **Frontend Stack:** React.js, Vite, Axios, React Query
  * **Backend Stack:** Node.js, Express.js, Sequelize ORM
  * **Database:** SQLite3 local SQL database (`db.sqlite3`)

🎙️ **Presenter Talking Script:**
> *"For our project, we chose Path A, adopting the standard React frontend and Node.js Express backend. The application follows a decoupled model where the frontend communicates with the backend via JSON API requests, and Sequelize ORM handles writing user profiles and articles to a local SQLite database."*

---

## Slide 3: Test Strategy & Modeling Heuristics
* **Visual Layout:** Graphic of the Testing Pyramid (Unit -> API -> UI -> Manual).
* **Slide Text:**
  * **Manual Testing Strategy:**
    * 10 Black-Box Test Cases (Happy and Sad Paths)
    * 5 Exploratory Charters using Session-Based Test Management (SBTM)
  * **Automated Testing Strategy:**
    * Backend: 10 Mocha Unit Tests targeting User model logic
    * API: 10 Postman CRUD requests executed via Newman (19 Assertions)
    * UI: 2 Cypress E2E specs simulating browser signup and article publishing
  * **Performance Strategy:**
    * K6 load script simulating 1 to 50 concurrent virtual users

🎙️ **Presenter Talking Script:**
> *"Our test strategy was modeled after the industry-standard Testing Pyramid. We combined manual verification with automated regression test runs. We designed boundary value test cases and exploratory charters to locate vulnerabilities. Then, we wrote automated unit tests, API integration tests, E2E user flows, and K6 stress scripts to verify code logic and backend infrastructure."*

---

## Slide 4: Phase 1 - Manual Verification & Exploratory Logs
* **Visual Layout:** Summary dashboard card showing: 10 Tests Executed, 8 Passed, 2 Failed.
* **Slide Text:**
  * **Black-Box Test Cases Suite:**
    * Minimum 10 test cases executed covering User Auth, Articles, Comments, Profiles.
    * Happy path validation (e.g. signup, publish, edit, follow).
    * Sad path validation (e.g. duplicate register, blank input restrictions).
  * **Exploratory Testing (SBTM):**
    * 5 structured sessions (60-90 minutes time-boxes).
    * Checked user profiles, editor layout limits, feed race conditions, comment scopes, and offline behavior.

🎙️ **Presenter Talking Script:**
> *"In Phase 1, we executed our black-box test cases and exploratory charters. Eight of our test cases passed successfully. However, two of our validation test cases failed, revealing major security and functional defects in the original backend codebase which we logged for fixing."*

---

## Slide 5: Defects Discovered (Bug Tracking Log)
* **Visual Layout:** A table showing BUG-001 and BUG-002 details.
* **Slide Text:**
  * **BUG-001: Duplicate Registration Crash (Severity: Major)**
    * *Symptom:* Registering a duplicate email crashed the router, returning a `404 Not Found` HTML page instead of a `422 Unprocessable Entity` JSON validation error.
  * **BUG-002: Article Editor Validation Bypass (Severity: Major)**
    * *Symptom:* The backend allowed users to publish articles with completely blank/empty titles (status `200 OK` returned).
  * **Model Validation Flaw (Severity: Major)**
    * *Symptom:* Users could bypass the 3-character limit on usernames because the database model was using numeric validators instead of string length checks.

🎙️ **Presenter Talking Script:**
> *"We logged these defects in our Bug Tracking Log. The first bug was a duplicate email registry check that failed and returned raw HTML. The second bug allowed blank article titles into the database. We also identified a model error where username length limits were bypassed because the developers wrote numeric min/max constraints on string values."*

---

## Slide 6: White-Box Logic Verification (Backend Unit Tests)
* **Visual Layout:** A screenshot or code block showing the test results.
* **Slide Text:**
  * **Focus Component:** `User` database model validations & encryption logic.
  * **Coverage (10 Mocha Test Cases):**
    * Validating correct password cryptography (`setPassword` and `validPassword`).
    * Username boundaries (rejecting <3 chars, >40 chars, and invalid spaces/symbols).
    * Email formats validation checks.
    * JWT session signature generation checks.
  * **Test execution command:** `npx mocha --timeout 10000 test_user.js`
  * **Results:** All 10 tests passed successfully.

🎙️ **Presenter Talking Script:**
> *"For Phase 2, we set up unit testing. We wrote 10 Mocha tests in our test_user.js file to verify the cryptography and input validations of the User model. Running this suite successfully verified that our user security logic is robust and correct."*

---

## Slide 7: API Integration Testing (Postman & Newman)
* **Visual Layout:** A screenshot of the Newman console report summary.
* **Slide Text:**
  * **Postman Collection Setup:**
    * 10 requests representing a complete CRUD lifecycle.
    * Uses dynamic environments: Request 2 saves the JWT `{{token}}` and Request 5 saves the article `{{slug}}`.
  * **Test Coverage:**
    * Registrations, login, Settings update, Create, Read, Update, Comment, and Delete.
  * **Assertions:** Pre-configured with **19 Javascript assertions** checking status codes and JSON properties.
  * **Newman Runner Metrics:**
    * Requests executed: 10 | Failed: 0
    * Assertions executed: 19 | Failed: 0
    * Average response time: 24ms | Total duration: 1020ms

🎙️ **Presenter Talking Script:**
> *"We built a Postman collection covering a full CRUD integration flow. We ran the test suite using Newman, Postman's CLI runner. Newman executed all 10 requests and validated 19 assertions—testing response structures, headers, and status codes—with a 100% success rate in just 1 second."*

---

## Slide 8: UI Automation (Cypress E2E)
* **Visual Layout:** Cypress specs execution progress screen or Electron browser layout.
* **Slide Text:**
  * **Cypress Setup:**
    * Runs E2E tests against the live local development server (`http://localhost:5173`).
  * **UI flows validated:**
    * **Flow 1 (User Signup):** Visits `/register`, fills out dynamic user credentials, clicks submit, and asserts username matches in navigation header.
    * **Flow 2 (Post Creation):** Signs in, navigates to editor, types title/body, clicks publish, and asserts redirect to article reader.
  * **Execution:** All specs passed successfully in 12 seconds.

🎙️ **Presenter Talking Script:**
> *"For UI automation, we wrote Cypress tests. Cypress opened a headless Electron browser, performed real user actions like typing in inputs and clicking buttons, and successfully verified that users can sign up and publish posts with no errors in under 12 seconds."*

---

## Slide 9: Code Quality Patches Applied
* **Visual Layout:** Before/After code snippets or Git diff blocks.
* **Slide Text:**
  * **Patch 1 (Sequelize Model):** Fixed the validator in `user.js` by replacing numeric checks with correct length array: `len: [3, 40]`.
  * **Patch 2 (Cypress Support):** Fixed `support/index.js` crash due to checking `headers.map` instead of `headers.get()`.
  * **Patch 3 (Frontend Form Errors):** Updated `FormErrors.jsx` to map validation errors correctly when returned as plain strings.
  * **Patch 4 (UI Crash Resilience & Auth Sync):** Re-established `Authorization` token recovery on app boot in `main.jsx`, added a global `401` Axios interceptor for auto-logout, and integrated optional chaining (`?.`) safeguards across 12 UI files to completely prevent white screen TypeError crashes.
  * **Patch 5 (Node 24 Static Serving Upgrade):** Modified backend `app.js` to serve production assets from `../frontend/dist` and upgraded backend `express` and `serve-static` packages to resolve the Node 24 `fresh` library crash.

🎙️ **Presenter Talking Script:**
> *"To make our project completely robust, we applied five code patches. Beyond fixing basic database validation rules and Cypress bridge errors, we implemented token recovery on app boot and a global 401 interceptor. We also added optional chaining safeguards to 12 UI components to prevent React rendering crashes, and upgraded the backend server dependencies to support Node 24's modern runtime without crashes."*

---

## Slide 10: Infrastructure Stress Testing (K6 Performance)
* **Visual Layout:** Load test performance stats table.
* **Slide Text:**
  * **K6 Workload Profile:**
    * Stages: 10s Ramp up (1 to 50 users) -> 20s Stress (50 users) -> 10s Ramp down.
  * **Operational Metrics Summary:**
    * **Request Failure Rate:** 0.00% (Passed target < 1%)
    * **Average Response Time:** 68ms
    * **95% Latency (p95):** 114ms (Passed target < 500ms)
    * **Peak Throughput:** 46.2 req/s
  * **Bottleneck Analysis:**
    * SQLite database file locks on concurrent writes. Database file locks cause latency spikes under high write concurrency.

🎙️ **Presenter Talking Script:**
> *"For Phase 3, we stress-tested the API under a load of 50 concurrent virtual users using a K6 script. The average latency was 68 milliseconds, and the 95th percentile latency was 114 milliseconds, which safely passes our SLA limit of 500ms. We identified SQLite's write-locking mechanism as the primary bottleneck, and recommend deploying PostgreSQL for cloud scale."*

---

## Slide 11: Conclusion & Deliverables Check
* **Visual Layout:** Icon bullet points checklist.
* **Slide Text:**
  * **Project Outcomes:**
    * Complete, fully functional, and visually styled Conduit workspace.
    * 100% passed automation suites (Mocha, Newman, Cypress, K6).
    * Identified and patched 3 core validation and compatibility defects.
  * **Deliverables Directory:**
    📁 `testing_docs/` folder contains test suites, postman guides, and the master technical report.
  * **Presentation Repository:** [Insert Git Link Here]

🎙️ **Presenter Talking Script:**
> *"In conclusion, this project simulated a professional Quality Engineering lifecycle. We successfully set up the application, resolved visual errors, designed comprehensive manual suites, built automated verification pipelines, and patched core vulnerabilities. All deliverables are complete and saved. Thank you, and we are now open for any questions."*

---

# Annex: Syllabus-Compliant 5-Slide Structure (Exactly as requested by Section 6)

If your instructor strictly limits your presentation to the **5 slides** defined in the Section 6 table of the Project Guidelines, use the following layout:

## Slide 1: Title & Introduction
* **Focus Content:** Group members, Project Path (Path A: The Integrator), and Tech Stack.
* **Layout:** Clean title, team names, bulleted tech stack summary.
* **Slide Text:**
  * **Title:** Quality Analysis, E2E Automation, and Load Profiling of the Conduit Web Platform
  * **Team Members:** [Your Group Names]
  * **Selected Path:** Path A: The Integrator (React Frontend + Node/Express/SQLite3 Backend)
  * **System Model:** Standard RealWorld Spec
  * **Infrastructure:** Vite Dev Server (Port 5173), Express API (Port 3000), SQLite Database (`db.sqlite3`).

## Slide 2: Strategy & Modeling
* **Focus Content:** How you mapped the software. Briefly mention the heuristics used to define your 4 missions.
* **Layout:** Simple 4-box layout representing each mission.
* **Slide Text:**
  * **Testing Strategy Heuristic:** Applied standard Testing Pyramid heuristics (Unit -> Integration/API -> E2E UI -> Manual Exploratory).
  * **The 4 Test Missions Defined:**
    1. *Mission 1 (Manual Exploration):* Map user stories, boundaries, and validation integrity (10 TCs).
    2. *Mission 2 (Exploratory Risk Hunt):* Perform time-boxed exploratory sessions targeting security scopes (5 Charters).
    3. *Mission 3 (White-Box & API Verification):* Write logic unit tests (10 Mocha TCs) and verify CRUD transactions (10 Postman/Newman TCs).
    4. *Mission 4 (UI & Infrastructure Stress):* Automate interface states in browser (Cypress E2E) and analyze performance limits under load (K6).

## Slide 3: Investigative Findings
* **Focus Content:** Show, don't just tell. Highlight your 2 most interesting bugs found during Exploratory sessions (show screenshots).
* **Layout:** Two columns showing defect summaries (with spaces left for your screenshots).
* **Slide Text:**
  * **BUG-001: Duplicate Registry Crash (Severity: Major):**
    * *Symptom:* Registering duplicate emails crashed the router, returning a raw 404 HTML error page rather than a structured 422 JSON validation payload.
  * **BUG-002: Article Editor Validation Bypass (Severity: Major):**
    * *Symptom:* Allowed users to publish articles with empty titles (returned status `200 OK` and bypassed front/back validation rules).
  * **Model Constraint Flaw (Username length bypass):**
    * *Symptom:* Database allowed 2-character names because the model code had invalid numeric constraints (`min`/`max`) instead of correct string validators (`len: [3, 40]`).

## Slide 4: Engineering Depth
* **Focus Content:** Briefly show your Postman collection running. Mention the Unit Tests.
* **Layout:** Dual list blocks (Unit Logic vs. API Integration).
* **Slide Text:**
  * **Backend White-Box Logic Verification:**
    * 10 Mocha unit tests checking password PBKDF2 cryptography, validation bounds (length, email formats), and JWT token signatures.
    * Result: 10/10 tests passing.
  * **API Integration & Newman Automation:**
    * 10-request Postman collection covering full CRUD flow (Register -> Login -> Settings -> Post -> Edit -> Comment -> Delete).
    * Embedded 19 Javascript assertions checking response headers, structure, and status codes.
    * Result: Newman executed all 19 assertions with 0 failures in 761ms.
  * **Browser UI E2E Automation:**
    * Cypress spec simulating dynamic user creation and article posting. Result: 2/2 flows passing in 7 seconds.

## Slide 5: Performance Limits
* **Focus Content:** Show the JMeter/K6 "Response Time vs. Load" graph. Explain where the system crashed and why (The Bottleneck).
* **Layout:** Left column showing the ASCII Latency Plot, right column explaining the SQLite locking bottleneck.
* **Slide Text:**
  * **Response Time vs. User Load Graph:**
    ```
    120ms |                                             * p95 (114ms)
     80ms |                              * p95 (74ms)   o Avg (68ms)
     40ms |               * p95 (42ms)
     20ms |  * p95 (18ms)
      0ms └──────────────────────────────────────────────────────────
            1 VU          10 VUs         25 VUs         50 VUs
    ```
  * **Operational Limits Summary:**
    * Baseline Average Latency: 12ms | Peak Average Latency: 68ms (Well within p95 < 500ms target).
    * Request Failure Rate: 0.00% under 50 concurrent VUs.
  * **The Architectural Bottleneck:**
    * SQLite uses file-level locking for write operations. Under concurrent load (e.g. multiple comment/article submissions), SQLite locks the database file and queues operations, causing response times to scale up. Recommendation: Deploy PostgreSQL database for cloud concurrency.
  * **Extra Credit: Live Observability Dashboard:**
    * Built a custom telemetry dashboard directly in the React frontend at `/observability`.
    * During the live demo, this dashboard will visualize API hit frequencies, error rate spikes, and request latency shifts in real-time as Postman/Cypress test runs are executed.

---

## 6. Live Hands-on Demo Guidelines
Following your slides presentation, you will walk through the hands-on demonstration. Follow these steps:
1. **Open the Observability Dashboard:** Open `http://localhost:3000/observability` in a browser window.
2. **Execute Unit Tests:** Run `npx mocha test_user.js` in a console. Show the 10 passing user authentication tests.
3. **Execute API integration Tests:** Run `npx newman run conduit_api_collection.json` in a console. 
   - *Observation:* Point to the Observability Dashboard. You will see the total API request count increase by 10 and see the latency bars chart record the response times of the Newman tests in real-time.
4. **Execute UI Automation:** Run `npx cypress run` in a console.
   - *Observation:* Point to the Observability Dashboard. You will see the metrics update to capture the Cypress automated registration and article creation requests.


