import type { User, Lead, Activity, CallScript, Feedback } from './types'

export const MOCK_USERS: User[] = [
  { id: 'user-1', email: 'sarah@wholesaleco.com', name: 'Sarah Johnson', role: 'rep' },
  { id: 'user-2', email: 'mike@wholesaleco.com', name: 'Mike Davis', role: 'manager' },
]

export const MOCK_LEADS: Lead[] = [
  // New (5)
  {
    id: 'lead-1',
    created_at: '2026-01-20T09:15:00Z',
    source: 'PropStream',
    owner_id: 'user-1',
    owner_name: 'Sarah Johnson',
    name: 'Robert Hensley',
    phone: '(555) 234-5678',
    email: 'r.hensley@gmail.com',
    property_address: '4812 Maple Grove Dr, Columbus, OH 43219',
    lead_status: 'New',
    motivation_level: 'High',
    notes: 'Inherited property after father passed. Wants to sell quickly. No mortgage. Property needs significant repairs.',
  },
  {
    id: 'lead-2',
    created_at: '2026-01-22T11:30:00Z',
    source: 'Driving for Dollars',
    owner_id: 'user-1',
    owner_name: 'Sarah Johnson',
    name: 'Patricia Owens',
    phone: '(555) 348-9021',
    email: 'pat.owens@yahoo.com',
    property_address: '317 Birchwood Ln, Indianapolis, IN 46201',
    lead_status: 'New',
    motivation_level: 'Medium',
    notes: 'Spotted vacant property with overgrown yard. Skip traced to Patricia. She lives out of state and has not maintained it.',
  },
  {
    id: 'lead-3',
    created_at: '2026-01-25T14:00:00Z',
    source: 'Direct Mail',
    owner_id: 'user-2',
    owner_name: 'Mike Davis',
    name: 'Gary Tompkins',
    phone: '(555) 412-7763',
    email: 'gtompkins@outlook.com',
    property_address: '2201 Ridgewood Ave, Memphis, TN 38104',
    lead_status: 'New',
    motivation_level: 'Low',
    notes: 'Responded to yellow letter campaign. Said he is curious but not in a rush. Property is a rental with a difficult tenant.',
  },
  {
    id: 'lead-4',
    created_at: '2026-01-28T08:45:00Z',
    source: 'PropStream',
    owner_id: 'user-2',
    owner_name: 'Mike Davis',
    name: 'Linda Castillo',
    phone: '(555) 567-2290',
    email: 'lindacastillo54@gmail.com',
    property_address: '905 Sunflower Ct, San Antonio, TX 78201',
    lead_status: 'New',
    motivation_level: 'High',
    notes: 'Pre-foreclosure notice filed 45 days ago. Missed 3 payments. Very motivated to avoid foreclosure on credit.',
  },
  {
    id: 'lead-5',
    created_at: '2026-02-01T10:00:00Z',
    source: 'Referral',
    owner_id: 'user-1',
    owner_name: 'Sarah Johnson',
    name: 'James Whitfield',
    phone: '(555) 689-3341',
    email: 'jwhitfield@hotmail.com',
    property_address: '7733 Pinecrest Blvd, Charlotte, NC 28205',
    lead_status: 'New',
    motivation_level: 'Medium',
    notes: 'Referred by previous buyer David Kim. Divorcing spouse, needs to liquidate property fast. Both parties willing to sell.',
  },
  // Contacted (4)
  {
    id: 'lead-6',
    created_at: '2026-01-10T09:00:00Z',
    source: 'Cold Call',
    owner_id: 'user-1',
    owner_name: 'Sarah Johnson',
    name: 'Brenda Kowalski',
    phone: '(555) 723-4456',
    email: 'brendak@gmail.com',
    property_address: '1408 Elmwood Dr, Cleveland, OH 44103',
    lead_status: 'Contacted',
    motivation_level: 'Medium',
    notes: 'Spoke for 12 minutes. Husband recently lost job, behind on payments. Interested but wants to talk to attorney first.',
  },
  {
    id: 'lead-7',
    created_at: '2026-01-12T13:15:00Z',
    source: 'PropStream',
    owner_id: 'user-2',
    owner_name: 'Mike Davis',
    name: 'Dennis Farrow',
    phone: '(555) 801-6634',
    email: 'd.farrow@comcast.net',
    property_address: '556 Chestnut St, Detroit, MI 48201',
    lead_status: 'Contacted',
    motivation_level: 'High',
    notes: 'Inherited from aunt. No emotional attachment. Wants cash fast, moving to Florida in 60 days.',
  },
  {
    id: 'lead-8',
    created_at: '2026-01-15T15:30:00Z',
    source: 'Direct Mail',
    owner_id: 'user-1',
    owner_name: 'Sarah Johnson',
    name: 'Carolyn Pierce',
    phone: '(555) 934-2287',
    email: 'cpierce1967@gmail.com',
    property_address: '2830 Maplewood Ave, Louisville, KY 40210',
    lead_status: 'Contacted',
    motivation_level: 'Low',
    notes: 'Called back from postcard. Not highly motivated but property has been sitting empty for 2 years. Open to hearing numbers.',
  },
  {
    id: 'lead-9',
    created_at: '2026-01-18T11:00:00Z',
    source: 'Driving for Dollars',
    owner_id: 'user-2',
    owner_name: 'Mike Davis',
    name: 'Anthony Ruiz',
    phone: '(555) 256-8801',
    email: 'anthonyruiz@yahoo.com',
    property_address: '4401 Willow Creek Rd, Houston, TX 77004',
    lead_status: 'Contacted',
    motivation_level: 'Medium',
    notes: 'Property was identified driving for dollars. Owner is a landlord tired of dealing with tenants and repairs. Considering retirement.',
  },
  // FollowUp (4)
  {
    id: 'lead-10',
    created_at: '2026-01-05T08:30:00Z',
    source: 'PropStream',
    owner_id: 'user-1',
    owner_name: 'Sarah Johnson',
    name: 'Nancy Bergmann',
    phone: '(555) 347-6612',
    email: 'nbergmann@gmail.com',
    property_address: '612 Oakdale Terrace, Cincinnati, OH 45202',
    lead_status: 'FollowUp',
    motivation_level: 'High',
    notes: 'Very motivated seller. Agreed to call back this week. Property has foundation issues tenant reported. Wants out ASAP.',
  },
  {
    id: 'lead-11',
    created_at: '2026-01-07T10:45:00Z',
    source: 'Referral',
    owner_id: 'user-2',
    owner_name: 'Mike Davis',
    name: 'Thomas Graves',
    phone: '(555) 512-3309',
    email: 'tgraves55@outlook.com',
    property_address: '3119 Hickory Hollow Rd, Nashville, TN 37207',
    lead_status: 'FollowUp',
    motivation_level: 'Medium',
    notes: 'Referred by wholesaler contact. Thomas is a landlord with 3 properties looking to offload this one. Price expectations slightly high.',
  },
  {
    id: 'lead-12',
    created_at: '2026-01-09T14:00:00Z',
    source: 'Direct Mail',
    owner_id: 'user-1',
    owner_name: 'Sarah Johnson',
    name: 'Gloria Simmons',
    phone: '(555) 678-4423',
    email: 'gloria.simmons@gmail.com',
    property_address: '788 Rosewood Pl, Atlanta, GA 30310',
    lead_status: 'FollowUp',
    motivation_level: 'High',
    notes: 'Widowed, on fixed income. Cannot afford repairs. Very willing to sell at a discount just to avoid burden. Call Friday afternoon.',
  },
  {
    id: 'lead-13',
    created_at: '2026-01-11T09:00:00Z',
    source: 'PropStream',
    owner_id: 'user-2',
    owner_name: 'Mike Davis',
    name: 'Kevin Holloway',
    phone: '(555) 789-5534',
    email: 'kholloway@icloud.com',
    property_address: '2244 Foxglove Lane, Kansas City, MO 64108',
    lead_status: 'FollowUp',
    motivation_level: 'Medium',
    notes: 'Job relocation out of state. Needs to sell within 45 days. Mortgage balance is low so there is room on price.',
  },
  // OfferMade (3)
  {
    id: 'lead-14',
    created_at: '2025-12-20T10:00:00Z',
    source: 'PropStream',
    owner_id: 'user-1',
    owner_name: 'Sarah Johnson',
    name: 'Sandra Newhouse',
    phone: '(555) 891-6647',
    email: 's.newhouse@gmail.com',
    property_address: '1554 Heritage Oak Dr, Tampa, FL 33605',
    lead_status: 'OfferMade',
    motivation_level: 'High',
    notes: 'Offered $118,000 cash. ARV ~$195,000. She countered at $130k. Negotiating. Very motivated, just had a health scare.',
  },
  {
    id: 'lead-15',
    created_at: '2025-12-22T11:15:00Z',
    source: 'Cold Call',
    owner_id: 'user-2',
    owner_name: 'Mike Davis',
    name: 'Frank Battaglia',
    phone: '(555) 923-7758',
    email: 'fbattaglia@comcast.net',
    property_address: '4030 Creekside Blvd, Phoenix, AZ 85031',
    lead_status: 'OfferMade',
    motivation_level: 'Medium',
    notes: 'Verbal offer of $145,000 made. ARV ~$235,000. He is thinking it over. Has a second mortgage to pay off. Following up Monday.',
  },
  {
    id: 'lead-16',
    created_at: '2025-12-28T08:00:00Z',
    source: 'Referral',
    owner_id: 'user-1',
    owner_name: 'Sarah Johnson',
    name: 'Maria Delgado',
    phone: '(555) 104-8829',
    email: 'mariadelgado@yahoo.com',
    property_address: '630 Sycamore Ridge, Dallas, TX 75208',
    lead_status: 'OfferMade',
    motivation_level: 'High',
    notes: 'Written offer submitted at $162,000. ARV ~$270,000. She accepted verbally, waiting on paperwork. Moving to assisted living.',
  },
  // UnderContract (2)
  {
    id: 'lead-17',
    created_at: '2025-12-05T09:30:00Z',
    source: 'Direct Mail',
    owner_id: 'user-2',
    owner_name: 'Mike Davis',
    name: 'Harold Simmons',
    phone: '(555) 215-3370',
    email: 'harold.simmons@gmail.com',
    property_address: '908 Lakeview Terrace, Jacksonville, FL 32206',
    lead_status: 'UnderContract',
    motivation_level: 'High',
    notes: 'Under contract at $97,500. Closing scheduled for Feb 28. Title company: Sunshine Title. End buyer is Marcus Realty Group.',
  },
  {
    id: 'lead-18',
    created_at: '2025-12-10T14:00:00Z',
    source: 'PropStream',
    owner_id: 'user-1',
    owner_name: 'Sarah Johnson',
    name: 'Yvonne Caldwell',
    phone: '(555) 337-6690',
    email: 'yvonne.caldwell@hotmail.com',
    property_address: '2112 Briarwood Cir, Birmingham, AL 35203',
    lead_status: 'UnderContract',
    motivation_level: 'High',
    notes: 'Under contract at $74,000. Closing March 7. Assigned to end buyer TrueHome Investments for $89,500. Assignment fee: $15,500.',
  },
  // Dead (2)
  {
    id: 'lead-19',
    created_at: '2025-12-15T10:00:00Z',
    source: 'Driving for Dollars',
    owner_id: 'user-2',
    owner_name: 'Mike Davis',
    name: 'Earl Patterson',
    phone: '(555) 448-7712',
    email: 'earlp@gmail.com',
    property_address: '5501 Cedarwood Blvd, Baltimore, MD 21215',
    lead_status: 'Dead',
    motivation_level: 'Low',
    notes: 'Listed with agent for $220k. Not willing to go below $195k. Numbers do not work for assignment. Archived.',
  },
  {
    id: 'lead-20',
    created_at: '2025-12-18T09:00:00Z',
    source: 'Cold Call',
    owner_id: 'user-1',
    owner_name: 'Sarah Johnson',
    name: 'Dorothy Meyers',
    phone: '(555) 561-4483',
    email: 'dmeyers@outlook.com',
    property_address: '320 Ivy Glen Ct, St. Louis, MO 63110',
    lead_status: 'Dead',
    motivation_level: 'Low',
    notes: 'Decided to keep property and rent it out again. Not motivated to sell at this time. Add to nurture list for 6 months.',
  },
]

export const MOCK_SCRIPTS: CallScript[] = [
  {
    id: 'script-1',
    name: 'Initial Cold Call',
    context: 'cold',
    script_body: `=== OPENING / INTRODUCTION ===

Hi, is this [SELLER NAME]?

Great, [SELLER NAME], my name is [YOUR NAME] and I'm a local real estate investor here in [CITY]. I'm not a realtor — I actually buy houses directly with cash. The reason I'm reaching out today is that I came across your property at [PROPERTY ADDRESS] and I wanted to see if you'd be open to a quick conversation about possibly selling it. I promise I'll keep this short — do you have just two or three minutes?

[IF YES — proceed. IF NO — ask for a better time and schedule a callback.]

=== PAIN POINT DISCOVERY ===

I appreciate your time. So let me ask — how long have you owned the property at [ADDRESS]?

And is it currently occupied, or has it been sitting vacant?

[PAUSE — let them talk.]

Got it. And what's kind of brought you to the point where you might be open to selling? Is it more of a financial situation, or just the headache of managing it, or something else going on?

[LISTEN CAREFULLY — mirror their language back to them.]

That makes a lot of sense. A lot of the homeowners I talk with are in similar situations — they've got a property that's become more of a burden than an asset, and they just want a clean way out without all the hassle of listing it.

=== MOTIVATION ASSESSMENT ===

Let me ask you this — if everything worked out perfectly, when would you ideally like to be done with this property? Are we talking weeks, months, or is timeline flexible for you?

And just so I understand your situation better — is there a mortgage on the property, or do you own it free and clear?

[IF MORTGAGE:] And roughly how much do you still owe on it, if you don't mind me asking?

On a scale of one to ten — ten being "I need this gone yesterday" — where would you put your motivation to sell right now?

That's helpful, thank you. It sounds like [RESTATE THEIR SITUATION IN THEIR WORDS].

=== INITIAL OFFER INTRODUCTION ===

Here is what I can do for you. Because we buy with cash and we close on your timeline — whether that is two weeks or two months — we can make this a very simple, stress-free process. No repairs needed, no agent commissions, no months of showings and open houses. We handle everything.

Based on what you've told me and what I know about the area, I'd like to do a little more due diligence and then come back to you with a real number — something I can actually stand behind. Would it be okay if I put together a preliminary offer and gave you a call back in the next day or two?

=== OBJECTION HANDLERS ===

--- Not Interested ---
I completely understand, and I respect that. Can I ask — is it more that the timing isn't right, or is it that you haven't heard a number yet that made it worth your while? [PAUSE] The reason I ask is a lot of people I talk to feel that way at first until they realize how much time and money they save by not going the traditional route. Would you be open to just hearing a number — no obligation at all?

--- Already Have an Agent ---
That's totally fine — I work alongside agents all the time. But here is the difference: when you sell to me directly, you skip the commissions, skip the repairs the buyer's inspector will demand, and you pick your closing date. If your agent can match that, great. But it costs you nothing to hear what I can offer. Can I at least give you a number to compare against?

--- What's Your Offer? ---
I love that you are ready to talk numbers — that's exactly where I want to get. I want to give you a real number, not a number I pull out of thin air and then walk back later. To do that right I need to verify a couple of things about the property's condition and run comparable sales. Can we schedule a quick 10-minute call tomorrow where I give you a real, firm offer? I won't waste your time.

--- I Need to Think About It ---
Absolutely — this is a big decision and I respect that. What specifically would help you feel more confident moving forward? Is it the price, the process, or something else? [PAUSE] Here's what I'd suggest: let me send you a quick overview of how our process works — no pressure at all — and then we can reconnect in a couple of days once you've had time to review it. Does that work for you?`,
  },
  {
    id: 'script-2',
    name: 'Follow-Up Warm Call',
    context: 'warm',
    script_body: `=== OPENING / RE-INTRODUCTION ===

Hi [SELLER NAME], this is [YOUR NAME] — we spoke [X DAYS/WEEKS] ago about your property at [PROPERTY ADDRESS]. How have you been?

[WAIT FOR RESPONSE — be warm, genuine, human.]

I'm glad I caught you. I've been thinking about our conversation and wanted to circle back. Last time we talked, you mentioned [REFERENCE SPECIFIC DETAIL FROM PREVIOUS CALL — e.g., "you were dealing with the tenant situation" or "you were going through a job relocation"]. How is all that going for you now?

[LISTEN — this is critical. They will tell you if their situation has changed.]

=== SITUATION CHECK ===

I want to make sure I'm still understanding where things stand. Is the property still something you're looking to move, or has anything changed on your end since we last spoke?

[IF STILL INTERESTED — move forward.]
[IF SITUATION CHANGED — update your notes and reschedule if needed. Don't push.]

I appreciate you being straight with me. So let me ask — what would need to happen between now and [TIMEFRAME THEY GAVE] for you to feel comfortable moving forward with a sale?

=== REESTABLISHING VALUE ===

Just so we're on the same page, let me quickly remind you what makes working with us different from the traditional route.

You don't need to fix a single thing — we buy as-is. There are no agent commissions eating into your proceeds. We can close in as little as 14 days or on whatever timeline works for you. And there are no surprises — what we offer is what you walk away with.

For a lot of sellers, that certainty and speed is worth more than a slightly higher listing price that might fall through at inspection.

=== MOVING TOWARD OFFER ===

I've done a bit more homework on your property and the neighborhood since we last talked, and I'm ready to have a real numbers conversation with you. I think you'll find what I put together is fair and reflects the actual condition of the property.

Can we take about five minutes right now to go over the offer? Or if now isn't a great time, I can set aside a slot tomorrow morning or afternoon — whichever works better for you.

=== OBJECTION HANDLERS ===

--- Still thinking about it ---
I totally understand, and I don't want to pressure you. But let me ask — what's the one thing that would make this an easy yes for you? Is it the price? The timeline? Or is there something about the process that feels uncertain? [PAUSE AND LISTEN.] Let's address that right now so you have everything you need to make a confident decision.

--- Talking to other buyers ---
That's smart — you should absolutely explore your options. I'd just ask that before you make any decisions, you give me a chance to make my best offer. I'll be straightforward with you, I won't lowball, and if someone else can do better I'll tell you honestly. Can we lock in a time this week to go over numbers so you have mine in the mix?`,
  },
  {
    id: 'script-3',
    name: 'Offer Presentation',
    context: 'follow_up',
    script_body: `=== OPENING / SETTING THE STAGE ===

Hi [SELLER NAME], thanks so much for making the time. As I mentioned, I've done my full analysis on [PROPERTY ADDRESS] and I'm ready to walk you through our offer today. I want to be totally transparent with you about how I arrived at the number — I think that's the only way to have an honest conversation.

Is now still a good time? Great.

=== EXPLAINING THE OFFER PROCESS ===

So here's how I approach this. I look at what similar homes in your area have sold for recently — the ones that are fully updated and move-in ready. That gives me what's called the After Repair Value, or ARV.

From there, I factor in the repairs and updates the property needs to reach that value. I also account for my carrying costs — things like property taxes, insurance, and financing while the work is being done — and a modest margin that allows me to stay in business and do this for the next seller who needs help.

When I subtract all of that from the ARV, what's left is the most I can offer and still make the deal work for both of us. And I'd rather show you that math than just throw a number at you.

=== PRESENTING THE OFFER ===

Based on my analysis, the after-repair value for your property is approximately [ARV]. The repairs needed come to roughly [REPAIR ESTIMATE]. Taking everything into account, my cash offer for [PROPERTY ADDRESS] is [OFFER AMOUNT].

That means: no repairs, no commissions, no closing costs on your side, and you pick the closing date. Cash in hand in as little as [X] days.

=== HANDLING PRICE OBJECTIONS ===

--- I was hoping for more ---
I hear you, and I respect that. Walk me through your thinking — what number did you have in mind? [LISTEN.] Okay, let me show you where the gap is. [WALK THROUGH REPAIR COSTS AND ARV AGAIN.] If the repairs weren't a factor, I could absolutely be closer to that number. But since we're buying as-is, those costs have to come out of the offer somewhere. What I can promise you is that net-net, after commissions and repairs on the open market, our number often ends up being very close or even better for the seller.

--- I had an agent tell me it's worth more ---
An agent's listing price and a cash-as-is price are two very different things, and most sellers don't realize that until they are deep in the process. A listing price assumes the property is in good condition, that a buyer gets financing approved, that the inspection doesn't kill the deal, and that you pay 5-6% in commissions. Our offer has none of those risks. Would you be open to letting me show you a side-by-side comparison?

=== CLOSING ===

I know this is a big decision and I don't take it lightly. Here's what I'd like to propose: let's move forward with a simple purchase agreement today. You'll have a full review period — typically 5 to 7 business days — to have an attorney look it over, change your mind, whatever you need. There's no pressure and no tricks. If after reviewing everything you decide it's not right for you, we shake hands and part as friends.

Can we move forward and get the paperwork started today?`,
  },
]

export const MOCK_ACTIVITIES: Activity[] = [
  // Lead 1 - Robert Hensley
  {
    id: 'act-1',
    lead_id: 'lead-1',
    created_at: '2026-01-20T09:30:00Z',
    type: 'note',
    created_by: 'user-1',
    created_by_name: 'Sarah Johnson',
    summary: 'Lead added from PropStream',
    details: 'Identified via PropStream pre-foreclosure list. Property at 4812 Maple Grove Dr shows deferred maintenance in satellite view. Owner inherited after father passed. Added to call queue.',
  },
  {
    id: 'act-2',
    lead_id: 'lead-1',
    created_at: '2026-01-21T10:15:00Z',
    type: 'task',
    created_by: 'user-1',
    created_by_name: 'Sarah Johnson',
    summary: 'Task: Initial cold call scheduled',
    details: 'Scheduled first outreach call for tomorrow morning at 9AM. Pulled comp data — ARV estimate $178,000. Repair estimate ~$35,000. Max offer ~$105,000.',
  },
  {
    id: 'act-3',
    lead_id: 'lead-1',
    created_at: '2026-01-22T09:05:00Z',
    type: 'call',
    created_by: 'user-1',
    created_by_name: 'Sarah Johnson',
    summary: 'First call - no answer, left voicemail',
    details: 'Called (555) 234-5678. Rang 4 times, went to voicemail. Left friendly message introducing myself and the purpose of the call. Said I would follow up via text.',
  },
  {
    id: 'act-4',
    lead_id: 'lead-1',
    created_at: '2026-01-22T09:12:00Z',
    type: 'sms',
    created_by: 'user-1',
    created_by_name: 'Sarah Johnson',
    summary: 'SMS sent after voicemail',
    details: 'Sent: "Hi Robert, this is Sarah with WholesaleCo. I just left you a voicemail — I\'m a local cash buyer interested in your property on Maple Grove Dr. Would love to chat when you have a moment. No pressure at all!"',
  },
  // Lead 2 - Patricia Owens
  {
    id: 'act-5',
    lead_id: 'lead-2',
    created_at: '2026-01-22T14:00:00Z',
    type: 'note',
    created_by: 'user-1',
    created_by_name: 'Sarah Johnson',
    summary: 'Lead sourced - Driving for Dollars',
    details: 'Spotted while driving Eastside route. Property at 317 Birchwood Ln has boarded windows and overgrown lawn. Skip traced owner to Patricia Owens in Denver, CO. Found phone and email.',
  },
  {
    id: 'act-6',
    lead_id: 'lead-2',
    created_at: '2026-01-23T11:00:00Z',
    type: 'call',
    created_by: 'user-1',
    created_by_name: 'Sarah Johnson',
    summary: 'First call - brief conversation',
    details: 'Reached Patricia. She was caught off guard but polite. Said she inherited the property from her mother 3 years ago and has not done anything with it. Told her I buy houses in that area and would love to make her an offer. She said "maybe" and to call back next week.',
  },
  {
    id: 'act-7',
    lead_id: 'lead-2',
    created_at: '2026-01-23T11:15:00Z',
    type: 'task',
    created_by: 'user-1',
    created_by_name: 'Sarah Johnson',
    summary: 'Task: Follow-up call set for Jan 30',
    details: 'Patricia asked for a callback next week. Set reminder for Jan 30 at 11AM. Pull comps and prep a prelim offer before the call.',
  },
  // Lead 3 - Gary Tompkins
  {
    id: 'act-8',
    lead_id: 'lead-3',
    created_at: '2026-01-25T14:30:00Z',
    type: 'call',
    created_by: 'user-2',
    created_by_name: 'Mike Davis',
    summary: 'Inbound call from direct mail piece',
    details: 'Gary called in response to yellow letter. Spoke for about 8 minutes. Said he has a tenant who has been causing problems and he is tired of it. Not in a huge rush, but open to offers. Wants at least $115k. Comps suggest ARV of $160k so that could work if repairs are minimal.',
  },
  {
    id: 'act-9',
    lead_id: 'lead-3',
    created_at: '2026-01-25T15:00:00Z',
    type: 'note',
    created_by: 'user-2',
    created_by_name: 'Mike Davis',
    summary: 'Research notes - tenant situation',
    details: 'Gary mentioned tenant is on a month-to-month lease. Has not paid rent in 2 months. Eviction may be needed — adds complexity and cost. Need to factor potential eviction cost (~$1,500-$2,500) into offer calculations.',
  },
  // Lead 4 - Linda Castillo
  {
    id: 'act-10',
    lead_id: 'lead-4',
    created_at: '2026-01-28T09:00:00Z',
    type: 'note',
    created_by: 'user-2',
    created_by_name: 'Mike Davis',
    summary: 'Pre-foreclosure identified via PropStream',
    details: 'Linda is 45 days into pre-foreclosure. Lis pendens filed Jan 12. Mortgage balance approximately $62,000. ARV in the area is ~$145,000. Strong deal potential if she will accept in the $85k–$95k range.',
  },
  {
    id: 'act-11',
    lead_id: 'lead-4',
    created_at: '2026-01-28T10:30:00Z',
    type: 'call',
    created_by: 'user-2',
    created_by_name: 'Mike Davis',
    summary: 'First call - very receptive',
    details: 'Linda answered on first ring. Clearly stressed. Said she has been trying to figure out what to do. Very open to a cash sale. Said she needs to be out by end of March. Told her I would have a number for her by Friday. She sounded relieved.',
  },
  {
    id: 'act-12',
    lead_id: 'lead-4',
    created_at: '2026-01-28T10:45:00Z',
    type: 'sms',
    created_by: 'user-2',
    created_by_name: 'Mike Davis',
    summary: 'Confirmation SMS sent',
    details: 'Sent: "Hi Linda, it was great speaking with you. I\'ll have a cash offer prepared and will call you this Friday before noon. Looking forward to helping you get this resolved quickly."',
  },
  // Lead 5 - James Whitfield
  {
    id: 'act-13',
    lead_id: 'lead-5',
    created_at: '2026-02-01T10:30:00Z',
    type: 'note',
    created_by: 'user-1',
    created_by_name: 'Sarah Johnson',
    summary: 'Referral intake - divorce situation',
    details: 'David Kim (closed deal Dec 2025) referred James. Divorce is finalized in 60 days and both parties agreed to sell. James is the point of contact. His ex-wife has already said yes to any fair cash offer. Property is in good shape, minimal repairs expected.',
  },
  {
    id: 'act-14',
    lead_id: 'lead-5',
    created_at: '2026-02-01T11:00:00Z',
    type: 'call',
    created_by: 'user-1',
    created_by_name: 'Sarah Johnson',
    summary: 'Initial call with James - positive',
    details: 'Great first call. James is cooperative. Confirmed both parties want to sell. ARV estimate $320,000. Property is well maintained, minimal repair budget needed. He asked for a written offer. Sending by Wednesday.',
  },
  // Lead 6 - Brenda Kowalski
  {
    id: 'act-15',
    lead_id: 'lead-6',
    created_at: '2026-01-10T09:30:00Z',
    type: 'call',
    created_by: 'user-1',
    created_by_name: 'Sarah Johnson',
    summary: 'Cold call - 12 minute conversation',
    details: 'Brenda was home and willing to talk. Husband lost job 3 months ago. They are 2 months behind on mortgage. Attorney consultation planned for next week. She asked me to call back after they speak to the attorney — targeting Jan 20.',
  },
  {
    id: 'act-16',
    lead_id: 'lead-6',
    created_at: '2026-01-10T09:45:00Z',
    type: 'sms',
    created_by: 'user-1',
    created_by_name: 'Sarah Johnson',
    summary: 'SMS follow-up after call',
    details: 'Sent: "Hi Brenda, thank you for talking with me today. I hope your appointment goes well. I\'ll give you a call around Jan 21 — no pressure at all. We\'re here to help when the timing is right."',
  },
  {
    id: 'act-17',
    lead_id: 'lead-6',
    created_at: '2026-01-21T10:00:00Z',
    type: 'call',
    created_by: 'user-1',
    created_by_name: 'Sarah Johnson',
    summary: 'Follow-up call - status update',
    details: 'Brenda said attorney advised them they have options but selling may be the cleanest path. She wants to think about it another week. Husband is still looking for work. Kept tone supportive. Scheduled another call for Jan 28.',
  },
  // Lead 7 - Dennis Farrow
  {
    id: 'act-18',
    lead_id: 'lead-7',
    created_at: '2026-01-12T13:30:00Z',
    type: 'call',
    created_by: 'user-2',
    created_by_name: 'Mike Davis',
    summary: 'Initial call - very motivated',
    details: 'Dennis is ready to go. No emotional attachment to the property (inherited from aunt). Moving to Sarasota in 60 days. Owns property free and clear. Asked what I can offer — told him I\'d have a number in 24 hours after reviewing comps.',
  },
  {
    id: 'act-19',
    lead_id: 'lead-7',
    created_at: '2026-01-12T15:00:00Z',
    type: 'note',
    created_by: 'user-2',
    created_by_name: 'Mike Davis',
    summary: 'Comp analysis completed',
    details: 'Pulled comps for 556 Chestnut St area. ARV ~$112,000. Repairs estimated at $28,000 (roof, kitchen, flooring). Max offer calculation: $112k x 70% - $28k = $50,400. Will offer $52,000 as a strong opener.',
  },
  {
    id: 'act-20',
    lead_id: 'lead-7',
    created_at: '2026-01-13T09:00:00Z',
    type: 'call',
    created_by: 'user-2',
    created_by_name: 'Mike Davis',
    summary: 'Offer call - presented $52,000',
    details: 'Presented offer of $52,000 cash as-is. Dennis paused and said he was hoping for more but understood the condition issue. Asked if I could do $58k. Told him I would review and get back to him. Considering countering at $54k.',
  },
  // Lead 8 - Carolyn Pierce
  {
    id: 'act-21',
    lead_id: 'lead-8',
    created_at: '2026-01-15T16:00:00Z',
    type: 'call',
    created_by: 'user-1',
    created_by_name: 'Sarah Johnson',
    summary: 'Inbound call from postcard',
    details: 'Carolyn called from our direct mail postcard. Property has been vacant 2 years. She and her sister co-own it and have not been able to agree on what to do. She is the more motivated party. Need to get both owners on a call.',
  },
  {
    id: 'act-22',
    lead_id: 'lead-8',
    created_at: '2026-01-15T16:20:00Z',
    type: 'task',
    created_by: 'user-1',
    created_by_name: 'Sarah Johnson',
    summary: 'Task: Schedule 3-way call with both owners',
    details: 'Carolyn needs to loop in sister Doris. She will check her availability and text me. Set task to follow up by Jan 18 if no response.',
  },
  {
    id: 'act-23',
    lead_id: 'lead-8',
    created_at: '2026-01-19T10:00:00Z',
    type: 'call',
    created_by: 'user-1',
    created_by_name: 'Sarah Johnson',
    summary: '3-way call with Carolyn and Doris',
    details: 'Got both sisters on the call. Doris is less motivated but willing to listen. Explained the process. Carolyn is definitely the driver. Doris asked about the price — gave a range of $85k–$95k. Doris said she expected more. Sending comps via email to both.',
  },
]

export const MOCK_FEEDBACK: Feedback[] = [
  {
    id: 'fb-1',
    created_at: '2026-01-15T14:00:00Z',
    user_id: 'user-1',
    user_name: 'Sarah Johnson',
    area: 'Call Script',
    rating: 4,
    comment: 'The cold call script is solid but the objection handler for "I need to think about it" feels a bit long. Sellers sometimes zone out. Could we try a shorter version that gets to the point faster?',
    status: 'In Progress',
    internal_note: 'Good point — working on a condensed version for the next script update.',
  },
  {
    id: 'fb-2',
    created_at: '2026-01-18T10:30:00Z',
    user_id: 'user-1',
    user_name: 'Sarah Johnson',
    area: 'Leads',
    rating: 5,
    comment: 'The pipeline view is really clean. Love being able to see all statuses at a glance. Would it be possible to add a count of days since last activity on each lead card?',
    status: 'Open',
  },
  {
    id: 'fb-3',
    created_at: '2026-01-22T09:00:00Z',
    user_id: 'user-2',
    user_name: 'Mike Davis',
    area: 'Tools',
    rating: 3,
    comment: 'The tools section is useful but I wish there were a quick ARV calculator built in. Right now I have to jump between this and a spreadsheet. Would save a lot of time during calls.',
    status: 'Open',
  },
  {
    id: 'fb-4',
    created_at: '2026-02-01T11:15:00Z',
    user_id: 'user-2',
    user_name: 'Mike Davis',
    area: 'Messaging',
    rating: 4,
    comment: 'Internal messaging works well for quick notes. One thing I\'d love is the ability to tag a specific lead in a message so the whole team knows which deal we\'re discussing.',
    status: 'Open',
  },
  {
    id: 'fb-5',
    created_at: '2026-02-05T08:45:00Z',
    user_id: 'user-1',
    user_name: 'Sarah Johnson',
    area: 'Other',
    rating: 5,
    comment: 'Overall this tool has genuinely improved my workflow. I used to track everything in a Google Sheet and miss follow-ups constantly. The activity log alone has helped me close two more deals this month.',
    status: 'Done',
    internal_note: 'Great feedback to share with the team. Use as testimonial for onboarding.',
  },
]
