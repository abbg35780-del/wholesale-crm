# Team 1 Agent 1: Front-End CRM Research for Real Estate Wholesaling

*Research compiled from analysis of 8+ open-source/free CRM platforms*
*Date: 2026-02-18*

---

## Table of Contents

1. [CRM Platforms Analyzed](#1-crm-platforms-analyzed)
2. [Design System Survey](#2-design-system-survey)
3. [Dashboard Designs](#3-dashboard-designs)
4. [Lead Management UI](#4-lead-management-ui)
5. [Deal Pipeline / Kanban](#5-deal-pipeline--kanban)
6. [Contact Management](#6-contact-management)
7. [Landing Pages & Forms](#7-landing-pages--forms)
8. [CSS Frameworks & Component Libraries](#8-css-frameworks--component-libraries)
9. [Production-Ready Code Snippets](#9-production-ready-code-snippets)
10. [Mobile Responsiveness](#10-mobile-responsiveness)
11. [Recommendations for This Project](#11-recommendations-for-this-project)

---

## 1. CRM Platforms Analyzed

### 1.1 EspoCRM (Open Source)
- **GitHub**: https://github.com/espocrm/espocrm
- **Stack**: PHP backend, custom Backbone.js + Bull layout engine frontend
- **CSS**: Custom LESS-based styles, Bootstrap 3 grid
- **Key UI Features**:
  - Dynamic layout manager (drag-and-drop field arrangement)
  - Built-in kanban board for opportunities
  - Collapsible left sidebar with quick navigation
  - Stream/activity panel on every record
  - Mass actions toolbar
- **Design System**:
  - Colors: Navy (#283593) primary, white/light gray backgrounds
  - Typography: System fonts, 14px base
  - Cards: White with subtle box-shadow, 8px border-radius
  - Icons: Font Awesome 5
- **Wholesaling Relevance**: HIGH -- Kanban pipeline, customizable entities (rename Opportunities to Deals), relationship linking, email integration
- **Demo**: https://demo.espocrm.com

### 1.2 SuiteCRM (Open Source, SugarCRM fork)
- **GitHub**: https://github.com/salesagility/SuiteCRM
- **Stack**: PHP (SugarCRM fork), Smarty templates, jQuery UI
- **CSS**: Bootstrap 3, custom theme layer
- **Key UI Features**:
  - Classic CRM layout: top nav + left sidebar + center content
  - Dashlets system (configurable dashboard widgets)
  - List views with inline editing
  - Workflow automation builder (visual)
  - Cases, Leads, Contacts, Opportunities modules
- **Design System**:
  - Colors: Teal/dark blue header (#1a1a2e), white content area
  - Typography: Open Sans, 13px base
  - Dense data tables with alternating row colors
  - Module-specific color coding in sidebar
- **Wholesaling Relevance**: MEDIUM -- Full CRM feature set but heavier UI, less modern feel, powerful workflow engine

### 1.3 Twenty CRM (Open Source, Modern)
- **GitHub**: https://github.com/twentyhq/twenty
- **Stack**: React, TypeScript, GraphQL, PostgreSQL
- **CSS**: Emotion (CSS-in-JS), custom design tokens
- **Key UI Features**:
  - Notion-like interface (clean, minimal)
  - Kanban AND table views for any object
  - Command palette (Cmd+K) for quick actions
  - Inline record editing
  - Custom fields and objects
  - Activity timeline with email, calls, notes
- **Design System**:
  - Colors: Pure white background, #1a1a1a text, blue (#1961ED) accent
  - Typography: Inter, 14px base, generous line height
  - Cards: Minimal borders, 12px radius, no shadows
  - Spacing: 8px base unit
  - Icons: Tabler Icons
- **Wholesaling Relevance**: HIGH -- Most modern UX, React-based (matches our stack), excellent reference architecture

### 1.4 Krayin CRM (Open Source)
- **GitHub**: https://github.com/krayin/laravel-crm
- **Stack**: Laravel, Vue.js, Tailwind CSS
- **CSS**: Tailwind CSS (v3)
- **Key UI Features**:
  - Deal pipeline with drag-and-drop kanban
  - Contact/organization linking
  - Activity scheduler
  - Email template builder
  - Web forms for lead capture
  - Dashboard with chart widgets
- **Design System**:
  - Colors: Indigo (#5C6AC4) primary, light gray (#F8F9FA) background
  - Typography: System fonts
  - Cards: White, 1px border, 8px radius
  - Uses Tailwind utility classes throughout
- **Wholesaling Relevance**: HIGH -- Tailwind CSS (matches our stack), lead capture forms, deal pipeline, clean modern UI

### 1.5 Vtiger CRM (Open Source Edition)
- **GitHub**: https://github.com/ArnoldCatworx/vtiger-8
- **Stack**: PHP, Smarty templates, jQuery
- **CSS**: Bootstrap 4, custom SCSS theme
- **Key UI Features**:
  - Summary view with key metrics
  - Kanban view for sales pipeline
  - Calendar/scheduling module
  - Document management
  - Marketing automation module
  - Customer portal
- **Design System**:
  - Colors: Blue (#2196F3) primary, material-inspired
  - Typography: Roboto, 14px base
  - Material-like elevation shadows
  - Rounded action buttons
- **Wholesaling Relevance**: MEDIUM -- Full feature set but dated UI, good for feature inspiration

### 1.6 Monica CRM (Open Source, Personal)
- **GitHub**: https://github.com/monicahq/monica
- **Stack**: Laravel, Vue.js, Tailwind CSS
- **CSS**: Tailwind CSS
- **Key UI Features**:
  - Contact-centric design (relationship management)
  - Activity logging with rich text
  - Reminders and follow-up system
  - Notes with markdown support
  - Gift tracking (unique)
  - Simple, clean dashboard
- **Design System**:
  - Colors: Indigo primary, very clean white backgrounds
  - Typography: Inter/system, generous whitespace
  - Minimal chrome, content-focused
  - Mobile-first responsive design
- **Wholesaling Relevance**: LOW for features, HIGH for design inspiration -- Shows how clean a contact-centric CRM can look

### 1.7 HubSpot Free CRM
- **Stack**: Proprietary (React-based frontend)
- **Key UI Features**:
  - Board and list views for deals
  - Contact timeline with all interactions
  - Task queue for sales reps
  - Customizable pipeline stages
  - Meeting scheduler
  - Calling built into UI
- **Design System**:
  - Colors: Orange (#FF7A59) accent, deep navy sidebar, white content
  - Typography: Lexend Deca headings, Inter body
  - Cards: Rounded corners, subtle shadows
  - Status pills with color coding
- **Wholesaling Relevance**: HIGH for UX patterns -- Industry-leading CRM UX, excellent reference for pipeline views and contact timelines

### 1.8 CiviCRM (Open Source, Nonprofit)
- **GitHub**: https://github.com/civicrm/civicrm-core
- **Stack**: PHP, Angular.js (newer modules), jQuery (legacy)
- **CSS**: Bootstrap 3, custom theme
- **Key UI Features**:
  - Advanced search/filter builder
  - Case management with timelines
  - Bulk communications
  - Report builder
- **Wholesaling Relevance**: LOW -- Nonprofit focused, but interesting filter/search UI patterns

---

## 2. Design System Survey

### 2.1 Color Palettes Comparison

| CRM | Primary | Secondary | Background | Text | Accent |
|-----|---------|-----------|------------|------|--------|
| EspoCRM | #283593 (Navy) | #5C6BC0 | #F5F5F5 | #333 | #4CAF50 |
| SuiteCRM | #1a1a2e (Dark) | #16213e | #FFFFFF | #333 | #e94560 |
| Twenty | #1961ED (Blue) | #9E77ED | #FFFFFF | #1a1a1a | #1961ED |
| Krayin | #5C6AC4 (Indigo) | #7C3AED | #F8F9FA | #1F2937 | #5C6AC4 |
| HubSpot | #FF7A59 (Orange) | #00BDA5 | #FFFFFF | #33475B | #0091AE |
| Vtiger | #2196F3 (Blue) | #1976D2 | #FAFAFA | #212121 | #FF5722 |

### 2.2 Recommended Palette for RE Wholesaling CRM

Professional, trust-building, high-contrast for data-heavy screens:

```css
:root {
  /* Primary */
  --color-primary-50: #eff6ff;
  --color-primary-100: #dbeafe;
  --color-primary-500: #3b82f6;
  --color-primary-600: #2563eb;
  --color-primary-700: #1d4ed8;

  /* Success (deals, money) */
  --color-success-500: #22c55e;
  --color-success-600: #16a34a;

  /* Warning (follow-ups, deadlines) */
  --color-warning-500: #f59e0b;
  --color-warning-600: #d97706;

  /* Danger (dead leads, overdue) */
  --color-danger-500: #ef4444;
  --color-danger-600: #dc2626;

  /* Neutral */
  --color-gray-50: #f9fafb;
  --color-gray-100: #f3f4f6;
  --color-gray-200: #e5e7eb;
  --color-gray-500: #6b7280;
  --color-gray-700: #374151;
  --color-gray-900: #111827;

  /* Surfaces */
  --color-bg: #f9fafb;
  --color-surface: #ffffff;
  --color-sidebar: #111827;
}
```

### 2.3 Typography

Best practices from the survey:
- **Heading font**: Inter (used by Twenty, Monica, HubSpot-like)
- **Body font**: Inter or system font stack
- **Base size**: 14px (standard for data-dense CRMs)
- **Line height**: 1.5 for body, 1.25 for headings
- **Font weight scale**: 400 (body), 500 (labels), 600 (headings), 700 (KPIs)

```css
/* Tailwind typography config */
fontFamily: {
  sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
  mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
}
fontSize: {
  xs: ['0.75rem', { lineHeight: '1rem' }],
  sm: ['0.875rem', { lineHeight: '1.25rem' }],
  base: ['0.9375rem', { lineHeight: '1.5rem' }],  /* 15px */
  lg: ['1.125rem', { lineHeight: '1.75rem' }],
  xl: ['1.25rem', { lineHeight: '1.75rem' }],
  '2xl': ['1.5rem', { lineHeight: '2rem' }],
}
```

---

## 3. Dashboard Designs

### 3.1 Universal Dashboard Pattern

Every CRM analyzed uses a similar dashboard structure:

```
+----------------------------------------------------------+
| [Sidebar]  |  TOP BAR: Search | Notifications | Profile  |
|            |---------------------------------------------|
| Dashboard  |  KPI CARDS ROW (4 across)                   |
| Leads      |  [New Leads] [Active Deals] [Revenue] [...] |
| Pipeline   |---------------------------------------------|
| Calls      |  MAIN CONTENT (2 columns)                   |
| Properties |  +------------------+  +------------------+ |
| Buyers     |  | Pipeline Chart   |  | Activity Feed    | |
| Campaigns  |  | (funnel/bar)     |  | (recent actions) | |
| Settings   |  +------------------+  +------------------+ |
|            |  +------------------+  +------------------+ |
|            |  | Upcoming Tasks   |  | Lead Sources     | |
|            |  | (today's calls)  |  | (pie chart)      | |
|            |  +------------------+  +------------------+ |
+----------------------------------------------------------+
```

### 3.2 KPI Cards Pattern

Standard KPI card found across all CRMs:

```tsx
interface KPICardProps {
  title: string;
  value: string | number;
  change: number; // percentage
  icon: React.ReactNode;
  color: 'blue' | 'green' | 'amber' | 'red';
}

// Pattern from Twenty/HubSpot style:
<div className="bg-white rounded-xl border border-gray-200 p-5">
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-3">
      <div className={`w-10 h-10 rounded-lg bg-${color}-100
        flex items-center justify-center`}>
        <Icon className={`text-${color}-600`} size={20} />
      </div>
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
      </div>
    </div>
    <div className={`text-sm font-medium
      ${change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
      {change >= 0 ? '+' : ''}{change}%
    </div>
  </div>
</div>
```

---

## 4. Lead Management UI

### 4.1 Lead Table Pattern

Every CRM uses a filterable, sortable data table:

```
+---------------------------------------------------------------------+
| Leads (247)                           [+ Add Lead] [Import] [Export]|
|---------------------------------------------------------------------|
| [Search...] | Status: [All v] | Source: [All v] | [More Filters]   |
|---------------------------------------------------------------------|
| [ ] | Name          | Phone        | Property      | Status  | Src |
|-----|---------------|--------------|---------------|---------|-----|
| [ ] | John Smith    | (555) 123..  | 123 Main St   | [New]   | D4D |
| [ ] | Jane Doe      | (555) 234..  | 456 Oak Ave   | [Hot]   | PPC |
| [ ] | Bob Wilson    | (555) 345..  | 789 Pine Rd   | [Follow]| DM  |
|---------------------------------------------------------------------|
| Showing 1-25 of 247                           [< 1 2 3 ... 10 >]   |
+---------------------------------------------------------------------+
```

### 4.2 Lead Status Badges

Color-coded status badges (universal pattern):

```tsx
const statusColors: Record<string, string> = {
  'New':             'bg-blue-100 text-blue-700',
  'Contacted':       'bg-purple-100 text-purple-700',
  'Follow Up':       'bg-amber-100 text-amber-700',
  'Qualified':       'bg-indigo-100 text-indigo-700',
  'Offer Made':      'bg-cyan-100 text-cyan-700',
  'Under Contract':  'bg-green-100 text-green-700',
  'Closed':          'bg-emerald-100 text-emerald-700',
  'Dead':            'bg-gray-100 text-gray-500',
};

// Motivation level badges
const motivationColors: Record<string, string> = {
  'High':   'bg-red-100 text-red-700 ring-1 ring-red-300',
  'Medium': 'bg-amber-100 text-amber-700',
  'Low':    'bg-gray-100 text-gray-600',
};
```

### 4.3 Lead Detail Drawer

Slide-out drawer pattern (HubSpot / Twenty style):

```
+----------------------------------------------------------+
| MAIN CONTENT     |  LEAD DETAIL DRAWER (right slide)     |
|                  |  +----------------------------------+ |
|                  |  | [X] John Smith                   | |
|                  |  | (555) 123-4567  john@email.com   | |
|                  |  | 123 Main St, Phoenix, AZ 85001   | |
|                  |  |----------------------------------| |
|                  |  | [Call] [SMS] [Email] [Edit] ...  | |
|                  |  |----------------------------------| |
|   (dimmed/       |  | TABS: Details | Activity | Docs  | |
|    blurred)      |  |----------------------------------| |
|                  |  | Activity Timeline:                | |
|                  |  | > 2h ago - Called, no answer      | |
|                  |  | > 1d ago - SMS sent               | |
|                  |  | > 3d ago - Direct mail sent       | |
|                  |  | > 5d ago - Lead created (D4D)     | |
|                  |  +----------------------------------+ |
+----------------------------------------------------------+
```

---

## 5. Deal Pipeline / Kanban

### 5.1 Kanban Board Pattern

Drag-and-drop kanban (EspoCRM, Twenty, Krayin, HubSpot pattern):

```
+----------------------------------------------------------------------+
| Deal Pipeline                    [Board View] [List View] [Calendar] |
|----------------------------------------------------------------------|
| New ($45K)   | Contacted   | Offer Made  | Contract   | Closing      |
| ----------   | ----------  | ----------  | ---------- | ----------   |
| +----------+ | +----------+| +----------+| +----------| +----------+ |
| | 123 Main | | | 456 Oak  || | 789 Pine || | 321 Elm || | 654 Birch| |
| | $15K fee | | | $8K fee  || | $12K fee || | $10K fee|| | $20K fee | |
| | J. Smith | | | J. Doe   || | B. Wilson|| | A. Lee  || | C. Park  | |
| | [Hot]    | | | [Med]    || | [High]   || | [High]  || | [High]   | |
| +----------+ | +----------+| +----------+| +----------| +----------+ |
| +----------+ |             |             |            |              |
| | 567 Cedar| |             |             |            |              |
| | $20K fee | |             |             |            |              |
| | R. Jones | |             |             |            |              |
| +----------+ |             |             |            |              |
+----------------------------------------------------------------------+
```

### 5.2 Kanban Card Component

```tsx
function KanbanCard({ deal }: { deal: Deal }) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-3
      cursor-grab active:cursor-grabbing hover:shadow-md
      transition-shadow group">
      {/* Property address */}
      <p className="text-sm font-medium text-gray-900 truncate">
        {deal.property_address}
      </p>

      {/* Assignment fee */}
      <p className="text-lg font-bold text-green-600 mt-1">
        ${deal.assignment_fee.toLocaleString()}
      </p>

      {/* Meta row */}
      <div className="flex items-center justify-between mt-2">
        <span className="text-xs text-gray-500">{deal.seller_name}</span>
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium
          ${motivationColors[deal.motivation]}`}>
          {deal.motivation}
        </span>
      </div>

      {/* Days in stage indicator */}
      <div className="mt-2 flex items-center gap-1">
        <div className={`h-1 flex-1 rounded-full ${
          deal.days_in_stage > 14 ? 'bg-red-400' :
          deal.days_in_stage > 7 ? 'bg-amber-400' : 'bg-green-400'
        }`} />
        <span className="text-[10px] text-gray-400">
          {deal.days_in_stage}d
        </span>
      </div>
    </div>
  );
}
```

---

## 6. Contact Management

### 6.1 Contact List Patterns

Two primary patterns observed:

**Pattern A: Table View** (SuiteCRM, Vtiger, EspoCRM)
- Dense data table with sortable columns
- Inline status editing
- Bulk selection + mass actions
- Best for: power users managing 100+ contacts

**Pattern B: Card Grid** (Monica, Twenty, HubSpot)
- Contact cards in a grid or list
- Avatar/initials + key info at a glance
- Click to expand detail
- Best for: visual scanning, smaller datasets

### 6.2 Contact Card Component

```tsx
function ContactCard({ contact }: { contact: Contact }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4
      hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer">
      <div className="flex items-start gap-3">
        {/* Avatar */}
        <div className="w-10 h-10 rounded-full bg-blue-100
          flex items-center justify-center flex-shrink-0">
          <span className="text-sm font-semibold text-blue-700">
            {contact.name.split(' ').map(n => n[0]).join('')}
          </span>
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-gray-900 truncate">
            {contact.name}
          </p>
          <p className="text-xs text-gray-500 truncate">
            {contact.phone} | {contact.email}
          </p>
        </div>

        <span className={`text-xs px-2 py-0.5 rounded-full font-medium
          ${contact.type === 'Seller'
            ? 'bg-orange-100 text-orange-700'
            : 'bg-green-100 text-green-700'}`}>
          {contact.type}
        </span>
      </div>
    </div>
  );
}
```

---

## 7. Landing Pages & Forms

### 7.1 Seller Squeeze Page Design

Standard real estate wholesaling seller landing page pattern:

```
+-----------------------------------------------------+
|  [Logo]                         [Call (555) 123-4567]|
|-----------------------------------------------------|
|                                                      |
|  SELL YOUR HOUSE FAST FOR CASH                       |
|  No Repairs. No Agents. No Fees.                     |
|                                                      |
|  Get a Fair Cash Offer in 24 Hours                   |
|                                                      |
|  +----------------------------------------------+   |
|  | Step 1 of 3: Property Info                    |   |
|  |                                               |   |
|  | Property Address: [_________________________] |   |
|  | Asking Price:     [_________________________] |   |
|  |                                               |   |
|  |                    [Next ->]                   |   |
|  +----------------------------------------------+   |
|                                                      |
|  [Trust badges: BBB, Google Reviews, Testimonials]   |
|-----------------------------------------------------|
|  "They made it so easy..." - John S., Phoenix        |
|  "Closed in 10 days..." - Maria L., Tucson           |
+-----------------------------------------------------+
```

### 7.2 Multi-Step Form (Seller Squeeze Page)

```tsx
// See full implementation in Section 9.9
// Key pattern: 3-step wizard
// Step 1: Property address + asking price
// Step 2: Property condition + occupancy + timeline (button selectors)
// Step 3: Name + phone + email
// Confirmation: "We Got Your Info!" + expectation setting
```

### 7.3 Buyer Signup Page

```
+-----------------------------------------------------+
|  JOIN OUR VIP BUYERS LIST                            |
|  Get Off-Market Deals Before Anyone Else             |
|                                                      |
|  +----------------------------------------------+   |
|  | Name: [_______________]                       |   |
|  | Email: [______________]                       |   |
|  | Phone: [______________]                       |   |
|  | Markets: [x] Phoenix [x] Tucson [ ] Flagstaff |   |
|  | Budget Range: [$100K ----o---- $500K]         |   |
|  | Property Types:                                |   |
|  |   [x] Single Family [x] Multi-Family          |   |
|  |   [ ] Commercial    [ ] Land                   |   |
|  | Buying Strategy:                               |   |
|  |   (o) Fix & Flip  ( ) Buy & Hold  ( ) Both    |   |
|  |                                               |   |
|  |          [Get Deals Now ->]                    |   |
|  +----------------------------------------------+   |
+-----------------------------------------------------+
```

---

## 8. CSS Frameworks & Component Libraries

### 8.1 Framework Usage Across CRMs

| CRM | CSS Framework | Component Library | Icons |
|-----|--------------|-------------------|-------|
| EspoCRM | Bootstrap 3 + custom LESS | Custom | Font Awesome 5 |
| SuiteCRM | Bootstrap 3 + custom | Custom | Font Awesome 4 |
| Twenty | Emotion (CSS-in-JS) | Custom | Tabler Icons |
| Krayin | Tailwind CSS v3 | Custom Vue components | Heroicons |
| Monica | Tailwind CSS | Custom Vue components | Heroicons |
| Vtiger | Bootstrap 4 + SCSS | Custom | Material Icons |
| HubSpot | Custom (Canvas DS) | Canvas Design System | Custom SVGs |

### 8.2 Recommended Stack (Matching Existing Project)

The existing project uses **Next.js + Tailwind CSS + TypeScript**. Recommended additions:

| Need | Recommendation | Rationale |
|------|---------------|-----------|
| **Component primitives** | shadcn/ui (Radix + Tailwind) | Unstyled, accessible, composable |
| **Drag and drop** | @dnd-kit | Best React DnD library, lightweight |
| **Charts** | Recharts | React-native, Tailwind-friendly |
| **Icons** | Lucide React | Tree-shakeable, consistent |
| **Date handling** | date-fns | Lightweight, functional |
| **Virtual scrolling** | @tanstack/react-virtual | For large lead lists |
| **Forms** | React Hook Form + Zod | Type-safe validation |
| **Tables** | @tanstack/react-table | Headless, powerful filtering |

---

## 9. Production-Ready Code Snippets

### 9.1 Sidebar Navigation

```tsx
'use client';

import { useState } from 'react';
import {
  LayoutDashboard, Users, Kanban, Phone, Building2,
  UserCheck, Megaphone, Settings, ChevronLeft, ChevronRight
} from 'lucide-react';
import { clsx } from 'clsx';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
  { icon: Users, label: 'Leads', href: '/leads', badge: 12 },
  { icon: Kanban, label: 'Pipeline', href: '/pipeline' },
  { icon: Phone, label: 'Call Center', href: '/calls' },
  { icon: Building2, label: 'Properties', href: '/properties' },
  { icon: UserCheck, label: 'Buyers', href: '/buyers' },
  { icon: Megaphone, label: 'Campaigns', href: '/campaigns' },
  { icon: Settings, label: 'Settings', href: '/settings' },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={clsx(
      'h-screen bg-gray-900 text-white flex flex-col transition-all duration-200',
      collapsed ? 'w-16' : 'w-64'
    )}>
      {/* Logo */}
      <div className="h-16 flex items-center px-4 border-b border-gray-800">
        {!collapsed && (
          <span className="text-lg font-bold tracking-tight">WholesaleCRM</span>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 space-y-1 px-2 overflow-y-auto">
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg
              text-gray-300 hover:bg-gray-800 hover:text-white transition-colors"
          >
            <item.icon size={20} className="flex-shrink-0" />
            {!collapsed && (
              <span className="text-sm font-medium flex-1">{item.label}</span>
            )}
            {!collapsed && item.badge && (
              <span className="bg-blue-600 text-xs px-2 py-0.5 rounded-full">
                {item.badge}
              </span>
            )}
          </a>
        ))}
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="p-3 border-t border-gray-800 hover:bg-gray-800 transition-colors"
      >
        {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
      </button>
    </aside>
  );
}
```

### 9.2 Lead Table with Filters

```tsx
'use client';

import { useState, useMemo } from 'react';
import { Search, Filter, Plus, Download, Upload } from 'lucide-react';

interface Lead {
  id: string;
  name: string;
  phone: string;
  property_address: string;
  lead_status: string;
  motivation_level: string;
  source: string;
  created_at: string;
}

const statusColors: Record<string, string> = {
  'New': 'bg-blue-100 text-blue-700',
  'Contacted': 'bg-purple-100 text-purple-700',
  'Follow Up': 'bg-amber-100 text-amber-700',
  'Qualified': 'bg-indigo-100 text-indigo-700',
  'Offer Made': 'bg-cyan-100 text-cyan-700',
  'Under Contract': 'bg-green-100 text-green-700',
  'Closed': 'bg-emerald-100 text-emerald-700',
  'Dead': 'bg-gray-100 text-gray-500',
};

export function LeadTable({ leads }: { leads: Lead[] }) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sourceFilter, setSourceFilter] = useState('All');

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const matchesSearch = !search ||
        lead.name.toLowerCase().includes(search.toLowerCase()) ||
        lead.property_address.toLowerCase().includes(search.toLowerCase()) ||
        lead.phone.includes(search);
      const matchesStatus = statusFilter === 'All' || lead.lead_status === statusFilter;
      const matchesSource = sourceFilter === 'All' || lead.source === sourceFilter;
      return matchesSearch && matchesStatus && matchesSource;
    });
  }, [leads, search, statusFilter, sourceFilter]);

  return (
    <div className="bg-white rounded-xl border border-gray-200">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-gray-900">
            Leads <span className="text-gray-400">({filteredLeads.length})</span>
          </h2>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1 px-3 py-2 text-sm text-gray-600
              hover:bg-gray-100 rounded-lg">
              <Upload size={16} /> Import
            </button>
            <button className="flex items-center gap-1 px-3 py-2 text-sm text-gray-600
              hover:bg-gray-100 rounded-lg">
              <Download size={16} /> Export
            </button>
            <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium
              bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              <Plus size={16} /> Add Lead
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search leads..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg
                focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="text-sm border border-gray-200 rounded-lg px-3 py-2"
          >
            <option value="All">All Statuses</option>
            {Object.keys(statusColors).map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <select
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value)}
            className="text-sm border border-gray-200 rounded-lg px-3 py-2"
          >
            <option value="All">All Sources</option>
            <option value="D4D">Driving for Dollars</option>
            <option value="Direct Mail">Direct Mail</option>
            <option value="Cold Call">Cold Call</option>
            <option value="PPC">PPC</option>
            <option value="SEO">SEO/Inbound</option>
            <option value="Referral">Referral</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-4 py-3">
                Name / Property
              </th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase px-4 py-3">Phone</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase px-4 py-3">Status</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase px-4 py-3">Motivation</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase px-4 py-3">Source</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase px-4 py-3">Added</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filteredLeads.map((lead) => (
              <tr key={lead.id} className="hover:bg-gray-50 cursor-pointer transition-colors">
                <td className="px-4 py-3">
                  <p className="text-sm font-medium text-gray-900">{lead.name}</p>
                  <p className="text-xs text-gray-500">{lead.property_address}</p>
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">{lead.phone}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium
                    ${statusColors[lead.lead_status] || 'bg-gray-100 text-gray-600'}`}>
                    {lead.lead_status}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">{lead.motivation_level}</td>
                <td className="px-4 py-3 text-sm text-gray-500">{lead.source}</td>
                <td className="px-4 py-3 text-xs text-gray-400">{lead.created_at}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
```

### 9.3 Kanban Pipeline Board

```tsx
'use client';

import { useState } from 'react';
import { DndContext, closestCorners, DragOverlay } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';

const pipelineColumns = [
  { id: 'new', label: 'New Leads', color: 'blue' },
  { id: 'contacted', label: 'Contacted', color: 'purple' },
  { id: 'offer_made', label: 'Offer Made', color: 'cyan' },
  { id: 'under_contract', label: 'Under Contract', color: 'green' },
  { id: 'disposition', label: 'In Disposition', color: 'amber' },
  { id: 'closing', label: 'Closing', color: 'emerald' },
];

export function KanbanBoard({ deals }: { deals: Deal[] }) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4 min-h-[calc(100vh-12rem)]">
      {pipelineColumns.map((column) => {
        const columnDeals = deals.filter(d => d.status === column.id);
        const totalValue = columnDeals.reduce((sum, d) => sum + d.assignment_fee, 0);

        return (
          <div key={column.id} className="flex-shrink-0 w-72">
            {/* Column header */}
            <div className="flex items-center justify-between mb-3 px-1">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full bg-${column.color}-500`} />
                <h3 className="text-sm font-semibold text-gray-700">
                  {column.label}
                </h3>
                <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
                  {columnDeals.length}
                </span>
              </div>
              <span className="text-xs font-medium text-gray-400">
                ${totalValue.toLocaleString()}
              </span>
            </div>

            {/* Column body */}
            <div className="bg-gray-50 rounded-xl p-2 space-y-2 min-h-[200px]">
              {columnDeals.map((deal) => (
                <KanbanCard key={deal.id} deal={deal} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
```

### 9.4 Activity Timeline

```tsx
function ActivityTimeline({ activities }: { activities: Activity[] }) {
  const iconMap: Record<string, { icon: any; color: string }> = {
    'call': { icon: Phone, color: 'bg-blue-100 text-blue-600' },
    'sms': { icon: MessageSquare, color: 'bg-green-100 text-green-600' },
    'email': { icon: Mail, color: 'bg-purple-100 text-purple-600' },
    'note': { icon: FileText, color: 'bg-gray-100 text-gray-600' },
    'status_change': { icon: ArrowRight, color: 'bg-amber-100 text-amber-600' },
    'mail': { icon: Send, color: 'bg-orange-100 text-orange-600' },
  };

  return (
    <div className="space-y-0">
      {activities.map((activity, i) => {
        const config = iconMap[activity.type] || iconMap['note'];
        return (
          <div key={activity.id} className="flex gap-3 pb-4">
            {/* Timeline line + icon */}
            <div className="flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center
                ${config.color} flex-shrink-0`}>
                <config.icon size={14} />
              </div>
              {i < activities.length - 1 && (
                <div className="w-px h-full bg-gray-200 mt-1" />
              )}
            </div>

            {/* Content */}
            <div className="flex-1 pb-2">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-900">
                  {activity.summary}
                </p>
                <span className="text-xs text-gray-400">
                  {formatRelativeTime(activity.created_at)}
                </span>
              </div>
              {activity.details && (
                <p className="text-sm text-gray-500 mt-1">{activity.details}</p>
              )}
              {activity.outcome && (
                <span className="inline-block text-xs bg-gray-100 text-gray-600
                  px-2 py-0.5 rounded mt-1">
                  {activity.outcome}
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
```

### 9.5 Call Workspace (Two-Column Layout)

```tsx
// Call workspace: Lead info (left) + Script & Log (right)
function CallWorkspace({ lead, scripts }: { lead: Lead; scripts: CallScript[] }) {
  const [selectedScriptId, setSelectedScriptId] = useState(scripts[0]?.id);
  const [callSummary, setCallSummary] = useState('');
  const [callOutcome, setCallOutcome] = useState('');
  const [callDetails, setCallDetails] = useState('');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Left: Lead Info */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">{lead.name}</h2>
          <a href={`tel:${lead.phone}`}
            className="flex items-center gap-2 px-4 py-2 bg-green-600
              text-white rounded-lg hover:bg-green-700 text-sm font-medium">
            <Phone size={16} /> Call Now
          </a>
        </div>
        <div className="text-sm text-gray-500">{lead.property_address}</div>

        <div className="grid grid-cols-3 gap-3">
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-500">Status</p>
            <p className="text-sm font-semibold">{lead.lead_status}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-500">Motivation</p>
            <p className="text-sm font-semibold">{lead.motivation_level}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-500">Source</p>
            <p className="text-sm font-semibold">{lead.source}</p>
          </div>
        </div>
      </div>

      {/* Right: Script + Call Log */}
      <div className="space-y-4">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-gray-700">Call Script</h3>
            <select
              value={selectedScriptId}
              onChange={(e) => setSelectedScriptId(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5"
            >
              {scripts.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>
          <div className="bg-blue-50 border border-blue-100 rounded-lg p-4
            max-h-64 overflow-y-auto">
            <pre className="text-sm text-blue-900 whitespace-pre-wrap font-sans leading-relaxed">
              {scripts.find(s => s.id === selectedScriptId)?.body}
            </pre>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Log This Call</h3>
          <div className="space-y-3">
            <input type="text" placeholder="Call summary..."
              value={callSummary} onChange={(e) => setCallSummary(e.target.value)}
              className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2" />
            <select value={callOutcome} onChange={(e) => setCallOutcome(e.target.value)}
              className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2">
              <option value="">Select outcome...</option>
              <option value="Reached - Interested">Reached - Interested</option>
              <option value="Reached - Not Interested">Reached - Not Interested</option>
              <option value="Reached - Call Back Later">Reached - Call Back Later</option>
              <option value="Voicemail Left">Voicemail Left</option>
              <option value="No Answer">No Answer</option>
              <option value="Wrong Number">Wrong Number</option>
            </select>
            <button disabled={!callSummary.trim()}
              className="w-full py-2.5 text-sm font-medium bg-blue-600 text-white
                rounded-lg hover:bg-blue-700 disabled:opacity-50">
              Save Call Log
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
```

### 9.6 Main App Layout

```tsx
import { Sidebar } from './Sidebar';

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <header className="h-16 bg-white border-b border-gray-200
          flex items-center justify-between px-6 sticky top-0 z-30">
          <h1 className="text-lg font-semibold text-gray-900">Dashboard</h1>
          <div className="flex items-center gap-3">
            <input type="text" placeholder="Search leads... (Cmd+K)"
              className="w-64 pl-10 pr-4 py-2 text-sm border border-gray-200
                rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
        </header>
        <div className="p-6">{children}</div>
      </main>
    </div>
  );
}
```

---

## 10. Mobile Responsiveness

### 10.1 Responsive Strategy

| Breakpoint | Tailwind | Target | Layout Changes |
|-----------|----------|--------|---------------|
| < 640px | `sm:` | Mobile | Single column, bottom tab nav, full-width cards |
| 640-1024px | `md:` | Tablet | Two-column where possible, collapsible sidebar |
| > 1024px | `lg:` | Desktop | Full layout with sidebar, multi-column content |

### 10.2 Key Mobile Adaptations

- **Sidebar**: Hidden on mobile, replaced by bottom tab bar
- **Kanban**: Single column with tab/swipe selector for stages
- **Lead Table**: Switches to card list on mobile
- **Lead Detail**: Full-screen overlay instead of side drawer
- **Call Workspace**: Stacked vertically with collapsible sections
- **Dashboard KPIs**: Horizontal scroll row or 2x2 grid

### 10.3 Bottom Tab Bar (Mobile)

```tsx
<nav className="fixed bottom-0 left-0 right-0 bg-white border-t
  border-gray-200 flex justify-around py-2 lg:hidden z-50">
  <a href="/dashboard" className="flex flex-col items-center gap-0.5 text-xs text-gray-500">
    <LayoutDashboard size={20} /><span>Dashboard</span>
  </a>
  <a href="/leads" className="flex flex-col items-center gap-0.5 text-xs text-blue-600">
    <Users size={20} /><span>Leads</span>
  </a>
  <a href="/pipeline" className="flex flex-col items-center gap-0.5 text-xs text-gray-500">
    <Kanban size={20} /><span>Pipeline</span>
  </a>
  <a href="/calls" className="flex flex-col items-center gap-0.5 text-xs text-gray-500">
    <Phone size={20} /><span>Calls</span>
  </a>
  <button className="flex flex-col items-center gap-0.5 text-xs text-gray-500">
    <Menu size={20} /><span>More</span>
  </button>
</nav>
```

---

## 11. Recommendations for This Project

### 11.1 Immediate Stack Additions

```json
{
  "dependencies": {
    "@dnd-kit/core": "^6.1.0",
    "@dnd-kit/sortable": "^8.0.0",
    "recharts": "^2.12.0",
    "@tanstack/react-virtual": "^3.5.0",
    "date-fns": "^3.6.0",
    "lucide-react": "^0.400.0",
    "clsx": "^2.1.0"
  }
}
```

Optional (or use shadcn/ui):
```json
{
  "dependencies": {
    "@radix-ui/react-dialog": "^1.0.5",
    "@radix-ui/react-dropdown-menu": "^2.0.6",
    "@radix-ui/react-tabs": "^1.0.4",
    "@radix-ui/react-select": "^2.0.0"
  }
}
```

### 11.2 Recommended File Structure

```
src/
  app/
    layout.tsx
    page.tsx
    dashboard/page.tsx
    leads/page.tsx
    pipeline/page.tsx
    calls/page.tsx
    tools/page.tsx
    feedback/page.tsx
    settings/page.tsx
  components/
    layout/ (AppLayout, Sidebar, TopBar, MobileTabBar)
    dashboard/ (KPICards, PipelineChart, ActivityFeed)
    leads/ (LeadCard, LeadTable, LeadDetailDrawer, LeadFilters)
    pipeline/ (KanbanBoard, KanbanColumn, KanbanCard)
    calls/ (CallWorkspace, ScriptViewer, CallLogForm)
    landing/ (SellerForm, BuyerSignup)
    ui/ (Badge, Button, Card, Dialog, Sheet, Tabs)
  lib/
    types.ts (existing)
    supabase.ts
    utils.ts
    hooks/ (useLeads, useActivities, useCallScripts)
```

### 11.3 Retool vs. Custom Front-End Strategy

1. **Keep Retool** for manager/admin dashboards
2. **Build custom Next.js** for rep-facing experience
3. **Share Supabase backend** between both

### 11.4 CRM Design Principles (from survey)

1. Lead-centric navigation (2 clicks max to any action from a lead)
2. Activity timeline is the most-used feature -- make it prominent
3. Pipeline visibility via kanban is essential
4. Minimize context switching (call workspace pattern)
5. Filter and search everything
6. Mobile is not optional (D4D requires mobile entry)
7. Color-coded status badges for scanability

### 11.5 Priority Build Order

- **Phase 1** (MVP): AppLayout + Lead Table + Lead Detail Drawer + Activity Timeline
- **Phase 2** (Core): Kanban Pipeline + Call Workspace + Dashboard KPIs
- **Phase 3** (Growth): Seller Squeeze Page + Buyer Signup + Feedback
- **Phase 4** (Polish): Charts, search/command palette, dark mode, real-time

---

## Appendix: Key External References

| Resource | URL | Relevance |
|----------|-----|-----------|
| Twenty CRM | https://github.com/twentyhq/twenty | React CRM reference architecture |
| Krayin CRM | https://github.com/krayin/laravel-crm | Full CRM with pipeline, Tailwind UI |
| Monica CRM | https://github.com/monicahq/monica | Relationship CRM, Tailwind CSS |
| EspoCRM | https://github.com/espocrm/espocrm | Kanban + layout manager |
| shadcn/ui | https://ui.shadcn.com | Component library for Next.js + Tailwind |
| dnd-kit | https://dndkit.com | React drag-and-drop for kanban |
| TailAdmin | https://tailadmin.com | Free Next.js + Tailwind admin template |
| Recharts | https://recharts.org | React charting library |

---

*End of Research Document*
*Agent 1 -- Team 1 -- Front-End CRM Research for Real Estate Wholesaling*
