# TrustLens Database Design

Version: 1.0

Status: Draft

---

# Database

Primary Database

PostgreSQL

---

# Table 1 — users

Purpose

Stores consumer user accounts.

Fields

- id
- full_name
- email
- password_hash
- auth_provider
- profile_picture
- role
- created_at
- updated_at

---

# Table 2 — organizations

Purpose

Stores company accounts.

Fields

- id
- organization_name
- industry
- organization_size
- website
- owner_id
- created_at

---

# Table 3 — scans

Purpose

Stores every scan request.

Fields

- id
- user_id
- organization_id
- scan_type
- input_data
- input_hash
- created_at

Supported Scan Types

- URL
- TEXT
- SCREENSHOT
- PDF
- QR (Future)

---

# Table 4 — scan_results

Purpose

Stores AI results.

Fields

- id
- scan_id
- threat_level
- risk_score
- confidence
- ai_summary
- explanation
- recommendation
- created_at

---

# Table 5 — threat_categories

Purpose

Stores detected threat labels.

Examples

- Phishing

- Fake Website

- Fake Payment

- Fake Job

- Fake Investment

- QR Scam

- Malware

---

# Table 6 — history

Purpose

Stores user scan history.

Fields

- id
- user_id
- scan_result_id
- viewed_at

---

# Table 7 — notifications

Purpose

Stores notifications.

Examples

- High Risk Alert

- Weekly Report

- New Feature

- Security Tips

---

# Table 8 — api_keys

Purpose

Enterprise API access.

Fields

- id
- organization_id
- api_key
- status
- usage_limit
- created_at

---

# Table 9 — audit_logs

Purpose

Stores important events.

Examples

Login

Password Change

API Access

Threat Reports

Settings Update

---

# Relationships

users

↓

organizations

↓

scans

↓

scan_results

↓

history

---

# Future Tables

browser_extension_events

mobile_devices

enterprise_reports

community_reports

fraud_signatures

model_versions

---

# Design Principles

Normalize data

Avoid duplication

Store AI results separately

Support enterprise scaling

Keep consumer and business architecture unified
