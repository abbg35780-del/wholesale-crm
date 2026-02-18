-- Seed data for Real Estate Wholesaling CRM Demo

-- Note: replace these UUIDs with actual auth.users IDs from your Supabase project
-- or leave them null for owner_id / created_by in a quick demo.

-- Example users (for reference only)
-- acquisitions_user_id: uuid of acquisitions rep
-- manager_user_id: uuid of manager

-- Insert sample leads
insert into public.leads (source, owner_id, name, phone, email, property_address, lead_status, motivation_level, notes)
values
  ('PropStream', null, 'John Absentee', '555-0001', 'john.absentee@example.com', '123 Maple St, Phoenix, AZ', 'New', 'High', 'Absentee owner, out of state. Likely motivated.'),
  ('Driving for Dollars', null, 'Mary Preforeclosure', '555-0002', 'mary.preforeclosure@example.com', '456 Oak Ave, Tucson, AZ', 'Contacted', 'High', 'Pre-foreclosure, behind on payments.'),
  ('Referral', null, 'Tom Tired Landlord', '555-0003', 'tom.landlord@example.com', '789 Pine Rd, Mesa, AZ', 'FollowUp', 'Medium', 'Tenant issues, wants to cash out.'),
  ('PropStream', null, 'Sarah Vacant', '555-0004', 'sarah.vacant@example.com', '321 Birch Blvd, Phoenix, AZ', 'New', 'Medium', 'Vacant property flagged in PropStream.'),
  ('Driving for Dollars', null, 'Dave Distressed', '555-0005', 'dave.distressed@example.com', '654 Cedar Ln, Glendale, AZ', 'OfferMade', 'High', 'Needs quick sale due to job loss.'),
  ('Referral', null, 'Nina Probate', '555-0006', 'nina.probate@example.com', '987 Spruce Ct, Chandler, AZ', 'UnderContract', 'High', 'Estate sale, motivated heirs.'),
  ('PropStream', null, 'Carlos Code Violations', '555-0007', 'carlos.code@example.com', '147 Palm St, Tempe, AZ', 'Dead', 'Low', 'Not interested right now.'),
  ('Driving for Dollars', null, 'Linda Tired Landlord', '555-0008', 'linda.landlord@example.com', '258 Elm Dr, Phoenix, AZ', 'Contacted', 'Medium', 'Owns multiple rentals, older property.'),
  ('Referral', null, 'George Relocating', '555-0009', 'george.relocating@example.com', '369 Willow Way, Scottsdale, AZ', 'FollowUp', 'High', 'Relocating for work, flexible on price.'),
  ('PropStream', null, 'Betty Behind Taxes', '555-0010', 'betty.taxes@example.com', '741 Cypress Cir, Phoenix, AZ', 'New', 'High', 'Delinquent taxes, open to offers.');

-- Insert sample call scripts
insert into public.call_scripts (name, context, script_body)
values
  (
    'Initial Cold Call - Absentee Owner',
    'cold',
    $$Hi, is this {{seller_name}}?

My name is {{rep_name}}. I was calling about a property I believe you own at {{property_address}}.

We buy properties in the area as-is for cash. You wouldn''t happen to be interested in a no-obligation cash offer, would you?

[If yes]
Great. Can I ask you a few quick questions about the property and your situation so I can put together the best offer?

[If no]
No problem at all. Before I let you go, is there any situation where you''d consider selling in the next 6–12 months?$$
  ),
  (
    'Follow-Up After Initial Conversation',
    'follow_up',
    $$Hi {{seller_name}}, this is {{rep_name}} following up about your property at {{property_address}}.

Last time we spoke, you mentioned {{motivation_note}}.

I wanted to see where you''re at with everything and if an as-is cash offer with a flexible closing timeline would still be helpful.

[Handle objections]
- I completely understand. Let me ask: what would need to be true for an offer to make sense for you?$$
  ),
  (
    'Voicemail - No Answer',
    'cold',
    $$Hi {{seller_name}}, this is {{rep_name}}. I''m calling about your property at {{property_address}}.

We buy properties in the area as-is for cash, and I wanted to see if you''d be open to a quick, no-pressure conversation.

You can reach me at {{rep_phone}}. Again, this is {{rep_name}}. Have a great day.$$
  );

-- Insert sample activities (timeline)
insert into public.activities (lead_id, type, created_by, summary, details)
select
  l.id,
  'call',
  null,
  'Initial cold call - reached seller',
  'Discussed property condition, timeline, and motivation. Seller open to cash offer.'
from public.leads l
where l.name = 'Mary Preforeclosure'
union all
select
  l.id,
  'note',
  null,
  'PropStream pulled',
  'Pulled comps and liens in PropStream. Looks like solid deal if we can get at 65% ARV.'
from public.leads l
where l.name = 'Mary Preforeclosure'
union all
select
  l.id,
  'call',
  null,
  'Left voicemail',
  'No answer, left standard voicemail script.'
from public.leads l
where l.name = 'John Absentee'
union all
select
  l.id,
  'note',
  null,
  'Motivation updated',
  'Seller is tired of tenants and wants to sell before next renewal.'
from public.leads l
where l.name = 'Tom Tired Landlord';

