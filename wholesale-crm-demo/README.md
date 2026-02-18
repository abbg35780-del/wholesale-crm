## Real Estate Wholesaling CRM Demo

This folder contains everything you need to spin up a **Follow Up Boss–inspired CRM demo** for a **real estate wholesaling business** in **≤45 minutes**, using:

- **Backend**: Supabase (Postgres + Auth + REST)
- **Frontend/Admin UI**: Retool (low-code internal app)

The focus is on:

- Centralized **lead management**
- Embedded **cold call scripts**
- One-click access to tools like **PropStream**
- Internal **messaging/notes** on each lead
- A built-in **feedback loop** from employees

You will do all Supabase and Retool configuration in their dashboards, using the SQL and step-by-step instructions in this project.

---

## 1. Set up Supabase backend

Follow these steps in the Supabase dashboard.

### 1.1 Create project and auth

1. Go to Supabase and create a new project.
2. Enable **Email/Password** auth.
3. Create at least two **test users** (e.g., `acquisitions@demo.com`, `manager@demo.com`).
4. Copy your **Project URL** and **anon public key** (you will need them in Retool).

### 1.2 Create core tables

1. In Supabase, open **SQL Editor**.
2. Paste and run the contents of `sql/01_schema.sql`.
3. This will create the following tables:
   - `leads`
   - `activities`
   - `call_scripts`
   - `feedback`
4. Optionally, add `tasks` later if you want more structure around follow-ups.

### 1.3 Seed sample data

1. Still in the Supabase SQL Editor, paste and run `sql/02_seed.sql`.
2. This will insert:
   - ~10 sample **leads** based on common wholesaling scenarios.
   - Several **call scripts** (initial cold call, follow-up after offer).
   - Example **activities** for some leads.

At this point, the backend for the demo is ready.

---

## 2. Connect Retool and build the UI

These steps assume you are using Retool for the low-code UI.

### 2.1 Create Retool resource for Supabase

1. In Retool, go to **Resources → Create new**.
2. Choose **PostgreSQL** (or the dedicated Supabase option if available).
3. Use the connection details from your Supabase project.
4. Name the resource `wholesale_crm_supabase`.

### 2.2 Basic app skeleton

Create a new Retool app called **“Wholesaling CRM Demo”** with this navigation:

- `Leads`
- `Call Workspace`
- `Tools`
- `Feedback`

You will build the individual screens according to the plan; see `ui/retool-notes.md` for detailed screen-by-screen guidance.

---

## 3. Files in this project

- `sql/01_schema.sql` – Supabase table definitions for leads, activities, call_scripts, feedback.
- `sql/02_seed.sql` – Seed data for a realistic demo.
- `ui/retool-notes.md` – Step-by-step instructions for wiring up Retool screens (Leads, Call Workspace, Tools hub, Feedback).
- `demo/demo-script.md` – A narrative script you can follow when demoing to stakeholders.

Use these files as a checklist so you can reliably stand up the entire demo in under 45 minutes.

