COGNIFYZ INTERNSHIP - LEVEL 2 TASK 4
Complex Form Validation and Dynamic DOM Manipulation

FILES
- index.html: Application shell and navigation.
- style.css: Responsive styling for all application views.
- script.js: Client-side routing, complex validation, live DOM updates and submissions view.

TASK REQUIREMENTS
1. Complex validation:
   - Name length, email format, 10-digit phone number.
   - Date of birth validation and minimum age of 13.
   - Password: at least 8 characters, uppercase, lowercase, number and special character.
   - Confirm password must match.
   - Role, experience and terms are required.
2. Dynamic DOM manipulation:
   - Live password strength meter and rule indicators.
   - Inline validation feedback and valid/invalid field styling.
   - Form completion progress and checklist.
   - Success message and dynamically rendered submissions.
3. Client-side routing:
   - Home, Register and Submissions routes using the URL hash.
   - Browser back/forward navigation without a full page reload.

RUN
1. Extract the ZIP.
2. Open the cognifyz_task4 folder in VS Code.
3. Open index.html with Live Server, or open it directly in a modern browser.
4. No npm install or backend server is required.

IMPORTANT
This is a frontend-only demonstration. Submitted records are held in a JavaScript array
in the current page session and are cleared on refresh. Passwords are never included
in the submissions list. A production application needs backend validation, secure
password hashing and persistent storage.
