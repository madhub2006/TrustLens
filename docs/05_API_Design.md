# TrustLens API Design

Version: 1.0

Status: Draft

---

# API Design Principles

- RESTful APIs
- JSON Responses
- JWT Authentication
- Versioned APIs
- Consistent Error Handling

Base URL

/api/v1

---

# Authentication APIs

POST /auth/register

Create a new account.

---

POST /auth/login

Authenticate user.

---

POST /auth/logout

Logout current user.

---

GET /auth/me

Return logged in user profile.

---

# Scanner APIs

POST /scan/url

Analyze a website URL.

Input

{
"url": "https://example.com"
}

---

POST /scan/text

Analyze text.

Input

{
"text": "Congratulations! Click here..."
}

---

POST /scan/image

Analyze screenshot.

Multipart image upload.

---

GET /scan/{scan_id}

Return scan details.

---

# Dashboard APIs

GET /dashboard

Return

- Total Scans
- High Risk
- Safe
- Recent Activity

---

# History APIs

GET /history

Return user scan history.

---

DELETE /history/{id}

Delete scan history.

---

# AI APIs

POST /ai/explain

Generate detailed explanation.

---

POST /ai/chat

Future AI Assistant endpoint.

---

# Organization APIs

GET /organization

Return organization details.

---

POST /organization/members

Invite team member.

---

GET /organization/reports

Generate reports.

---

# Notification APIs

GET /notifications

List notifications.

---

PUT /notifications/{id}

Mark as read.

---

# API Response Format

Success

{
"success": true,
"data": {}
}

Failure

{
"success": false,
"error": {
"code": "INVALID_INPUT",
"message": "Invalid URL"
}
}

---

# Security

JWT Authentication

HTTPS Only

Rate Limiting

Input Validation

Audit Logging

---

# Future APIs

Browser Extension

Android App

Enterprise API

Webhook Support
