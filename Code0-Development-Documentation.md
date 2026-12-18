# Code0 AI-Assisted Development Documentation

## Project Name
CareerTrack – Job Application Management System

## Introduction
Code0, a VS Code AI coding assistant extension, was used during selected stages of the CareerTrack project for frontend planning and code reviews.

This document describes three activities performed using Code0, how its suggestions were reviewed, and the outcomes.

---

## Activity 1: Frontend Dashboard Planning

**Objective:** Plan the frontend structure and features of the CareerTrack dashboard.

**Task given to Code0:** Explore the requirements and prepare an implementation plan for a React-based job application management dashboard.

**How Code0 helped:**
- Generated a 10-task implementation plan.
- Suggested dashboard navigation and summary cards.
- Suggested an applications table with search and status filtering.
- Included an application form and responsive design suggestions.

**My verification:** I reviewed and approved the proposed plan. The generated tasks were not executed because I continued with the existing project implementation.

**Outcome:** Obtained a structured frontend development plan.

**Evidence:** Screenshots of the prompt, generated plan, approved plan, and task status.

---

## Activity 2: Frontend Code Review

**Objective:** Review the existing React frontend and identify possible improvements.

**Files reviewed:**
- `AddApplicationForm.jsx`
- `RecentApplicationsTable.jsx`
- `App.jsx`

**How Code0 helped:**
- Suggested improvements to form validation and error handling.
- Recommended adding loading states.
- Highlighted possible application ID and update-data issues.
- Suggested improvements to search handling and edit/delete interactions.

**My verification:** I compared the suggestions with the existing code and manually tested the frontend functionality.

**Outcome:** Received frontend improvement recommendations. Code0 performed a read-only review and did not modify the source files.

**Evidence:** Screenshots of the review prompt, file inspection, and review report.

---

## Activity 3: Backend Code Review

**Objective:** Review the Express.js and MongoDB backend implementation.

**Files reviewed:**
- `server.js`
- `models/Application.js`
- `routes/applicationRoutes.js`

**How Code0 helped:**
- Reviewed MongoDB connection and server configuration.
- Checked the application schema and validation.
- Reviewed GET, POST, PUT, and DELETE API routes.
- Suggested improvements to error handling and invalid ObjectId handling.
- Recommended validating update fields and considering duplicate application checks.

**My verification:** I compared the recommendations with the backend implementation and tested CRUD API operations using Postman.

**Outcome:** Received backend improvement recommendations. Code0 performed a read-only review and did not modify the source files.

**Evidence:** Screenshots of the backend review prompt, file inspection, and review report.

---

## Overall Learning

These activities helped me understand how an AI coding assistant can support project planning and code review.

I learned to:
- Use AI assistance to organise development tasks.
- Review existing code and identify possible improvements.
- Evaluate AI-generated suggestions instead of accepting them blindly.
- Independently verify application functionality using the browser and Postman.

## Conclusion

Code0 supported the CareerTrack project through frontend planning and frontend/backend code reviews. The final implementation was independently checked through manual testing and API testing.