import type { SupabaseClient } from '@supabase/supabase-js'
import type { Lead, Activity, CallScript, Feedback, LeadStatus } from './types'

// ── Leads ────────────────────────────────────────────────────────────────────

export async function fetchLeads(sb: SupabaseClient): Promise<Lead[]> {
  const { data, error } = await sb
    .from('leads')
    .select(`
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
      notes,
      profiles:owner_id ( name )
    `)
    .order('created_at', { ascending: false })

  if (error) throw error

  return (data ?? []).map((row: Record<string, unknown>) => ({
    id: row.id as string,
    created_at: row.created_at as string,
    source: row.source as Lead['source'],
    owner_id: (row.owner_id as string) ?? '',
    owner_name: (row.profiles as { name: string } | null)?.name ?? undefined,
    name: row.name as string,
    phone: row.phone as string,
    email: (row.email as string) ?? '',
    property_address: row.property_address as string,
    lead_status: row.lead_status as LeadStatus,
    motivation_level: row.motivation_level as Lead['motivation_level'],
    notes: (row.notes as string) ?? '',
  }))
}

export async function insertLead(
  sb: SupabaseClient,
  lead: Omit<Lead, 'id' | 'created_at' | 'owner_name'>
): Promise<Lead> {
  const { data, error } = await sb
    .from('leads')
    .insert(lead)
    .select()
    .single()

  if (error) throw error
  return data as Lead
}

export async function upsertLeadStatus(
  sb: SupabaseClient,
  leadId: string,
  status: LeadStatus
): Promise<void> {
  const { error } = await sb
    .from('leads')
    .update({ lead_status: status })
    .eq('id', leadId)

  if (error) throw error
}

export async function updateLeadRecord(
  sb: SupabaseClient,
  lead: Lead
): Promise<void> {
  const { id, created_at, owner_name, ...fields } = lead
  void created_at
  void owner_name

  const { error } = await sb.from('leads').update(fields).eq('id', id)
  if (error) throw error
}

// ── Activities ───────────────────────────────────────────────────────────────

export async function fetchActivities(
  sb: SupabaseClient,
  leadId?: string
): Promise<Activity[]> {
  let query = sb
    .from('activities')
    .select(`
      id,
      lead_id,
      created_at,
      type,
      created_by,
      summary,
      details,
      profiles:created_by ( name )
    `)
    .order('created_at', { ascending: false })

  if (leadId) query = query.eq('lead_id', leadId)

  const { data, error } = await query
  if (error) throw error

  return (data ?? []).map((row: Record<string, unknown>) => ({
    id: row.id as string,
    lead_id: row.lead_id as string,
    created_at: row.created_at as string,
    type: row.type as Activity['type'],
    created_by: (row.created_by as string) ?? '',
    created_by_name: (row.profiles as { name: string } | null)?.name ?? undefined,
    summary: row.summary as string,
    details: (row.details as string) ?? '',
  }))
}

export async function insertActivity(
  sb: SupabaseClient,
  activity: Omit<Activity, 'id' | 'created_at' | 'created_by_name'>
): Promise<Activity> {
  const { data, error } = await sb
    .from('activities')
    .insert(activity)
    .select()
    .single()

  if (error) throw error
  return data as Activity
}

// ── Call Scripts ─────────────────────────────────────────────────────────────

export async function fetchCallScripts(sb: SupabaseClient): Promise<CallScript[]> {
  const { data, error } = await sb
    .from('call_scripts')
    .select('id, name, context, script_body')
    .order('created_at', { ascending: true })

  if (error) throw error
  return (data ?? []) as CallScript[]
}

// ── Feedback ─────────────────────────────────────────────────────────────────

export async function fetchFeedback(sb: SupabaseClient): Promise<Feedback[]> {
  const { data, error } = await sb
    .from('feedback')
    .select(`
      id,
      created_at,
      user_id,
      area,
      rating,
      comment,
      status,
      internal_note,
      profiles:user_id ( name )
    `)
    .order('created_at', { ascending: false })

  if (error) throw error

  return (data ?? []).map((row: Record<string, unknown>) => ({
    id: row.id as string,
    created_at: row.created_at as string,
    user_id: (row.user_id as string) ?? '',
    user_name: (row.profiles as { name: string } | null)?.name ?? undefined,
    area: row.area as Feedback['area'],
    rating: row.rating as number,
    comment: row.comment as string,
    status: row.status as Feedback['status'],
    internal_note: (row.internal_note as string) ?? undefined,
  }))
}

export async function insertFeedback(
  sb: SupabaseClient,
  feedback: Omit<Feedback, 'id' | 'created_at' | 'user_name'>
): Promise<Feedback> {
  const { data, error } = await sb
    .from('feedback')
    .insert(feedback)
    .select()
    .single()

  if (error) throw error
  return data as Feedback
}

export async function patchFeedback(
  sb: SupabaseClient,
  id: string,
  updates: Partial<Feedback>
): Promise<void> {
  const { error } = await sb.from('feedback').update(updates).eq('id', id)
  if (error) throw error
}
