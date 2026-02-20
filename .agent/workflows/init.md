---
description: This workflow serves as the base for any new pages/processes and an audit guide for existing ones to ensure database consistency, permissions, and activity logging.
---

### Page/Process Initialization & Audit Workflow

Whenever a new page is created or an existing page is being reviewed, follow these steps strictly:

#### 1. Database Schema Preparation
- Review the request or provided samples (images/text) to identify necessary data structures.
- Update `prisma/schema.prisma` with any new models or field additions.
- **CRITICAL**: Always confirm and ask the User before applying any new table or relationship additions.

#### 2. Data Seeding
- Update `prisma/seed.js` to include initial data required for the new feature based on the samples provided.
- Ensure the seed logic is idempotent (can be run multiple times without duplication).

#### 3. System Administration Integration (Pengaturan Sistem)
All new features must be integrated into the system management module:

**A. Perizinan (Permissions)**
- Update `seed.js` to register new permissions in the `permission` and `permission_group` tables.
- Ensure the new feature is protected by these permissions in the application logic.

**B. Activity Log**
- Every new page/feature must have CRUD logging enabled by default.
- All actions (Create, Read, Update, Delete) must be logged into the `activity` table.
- Logged activities must be visible and audit-able within the "Activity Log" section of `pengaturan-sistem`.

#### 4. Implementation
- Proceed with page creation and logic implementation only after the database and permission foundations are verified.
