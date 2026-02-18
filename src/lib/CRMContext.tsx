'use client'

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
} from 'react'
import type { CRMContextType, Lead, LeadStatus, Activity, Feedback, User } from './types'
import { MOCK_USERS, MOCK_LEADS, MOCK_ACTIVITIES, MOCK_SCRIPTS, MOCK_FEEDBACK } from './mockData'
import { supabase } from './supabase'
import * as db from './db'

const CRMContext = createContext<CRMContextType | null>(null)

const IS_CONFIGURED = supabase !== null

export function CRMProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(IS_CONFIGURED)
  const [currentUser, setCurrentUser] = useState<User>(MOCK_USERS[0])
  const [leads, setLeads] = useState<Lead[]>(IS_CONFIGURED ? [] : MOCK_LEADS)
  const [activities, setActivities] = useState<Activity[]>(IS_CONFIGURED ? [] : MOCK_ACTIVITIES)
  const [callScripts, setCallScripts] = useState(IS_CONFIGURED ? [] : MOCK_SCRIPTS)
  const [feedback, setFeedback] = useState<Feedback[]>(IS_CONFIGURED ? [] : MOCK_FEEDBACK)
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)

  // ── Supabase bootstrap ─────────────────────────────────────────────────────
  useEffect(() => {
    if (!IS_CONFIGURED || !supabase) return

    async function loadAll() {
      if (!supabase) return
      try {
        const [leadsData, activitiesData, scriptsData, feedbackData] = await Promise.all([
          db.fetchLeads(supabase),
          db.fetchActivities(supabase),
          db.fetchCallScripts(supabase),
          db.fetchFeedback(supabase),
        ])
        setLeads(leadsData)
        setActivities(activitiesData)
        setCallScripts(scriptsData)
        setFeedback(feedbackData)
      } catch (err) {
        console.error('[CRM] Data load failed:', err)
      } finally {
        setIsLoading(false)
      }
    }

    // Resolve session on mount
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (!session || !supabase) {
        setIsLoading(false)
        return
      }

      // Pull profile for the logged-in user
      const { data: profile } = await supabase
        .from('profiles')
        .select('id, email, name, role')
        .eq('id', session.user.id)
        .single()

      if (profile) {
        setCurrentUser({
          id: profile.id as string,
          email: profile.email as string,
          name: profile.name as string,
          role: profile.role as User['role'],
        })
      }

      await loadAll()
    })

    // Keep auth state in sync
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT') {
        setCurrentUser(MOCK_USERS[0])
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  // ── Sign out ───────────────────────────────────────────────────────────────
  const signOut = useCallback(async () => {
    if (supabase) {
      await supabase.auth.signOut()
    }
  }, [])

  // ── Lead mutations ─────────────────────────────────────────────────────────
  const addLead = useCallback(async (leadData: Omit<Lead, 'id' | 'created_at' | 'owner_name'>) => {
    if (IS_CONFIGURED && supabase) {
      const newLead = await db.insertLead(supabase, leadData)
      setLeads((prev) => [newLead, ...prev])
    } else {
      setLeads((prev) => [
        { ...leadData, id: Date.now().toString(), created_at: new Date().toISOString() },
        ...prev,
      ])
    }
  }, [])

  const updateLeadStatus = useCallback(async (leadId: string, status: LeadStatus) => {
    if (IS_CONFIGURED && supabase) {
      await db.upsertLeadStatus(supabase, leadId, status)
    }
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, lead_status: status } : l))
    )
  }, [])

  const updateLead = useCallback(async (updatedLead: Lead) => {
    if (IS_CONFIGURED && supabase) {
      await db.updateLeadRecord(supabase, updatedLead)
    }
    setLeads((prev) => prev.map((l) => (l.id === updatedLead.id ? updatedLead : l)))
    setSelectedLead((prev) => (prev?.id === updatedLead.id ? updatedLead : prev))
  }, [])

  // ── Activity mutations ─────────────────────────────────────────────────────
  const getLeadActivities = useCallback(
    (leadId: string): Activity[] =>
      activities
        .filter((a) => a.lead_id === leadId)
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()),
    [activities]
  )

  const addActivity = useCallback(
    async (activityData: Omit<Activity, 'id' | 'created_at'>) => {
      if (IS_CONFIGURED && supabase) {
        // created_by_name is derived from a DB join — strip it before insert
        const dbPayload: Omit<Activity, 'id' | 'created_at' | 'created_by_name'> = {
          lead_id: activityData.lead_id,
          type: activityData.type,
          created_by: activityData.created_by,
          summary: activityData.summary,
          details: activityData.details,
        }
        const newActivity = await db.insertActivity(supabase, dbPayload)
        setActivities((prev) => [newActivity, ...prev])
      } else {
        setActivities((prev) => [
          { ...activityData, id: Date.now().toString(), created_at: new Date().toISOString() },
          ...prev,
        ])
      }
    },
    []
  )

  // ── Feedback mutations ─────────────────────────────────────────────────────
  const addFeedback = useCallback(
    async (feedbackData: Omit<Feedback, 'id' | 'created_at'>) => {
      if (IS_CONFIGURED && supabase) {
        // user_name is derived from a DB join — strip it before insert
        const dbPayload: Omit<Feedback, 'id' | 'created_at' | 'user_name'> = {
          user_id: feedbackData.user_id,
          area: feedbackData.area,
          rating: feedbackData.rating,
          comment: feedbackData.comment,
          status: feedbackData.status,
          internal_note: feedbackData.internal_note,
        }
        const newFeedback = await db.insertFeedback(supabase, dbPayload)
        setFeedback((prev) => [newFeedback, ...prev])
      } else {
        setFeedback((prev) => [
          {
            ...feedbackData,
            user_name: currentUser.name,
            id: Date.now().toString(),
            created_at: new Date().toISOString(),
          },
          ...prev,
        ])
      }
    },
    [currentUser.name]
  )

  const updateFeedback = useCallback(async (id: string, updates: Partial<Feedback>) => {
    if (IS_CONFIGURED && supabase) {
      await db.patchFeedback(supabase, id, updates)
    }
    setFeedback((prev) => prev.map((item) => (item.id === id ? { ...item, ...updates } : item)))
  }, [])

  // ── Context value ──────────────────────────────────────────────────────────
  const value: CRMContextType = {
    isLoading,
    isSupabaseConfigured: IS_CONFIGURED,
    currentUser,
    setCurrentUser,
    signOut,
    leads,
    selectedLead,
    setSelectedLead,
    addLead,
    updateLeadStatus,
    updateLead,
    activities,
    getLeadActivities,
    addActivity,
    callScripts,
    feedback,
    addFeedback,
    updateFeedback,
  }

  return <CRMContext.Provider value={value}>{children}</CRMContext.Provider>
}

export function useCRM(): CRMContextType {
  const context = useContext(CRMContext)
  if (!context) throw new Error('useCRM must be used within CRMProvider')
  return context
}
