-- ============================================================
-- WholesaleCRM Supabase Schema
-- ============================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- PROFILES TABLE
-- Extends Supabase auth.users with application-specific data
-- ============================================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id          UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email       TEXT NOT NULL,
  name        TEXT NOT NULL,
  role        TEXT NOT NULL DEFAULT 'rep' CHECK (role IN ('rep', 'manager')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Auto-update updated_at on profiles
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Auto-create profile when user signs up
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
    COALESCE(NEW.raw_user_meta_data->>'role', 'rep')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_new_user();

-- ============================================================
-- LEADS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS public.leads (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  source            TEXT NOT NULL CHECK (
                      source IN (
                        'PropStream',
                        'Driving for Dollars',
                        'Referral',
                        'Direct Mail',
                        'Cold Call',
                        'Other'
                      )
                    ),
  owner_id          UUID NOT NULL REFERENCES public.profiles(id) ON DELETE SET NULL,
  name              TEXT NOT NULL,
  phone             TEXT NOT NULL,
  email             TEXT,
  property_address  TEXT NOT NULL,
  lead_status       TEXT NOT NULL DEFAULT 'New' CHECK (
                      lead_status IN (
                        'New',
                        'Contacted',
                        'FollowUp',
                        'OfferMade',
                        'UnderContract',
                        'Dead'
                      )
                    ),
  motivation_level  TEXT NOT NULL DEFAULT 'Medium' CHECK (
                      motivation_level IN ('Low', 'Medium', 'High')
                    ),
  notes             TEXT DEFAULT ''
);

CREATE TRIGGER leads_updated_at
  BEFORE UPDATE ON public.leads
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================================
-- ACTIVITIES TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS public.activities (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  lead_id         UUID NOT NULL REFERENCES public.leads(id) ON DELETE CASCADE,
  type            TEXT NOT NULL CHECK (type IN ('call', 'sms', 'note', 'task')),
  created_by      UUID NOT NULL REFERENCES public.profiles(id) ON DELETE SET NULL,
  summary         TEXT NOT NULL,
  details         TEXT DEFAULT ''
);

-- ============================================================
-- CALL SCRIPTS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS public.call_scripts (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  name        TEXT NOT NULL,
  context     TEXT NOT NULL CHECK (context IN ('cold', 'warm', 'follow_up')),
  script_body TEXT NOT NULL,
  is_active   BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TRIGGER call_scripts_updated_at
  BEFORE UPDATE ON public.call_scripts
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================================
-- FEEDBACK TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS public.feedback (
  id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  user_id        UUID NOT NULL REFERENCES public.profiles(id) ON DELETE SET NULL,
  area           TEXT NOT NULL CHECK (
                   area IN ('Leads', 'Call Script', 'Tools', 'Messaging', 'Other')
                 ),
  rating         INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment        TEXT NOT NULL,
  status         TEXT NOT NULL DEFAULT 'Open' CHECK (
                   status IN ('Open', 'In Progress', 'Done')
                 ),
  internal_note  TEXT DEFAULT NULL
);

CREATE TRIGGER feedback_updated_at
  BEFORE UPDATE ON public.feedback
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================================
-- INDEXES FOR PERFORMANCE
-- ============================================================
CREATE INDEX IF NOT EXISTS idx_leads_owner_id ON public.leads(owner_id);
CREATE INDEX IF NOT EXISTS idx_leads_lead_status ON public.leads(lead_status);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON public.leads(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_motivation_level ON public.leads(motivation_level);

CREATE INDEX IF NOT EXISTS idx_activities_lead_id ON public.activities(lead_id);
CREATE INDEX IF NOT EXISTS idx_activities_created_at ON public.activities(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_activities_created_by ON public.activities(created_by);

CREATE INDEX IF NOT EXISTS idx_feedback_user_id ON public.feedback(user_id);
CREATE INDEX IF NOT EXISTS idx_feedback_status ON public.feedback(status);
CREATE INDEX IF NOT EXISTS idx_feedback_created_at ON public.feedback(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_call_scripts_context ON public.call_scripts(context);

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.call_scripts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.feedback ENABLE ROW LEVEL SECURITY;

-- ---- PROFILES POLICIES ----

-- Users can read all profiles (needed for showing owner names, etc.)
CREATE POLICY "profiles_select_authenticated"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (true);

-- Users can only update their own profile
CREATE POLICY "profiles_update_own"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- ---- LEADS POLICIES ----

-- Reps can see only their own leads; managers can see all leads
CREATE POLICY "leads_select_policy"
  ON public.leads FOR SELECT
  TO authenticated
  USING (
    owner_id = auth.uid()
    OR EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'manager'
    )
  );

-- Authenticated users can create leads (owner_id must be their own)
CREATE POLICY "leads_insert_policy"
  ON public.leads FOR INSERT
  TO authenticated
  WITH CHECK (owner_id = auth.uid());

-- Reps can update their own leads; managers can update any lead
CREATE POLICY "leads_update_policy"
  ON public.leads FOR UPDATE
  TO authenticated
  USING (
    owner_id = auth.uid()
    OR EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'manager'
    )
  );

-- Only managers can delete leads
CREATE POLICY "leads_delete_policy"
  ON public.leads FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'manager'
    )
  );

-- ---- ACTIVITIES POLICIES ----

-- Can see activities for leads you have access to
CREATE POLICY "activities_select_policy"
  ON public.activities FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.leads
      WHERE leads.id = activities.lead_id
        AND (
          leads.owner_id = auth.uid()
          OR EXISTS (
            SELECT 1 FROM public.profiles
            WHERE id = auth.uid() AND role = 'manager'
          )
        )
    )
  );

-- Authenticated users can create activities for accessible leads
CREATE POLICY "activities_insert_policy"
  ON public.activities FOR INSERT
  TO authenticated
  WITH CHECK (
    created_by = auth.uid()
    AND EXISTS (
      SELECT 1 FROM public.leads
      WHERE leads.id = lead_id
        AND (
          leads.owner_id = auth.uid()
          OR EXISTS (
            SELECT 1 FROM public.profiles
            WHERE id = auth.uid() AND role = 'manager'
          )
        )
    )
  );

-- Users can update only their own activities; managers can update any
CREATE POLICY "activities_update_policy"
  ON public.activities FOR UPDATE
  TO authenticated
  USING (
    created_by = auth.uid()
    OR EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'manager'
    )
  );

-- ---- CALL SCRIPTS POLICIES ----

-- All authenticated users can read scripts
CREATE POLICY "scripts_select_authenticated"
  ON public.call_scripts FOR SELECT
  TO authenticated
  USING (true);

-- Only managers can create, update, or delete scripts
CREATE POLICY "scripts_write_managers_only"
  ON public.call_scripts FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'manager'
    )
  );

-- ---- FEEDBACK POLICIES ----

-- Managers can see all feedback; users can see their own
CREATE POLICY "feedback_select_policy"
  ON public.feedback FOR SELECT
  TO authenticated
  USING (
    user_id = auth.uid()
    OR EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'manager'
    )
  );

-- Users can submit feedback as themselves
CREATE POLICY "feedback_insert_policy"
  ON public.feedback FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

-- Only managers can update feedback (status, internal_note)
CREATE POLICY "feedback_update_managers_only"
  ON public.feedback FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'manager'
    )
  );
