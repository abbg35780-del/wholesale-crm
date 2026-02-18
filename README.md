# WholesaleCRM

A purpose-built CRM for real estate wholesaling teams. Manage your leads pipeline, run calls with built-in scripts, track every activity, and collect internal feedback — all in one place.

---

## Overview

WholesaleCRM is designed for small-to-medium wholesaling operations where reps are making outbound calls, managing motivated sellers, and moving deals from first contact through assignment. It ships with realistic mock data and works out of the box with zero configuration.

**Key capabilities:**

- **Leads Pipeline** — Kanban-style board across all six deal stages: New, Contacted, Follow-Up, Offer Made, Under Contract, and Dead. Filter by owner, motivation level, and source.
- **Call Workspace** — Open any lead and get a full workspace: contact details, status controls, activity log, and your call scripts side-by-side. Log calls, texts, notes, and tasks without leaving the screen.
- **Call Scripts** — Three production-ready scripts (Cold Call, Warm Follow-Up, Offer Presentation) with clearly labeled sections and objection handlers. Scripts stay visible while you talk.
- **Tools Hub** — Quick-reference resources for ARV estimation, comps analysis, and deal math to support live conversations.
- **Internal Messaging** — Team-facing message feed for coordinating on deals, sharing updates, and flagging items for managers.
- **Feedback Loop** — Reps submit structured feedback on any area of the workflow. Managers review, respond with internal notes, and update status from Open to Done.

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Open in browser
# http://localhost:3000
```

No environment variables are required. The app runs entirely on built-in mock data in demo mode.

---

## Demo Mode

The app ships with fully populated mock data — no Supabase account, no database, no API keys required.

**What's included in demo data:**
- 2 demo users (rep and manager)
- 20 realistic leads spread across all pipeline stages
- 20+ activity log entries across leads
- 3 complete call scripts with objection handlers
- 5 feedback submissions with manager responses

**Switching between demo users:**

Use the **Switch User** button at the bottom of the left sidebar to toggle between:
- **Sarah Johnson** (rep) — sees her own leads, can log activities and submit feedback
- **Mike Davis** (manager) — sees all leads, can update feedback status and internal notes

This lets you demo both the rep and manager experiences without any login setup.

---

## Features

### Leads Pipeline

The main view shows all leads in a filterable list or Kanban board. Each lead card displays:
- Seller name and property address
- Current status with color coding
- Motivation level indicator (Low / Medium / High)
- Lead source and assigned rep
- Last activity summary

Click any lead to open the full **Lead Detail** panel.

### Call Workspace

The lead detail panel is designed to keep reps focused during a call:
- Full contact info with click-to-copy phone
- One-click status updates
- Inline notes field
- Activity log showing the full history of calls, texts, notes, and tasks
- Quick-log buttons to add a new call, SMS, note, or task in seconds

### Call Scripts

Access scripts from the sidebar or from within the call workspace. Scripts are organized by context:
- **Cold Call** — Initial outreach to a new lead
- **Warm Follow-Up** — Re-engaging a lead that showed earlier interest
- **Offer Presentation** — Walking through your cash offer and closing

Each script uses a sectioned format (`=== SECTION NAME ===`) for easy navigation during a live call.

### Feedback Loop

Reps can submit feedback on any area: Leads, Call Script, Tools, Messaging, or Other. Each submission includes a 1–5 star rating and a free-text comment. Managers see all submissions and can:
- Add an internal note
- Update the status (Open → In Progress → Done)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Icons | Lucide React |
| State | React Context + useState |
| Backend (optional) | Supabase (PostgreSQL + Auth + RLS) |

---

## Optional: Supabase Backend Setup

By default the app uses mock data stored in memory. To connect a real Supabase database:

### 1. Create a Supabase project

Go to [supabase.com](https://supabase.com) and create a new project.

### 2. Run the schema

In the Supabase SQL editor, run the contents of:

```
supabase/schema.sql
```

This creates all tables, RLS policies, indexes, and trigger functions.

### 3. (Optional) Seed demo data

To pre-populate the database with realistic demo data matching the mock data:

```
supabase/seed.sql
```

Note: Update the profile UUIDs in `seed.sql` to match real Supabase auth user IDs before running.

### 4. Add environment variables

Copy the example env file and fill in your project credentials:

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

Both values are found in your Supabase project under **Settings > API**.

### 5. Create auth users

Create users in Supabase Auth (dashboard or CLI) with the emails `sarah@wholesaleco.com` and `mike@wholesaleco.com`, or update the seed data to match your real user emails and IDs.

### 6. Restart the dev server

```bash
npm run dev
```

The app will automatically detect the environment variables and switch from mock data to the live Supabase backend.

---

## Project Structure

```
src/
  app/                    Next.js App Router pages
    layout.tsx            Root layout with CRMProvider and Navigation
    page.tsx              Redirects to /leads
    leads/                Lead list and pipeline views
    scripts/              Call scripts browser
    tools/                Tools and resources hub
    feedback/             Feedback submission and management
  components/             Shared UI components
    Navigation.tsx        Left sidebar with nav links and user switcher
  lib/
    types.ts              All TypeScript interfaces and union types
    mockData.ts           Complete mock dataset (leads, scripts, activities, feedback)
    CRMContext.tsx        Global state provider and useCRM hook
supabase/
  schema.sql              Full PostgreSQL schema with RLS
  seed.sql                Demo data matching the mock dataset
```

---

## Development Notes

- All state is managed via a single `CRMContext`. In production, replace mock data reads/writes with Supabase client calls in the same context functions.
- The `useCRM()` hook provides typed access to all state and actions from any client component.
- RLS policies in `schema.sql` enforce that reps can only access their own leads while managers have full visibility — mirroring the role-based behavior in the mock context.
- The `Navigation` component reads `currentUser` from context and renders role-specific UI elements accordingly.
