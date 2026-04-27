Hematology LIS — Product Requirements Document & Project Plan

**Version:** 1.0 (Prototype)
**Status:** Draft
**Prepared for:** Indonesian Healthcare Provider Presentation
**Last Updated:** April 2026

---

## Table of Contents

1. Executive Summary
2. Project Plan
   - 2.1 Objectives
   - 2.2 Scope
   - 2.3 Assumptions & Constraints
   - 2.4 Milestones & Timeline
   - 2.5 Suggested Tech Stack
   - 2.6 Risks & Mitigations
3. Product Requirements Document (PRD)
   - 3.1 Product Vision
   - 3.2 Target Users & Personas
   - 3.3 User Stories
   - 3.4 Functional Requirements
   - 3.5 Non-Functional Requirements
   - 3.6 Data Models
   - 3.7 UI/UX Considerations
   - 3.8 Out of Scope (Prototype)
   - 3.9 Future Roadmap

---

## 1. Executive Summary

This document outlines the project plan and product requirements for a **Hematology Laboratory Information System (LIS)** prototype. The prototype is designed to demonstrate core LIS capabilities — specimen tracking, test ordering, result entry, and report generation — scoped exclusively to Hematology workflows.

The immediate goal is to serve as a working prototype for presentation to an Indonesian healthcare company. Upon acceptance, development will expand into a full-featured, multi-discipline LIS compliant with Indonesian healthcare standards (Kemenkes).

---

## 2. Project Plan

### 2.1 Objectives

- Build a functional Hematology LIS prototype covering the end-to-end lab workflow.
- Demonstrate value to the Indonesian client through a clean UI, reliable data flow, and professional reporting.
- Establish a modular, scalable architecture that can grow into a full LIS.

### 2.2 Scope (Prototype)

**In Scope:**

- Patient registration and demographic management
- Test order management (Hematology panels only)
- Specimen/sample tracking (accession number generation, status tracking)
- Result entry (manual input; analyzer integration is future scope)
- Reference ranges with automatic flag generation (Low / Normal / High / Critical)
- Report generation (PDF result reports)
- Basic user management (roles: Lab Technician, Lab Supervisor, Doctor)
- Audit trail for result entry and verification

**Out of Scope for Prototype:**

- Non-hematology disciplines (Chemistry, Microbiology, Immunology, etc.)
- Analyzer/instrument interface (HL7, ASTM)
- BPJS / insurance billing integration
- EMR/HIS integration
- Multi-branch / multi-site support
- Mobile app

---

### 2.3 Assumptions & Constraints

| Item       | Detail                                                                      |
| ---------- | --------------------------------------------------------------------------- |
| Regulatory | Prototype only — full Kemenkes compliance deferred to production            |
| Language   | UI in English (Bahasa Indonesia support in production phase)                |
| Hosting    | Local / demo server for presentation; no production deployment required yet |

---

### 2.4 Milestones & Timeline

| Step | Milestone                  | Deliverables                                                                                 |
| ---- | -------------------------- | -------------------------------------------------------------------------------------------- |
| 1    | Project Setup              | Repo, CI/CD pipeline, DB schema, dev environment                                             |
| 2    | Core Data Layer            | Patient model, test catalog, order model, DB migrations                                      |
| 3    | Patient & Order Management | Patient registration UI, test order creation, accession number generation                    |
| 4    | Specimen Tracking          | Sample receipt workflow, status state machine (Ordered → Received → In Progress → Completed) |
| 5    | Result Entry               | Result entry form, reference range engine, auto-flagging (L/N/H/C)                           |
| 6    | Verification Workflow      | Supervisor review/verification screen, delta check concept                                   |
| 7    | Report Generation          | PDF result report (patient info, test results, flags, reference ranges, authorizing staff)   |
| 8    | User Management & Audit    | Roles & permissions, login/auth, audit log viewer                                            |
| 9    | Polish & Testing           | UI polish, edge case testing, sample data population                                         |
| 10   | Presentation Prep          | Demo script, walkthrough deck, deployment to demo server                                     |

---

### 2.5 Suggested Tech Stack

| Layer               | Recommendation                        | Rationale                                             |
| ------------------- | ------------------------------------- | ----------------------------------------------------- |
| **Frontend**        | React + TypeScript + Tailwind CSS     | Modern, component-based; fast to prototype with       |
| **Backend**         | Node.js (Express) or Python (FastAPI) | Both are fast to develop with and well-supported      |
| **Database**        | PostgreSQL                            | Relational structure fits lab data well; robust, free |
| **Auth**            | JWT + bcrypt                          | Lightweight, stateless, easy to implement             |
| **PDF Reports**     | PDFKit (Node) or WeasyPrint (Python)  | Generates professional PDF result reports             |
| **ORM**             | Prisma (Node) or SQLAlchemy (Python)  | Simplifies DB interactions and migrations             |
| **Hosting (Demo)**  | Railway, Render, or a basic VPS       | Free/cheap tiers sufficient for a prototype demo      |
| **Version Control** | Git + GitHub/GitLab                   | Standard; allows code sharing with the client         |

---

### 2.6 Risks & Mitigations

| Risk                               | Likelihood | Impact | Mitigation                                                                                |
| ---------------------------------- | ---------- | ------ | ----------------------------------------------------------------------------------------- |
| Scope creep during prototype       | Medium     | High   | Strictly enforce the "Hematology only" scope boundary                                     |
| Reference range accuracy           | Medium     | High   | Use internationally published reference ranges (WHO, CLSI); clearly label as configurable |
| Demo environment instability       | Low        | High   | Test demo environment 48hrs before presentation; prepare offline fallback                 |
| Indonesian regulatory misalignment | Low        | Medium | Frame prototype as pre-compliance; outline Kemenkes compliance roadmap for full version   |
| Solo developer burnout / delays    | Medium     | High   | Use the 10-week timeline conservatively; cut polish before cutting features               |

---

## 3. Product Requirements Document (PRD)

### 3.1 Product Vision

> **"To provide Indonesian clinical laboratories with a reliable, intuitive, and locally-relevant Laboratory Information System that improves result turnaround time, reduces manual errors, and ensures traceability across the entire specimen lifecycle."**

The Hematology LIS prototype demonstrates this vision in one discipline, serving as a proof of capability for a full multi-discipline LIS.

---

### 3.2 Target Users & Personas

### Persona 1 — Lab Technician (Analis Kesehatan)

- **Role:** Day-to-day operator of the system
- **Tasks:** Registers specimens, enters test results, prints reports
- **Pain Points:** Manual paperwork, transcription errors, no visibility on pending tests
- **Needs:** Fast, intuitive data entry; clear worklist; easy report printing

### Persona 2 — Lab Supervisor / Pathologist

- **Role:** Reviews and authorizes final results
- **Tasks:** Verifies results, handles critical value notifications, manages QC
- **Pain Points:** Paper-based verification, no audit trail, delayed critical value communication
- **Needs:** Verification queue, flagged result highlighting, audit history

### Persona 3 — Clinician / Doctor

- **Role:** Orders tests, receives results
- **Tasks:** Places test orders, reviews patient reports
- **Pain Points:** Slow turnaround, illegible handwritten reports
- **Needs:** Clean PDF reports, order status visibility

### Persona 4 — Lab Administrator

- **Role:** Manages system configuration and users
- **Tasks:** Adds users, configures test catalog and reference ranges
- **Pain Points:** Rigid systems that require vendor support to configure
- **Needs:** Self-service test catalog and user management

---

### 3.3 User Stories

### Patient & Order Management

- As a **Lab Technician**, I want to register a new patient with their demographics so that their information is linked to all their test orders.
- As a **Lab Technician**, I want to create a test order for an existing patient, selecting one or more Hematology tests, so that the system generates a unique accession number.
- As a **Clinician**, I want to place a test order for my patient and specify clinical notes so that the lab understands the context.

### Specimen Tracking

- As a **Lab Technician**, I want to receive a specimen and mark it as received in the system so that I can track its progress.
- As a **Lab Technician**, I want to see a worklist of all specimens with their current status so that I know what needs to be processed.
- As a **Lab Supervisor**, I want to see at a glance which specimens are overdue so that I can take action.

### Result Entry

- As a **Lab Technician**, I want to enter numeric results for each analyte in a test panel so that the system records them against the correct order.
- As a **Lab Technician**, I want the system to automatically compare my entered values against reference ranges and flag them (L, N, H, Critical) so that I don't have to check manually.
- As a **Lab Technician**, I want to be alerted when a result is in the critical range so that I can notify the clinician immediately.

### Verification & Authorization

- As a **Lab Supervisor**, I want to see a queue of results pending my verification so that I know what requires my attention.
- As a **Lab Supervisor**, I want to review, approve, or reject a result with a comment so that only authorized results are released.
- As a **Lab Supervisor**, I want the system to record who verified a result and when so that there is a clear audit trail.

### Reporting

- As a **Lab Technician**, I want to generate and print a PDF result report for a completed order so that I can hand it to the patient or send it to the clinician.
- As a **Clinician**, I want the PDF report to clearly show the patient's name, test name, result value, unit, reference range, and flags so that I can interpret results immediately.

### User Management

- As a **Lab Administrator**, I want to create user accounts and assign roles (Technician, Supervisor, Doctor, Admin) so that each person has appropriate access.
- As a **Lab Administrator**, I want to configure the test catalog (test name, analytes, units, reference ranges by age/sex) so that the system reflects our lab's offerings.

---

### 3.4 Functional Requirements

### FR-01: Patient Management

| ID      | Requirement                                                                                                                   |
| ------- | ----------------------------------------------------------------------------------------------------------------------------- |
| FR-01.1 | System shall allow creation of a patient record with: Full Name, Date of Birth, Sex, National ID (NIK), Address, Phone Number |
| FR-01.2 | System shall generate a unique Medical Record Number (MRN) for each patient                                                   |
| FR-01.3 | System shall support searching patients by name, NIK, or MRN                                                                  |
| FR-01.4 | System shall allow updating patient demographic information, with changes logged in the audit trail                           |

### FR-02: Test Catalog

| ID      | Requirement                                                                                                                                                                                                                                                                              |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-02.1 | System shall maintain a configurable catalog of Hematology tests and panels                                                                                                                                                                                                              |
| FR-02.2 | Each test shall have: Test Code, Test Name, Panel (if applicable), Analytes, Units, and Reference Ranges                                                                                                                                                                                 |
| FR-02.3 | Reference ranges shall be configurable by: Sex (Male/Female) and Age Range                                                                                                                                                                                                               |
| FR-02.4 | The following panels shall be included in the prototype catalog: Complete Blood Count (CBC), CBC + Differential, Erythrocyte Sedimentation Rate (ESR), Peripheral Blood Smear, Prothrombin Time (PT), Activated Partial Thromboplastin Time (aPTT), D-Dimer, Blood Typing (ABO + Rhesus) |

### FR-03: Order Management

| ID      | Requirement                                                                                                                                          |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-03.1 | System shall allow creation of a test order linked to a patient                                                                                      |
| FR-03.2 | System shall generate a unique Accession Number for each order                                                                                       |
| FR-03.3 | An order shall capture: Patient, Ordering Clinician (name), Priority (Routine / Urgent / STAT), Specimen Type, Clinical Notes, and Ordered Date/Time |
| FR-03.4 | Multiple tests/panels may be included in a single order                                                                                              |
| FR-03.5 | System shall display an order worklist filterable by: Status, Date Range, Priority, and Assigned Technician                                          |

### FR-04: Specimen Tracking

| ID      | Requirement                                                                                                                                     |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-04.1 | Each order shall have a specimen status tracked through the following states: Ordered → Received → In Progress → Resulted → Verified → Released |
| FR-04.2 | System shall record the timestamp and user for each status transition                                                                           |
| FR-04.3 | System shall display a specimen status indicator on the worklist                                                                                |

### FR-05: Result Entry

| ID      | Requirement                                                                                                                          |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| FR-05.1 | System shall provide a result entry form per order, listing all analytes in the ordered test(s)                                      |
| FR-05.2 | Technician shall be able to enter numeric values, text values (e.g., blood type), or morphology observations                         |
| FR-05.3 | On save, the system shall automatically compare each result against the applicable reference range                                   |
| FR-05.4 | The system shall apply the following flags: **L** (Low), **N** (Normal), **H** (High), **LL** (Critical Low), **HH** (Critical High) |
| FR-05.5 | Critical value results (LL/HH) shall trigger a visible alert to the technician at time of entry                                      |
| FR-05.6 | System shall allow technicians to add a free-text comment per analyte or per order                                                   |
| FR-05.7 | Results shall be saved in a "Pending Verification" state until authorized by a supervisor                                            |

### FR-06: Verification

| ID      | Requirement                                                                                               |
| ------- | --------------------------------------------------------------------------------------------------------- |
| FR-06.1 | Supervisors shall have a dedicated verification queue showing all orders in "Pending Verification" status |
| FR-06.2 | Supervisor shall be able to Approve, Reject (with reason), or place a result on Hold                      |
| FR-06.3 | Approved results shall transition to "Verified" and become available for report generation                |
| FR-06.4 | Rejected results shall return to the technician for correction                                            |

### FR-07: Report Generation

| ID      | Requirement                                                                                                                                                                                                                                                                                                              |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| FR-07.1 | System shall generate a PDF result report for any Verified order                                                                                                                                                                                                                                                         |
| FR-07.2 | The report shall contain: Lab header (name, address, logo placeholder), Patient demographics, Accession number, Order date and report date, Test results table (analyte, result, unit, reference range, flag), Critical value highlights, Technician and authorizing supervisor name + signature line, and Report footer |
| FR-07.3 | System shall support printing the report directly from the browser                                                                                                                                                                                                                                                       |

### FR-08: User Management & Access Control

| ID      | Requirement                                                                                                                                    |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-08.1 | System shall support four roles: **Admin**, **Lab Supervisor**, **Lab Technician**, **Doctor**                                                 |
| FR-08.2 | Role permissions: Admin (full access), Supervisor (verify, configure), Technician (order, receive, result entry), Doctor (order, view reports) |
| FR-08.3 | All login attempts shall be logged                                                                                                             |
| FR-08.4 | Sessions shall expire after 8 hours of inactivity                                                                                              |

### FR-09: Audit Trail

| ID      | Requirement                                                                                                          |
| ------- | -------------------------------------------------------------------------------------------------------------------- |
| FR-09.1 | System shall log every create, update, and status change action                                                      |
| FR-09.2 | Each log entry shall record: User, Action, Timestamp, Affected Record ID, and Before/After values (where applicable) |
| FR-09.3 | Admins and Supervisors shall be able to view the audit log filtered by user, date, or record                         |

---

### 3.5 Non-Functional Requirements

| Category            | Requirement                                                                                                                      |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| **Performance**     | Page load under 2 seconds on standard broadband; result save under 1 second                                                      |
| **Usability**       | Core workflows (register patient → create order → enter results → print report) completable in under 5 minutes by a trained user |
| **Security**        | Passwords hashed with bcrypt; all API endpoints require valid JWT; HTTPS enforced in production                                  |
| **Data Integrity**  | Referential integrity enforced at the database level; no orphaned orders or results                                              |
| **Availability**    | Demo environment: 99% uptime during presentation window                                                                          |
| **Browser Support** | Chrome, Firefox, Edge (latest versions)                                                                                          |
| **Scalability**     | Architecture must support future addition of test disciplines without major refactoring                                          |
| **Localization**    | Date/time in WIB (UTC+7); number formatting aligned to Indonesian standards                                                      |

---

### 3.6 Data Models (Logical)

```
Patient
  - id (PK)
  - mrn (unique)
  - full_name
  - date_of_birth
  - sex (M/F)
  - nik (national ID)
  - phone
  - address
  - created_at, updated_at

Order
  - id (PK)
  - accession_number (unique)
  - patient_id (FK → Patient)
  - ordering_clinician_name
  - priority (ROUTINE / URGENT / STAT)
  - specimen_type
  - clinical_notes
  - status (ORDERED / RECEIVED / IN_PROGRESS / RESULTED / VERIFIED / RELEASED)
  - created_by (FK → User)
  - created_at, updated_at

OrderTest
  - id (PK)
  - order_id (FK → Order)
  - test_id (FK → Test)

Test
  - id (PK)
  - test_code (unique)
  - test_name
  - discipline (HEMATOLOGY)
  - description

Analyte
  - id (PK)
  - test_id (FK → Test)
  - analyte_code
  - analyte_name
  - unit
  - sort_order

ReferenceRange
  - id (PK)
  - analyte_id (FK → Analyte)
  - sex (M / F / ANY)
  - age_min (years, nullable)
  - age_max (years, nullable)
  - low_critical
  - low_normal
  - high_normal
  - high_critical

Result
  - id (PK)
  - order_id (FK → Order)
  - analyte_id (FK → Analyte)
  - numeric_value (nullable)
  - text_value (nullable)
  - flag (LL / L / N / H / HH / null)
  - comment
  - entered_by (FK → User)
  - entered_at
  - verified_by (FK → User, nullable)
  - verified_at (nullable)
  - status (PENDING / VERIFIED / REJECTED)

User
  - id (PK)
  - username (unique)
  - password_hash
  - full_name
  - role (ADMIN / SUPERVISOR / TECHNICIAN / DOCTOR)
  - is_active
  - created_at

AuditLog
  - id (PK)
  - user_id (FK → User)
  - action
  - entity_type
  - entity_id
  - before_value (JSON, nullable)
  - after_value (JSON, nullable)
  - timestamp
```

---

### 3.7 UI/UX Considerations

- **Navigation:** Sidebar-based navigation with sections: Dashboard, Patients, Orders / Worklist, Results, Reports, Admin
- **Dashboard:** Shows KPIs — total orders today, pending verification, critical values requiring action, average TAT
- **Worklist:** Color-coded rows by priority (STAT = red, URGENT = orange, ROUTINE = default) and status badges
- **Result Entry Form:** One row per analyte; result column, unit (read-only), flag (auto-populated, color-coded), comment field
- **Critical Values:** Modal alert on save with instruction to notify clinician; must be dismissed explicitly
- **PDF Report Layout:** Professional letterhead, clean table, flags highlighted in red/blue, footer with electronic signature statement

---

### 3.8 Out of Scope for Prototype

The following are explicitly excluded from the prototype and deferred to the full LIS:

- Non-hematology lab disciplines (Clinical Chemistry, Microbiology, Immunology, Urinalysis, etc.)
- Instrument / analyzer interfacing (HL7 v2, ASTM E1381)
- BPJS Kesehatan billing and claim integration
- Hospital Information System (HIS) / EMR integration (HL7 FHIR)
- Barcode / label printing for specimen tubes
- Quality Control (QC) module (Levey-Jennings charts, Westgard rules)
- Delta check (inter-visit result comparison)
- SMS / WhatsApp critical value notification
- Multi-branch / multi-site support
- Bahasa Indonesia UI localization
- Mobile application
- Kemenkes regulatory certification

---

### 3.9 Future Roadmap (Post-Prototype)

| Phase       | Focus                                                                   |
| ----------- | ----------------------------------------------------------------------- |
| **Phase 2** | Add Chemistry, Urinalysis, and Immunology disciplines; Barcode printing |
| **Phase 3** | Instrument interface (HL7/ASTM); QC module; Delta check                 |
| **Phase 4** | HIS/EMR integration (HL7 FHIR); BPJS billing module                     |
| **Phase 5** | Bahasa Indonesia localization; Multi-branch support; Mobile app         |
| **Phase 6** | Kemenkes certification; Cloud deployment; Analytics dashboard           |
