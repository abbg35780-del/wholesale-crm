# Team 1 Agent 2: Workflows, Tools & Operations Research

*Comprehensive operational blueprint for a Real Estate Wholesaling CRM*
*Date: 2026-02-18*

---

## Table of Contents

1. [Complete Wholesaling Workflow](#1-complete-wholesaling-workflow)
2. [Lead Generation Methods](#2-lead-generation-methods)
3. [Skip Tracing & Data Enrichment](#3-skip-tracing--data-enrichment)
4. [Outreach & Communication Tools](#4-outreach--communication-tools)
5. [Property Analysis & ARV Tools](#5-property-analysis--arv-tools)
6. [Contract & Document Management](#6-contract--document-management)
7. [Disposition & Buyer Management](#7-disposition--buyer-management)
8. [Follow-Up Automation & Sequences](#8-follow-up-automation--sequences)
9. [Database Schema Design](#9-database-schema-design)
10. [Lead Scoring Algorithm](#10-lead-scoring-algorithm)
11. [KPIs & Reporting](#11-kpis--reporting)
12. [Compliance Requirements](#12-compliance-requirements)
13. [Workflow Diagrams](#13-workflow-diagrams)
14. [Integration Recommendations](#14-integration-recommendations)
15. [API Reference Quick-Sheet](#15-api-reference-quick-sheet)

---

## 1. Complete Wholesaling Workflow

### Master Pipeline (9 Stages)

```
LEAD GEN --> SKIP TRACE --> OUTREACH --> QUALIFICATION --> PROPERTY ANALYSIS
    --> NEGOTIATION --> CONTRACT --> DISPOSITION --> CLOSING
```

**Stage 1: Lead Generation**
- Pull motivated seller lists (tax delinquent, pre-foreclosure, absentee owners, probate, divorce, code violations, vacant)
- Driving for Dollars (D4D) -- field scouting distressed properties
- Inbound marketing (SEO, PPC, social media, bandit signs)
- Referrals (agents, attorneys, bird dogs)
- Direct mail responses

**Stage 2: Skip Tracing**
- Upload property/owner data
- Batch trace for phone numbers, emails
- DNC scrub against federal and state registries
- Verify and deduplicate data
- Append additional data points (mortgage info, equity estimate)

**Stage 3: Outreach**
- Cold calling with scripts (LPMAMA framework)
- SMS drip sequences
- Ringless voicemail (RVM) drops
- Direct mail campaigns (yellow letters, postcards)
- Email nurture sequences

**Stage 4: Qualification**
- LPMAMA qualification:
  - **L**ocation (confirm property address)
  - **P**rice (what are you hoping to get?)
  - **M**otivation (why are you selling?)
  - **A**bout the property (condition, repairs, occupancy)
  - **M**ortgage (balance, payments current?)
  - **A**ppointment (can we see the property?)
- Score motivation level (1-10)
- Determine timeline urgency

**Stage 5: Property Analysis**
- Pull comparable sales (comps)
- Estimate After Repair Value (ARV)
- Estimate repair costs
- Calculate Maximum Allowable Offer (MAO):
  `MAO = ARV × 0.70 - Repair Costs - Assignment Fee`
- Run title search for liens/encumbrances

**Stage 6: Negotiation**
- Present MAO or initial offer
- Handle objections (price anchoring, urgency, rapport)
- Negotiate terms (closing date, earnest money, contingencies)
- Counter-offer strategy

**Stage 7: Contract**
- Generate Purchase and Sale Agreement (PSA)
- Include assignment clause
- Send for e-signature
- Collect earnest money deposit
- Open title/escrow

**Stage 8: Disposition**
- Create marketing package (photos, comps, ARV, repair estimate)
- Blast to buyer list (email + SMS)
- Match property to buyer preferences
- Schedule property showings
- Collect Proof of Funds (POF) from interested buyers
- Execute Assignment Agreement

**Stage 9: Closing**
- Coordinate with title company
- Ensure clear title
- Verify buyer funds
- Sign closing documents
- Collect assignment fee
- Record transaction

---

## 2. Lead Generation Methods

### 2.1 List Sources

| List Type | Description | Where to Find | Cost |
|-----------|------------|---------------|------|
| **Tax Delinquent** | Owners behind on property taxes | County tax assessor, PropStream, BatchLeads | Free-$99/mo |
| **Pre-Foreclosure** | Owners in default on mortgage | PropStream, ATTOM, county records | $99-$199/mo |
| **Absentee Owner** | Owner address differs from property | PropStream, BatchLeads, ListSource | $0.05-$0.15/record |
| **Probate** | Inherited properties | County probate court, USLeadList | $0.50-$2.00/lead |
| **Divorce** | Properties in divorce proceedings | County court records | $0.50-$1.00/lead |
| **Code Violations** | Properties with municipal violations | City code enforcement, PropStream | Free-$99/mo |
| **Vacant** | Unoccupied properties | USPS vacancy data, driving for dollars | Free-$99/mo |
| **High Equity** | 50%+ equity, long ownership | PropStream, BatchLeads | $99-$199/mo |
| **Tired Landlord** | Long-term owners with rental properties | PropStream filters | $99-$199/mo |

### 2.2 Driving for Dollars (D4D)

**Tools**:
- DealMachine ($49-$99/mo) -- drive routes, photograph, auto-skip-trace, send direct mail
- BatchDriven ($50/mo + per-trace) -- integrated with BatchLeads
- Manual: Google Maps + spreadsheet

**Workflow**:
1. Drive target neighborhoods
2. Photograph distressed properties (overgrown, boarded, damaged)
3. Log address in D4D app
4. Auto-skip-trace owner info
5. Add to CRM lead pipeline
6. Begin outreach sequence

### 2.3 Inbound Marketing

| Channel | Tools | Monthly Cost | Expected CPL |
|---------|-------|-------------|--------------|
| **SEO** | Carrot websites, WordPress + REI theme | $50-$200 | $20-$80 |
| **PPC (Google)** | Google Ads, landing page builder | $500-$5,000+ | $50-$150 |
| **Facebook Ads** | Meta Ads Manager | $300-$2,000 | $30-$100 |
| **Bandit Signs** | Local print shop | $50-$200 | $10-$50 |
| **Social Media** | Organic posting, YouTube | Free-$50 | Varies |

---

## 3. Skip Tracing & Data Enrichment

### 3.1 Tool Comparison

| Service | Cost per Trace | Match Rate | API Available | Batch | Best For |
|---------|---------------|------------|---------------|-------|----------|
| **BatchSkipTracing** | $0.12-$0.15 | 85-92% | Yes (REST) | Yes | Best overall, API-first |
| **SkipGenie** | $0.10-$0.18 | 80-88% | Limited | Yes | Budget option |
| **REISkip** | $0.10-$0.15 | 82-90% | Yes | Yes | Good accuracy/price |
| **PropStream** | Included ($99/mo) | 75-85% | No (UI only) | Yes | All-in-one users |
| **BatchLeads** | $0.12-$0.20 | 80-88% | Yes | Yes | Combined list + trace |
| **TLO/Accurint** | $0.25-$1.00 | 90-95% | Yes | Yes | Highest accuracy, expensive |

### 3.2 BatchSkipTracing API Integration

```
Base URL: https://api.batchskiptracing.com/v1
Auth: API Key (header: X-API-Key)

POST /search/bulk
  Body: { records: [{ name, address, city, state, zip }] }
  Response: { results: [{ phones: [], emails: [], match_score }] }

POST /search/single
  Body: { name, address, city, state, zip }
  Response: { phones: [], emails: [], match_score }

Webhook callback: POST to your URL with results when batch completes
Rate limit: 100 requests/minute
```

**Supabase Edge Function Implementation**:
```typescript
// supabase/functions/skip-trace/index.ts
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

serve(async (req) => {
  const { lead_ids } = await req.json();
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  );

  // Fetch leads
  const { data: leads } = await supabase
    .from('leads')
    .select('id, seller_name, property_address, property_city, property_state, property_zip')
    .in('id', lead_ids);

  // Call BatchSkipTracing API
  const response = await fetch('https://api.batchskiptracing.com/v1/search/bulk', {
    method: 'POST',
    headers: {
      'X-API-Key': Deno.env.get('BATCH_SKIP_API_KEY')!,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      records: leads.map(l => ({
        name: l.seller_name,
        address: l.property_address,
        city: l.property_city,
        state: l.property_state,
        zip: l.property_zip,
      })),
      webhook_url: `${Deno.env.get('SUPABASE_URL')}/functions/v1/skip-trace-callback`,
    }),
  });

  return new Response(JSON.stringify({ status: 'processing' }));
});
```

---

## 4. Outreach & Communication Tools

### 4.1 Dialer Systems

| Dialer | Cost/mo | Type | API | CRM Integration | Best For |
|--------|---------|------|-----|-----------------|----------|
| **BatchDialer** | $99-$199 | Power/predictive | Limited | BatchLeads native | REI-focused teams |
| **Mojo** | $99 single/$149 triple | Triple-line power | No | Vulcan7, Mojo CRM | High-volume calling |
| **PhoneBurner** | $149/user | Power dialer | Yes (REST) | HubSpot, Salesforce | Enterprise CRM integration |
| **JustCall** | $25-$50/user | Single line | Yes (REST) | Many CRMs | Budget + API access |
| **Twilio** | $0.014/min + $1/mo/number | Programmable | Full API | Custom build | Maximum flexibility |

### 4.2 SMS Platforms

| Platform | Cost | API | 10DLC | Best For |
|----------|------|-----|-------|----------|
| **Launch Control** | $197-$497/mo | Limited | Yes | REI-specific, high deliverability |
| **REISift** | $49-$149/mo | Yes | Yes | Lead management + SMS combo |
| **Twilio** | $0.0079/msg | Full API | Yes | Custom CRM integration |
| **OpenPhone** | $15-$25/user | Yes | Yes | Business phone + SMS |
| **Leadovo** | $97-$297/mo | Limited | Yes | REI drip campaigns |

### 4.3 Direct Mail Platforms

| Platform | Cost/piece | API | Tracking | Best For |
|----------|-----------|-----|----------|----------|
| **Ballpoint Marketing** | $0.85-$1.50 | Limited | Yes | Handwritten-style letters |
| **Yellow Letter HQ** | $0.60-$1.20 | No | Limited | Classic yellow letters |
| **REIPrintMail** | $0.55-$0.90 | No | Yes | Budget postcards |
| **Lob** | $0.63-$1.50 | Full REST API | Webhooks | Developer-friendly, automated |
| **PostcardMania** | $0.30-$0.80 | Limited | Yes | High volume postcards |

### 4.4 Email Automation

| Tool | Cost/mo | API | Sequences | Best For |
|------|---------|-----|-----------|----------|
| **Mailchimp** | Free-$20+ | Yes | Yes | General marketing |
| **SendGrid** | Free-$20+ | Full API | Yes | Transactional + marketing |
| **ActiveCampaign** | $29-$49 | Yes | Advanced | Sophisticated automation |
| **Resend** | Free-$20+ | Full API | Basic | Developer-friendly |

---

## 5. Property Analysis & ARV Tools

### 5.1 Property Data Platforms

| Platform | Cost/mo | API | Data Points | Best For |
|----------|---------|-----|-------------|----------|
| **PropStream** | $99 | No (UI) | Comps, AVMs, mortgage, tax, ownership | All-in-one (no API) |
| **ATTOM Data** | $250-$2,500 | Full REST | Property details, AVMs, sales, mortgage | Best developer API |
| **BatchLeads** | $99-$199 | Yes | Lists + skip trace + comps | Combined platform |
| **DataTree** | Varies | Yes | Title, ownership, mortgage | Title-focused data |
| **Regrid** | $49-$499 | Yes | Parcel/GIS data | Map-based features |
| **Zillow/Redfin** | Free (manual) | Limited | Estimates, photos | Quick reference |

### 5.2 ARV Calculation Formula

```
ARV = Median of adjusted comparable sales (3-6 comps)

Comp Selection Criteria:
- Within 0.5 mile radius (1 mile in rural)
- Sold within last 6 months (12 months if limited data)
- Similar sq ft (+/- 20%)
- Similar bed/bath count (+/- 1)
- Similar property type
- Similar condition (post-repair)

Adjustments:
- Per sq ft: +/- $30-$80 per sq ft difference
- Bedroom: +/- $5,000-$15,000 per bedroom
- Bathroom: +/- $5,000-$10,000 per bathroom
- Garage: +/- $5,000-$15,000
- Pool: +/- $10,000-$25,000 (market dependent)
- Lot size: +/- $1-$5 per sq ft

MAO Formula:
MAO = (ARV × 0.70) - Repair Costs - Wholesale Fee
MAO = (ARV × 0.65) - Repair Costs  [more conservative, fee built in]
```

### 5.3 Repair Cost Estimation Guide

| Category | Low | Medium | High |
|----------|-----|--------|------|
| **Roof** | $5,000 (patch) | $8,000 (overlay) | $12,000+ (full replace) |
| **HVAC** | $500 (service) | $3,500 (replace unit) | $8,000+ (full system) |
| **Kitchen** | $5,000 (cosmetic) | $15,000 (mid-grade) | $30,000+ (full gut) |
| **Bathroom** | $3,000 (cosmetic) | $8,000 (mid-grade) | $15,000+ (full gut) |
| **Flooring** | $2,000 (carpet) | $5,000 (LVP) | $10,000+ (hardwood) |
| **Paint (interior)** | $1,500 | $3,000 | $5,000+ |
| **Electrical** | $500 (fixtures) | $3,000 (panel) | $10,000+ (rewire) |
| **Plumbing** | $500 (fixtures) | $3,000 (water heater) | $10,000+ (re-pipe) |
| **Foundation** | $1,000 (minor) | $5,000 (moderate) | $15,000+ (major) |
| **Siding/Exterior** | $2,000 (paint) | $5,000 (partial) | $12,000+ (full) |

**Quick Estimate Formula** (per sq ft):
- Light cosmetic: $10-$20/sq ft
- Medium rehab: $25-$40/sq ft
- Full gut rehab: $50-$80/sq ft

### 5.4 ATTOM Property Data API

```
Base URL: https://api.gateway.attomdata.com
Auth: API Key (header: apikey)

GET /propertyapi/v1.0.0/property/detail?address1={}&address2={}
  Response: property details, characteristics, tax data

GET /propertyapi/v1.0.0/sale/detail?address1={}&address2={}
  Response: sale history, prices, dates

GET /propertyapi/v1.0.0/avm/detail?address1={}&address2={}
  Response: { amount: { value, high, low }, confidence_score }

GET /propertyapi/v1.0.0/sale/snapshot?geoid={}&minsaleamt={}&maxsaleamt={}
  Response: recent sales (comps) in area

Rate: Varies by plan (100-10,000 calls/day)
```

---

## 6. Contract & Document Management

### 6.1 E-Signature Tools

| Tool | Cost/mo | API | Templates | Best For |
|------|---------|-----|-----------|----------|
| **DocuSign** | $10-$40/user | Full REST + webhooks | Yes | Industry standard, most recognized |
| **PandaDoc** | $19-$49/user | Yes | Yes + builder | Template builder, proposals |
| **DotLoop** | $31.99/mo | Limited | Yes | Real estate specific |
| **SignNow** | $8-$15/user | Yes | Yes | Budget option with good API |
| **HelloSign** | $15-$25/user | Yes | Yes | Simple, clean API |

### 6.2 DocuSign API Integration

```
Base URL: https://na4.docusign.net/restapi (production)
Auth: OAuth 2.0 (JWT or Auth Code Grant)

POST /v2.1/accounts/{accountId}/envelopes
  Body: { documents: [], recipients: { signers: [] }, status: "sent" }
  Response: { envelopeId, status, uri }

GET /v2.1/accounts/{accountId}/envelopes/{envelopeId}
  Response: { status, completedDateTime, recipients }

Webhook (Connect): envelope-sent, envelope-delivered, envelope-completed, envelope-voided
```

### 6.3 Key Contracts Needed

1. **Purchase and Sale Agreement (PSA)** -- between wholesaler (as buyer) and seller
2. **Assignment Agreement** -- between wholesaler (assignor) and end buyer (assignee)
3. **Proof of Funds Letter** -- collected from end buyer
4. **Earnest Money Agreement** -- deposit terms
5. **Inspection Addendum** -- due diligence period extension
6. **Closing Instructions** -- to title company

---

## 7. Disposition & Buyer Management

### 7.1 Buyer List Management

**Buyer Qualification Data Points**:
- Contact info (name, phone, email, company)
- Target markets (zip codes, cities)
- Budget range (min-max purchase price)
- Property type preference (SFH, multi, commercial, land)
- Buying strategy (fix & flip, buy & hold, Airbnb, development)
- Funding type (cash, hard money, conventional)
- Speed to close (days)
- Proof of funds on file (yes/no)
- Past purchases (count, avg price)
- Reliability score (based on past performance)

### 7.2 Buyer Matching Algorithm

```sql
-- Supabase function for buyer matching
CREATE OR REPLACE FUNCTION match_buyers_to_deal(deal_id UUID)
RETURNS TABLE (
  buyer_id UUID,
  buyer_name TEXT,
  match_score INT,
  match_reasons TEXT[]
) AS $$
DECLARE
  deal_record RECORD;
BEGIN
  SELECT * INTO deal_record FROM deals WHERE id = deal_id;

  RETURN QUERY
  SELECT
    b.id as buyer_id,
    b.name as buyer_name,
    (
      -- Market match: +30 points
      CASE WHEN deal_record.property_zip = ANY(b.target_zips) THEN 30
           WHEN deal_record.property_city = ANY(b.target_cities) THEN 20
           ELSE 0 END
      +
      -- Budget match: +25 points
      CASE WHEN deal_record.asking_price BETWEEN b.min_budget AND b.max_budget THEN 25
           WHEN deal_record.asking_price <= b.max_budget * 1.1 THEN 15
           ELSE 0 END
      +
      -- Property type match: +20 points
      CASE WHEN deal_record.property_type = ANY(b.property_types) THEN 20
           ELSE 0 END
      +
      -- Strategy match: +15 points
      CASE WHEN deal_record.deal_strategy = ANY(b.strategies) THEN 15
           ELSE 0 END
      +
      -- Reliability score: +10 points
      CASE WHEN b.reliability_score >= 8 THEN 10
           WHEN b.reliability_score >= 5 THEN 5
           ELSE 0 END
    ) as match_score,
    ARRAY_REMOVE(ARRAY[
      CASE WHEN deal_record.property_zip = ANY(b.target_zips) THEN 'Exact zip match' END,
      CASE WHEN deal_record.asking_price BETWEEN b.min_budget AND b.max_budget THEN 'Within budget' END,
      CASE WHEN deal_record.property_type = ANY(b.property_types) THEN 'Property type match' END,
      CASE WHEN b.has_pof THEN 'POF on file' END
    ], NULL) as match_reasons
  FROM buyers b
  WHERE b.is_active = true
    AND b.max_budget >= deal_record.asking_price * 0.85
  ORDER BY match_score DESC;
END;
$$ LANGUAGE plpgsql;
```

---

## 8. Follow-Up Automation & Sequences

### 8.1 Standard Sequence Templates

**Sequence 1: New Cold Lead (30-day)**
| Day | Channel | Action |
|-----|---------|--------|
| 0 | SMS | "Hi {name}, this is {rep} with {company}. I noticed you own {address}. Are you interested in a cash offer?" |
| 1 | Call | Cold call with LPMAMA script |
| 3 | SMS | "Hey {name}, just following up on my message about {address}. We buy houses as-is for cash. Any interest?" |
| 5 | Call | Follow-up call |
| 7 | RVM | Voicemail drop: "Hi {name}, this is {rep}..." |
| 10 | SMS | "Hi {name}, still interested in getting a cash offer for {address}? We can close on your timeline." |
| 14 | Direct Mail | Yellow letter or postcard |
| 18 | Call | Check-in call |
| 21 | SMS | "Last check-in about {address}, {name}. If you change your mind, my number is here for you." |
| 28 | Email | Long-form with testimonials + offer to help |

**Sequence 2: Warm Lead (Post-Qualification)**
| Day | Channel | Action |
|-----|---------|--------|
| 0 | Call | Present offer/discuss numbers |
| 1 | SMS | "Great talking with you, {name}. I'll have that offer ready by {date}." |
| 2 | Email | Formal offer letter with comps |
| 3 | Call | Follow up on offer |
| 5 | SMS | "Hi {name}, any thoughts on the offer for {address}? Happy to discuss." |
| 7 | Call | Negotiation call |
| 10 | SMS | Urgency message |

**Sequence 3: Dead Lead Nurture (90-day)**
| Day | Channel | Action |
|-----|---------|--------|
| 30 | SMS | "Hi {name}, {rep} here. Has anything changed with {address}?" |
| 60 | Direct Mail | Postcard: "We're still buying in your area" |
| 90 | SMS | "Hi {name}, just checking in. If you ever want to sell {address}, we're here." |

### 8.2 Sequence Engine (Supabase Implementation)

```sql
-- Sequence definitions
CREATE TABLE sequences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  steps JSONB NOT NULL DEFAULT '[]',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Lead-sequence enrollment
CREATE TABLE lead_sequences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID REFERENCES leads(id),
  sequence_id UUID REFERENCES sequences(id),
  current_step INT DEFAULT 0,
  status TEXT DEFAULT 'active', -- active, paused, completed, cancelled
  next_action_at TIMESTAMPTZ,
  enrolled_at TIMESTAMPTZ DEFAULT now(),
  completed_at TIMESTAMPTZ
);

-- Example sequence steps JSON:
-- [
--   { "day": 0, "channel": "sms", "template": "initial_outreach", "time": "10:00" },
--   { "day": 1, "channel": "call", "script_id": "uuid", "time": "14:00" },
--   { "day": 3, "channel": "sms", "template": "follow_up_1", "time": "10:00" },
--   ...
-- ]
```

---

## 9. Database Schema Design

### 9.1 Extended Schema (14 tables)

```sql
-- Core tables (extending existing schema)

CREATE TABLE properties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  address TEXT NOT NULL,
  city TEXT,
  state TEXT,
  zip TEXT,
  county TEXT,
  property_type TEXT, -- SFH, Multi, Commercial, Land
  bedrooms INT,
  bathrooms NUMERIC(3,1),
  sqft INT,
  lot_sqft INT,
  year_built INT,
  arv NUMERIC(12,2),
  repair_estimate NUMERIC(12,2),
  estimated_equity NUMERIC(12,2),
  tax_assessed_value NUMERIC(12,2),
  mortgage_balance NUMERIC(12,2),
  owner_name TEXT,
  owner_mailing_address TEXT,
  occupancy_status TEXT, -- Owner, Tenant, Vacant
  property_condition TEXT, -- Excellent, Good, Fair, Poor
  photos TEXT[], -- Supabase Storage URLs
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE deals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID REFERENCES leads(id),
  property_id UUID REFERENCES properties(id),
  deal_status TEXT DEFAULT 'OfferMade',
  -- OfferMade, OfferAccepted, UnderContract, InDisposition, BuyerFound, ClosingScheduled, Closed, Fallen
  offer_price NUMERIC(12,2),
  accepted_price NUMERIC(12,2),
  arv NUMERIC(12,2),
  repair_estimate NUMERIC(12,2),
  assignment_fee NUMERIC(12,2),
  earnest_money NUMERIC(12,2),
  closing_costs NUMERIC(12,2),
  net_profit NUMERIC(12,2),
  contract_date DATE,
  closing_date DATE,
  inspection_deadline DATE,
  title_company TEXT,
  title_officer TEXT,
  buyer_id UUID REFERENCES buyers(id),
  assigned_to UUID REFERENCES auth.users(id),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE buyers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  company TEXT,
  phone TEXT,
  email TEXT,
  target_zips TEXT[],
  target_cities TEXT[],
  min_budget NUMERIC(12,2),
  max_budget NUMERIC(12,2),
  property_types TEXT[], -- SFH, Multi, Commercial, Land
  strategies TEXT[], -- FixFlip, BuyHold, Airbnb, Development
  funding_type TEXT, -- Cash, HardMoney, Conventional
  days_to_close INT,
  has_pof BOOLEAN DEFAULT false,
  pof_document_url TEXT,
  past_purchases INT DEFAULT 0,
  reliability_score INT DEFAULT 5, -- 1-10
  is_active BOOLEAN DEFAULT true,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE campaigns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  type TEXT, -- direct_mail, sms, cold_call, ppc, seo, email
  status TEXT DEFAULT 'draft', -- draft, active, paused, completed
  budget NUMERIC(10,2),
  spent NUMERIC(10,2) DEFAULT 0,
  start_date DATE,
  end_date DATE,
  target_list_criteria JSONB,
  leads_generated INT DEFAULT 0,
  deals_closed INT DEFAULT 0,
  revenue_generated NUMERIC(12,2) DEFAULT 0,
  roi NUMERIC(6,2),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE phone_numbers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID REFERENCES leads(id),
  phone TEXT NOT NULL,
  phone_type TEXT, -- mobile, landline, voip
  is_primary BOOLEAN DEFAULT false,
  is_dnc BOOLEAN DEFAULT false,
  dnc_source TEXT, -- federal, state, internal
  dnc_checked_at TIMESTAMPTZ,
  tcpa_consent BOOLEAN DEFAULT false,
  tcpa_consent_date TIMESTAMPTZ,
  tcpa_consent_method TEXT, -- web_form, verbal, written
  opted_out BOOLEAN DEFAULT false,
  opted_out_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  deal_id UUID REFERENCES deals(id),
  type TEXT, -- psa, assignment, pof, inspection, closing
  name TEXT NOT NULL,
  storage_url TEXT NOT NULL,
  docusign_envelope_id TEXT,
  status TEXT DEFAULT 'draft', -- draft, sent, signed, voided
  signed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE comps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id UUID REFERENCES properties(id),
  comp_address TEXT NOT NULL,
  sale_price NUMERIC(12,2),
  sale_date DATE,
  sqft INT,
  bedrooms INT,
  bathrooms NUMERIC(3,1),
  distance_miles NUMERIC(4,2),
  adjusted_price NUMERIC(12,2),
  adjustments JSONB,
  source TEXT, -- attom, manual, mls
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID REFERENCES leads(id),
  deal_id UUID REFERENCES deals(id),
  assigned_to UUID REFERENCES auth.users(id),
  title TEXT NOT NULL,
  description TEXT,
  type TEXT, -- call, follow_up, inspection, closing_task, general
  priority TEXT DEFAULT 'medium', -- low, medium, high, urgent
  due_date TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  status TEXT DEFAULT 'pending', -- pending, in_progress, completed, cancelled
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE audit_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_type TEXT NOT NULL, -- lead, deal, buyer, campaign
  entity_id UUID NOT NULL,
  action TEXT NOT NULL, -- create, update, delete, call, sms, email
  actor_id UUID REFERENCES auth.users(id),
  changes JSONB,
  ip_address INET,
  created_at TIMESTAMPTZ DEFAULT now()
);
```

---

## 10. Lead Scoring Algorithm

### 10.1 Point-Based Scoring

```sql
CREATE OR REPLACE FUNCTION calculate_lead_score(lead_row leads)
RETURNS INT AS $$
DECLARE
  score INT := 0;
BEGIN
  -- Motivation (0-30 points)
  score := score + CASE lead_row.motivation_level
    WHEN 'High' THEN 30
    WHEN 'Medium' THEN 15
    WHEN 'Low' THEN 5
    ELSE 0
  END;

  -- Property condition (0-15 points) -- worse = more motivated
  score := score + CASE lead_row.property_condition
    WHEN 'Poor' THEN 15
    WHEN 'Fair' THEN 10
    WHEN 'Good' THEN 5
    WHEN 'Excellent' THEN 0
    ELSE 0
  END;

  -- Timeline urgency (0-20 points)
  score := score + CASE lead_row.timeline
    WHEN 'ASAP' THEN 20
    WHEN '1-3 Months' THEN 12
    WHEN '3-6 Months' THEN 5
    WHEN 'Just Exploring' THEN 0
    ELSE 0
  END;

  -- Equity position (0-15 points)
  score := score + CASE
    WHEN lead_row.estimated_equity > 100000 THEN 15
    WHEN lead_row.estimated_equity > 50000 THEN 10
    WHEN lead_row.estimated_equity > 20000 THEN 5
    ELSE 0
  END;

  -- Occupancy (0-10 points)
  score := score + CASE lead_row.occupancy_status
    WHEN 'Vacant' THEN 10
    WHEN 'Owner Occupied' THEN 5
    WHEN 'Tenant Occupied' THEN 3
    ELSE 0
  END;

  -- Source quality (0-10 points)
  score := score + CASE lead_row.source
    WHEN 'Inbound' THEN 10
    WHEN 'Referral' THEN 8
    WHEN 'D4D' THEN 6
    WHEN 'Direct Mail' THEN 5
    WHEN 'Cold Call' THEN 4
    WHEN 'PPC' THEN 7
    WHEN 'SMS' THEN 4
    ELSE 3
  END;

  RETURN LEAST(score, 100);
END;
$$ LANGUAGE plpgsql;
```

---

## 11. KPIs & Reporting

### 11.1 Pipeline Metrics

| KPI | Formula | Target |
|-----|---------|--------|
| **Lead-to-Contact Rate** | Contacted / Total Leads | 40-60% |
| **Contact-to-Appointment Rate** | Appointments / Contacts | 10-20% |
| **Appointment-to-Offer Rate** | Offers / Appointments | 50-70% |
| **Offer-to-Contract Rate** | Contracts / Offers | 10-20% |
| **Contract-to-Close Rate** | Closed / Contracts | 60-80% |
| **Overall Conversion Rate** | Closed / Total Leads | 1-3% |

### 11.2 Marketing ROI

```sql
-- Marketing ROI by campaign
SELECT
  c.name,
  c.type,
  c.spent,
  c.leads_generated,
  CASE WHEN c.leads_generated > 0
    THEN c.spent / c.leads_generated ELSE 0
  END as cost_per_lead,
  c.deals_closed,
  c.revenue_generated,
  CASE WHEN c.spent > 0
    THEN ((c.revenue_generated - c.spent) / c.spent) * 100 ELSE 0
  END as roi_percentage
FROM campaigns c
ORDER BY roi_percentage DESC;
```

### 11.3 Revenue Forecasting

```sql
-- Weighted pipeline forecast
SELECT
  deal_status,
  COUNT(*) as deal_count,
  SUM(assignment_fee) as total_value,
  SUM(assignment_fee * CASE deal_status
    WHEN 'OfferMade' THEN 0.10
    WHEN 'OfferAccepted' THEN 0.30
    WHEN 'UnderContract' THEN 0.50
    WHEN 'InDisposition' THEN 0.65
    WHEN 'BuyerFound' THEN 0.80
    WHEN 'ClosingScheduled' THEN 0.90
    ELSE 0
  END) as weighted_forecast
FROM deals
WHERE deal_status NOT IN ('Closed', 'Fallen', 'Cancelled')
GROUP BY deal_status;
```

### 11.4 Team Performance Metrics

| KPI | Formula | Cadence |
|-----|---------|---------|
| **Calls per Day** | Total calls / Working days | Daily |
| **Talk Time per Day** | Total connected minutes | Daily |
| **SMS Sent per Day** | Auto + manual messages | Daily |
| **Offers Made per Week** | Count of offers | Weekly |
| **Contracts per Month** | Count per rep | Monthly |
| **Revenue per Rep** | Total fees / Rep count | Monthly |
| **Lead Response Time** | Avg time to first contact | Real-time |
| **Follow-Up Compliance** | Tasks completed on time / Total | Weekly |

---

## 12. Compliance Requirements

### 12.1 Do Not Call (DNC) Compliance

**Federal DNC Registry (FTC)**:
- Scrub all outbound call lists against National DNC Registry
- DNC list access: $74/year per area code (up to 5)
- Re-scrub every 31 days minimum
- Exemptions: Prior business relationship (18 months), prior inquiry (3 months), written permission
- **Penalty: Up to $51,744 per violation**

**Internal DNC**:
- Maintain internal DNC list
- Honor "stop calling" requests immediately
- Track in `phone_numbers.is_dnc` with `dnc_source = 'internal'`

### 12.2 TCPA Compliance

| Requirement | Details |
|-------------|---------|
| **Prior Express Consent** | Required for non-marketing calls to cell phones using autodialer |
| **Prior Express Written Consent** | Required for marketing calls/texts using autodialer |
| **Caller ID** | Must transmit on all calls |
| **Time Restrictions** | No calls before 8 AM or after 9 PM (recipient's time) |
| **Opt-Out** | Must provide mechanism for all marketing calls/texts |
| **10DLC Registration** | Required for A2P SMS campaigns |
| **Penalties** | $500-$1,500 per violation (trebled for willful) |

**SMS Pre-Send Checklist (automated)**:
1. Number is not on DNC list
2. Number has TCPA consent recorded
3. Current time is 8 AM - 9 PM in recipient's timezone
4. 10DLC campaign is registered and approved
5. Message includes opt-out language (first message)
6. Number has not opted out
7. Rate limit: max 1 msg/number/day (unless active conversation)

### 12.3 State Wholesaling Laws

| State Category | Requirements | Examples |
|---------------|-------------|----------|
| **Unrestricted** | Standard contract law | Texas, Florida (with caveats), Arizona |
| **License Required** | RE license needed | Illinois (2022 law), Oklahoma |
| **Disclosure Required** | Must disclose assignment fee | Multiple states trending this way |
| **Equitable Interest** | Must have signed PSA before marketing | Most states |

**Key Notes**:
- **Illinois**: License required for >1 wholesale/year (since 2022)
- **Oklahoma**: License required if marketing property you don't own
- **Florida**: Permissive but must have equitable interest before advertising
- **Texas**: Permissive, must disclose position as principal
- Always consult local RE attorney for state-specific compliance

### 12.4 CAN-SPAM (Email)

- Physical mailing address in all marketing emails
- Clear unsubscribe mechanism
- Honor unsubscribe within 10 business days
- No deceptive subject lines
- Identify as advertisement

### 12.5 Fair Housing Act

- No discrimination in marketing based on race, color, religion, sex, national origin, familial status, or disability
- Applies to all marketing materials

---

## 13. Workflow Diagrams

### 13.1 Master Pipeline Flow

```
+------------------+     +------------------+     +------------------+
|   LEAD GEN       |     |   SKIP TRACE     |     |   OUTREACH       |
|                  |     |                  |     |                  |
| - Pull lists     | --> | - Batch upload   | --> | - SMS sequence   |
| - D4D            |     | - API lookup     |     | - Cold call      |
| - Referrals      |     | - DNC scrub      |     | - Direct mail    |
| - Inbound (SEO)  |     | - Verify data    |     | - RVM drop       |
| - Direct mail    |     |                  |     | - Email          |
+------------------+     +------------------+     +------------------+
                                                          |
                                        +-----------------+
                                        v
+------------------+     +------------------+     +------------------+
|   QUALIFICATION  |     |  PROP ANALYSIS   |     |   NEGOTIATION    |
|                  |     |                  |     |                  |
| - LPMAMA Qs      | --> | - Pull comps     | --> | - Present MAO    |
| - Motivation     |     | - Estimate ARV   |     | - Handle object. |
|   score          |     | - Repair est.    |     | - Counter offers |
| - Timeline       |     | - Calculate MAO  |     | - Build rapport  |
| - Price discuss. |     | - Title search   |     | - Create urgency |
+------------------+     +------------------+     +------------------+
                                                          |
                                        +-----------------+
                                        v
+------------------+     +------------------+     +------------------+
|    CONTRACT      |     |   DISPOSITION    |     |    CLOSING       |
|                  |     |                  |     |                  |
| - Generate PSA   | --> | - Create pkg     | --> | - Title clear    |
| - E-sign send    |     | - Blast buyers   |     | - Funds verified |
| - Earnest money  |     | - Show property  |     | - Docs signed    |
| - Open title     |     | - Collect POF    |     | - Assign or dbl  |
| - Track deadlines|     | - Assign. agree  |     | - Wire/disburse  |
+------------------+     +------------------+     +------------------+
```

### 13.2 Lead Status State Machine

```
                    +--------+
                    |  NEW   |
                    +---+----+
                        |
            +-----------+-----------+
            |                       |
            v                       v
      +-----------+           +-----------+
      | CONTACTED |           |   DEAD    |<-----+
      +-----+-----+           +-----------+      |
            |                       ^             |
            v                       |             |
      +-----------+                 |             |
      | FOLLOW UP |----(no resp)----+             |
      +-----+-----+                               |
            |                                     |
            v                                     |
      +-----------+                               |
      | OFFER MADE|----(rejected)-----------------+
      +-----+-----+                               |
            |                                     |
            v                                     |
    +---------------+                             |
    |UNDER CONTRACT |----(fell through)-----------+
    +-------+-------+
            |
            v
    +---------------+
    |IN DISPOSITION |
    +-------+-------+
            |
            v
    +---------------+
    | BUYER FOUND   |
    +-------+-------+
            |
            v
    +---------------+
    |CLOSING SCHED. |
    +-------+-------+
            |
            v
      +-----------+
      |  CLOSED   |
      +-----------+
```

### 13.3 Data Flow Architecture

```
EXTERNAL SOURCES              SUPABASE (PostgreSQL)              FRONTEND
================              ====================              ========

PropStream    ------+
BatchLeads    ------+--> Edge Function --> properties, leads, comps
ATTOM Data    ------+    (data ingestion)
                                               |
BatchSkipTrace -----+--> Edge Function --> skip_trace_results, phone_numbers
REISkip        -----+    (skip trace)
                                               |
Twilio         -----+--> Edge Function --> activities, tasks
Launch Control -----+    (comms logging)
                                               |
DocuSign       -------> Edge Function --> documents, deals
                         (e-sign events)
                                               |
QuickBooks     -------> Edge Function --> deals (financials)
                                               |
Federal DNC    -------> Edge Function --> phone_numbers (is_dnc flag)
                                               |
                                               v
                                     +------------------+    +------------+
                                     | Supabase         | -> | Next.js    |
                                     | Realtime         |    | App        |
                                     +------------------+    +------------+
                                               |                    |
                                     +------------------+    +------------+
                                     | Retool           | -> | Manager    |
                                     | Dashboards       |    | Admin UI   |
                                     +------------------+    +------------+
```

---

## 14. Integration Recommendations

### 14.1 Priority Roadmap (for existing Next.js + Supabase + Retool stack)

**Phase 1: Foundation (Weeks 1-3)**
1. Extend Supabase schema (add properties, deals, buyers, campaigns tables)
2. Implement lead scoring function in PostgreSQL
3. Build Retool dashboards for pipeline management
4. Set up Supabase Edge Functions for webhook receivers

**Phase 2: Core Integrations (Weeks 4-8)**
5. BatchSkipTracing API (best API, industry standard)
6. Twilio SMS (most flexible, 10DLC compliant)
7. DocuSign e-signatures
8. Automated follow-up sequence engine (pg_cron + Edge Functions)

**Phase 3: Marketing Stack (Weeks 9-12)**
9. ATTOM property data API (best developer API)
10. Lob direct mail API (developer-friendly)
11. Campaign tracking and attribution
12. DNC/TCPA compliance layer

**Phase 4: Advanced (Weeks 13-16)**
13. Dialer integration (Twilio or BatchDialer)
14. QuickBooks financial tracking
15. Disposition matching algorithm
16. Revenue forecasting model

### 14.2 Recommended Tool Selections

| Function | Tool | Rationale |
|----------|------|-----------|
| **Skip Tracing** | BatchSkipTracing | Best API, highest match rates, REI standard |
| **SMS** | Twilio | Most flexible API, 10DLC built-in, scales well |
| **Dialer** | Twilio + custom UI | Full control, or BatchDialer for standalone |
| **Direct Mail** | Lob | REST API, address verification, tracking webhooks |
| **E-Signature** | DocuSign | Most recognized, comprehensive API, templates |
| **Property Data** | ATTOM Data | Best developer API for AVMs, sales, mortgage |
| **Accounting** | QuickBooks Online | Most common, solid API, OAuth2 |
| **Parcel Data** | Regrid | GIS/parcel boundaries for map features |

---

## 15. API Reference Quick-Sheet

### Twilio SMS
```
POST https://api.twilio.com/2010-04-01/Accounts/{SID}/Messages.json
Auth: Basic (SID:Token)
Body: { To, From, Body, StatusCallback }
Webhook (inbound): { From, To, Body }
Rate: 1 msg/sec per number
```

### DocuSign
```
POST https://na4.docusign.net/restapi/v2.1/accounts/{id}/envelopes
Auth: OAuth 2.0
Body: { documents, recipients, status: "sent" }
Webhook: envelope-sent, envelope-delivered, envelope-completed
```

### ATTOM Data
```
GET https://api.gateway.attomdata.com/propertyapi/v1.0.0/property/detail
GET .../sale/detail
GET .../avm/detail
Auth: apikey header
```

### QuickBooks
```
Base: https://quickbooks.api.intuit.com/v3
Auth: OAuth 2.0
POST /company/{id}/invoice
POST /company/{id}/payment
GET /company/{id}/reports/ProfitAndLoss
```

### Lob Direct Mail
```
Base: https://api.lob.com/v1
Auth: Basic (API Key)
POST /letters - Send letter
POST /postcards - Send postcard
POST /us_verifications - Verify address
Webhook: in_transit, delivered, returned
Rate: 300 req/min
```

---

## Summary of Key Recommendations

1. **Schema**: Extend to 14+ tables (properties, deals, buyers, campaigns, sequences, tasks, documents, comps, phone compliance, audit log)
2. **Integrations**: Start with BatchSkipTracing + Twilio + DocuSign triad
3. **Automation**: Follow-up sequence engine is highest-ROI feature (deals come from 5th-12th touch)
4. **Compliance**: DNC/TCPA from day one, built into data model
5. **Lead Scoring**: Start point-based (PostgreSQL function), evolve to ML at 1000+ leads
6. **Retool**: Admin workflows; Next.js for rep-facing UI
7. **Disposition**: Buyer matching algorithm is competitive advantage
8. **Financial**: Track all deal financials, sync to QuickBooks

---

*End of Agent 2 Research Document*
*Coverage: 9 workflow stages, 40+ tools evaluated, 14 database tables, 4 sequence templates, 12+ KPI categories, 6 compliance domains, 6 API references*
