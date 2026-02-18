## Retool App Setup – Wholesaling CRM Demo

This guide assumes:

- Supabase project is created.
- `01_schema.sql` and `02_seed.sql` have been run.
- You have Retool access.

The goal is to build, quickly, four main experiences:

- `Leads` (pipeline + lead detail)
- `Call Workspace` (lead + scripts + logging)
- `Tools` (PropStream + other shortcuts)
- `Feedback` (form + manager dashboard)

---

## 1. Resource: connect Retool to Supabase

1. In Retool, go to **Resources → Create new**.
2. Choose **PostgreSQL** (or Supabase if listed).
3. Use connection details from Supabase:
   - Host, Port, Database, User, Password
4. Name it `wholesale_crm_supabase`.

You will use this resource for all queries below.

---

## 2. Leads page

Create a new page in your app called **Leads**.

### 2.1 Leads query

- Add a **Query** using `wholesale_crm_supabase`:
  - Type: `SQL`
  - Name: `getLeads`
  - SQL:

```sql
select
  id,
  created_at,
  source,
  owner_id,
  name,
  phone,
  email,
  property_address,
  lead_status,
  motivation_level,
  notes
from public.leads
order by created_at desc;
```

Run this on page load.

### 2.2 Leads table / Kanban

- Add a **Table** component bound to `{{ getLeads.data }}`.
- Show columns: `name`, `phone`, `property_address`, `lead_status`, `motivation_level`, `source`.
- Add filters:
  - A **Select** for `source` with values from `getLeads.data.source` (unique).
  - A **Select** for `motivation_level`.
  - A **TextInput** for search.

Filter the table using a computed value, e.g.:

```js
{{ 
  getLeads.data
    .filter(row => !sourceFilter.value || row.source === sourceFilter.value)
    .filter(row => !motivationFilter.value || row.motivation_level === motivationFilter.value)
    .filter(row => !searchInput.value || (
      (row.name || '').toLowerCase().includes(searchInput.value.toLowerCase()) ||
      (row.phone || '').includes(searchInput.value) ||
      (row.property_address || '').toLowerCase().includes(searchInput.value.toLowerCase())
    ))
}}
```

### 2.3 Lead detail drawer

- Add a **Drawer** (or Modal) component called `leadDetailDrawer`.
- Configure it to open when a row is selected in the Leads table:
  - On row click → **Control component** → open `leadDetailDrawer`.
- Inside the drawer, add:
  - **Lead summary** (Form or Text components showing `{{ leadsTable.selectedRow.data }}` fields).
  - **Buttons**:
    - `Open in PropStream`
      - Action: Open URL in new tab.
      - URL template, e.g.:

```js
{{ 
  'https://app.propstream.com/search?address=' + 
  encodeURIComponent(leadsTable.selectedRow.data.property_address || '') 
}}
```

    - `Open in Google Maps` with similar URL template.

---

## 3. Activity timeline and notes (inside lead detail)

### 3.1 Query: activities for selected lead

- New query `getActivitiesForLead`:

```sql
select
  id,
  created_at,
  type,
  created_by,
  summary,
  details
from public.activities
where lead_id = {{ leadsTable.selectedRow.data.id }}
order by created_at desc;
```

- Run when `leadsTable.selectedRow.data.id` changes (via event handler or dependency settings).

### 3.2 Timeline view

- Inside the lead detail drawer:
  - Add a **Table** or **ListView** bound to `{{ getActivitiesForLead.data }}`.
  - Display `created_at`, `type`, `summary`, `details`.
  - This acts as both:
    - General activity log.
    - Internal messaging/notes when `type = 'note'`.

### 3.3 New note form (internal messaging)

- Add a **Textarea** `newNoteDetails`.
- Add a **Button** `addNoteBtn`.
- New query `insertNote`:

```sql
insert into public.activities (lead_id, type, created_by, summary, details)
values (
  {{ leadsTable.selectedRow.data.id }},
  'note',
  null, -- or bind to current user id if wired
  'Internal note',
  {{ newNoteDetails.value }}
);
```

- On `addNoteBtn` click:
  - Run `insertNote`.
  - On success, clear `newNoteDetails` and refresh `getActivitiesForLead`.

---

## 4. Call Workspace page

Create a new page **Call Workspace**.

This page expects a lead to be selected (you can navigate here with URL params or via a state variable from the Leads page).

### 4.1 Current lead context

- Strategy 1 (simple): Use a **temporary state** `currentLead` that you set when navigating from the Leads page.
- Strategy 2: Pass a query parameter `leadId` and load the lead on this page.

For the demo, you can:

- Add a **Select** component listing leads (`{{ getLeads.data.map(l => ({ label: l.name + ' - ' + l.property_address, value: l.id })) }}`).
- Use that as `currentLeadId`.

### 4.2 Query: lead by id

```sql
select *
from public.leads
where id = {{ currentLeadId.value }};
```

- Name this query `getCurrentLead`.

### 4.3 Query: call scripts

```sql
select id, name, context, script_body
from public.call_scripts
order by created_at desc;
```

- Name this query `getCallScripts`.

### 4.4 Layout

- Left side:
  - Display `getCurrentLead.data[0]` fields: name, phone, property_address, lead_status, motivation_level, notes.
- Right/top:
  - **Select** `scriptSelect` bound to `getCallScripts.data`:
    - Label: `{{ item.name + ' (' + item.context + ')' }}`.
    - Value: `{{ item.id }}`.
  - Text/Markdown component showing:

```js
{{
  (getCallScripts.data || []).find(s => s.id === scriptSelect.value)?.script_body || 'Select a script'
}}
```

- Right/bottom: **Call log form**
  - Inputs:
    - `callSummary` (TextInput)
    - `callDetails` (Textarea)
    - Optional: `nextStep` (TextInput) – you can append this into details.
  - Query `insertCallActivity`:

```sql
insert into public.activities (lead_id, type, created_by, summary, details)
values (
  {{ getCurrentLead.data[0].id }},
  'call',
  null, -- or bind to user
  {{ callSummary.value }},
  {{ callDetails.value }}
);
```

  - On success: clear inputs and refresh `getActivitiesForLead` (reuse the same query logic with `lead_id`).

You now have a call workspace that pairs lead info, script, and logging without real telephony.

---

## 5. Tools hub page

Create a page **Tools**.

- Add buttons:
  - `Open PropStream` → open `https://app.propstream.com` in new tab.
  - `Open County Assessor` → open local county site.
  - `Open Google Maps` → open `https://maps.google.com`.
- Optional: display currently selected lead (if you share state across pages) and provide buttons using their `property_address` to build URLs, similar to the `Open in PropStream` button on the Leads page.

This page is mostly navigation shortcuts for faster access.

---

## 6. Feedback pages

### 6.1 Feedback form (for all users)

You can place this as:

- A **modal** accessible from a global button, or
- A dedicated **Feedback** page.

Components:

- `areaSelect` (Select with values: Leads, Call Script, Tools, Messaging, Other)
- `ratingSelect` (Number input or Select 1–5)
- `feedbackComment` (Textarea)

Query `insertFeedback`:

```sql
insert into public.feedback (user_id, area, rating, comment)
values (
  null, -- or bind to logged-in user id
  {{ areaSelect.value }},
  {{ ratingSelect.value }},
  {{ feedbackComment.value }}
);
```

On submit:

- Run `insertFeedback`.
- Clear fields.

### 6.2 Feedback dashboard (manager view)

Create a **Feedback Dashboard** page (or section).

#### 6.2.1 Query: all feedback

```sql
select
  id,
  created_at,
  user_id,
  area,
  rating,
  comment,
  status,
  internal_note
from public.feedback
order by created_at desc;
```

Name it `getFeedback`.

#### 6.2.2 Table & status updates

- Add a **Table** bound to `{{ getFeedback.data }}`.
- Allow inline editing for `status` and `internal_note` (or separate form).
- Create query `updateFeedback`:

```sql
update public.feedback
set
  status = {{ feedbackTable.recordUpdates.status }},
  internal_note = {{ feedbackTable.recordUpdates.internal_note }}
where id = {{ feedbackTable.recordUpdates.id }};
```

Hook this up to the table’s save event, or build a small form that updates for the selected row.

#### 6.2.3 Simple metrics

- Add a **Chart** showing average rating by area:

```sql
select area, avg(rating) as avg_rating
from public.feedback
group by area;
```

- Or compute client-side by aggregating `getFeedback.data`.

---

## 7. Navigation and roles (optional polish)

- Add navigation tabs or a sidebar:
  - `Leads`
  - `Call Workspace`
  - `Tools`
  - `Feedback`
  - (Optional) `Admin` → expose Feedback Dashboard + Call Script editor here.
- If you want role-based visibility:
  - Add a `role` column to your user profiles (in Supabase).
  - In Retool, check the current user’s role (via environment or a query) and conditionally hide/show certain components/pages.

This setup is enough to run a compelling, end-to-end demo without implementing actual telephony, while still feeling very close to a CRM like Follow Up Boss tailored to real estate wholesaling.

