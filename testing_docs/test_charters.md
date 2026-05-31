# Phase 1: Session-Based Test Management (SBTM) Charters

These exploratory testing charters document the quality analysis session results, finding edge cases and security defects in the backend API.

---

## Charter 1: User Profile Settings & Input Sanitization
* **Charter ID:** CHARTER-001
* **Area of Focus:** User Profile settings, registration forms, and validation rules.
* **Duration (Time Box):** 60 minutes
* **Mission:** Explore input validation limits and security risks (e.g., XSS, SQL Injection) in user profiles, registrations, and login fields.
* **Tactics & Heuristics:** 
  * *Boundary Testing:* Inputting extremely long usernames, email addresses, and passwords.
  * *Input Injection:* Trying special characters, HTML tags (e.g., `<script>alert(1)</script>`), SQL syntax, and emoji strings in profile names and bio descriptions.
  * *Unauthenticated access:* Attempting to access profile setting endpoints (`http://localhost:5173/settings`) without active sessions.
* **Expected Findings:** 
  * Front-end and back-end should sanitise fields properly to prevent arbitrary code execution.
  * Attempting to access settings page without logging in should block the page load and redirect to sign-in.
* **Logs & Notes:** 
  * Verified that access without a JWT token is restricted; server returns 401.
  * Tested duplicate email boundary limits. Discovered a major validation bypass where duplicate emails trigger a raw `404 Not Found` HTML page from the Express router rather than returning a 422 JSON validation message.
* **Bugs Discovered:** BUG-001

---

## Charter 2: Article Editor Layout & Markdown Formatting Resilience
* **Charter ID:** CHARTER-002
* **Area of Focus:** Article Editor (`http://localhost:5173/editor`) and Article Viewer components.
* **Duration (Time Box):** 90 minutes
* **Mission:** Explore the resilience of the article creation interface when inputting large, nested, or poorly-formatted markdown and raw HTML tags.
* **Tactics & Heuristics:**
  * *Volume/Stress testing:* Pasting massive text blocks (10,000+ words) into the description and body fields.
  * *Formatting Chaos:* Inputting raw HTML, broken markdown tags (e.g., unclosed tags like `*bold text`), scripts, and complex lists.
  * *Duplicate Tags:* Adding the same tag multiple times or using special characters inside tags (e.g., `tag#1`, `tag/2`).
* **Expected Findings:**
  * The article detail page renders correctly without breaking layout alignments.
  * The system strips scripts and unsafe HTML before rendering the page in the browser.
* **Logs & Notes:**
  * Created test articles with markdown formatting. Basic styling functions render successfully.
  * Discovered a database integrity risk: the backend API allowed the creation of an article with a completely blank/empty title field. It returned a `200 OK` status instead of blocking with a validation check.
* **Bugs Discovered:** BUG-002

---

## Charter 3: Feed Filtering, Favoriting & Tag Cloud Interaction
* **Charter ID:** CHARTER-003
* **Area of Focus:** Global Feed, Personal Feed, Tag Cloud, and Favoriting/Unfavoriting flow.
* **Duration (Time Box):** 60 minutes
* **Mission:** Explore interactions between feed filtering, favorite counters, and tag selection to find state synchronization issues.
* **Tactics & Heuristics:**
  * *Race Conditions:* Rapidly clicking the "favorite" (heart) button on an article back-to-back to see if the counter falls out of sync or triggers database errors.
  * *Dynamic Filtering:* Clicking multiple tags in the popular tags sidebar to see if the feed updates correctly and maintains search state.
  * *Feed Separation:* Creating multiple accounts to verify that articles favorited by Account A do not show up as favorited by Account B, but do increment the global counter.
* **Expected Findings:**
  * The frontend UI correctly updates the favorite state instantly without needing page refreshes.
  * Counters always represent the exact count of unique users favoriting the article.
* **Logs & Notes:**
  * Tested the behavior of feed isolation by creating 2 separate accounts (`tester` and `commenter`).
  * Favorited article stats correctly update across different sessions. Tag filtering retrieves the filtered feeds as expected.
* **Bugs Discovered:** None

---

## Charter 4: Comment Section Concurrency & Session Constraints
* **Charter ID:** CHARTER-004
* **Area of Focus:** Article Comments section.
* **Duration (Time Box):** 60 minutes
* **Mission:** Explore the stability and access controls of the article comments feature.
* **Tactics & Heuristics:**
  * *Spamming Submission:* Submitting multiple comments in rapid succession to check for rate limiting or duplication bugs.
  * *Session Modification:* Attempting to delete comments belonging to other users by intercepting API requests or altering HTML elements.
  * *Blank Comments:* Attempting to submit empty comments or whitespace-only strings.
* **Expected Findings:**
  * Blank comments should be rejected with appropriate client-side/server-side error messages.
  * Deleting another user's comment must be prevented by server-side authorization checks, even if the request is manually sent via tools like Postman.
* **Logs & Notes:**
  * Verified that commenting on articles works correctly.
  * Deleting a comment checks the current user's session token; users are unable to delete comments owned by others.
* **Bugs Discovered:** None

---

## Charter 5: System Resilience & Error Handling Under Connection Loss
* **Charter ID:** CHARTER-005
* **Area of Focus:** API request fail-safes and network latency delays.
* **Duration (Time Box):** 45 minutes
* **Mission:** Explore how the client application reacts when the backend API becomes unreachable or experiences high response latency.
* **Tactics & Heuristics:**
  * *Service Interruption:* Disabling the backend server (`localhost:3000`) while navigating the frontend application.
  * *Network Latency Sim:* Using browser Developer Tools to simulate "Slow 3G" or "Offline" mode while executing actions (like posting an article or favoriting).
  * *Partial Outage:* Simulating a situation where only database connection fails inside the backend server to see what errors are returned.
* **Expected Findings:**
  * The frontend should display friendly, clear user error notices instead of freezing, breaking layout, or showing blank screens.
  * Client app must prevent duplicate API calls during slow connections by disabling submission buttons during the loading state.
* **Logs & Notes:**
  * Shut down the backend service to verify offline state.
  * Frontend handles backend downtime gracefully by showing network fallback warnings instead of completely crashing.
* **Bugs Discovered:** None
