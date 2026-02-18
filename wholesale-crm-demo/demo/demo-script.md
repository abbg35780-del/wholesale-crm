## Wholesaling CRM Demo – Narrated Script (15–20 minutes)

This script assumes:

- Supabase backend is live with schema + seed data.
- Retool app is built with pages: Leads, Call Workspace, Tools, Feedback, Feedback Dashboard (optional).

Use this as a guide while you click through the app.

---

### 1. Opening (1–2 minutes)

**You:**

> Today I want to show you a light-weight CRM built specifically for a real estate wholesaling operation.  
> It’s inspired by Follow Up Boss, but tuned for how your acquisitions and dispo teams actually work:  
> one place for leads, call scripts, PropStream and other tools, internal messaging, and a feedback loop so the system keeps improving.

---

### 2. Leads pipeline (4–5 minutes)

Navigate to the **Leads** page.

**You:**

> Everything starts here. This is your wholesaling pipeline.  
> Each row is a property lead pulled from PropStream, driving for dollars, or referrals.

Point out:

- Columns: status (New, Contacted, FollowUp, OfferMade, UnderContract, Dead), motivation, source.
- Filters for `source` and `motivation_level`.
- Search bar for name/phone/address.

**You:**

> Your acquisitions reps can filter down to high-motivation PropStream leads, or search by address or phone in seconds.  
> Instead of bouncing between spreadsheets and PropStream, everything starts here.

Click into a compelling lead (e.g., “Mary Preforeclosure”) to open the **lead detail drawer**.

**You:**

> When I click a lead, I see everything I need in one view: contact info, property address, status, motivation, and notes.

Click the **“Open in PropStream”** button.

**You:**

> If a rep wants deeper data, they hit “Open in PropStream” and we launch PropStream pre-filled with this property.  
> No copy-paste, no hunting – just one click.

Scroll the **activity timeline**.

**You:**

> Down here is the activity timeline: calls, notes, and internal messages.  
> This replaces scattered text messages and Slack threads – every touch on this lead is logged in one place.

---

### 3. Call Workspace – scripts + logging (4–5 minutes)

Navigate to the **Call Workspace** page and select the same lead.

**You:**

> Now let’s step into the acquisitions rep’s shoes.  
> This is the Call Workspace: on the left, I have the seller and property details; on the right, I have my script and call log.

Select a script like **“Initial Cold Call – Absentee Owner”**.

**You:**

> Instead of digging through Google Docs or Notion for the right script, the rep just picks it from this dropdown.  
> The script is right here, with prompts and objection handlers tuned for this lead type.

Briefly role-play 20–30 seconds of a call using the script text.

Then, fill out the **call log form** (summary + details) and submit.

**You:**

> When the call is done, I log the outcome – did I reach the seller, did I make an offer, what’s the next step.  
> As soon as I hit save, that shows up on the lead’s activity timeline so everyone is on the same page.

Optionally flip back to the **Leads** page and show the new activity on the timeline.

---

### 4. Internal messaging / notes (2–3 minutes)

In the lead detail drawer, go to the **Messages/Notes** section (timeline filtered to type = note, plus the “New Note” form).

**You:**

> Here we have internal notes, like a mini Slack channel for this one deal.  
> Acquisitions and dispo can tag each other, drop updates, and collaborate without leaving the CRM.

Add a quick note:

> “Dispo: buyer X might be a fit, ARV ~280k, aim for 65% ARV minus repairs.”

Submit it and point out how it appears immediately in the timeline.

**You:**

> So instead of “Did you see my text?” or “Where are we on that Maple Street deal?”,  
> everyone just looks at the lead and all communication is right here.

---

### 5. Tools hub – faster access (2–3 minutes)

Navigate to the **Tools** page.

**You:**

> Your team also uses a bunch of external tools – PropStream, county tax records, Google Maps, maybe a dialer or a mailer.  
> The Tools hub is where they launch all of that from one place.

Show the buttons:

- `Open PropStream`
- `Open County Assessor`
- `Open Google Maps`

**You:**

> These buttons are simple but powerful – they reduce friction.  
> Instead of 10 bookmarks and a cluttered browser, reps just come here and everything they need is one click away.

If you wired address-based links for the current lead, demonstrate opening PropStream or Google Maps with the selected property.

---

### 6. Feedback loop – continuous improvement (4–5 minutes)

Navigate to the **Feedback** form (global button or page).

**You:**

> One big complaint we hear is “our CRM never quite fits how we work.”  
> So we built a feedback loop directly into the system.

Fill out the feedback form as if you are a rep:

- Area: `Call Script`
- Rating: `3`
- Comment: “Sellers keep asking about closing costs; can we add a line to the script?”

Submit it.

**You:**

> Reps can rate different parts of the system – leads, scripts, tools, messaging – and leave comments.  
> That feedback is structured, not just random texts to the owner.

Now switch to the **Feedback Dashboard** (manager view).

**You:**

> As a manager or owner, I can see all feedback in one place, grouped by area, with average ratings.  
> Here’s the comment we just submitted about the call script.

Change the `status` from `Open` to `In Progress`, and add an internal note like:

> “Update initial script to address closing costs and net-to-seller.”

**You:**

> We also track status – Open, In Progress, Done – so reps can see that their feedback is heard and acted on.

Optionally, go to the **Call Scripts admin** area (if you built it) and show how you can tweak the script text.

**You:**

> When I update a script here, every rep sees the new version instantly in their Call Workspace.  
> That’s how we close the loop between what’s happening on the phones and how the CRM behaves.

---

### 7. Wrap-up (1–2 minutes)

Return to the **Leads** page for a final visual.

**You:**

> So to recap, this is a focused CRM for wholesaling:
>
> - Your team gets **one login** and **one workspace** for leads, scripts, tools, notes, and feedback.  
> - It’s designed around **PropStream-driven leads**, wholesaler-style statuses, and real acquisition workflows.  
> - And because of the built-in feedback loop, the system can keep evolving as your team uses it.

**You (optional next step):**

> From here, we can plug in live telephony, SMS, and more automation,  
> but even this lightweight version gives your team a big upgrade over juggling spreadsheets, tabs, and text messages.

