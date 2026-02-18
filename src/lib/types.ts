export type LeadStatus = 'New' | 'Contacted' | 'FollowUp' | 'OfferMade' | 'UnderContract' | 'Dead'
export type MotivationLevel = 'Low' | 'Medium' | 'High'
export type LeadSource = 'PropStream' | 'Driving for Dollars' | 'Referral' | 'Direct Mail' | 'Cold Call' | 'Other'
export type ActivityType = 'call' | 'sms' | 'note' | 'task'
export type ScriptContext = 'cold' | 'warm' | 'follow_up'
export type FeedbackArea = 'Leads' | 'Call Script' | 'Tools' | 'Messaging' | 'Other'
export type FeedbackStatus = 'Open' | 'In Progress' | 'Done'

export interface User {
  id: string
  email: string
  name: string
  role: 'rep' | 'manager'
}

export interface Lead {
  id: string
  created_at: string
  source: LeadSource
  owner_id: string
  owner_name?: string
  name: string
  phone: string
  email: string
  property_address: string
  lead_status: LeadStatus
  motivation_level: MotivationLevel
  notes: string
}

export interface Activity {
  id: string
  lead_id: string
  created_at: string
  type: ActivityType
  created_by: string
  created_by_name?: string
  summary: string
  details: string
}

export interface CallScript {
  id: string
  name: string
  context: ScriptContext
  script_body: string
}

export interface Feedback {
  id: string
  created_at: string
  user_id: string
  user_name?: string
  area: FeedbackArea
  rating: number
  comment: string
  status: FeedbackStatus
  internal_note?: string
}

export interface CRMContextType {
  // Auth / mode
  isLoading: boolean
  isSupabaseConfigured: boolean
  currentUser: User
  setCurrentUser: (user: User) => void
  signOut: () => Promise<void>
  // Leads
  leads: Lead[]
  selectedLead: Lead | null
  setSelectedLead: (lead: Lead | null) => void
  addLead: (lead: Omit<Lead, 'id' | 'created_at' | 'owner_name'>) => Promise<void>
  updateLeadStatus: (leadId: string, status: LeadStatus) => Promise<void>
  updateLead: (lead: Lead) => Promise<void>
  // Activities
  activities: Activity[]
  getLeadActivities: (leadId: string) => Activity[]
  addActivity: (activity: Omit<Activity, 'id' | 'created_at'>) => Promise<void>
  // Call scripts
  callScripts: CallScript[]
  // Feedback
  feedback: Feedback[]
  addFeedback: (feedback: Omit<Feedback, 'id' | 'created_at'>) => Promise<void>
  updateFeedback: (id: string, updates: Partial<Feedback>) => Promise<void>
}
