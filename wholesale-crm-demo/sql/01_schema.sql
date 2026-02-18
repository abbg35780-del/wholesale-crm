-- Supabase schema for Real Estate Wholesaling CRM Demo

-- Leads table: core record for each potential deal
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  source text,
  owner_id uuid references auth.users(id),
  name text,
  phone text,
  email text,
  property_address text,
  lead_status text not null default 'New',
  motivation_level text,
  notes text
);

create index if not exists leads_owner_id_idx on public.leads(owner_id);
create index if not exists leads_status_idx on public.leads(lead_status);

-- Activities: calls, sms logs, notes, tasks, etc.
create table if not exists public.activities (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  type text not null, -- 'call', 'sms', 'note', 'task'
  created_by uuid references auth.users(id),
  summary text,
  details text
);

create index if not exists activities_lead_id_idx on public.activities(lead_id);
create index if not exists activities_type_idx on public.activities(type);

-- Call scripts: templates used during calls
create table if not exists public.call_scripts (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  context text, -- 'cold', 'warm', 'follow_up', etc.
  script_body text not null
);

-- Feedback: employee feedback on the system
create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  user_id uuid references auth.users(id),
  area text, -- 'Leads', 'Call Script', 'Tools', 'Messaging', 'Other'
  rating int check (rating between 1 and 5),
  comment text,
  status text default 'Open', -- 'Open', 'In Progress', 'Done'
  internal_note text
);

create index if not exists feedback_area_idx on public.feedback(area);
create index if not exists feedback_status_idx on public.feedback(status);

