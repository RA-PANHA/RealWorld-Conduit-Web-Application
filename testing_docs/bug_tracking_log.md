# Phase 1: Bug Tracking Log

The following defects were discovered during the functional verification of the Conduit web application.

---

### BUG-001: Duplicate Registration Returns 404 HTML Page instead of 422 JSON Validation Error
* **Project Name:** Conduit (RealWorld Application)
* **Reporter:** [Group Member Name / Group Number]
* **Field / Area:** User Authentication / Sign Up

| Field | Description / Data |
| :--- | :--- |
| **Bug ID** | BUG-001 |
| **Bug Title** | Duplicate registration returns a 404 HTML response instead of a 422 JSON validation message. |
| **Severity** | Major: Core authentication validation flow failure. |
| **Priority** | P2: Fix before release. |
| **Environment** | Browser: Chrome v120, OS: Windows 11, Backend: Node/Express v1.0, SQLite3 |
| **Steps to Reproduce** | 1. Open the application. <br>2. Submit a registration POST request to `/api/users` with an email that already exists in the database. |
| **Expected Result** | The server should intercept the request and return status code `422 Unprocessable Entity` with a JSON payload explaining that the email is already in use (e.g. `{"errors": {"email": ["has already been taken"]}}`). |
| **Actual Result** | The server responds with status `404 Not Found` and a raw HTML "Not Found" error page. |
| **Status** | Verified (Fixed) |
| **Resolution** | Forwarded registration catch errors to Express handler using `catch(next)` in `routes/api/users.js` and parsed database validation errors to standard JSON format mapping keys. |

---

### BUG-002: Backend Allows Article Creation with Blank Title
* **Project Name:** Conduit (RealWorld Application)
* **Reporter:** [Group Member Name / Group Number]
* **Field / Area:** Article Management / Editor

| Field | Description / Data |
| :--- | :--- |
| **Bug ID** | BUG-002 |
| **Bug Title** | Article Editor allows creating and saving posts with empty/blank titles. |
| **Severity** | Major: Allows invalid domain data entry into the database. |
| **Priority** | P2: Fix before release. |
| **Environment** | Browser: Chrome v120, OS: Windows 11, Backend: Node/Express v1.0, SQLite3 |
| **Steps to Reproduce** | 1. Go to the article creation page (`/editor`). <br>2. Leave the "Article Title" field completely blank. <br>3. Populate description and body text. <br>4. Click "Publish Article". |
| **Expected Result** | The server should block creation and return status code `422 Unprocessable Entity` with a validation message `{"errors": {"title": ["can't be blank"]}}`. |
| **Actual Result** | The article is successfully published, written to the database, and returns status code `200` with an empty title. |
| **Evidence** | Output from automated script: <br>`[FAIL] TC-ARTICLE-002: Allowed article creation with blank title. Status: 200` |
| **Status** | Verified (Fixed) |
| **Resolution** | Added `notEmpty` validator rules in Sequelize model `backend/models/article.js` for columns `title`, `description`, and `body` to reject blank input strings. |
