# Prompt for Claude Code: Complete Venters RAF Platform Demo

## ALIGNMENT CHECK WITH TECHNICAL REQUIREMENTS

**Status: Acts are well-aligned with Phase 1 Technical Requirements**

### ✅ Fully Aligned Features:
- **ACT 1** (Dashboard) → Technical Requirements Section 1.1 "Visual CRM Dashboard"
- **ACT 2A** (Digital Intake) → Section 1.2 "Digital Client Intake System"  
- **ACT 2B** (Case Detail) → Section 1.3 "Case-Centric File Actions"
- **ACT 3** (Prescription Monitoring) → Section 3 "Prescription & Deadline Intelligence"
- **ACT 4** (RAF Follow-Ups) → Section 2 "RAF & Court Chasing - Assistive Automation Only"
- **ACT 5** (Director View) → Sections 3.3, 4.4 (Director dashboards)

### ⚠️ Items to Note (Minor Differences):

**1. Voice Note Transcription** (ACT 4 - Manual Activity Logging)
- **Demo Script includes:** Voice note recording option for activity logging
- **Technical Requirements:** This is a **Phase 2** feature ("Full Call & Meeting Transcription")
- **Recommendation:** Either remove from demo OR label as "preview of Phase 2" and make it optional/low-priority

**2. Financial Overview Widget** (ACT 5 - Director View)
- **Demo Script shows:** "Active Case Value: R 12,450,000" and settlement pipeline values
- **Technical Requirements:** This is **Phase 4** under "Financial Reporting & Analytics"
- **Recommendation:** Keep in demo as simulated data but add disclaimer: "Financial analytics - preview of Phase 4 functionality"

**3. Settlement Value Estimates** (ACT 5 - Financial Widget)
- **Demo Script shows:** Estimated case values and settlement forecasts
- **Technical Requirements:** This is **Phase 3** feature ("Settlement Value Estimation")
- **Recommendation:** Show as simulated/placeholder data with "(Phase 3 preview)" label

### ✅ Correctly Placed Phase 1 Features:

These are emphasized in demo and ARE Phase 1 features:
- AI-based document category suggestions (Section 1.3 - Phase 1)
- Batch email approval (Section 2.1 - Phase 1)
- Human approval required before sending (Section 2.1 - Phase 1 critical requirement)
- Prescription audit trails (Section 3.3 - Phase 1)
- Passive work capture (Section 4 - Phase 1)

### 📋 Conclusion:

The demo acts are **95% aligned** with Phase 1 technical requirements. The 3 items noted above (voice notes, financial overview, settlement values) are either Phase 2-4 features or should be clearly labeled as "previews of future functionality" if included in demo.

**Recommendation:** Build demo with these labels clear, so Garth understands what's Phase 1 vs preview of later phases.

---

# CONTEXT

I have an existing RAF case management platform build in progress. I need you to review what exists and complete/enhance the features required to deliver a compelling demo to the client.

The platform is for Venters Incorporated, a South African law firm specializing in RAF (Road Accident Fund) personal injury claims.

I've attached the complete technical requirements documents. Please review them carefully.

---

## YOUR TASK

**Phase 1: Assessment**
1. Review the existing codebase
2. Identify what's already built vs what's missing
3. Report back on:
   - What exists and works
   - What's incomplete or missing
   - What needs enhancement for demo quality
   - Any issues or concerns

**Phase 2: Build Missing Features**
Build/enhance features to support this 30-minute demo flow:

### ACT 1: Dashboard & Visibility (5 minutes)
**Must Have:**
- Firm-wide dashboard as main landing page after login
- **Prescription Watchlist widget** (CRITICAL) showing next 10 cases approaching prescription
  - Color-coded by alert level: Green/Yellow/Orange/Red/Critical
  - Display: Case ref, client name, days until prescription, attorney
  - Sorted by urgency (most urgent first)
  - Clickable to open case detail
- **Active Cases Summary** with color-coded stages:
  - Investigation (Blue): count
  - Submission to RAF (Yellow): count
  - Litigation (Orange): count
  - Trial/Settlement (Green): count
- **Recent Activity Feed** showing real-time work across firm:
  - "Armand uploaded police report to case XYZ-2024-089 - 5 min ago"
  - "Linda created follow-up action for expert report - 23 min ago"
  - etc (15-20 items with realistic timestamps)
- **Red Flags widget**:
  - Cases with missing critical documents
  - Cases with no activity in 30+ days
  - Pending RAF responses overdue
- **Prominent search bar** in top nav with placeholder "Search cases, clients, reference numbers..."
- **Performance**: Dashboard loads in <2 seconds (simulated data is fine)

**Reference:** Technical Requirements Doc - Section 1.1 "Visual CRM Dashboard"

---

### ACT 2: Case Workflow - Digital Intake & Case Detail (10 minutes)

#### Part A: Digital Intake Form
**Must Have:**
- "Create New Case" button prominently placed (header or sidebar)
- Multi-section intake form with:

**Client Information:**
- Full legal name
- ID number (with SA ID format validation - show green checkmark when valid)
- Date of birth (auto-calculate from valid SA ID number)
- Gender
- Phone numbers (primary + WhatsApp)
- Email (optional)
- Physical address (structured fields)
- Preferred language (English/Afrikaans/isiXhosa)

**Matter Information:**
- Auto-generated reference number (format: XYZ-2026-XXX)
- Responsible attorney (dropdown with attorney list)
- Office/branch (dropdown: Cape Town, Bloemfontein, Pietermaritzburg)
- Accident date (date picker)
- Accident location (text)
- Police case number
- Police station
- Hospital details
- Accident description (textarea)
- Injuries summary (textarea)
- Employment status at accident

**Pre-Screening Logic (CRITICAL FOR DEMO):**
Add section: "Liability Assessment"
- "Who was at fault?" (dropdown: Client/Other party/Unclear)
- "Were you the driver or passenger?" (dropdown)
- "Did police attend the scene?" (Yes/No)

**RED FLAG DEMO:**
When user selects "Client" in "Who was at fault?" dropdown:
→ Show prominent red warning banner:
"⚠️ POTENTIAL MERIT ISSUE - Requires director review. Client may have admitted liability."

**On Save/Submit:**
- Show processing animation (1-2 seconds)
- Display success message with auto-calculations:
  - "✓ Case created: XYZ-2026-XXX"
  - "✓ Prescription deadline calculated: [accident date + 3 years]"
  - "✓ NextCloud folder structure created" (simulated)
  - "✓ Prescription alerts configured"
- Redirect to newly created case detail view

**Reference:** Technical Requirements Doc - Section 1.2 "Digital Client Intake System"

---

#### Part B: Case Detail View
**Must Have:**

**Layout:**
- Left sidebar with tabs:
  - Timeline (default)
  - Documents
  - Correspondence
  - Deadlines
  - Notes
- Main content area showing tab content
- Right sidebar: Quick Actions panel

**Case Header (top of page):**
- Case reference number (large, prominent)
- Client name
- Status badge (color-coded by stage)
- Days until prescription (color-coded by alert level)
- Assigned attorney
- Quick stats: "12 documents • 18 activities • 7 correspondence items"

**Timeline Tab (Default View):**
Chronological activity feed for this specific case:
```
[Today 2:34 PM] Anton uploaded police_docket_cas_789.pdf to Accident Evidence
[Today 11:15 AM] Garth added note: "Client called, wants update on expert reports"
[Jan 13, 4:22 PM] Case status changed from Investigation to Litigation by Garth
[Jan 12, 9:03 AM] Email sent to RAF re: plea filing
[Jan 10, 3:45 PM] Police report accessed by Garth
...15-20 items with realistic timestamps
```
- Each item has icon/color based on activity type
- Show timestamp, actor, and description
- Filterable by activity type
- Searchable

**Documents Tab:**
File explorer interface with folders/categories:
- Client Documents
- Accident Evidence
- Medical Records
- Expert Reports
- RAF Submission
- Litigation Documents
- Correspondence
- Court Documents
- Costs Documentation

**Upload Simulation (CRITICAL FOR DEMO):**
- "Upload Document" button
- Drag-and-drop zone with hover state
- On file "upload" (simulate with animation):
  1. Show progress bar (1-2 seconds)
  2. Display "Analyzing filename..."
  3. Show AI category suggestion:
     - "police_docket_cas_789.pdf" → Suggests "Accident Evidence"
     - User can accept or change
  4. File appears in document list with metadata
  5. Activity logged in timeline: "Anton uploaded police_docket_cas_789.pdf to Accident Evidence"

**Document List Display:**
Each document shows:
- Filename
- Category/folder
- Status badge (Pending/Received/Filed/Served/Outstanding)
- Date uploaded
- Uploaded by
- File size (simulated)
- Actions: View, Download, Delete

**Deadlines Tab:**
Show all critical dates for this case:
- Prescription deadline - [date] - CRITICAL (red badge with days remaining)
- RAF lodgement - [date] - Completed ✓
- Summons issue - [date] - Pending
- Plea due - [date] - Overdue (red)
- Discovery due - [date]
- Trial date - [date]

**Quick Actions Panel (Right Sidebar):**
Button list:
- Upload Document
- Log Activity
- Create Follow-up
- Update Status
- Add Note
- Send Client Update

**Reference:** Technical Requirements Doc - Section 1.3 "Case-Centric File Actions"

---

### ACT 3: Prescription Monitoring - Multi-Level Alerts (5 minutes)

**Must Have:**

#### Dedicated Prescription Monitor Page
**Header with Stats:**
```
PRESCRIPTION MONITORING OVERVIEW

Total Cases: 127
🔴 Critical (<30 days): 8 cases
🟠 Red (1-3 months): 15 cases
🟡 Orange (3-6 months): 23 cases
🟢 Yellow (6-12 months): 31 cases
⚪ Green (12+ months): 50 cases
```

**Filterable Case Table:**
Columns:
- Alert indicator (color dot)
- Case reference
- Client name
- Accident date
- Prescription date
- Days remaining (color-coded)
- Assigned attorney
- Last action date
- Actions (View Case button)

**Filters:**
- Alert level dropdown (All/Critical/Red/Orange/Yellow/Green)
- Attorney dropdown
- Days until prescription (<30, 30-90, 90-180, 180+)
- Office/branch

**Sort:** By days remaining (default), by attorney, by date, etc.

**Export button:** "Export to Excel" (simulated download)

---

#### Critical Case Detail - Prescription Audit Trail (DEMO HIGHLIGHT)

When viewing a CRITICAL case (e.g., Thabo Nkosi with 48 days remaining):

**Deadlines Tab shows detailed audit trail:**

```
PRESCRIPTION ALERT AUDIT TRAIL
Case: XYZ-2023-001 | Client: Thabo Nkosi
Alert Level: 🔴 CRITICAL (48 days remaining)
Prescription Date: January 15, 2026

═══════════════════════════════════════════

ALERT HISTORY (Chronological)

[Jan 14, 2026 8:00 AM] ✉️ DAILY EMAIL SENT
  To: garth@venters.co.za
  Subject: "[URGENT] Case XYZ-2023-001 prescribes in 48 days"
  Status: Delivered ✓
  
[Jan 14, 2026 8:00 AM] 📱 DAILY SMS SENT
  To: +27 82 XXX XXXX
  Message: "URGENT: Case XYZ-2023-001 prescribes in 48 days. Login to platform."
  Status: Delivered ✓
  
[Jan 14, 2026 8:00 AM] 📧 DIRECTOR ALERT SENT
  To: directors@venters.co.za
  Subject: "CRITICAL: Attorney Garth has case prescribing in 48 days"
  Status: Delivered ✓

[Jan 13, 2026 8:00 AM] ✉️ Daily email sent (delivered ✓)
[Jan 13, 2026 8:00 AM] 📱 Daily SMS sent (delivered ✓)
[Jan 13, 2026 8:00 AM] 📧 Director alert sent (delivered ✓)

[Jan 12, 2026 8:00 AM] ✉️ Daily email sent (delivered ✓)
[Jan 12, 2026 8:00 AM] 📱 Daily SMS sent (delivered ✓)

... [show 10-15 more entries going back in time]

[Dec 15, 2025 9:00 AM] ⚠️ ALERT LEVEL ESCALATED TO CRITICAL
  Previous: RED → Current: CRITICAL
  Trigger: Less than 90 days remaining
  Actions: Daily emails, daily SMS, daily director alerts activated

[Dec 1, 2025 9:00 AM] ⚠️ ALERT LEVEL ESCALATED TO RED
  Previous: ORANGE → Current: RED  
  Trigger: Less than 120 days remaining
  Actions: Weekly emails + SMS to attorney, weekly director alerts activated

[Nov 15, 2025 9:00 AM] 📧 First email alert sent
  Alert level: ORANGE (6 months remaining)
  
═══════════════════════════════════════════

ATTORNEY ACTIONS

[Jan 5, 2026 2:30 PM] ✓ Garth marked as "Reviewed"
  Note: "Summons being drafted by Linda. Expert reports complete."
  
[Dec 20, 2025 10:15 AM] ✓ Garth marked as "Reviewed"  
  Note: "Awaiting final orthopedic report. Follow-up sent to Dr. Malan."
  
[Nov 18, 2025 3:45 PM] ✓ Garth marked as "Reviewed"
  Note: "Case on track. Medical reports in progress."
```

**Action Buttons (prominent):**
- 🟢 **"Mark Summons Issued"** (large green button)
- ⏸️ "Snooze Alerts" (7/14/30 days) with reason dropdown
- 📝 "Add Note/Update"
- 🔔 "Test Send Alert" (for demo purposes)

**When "Mark Summons Issued" clicked:**
- Confirmation modal: "Confirm summons has been issued and filed?"
- On confirm:
  - Prescription alerts STOP immediately
  - Case badge changes to green "Summons Issued ✓"
  - Activity logged: "Summons issued - prescription monitoring stopped"
  - Success toast: "Prescription alerts stopped. Case monitoring updated."

**Reference:** Technical Requirements Doc - Section 3 "Prescription & Deadline Intelligence"

---

#### Director Prescription Dashboard

**Charts & Analytics:**

**1. Alert Level Distribution (Pie Chart):**
```
Total Cases: 127
- Critical (8): 6%
- Red (15): 12%
- Orange (23): 18%
- Yellow (31): 24%  
- Green (50): 40%
```

**2. Cases by Attorney (Horizontal Bar Chart):**
Each attorney has stacked bar showing alert level breakdown:
```
Garth Venters    [██ critical][███ red][█████ orange][██████ yellow][████████ green] (32 total)
Linda Matthews   [█ critical][████ red][███ orange][█████ yellow][███████ green] (28 total)
Armand Venter    [███ critical][█████ red][████ orange][██████ yellow][█████████ green] (41 total)
```

**3. Prescription Trend Chart (Line Graph):**
Shows number of cases in each alert category over past 6 months

**4. Near Misses Table:**
"Cases where summons issued <30 days before prescription (last 6 months)"
```
Case Ref | Client | Prescription Date | Summons Issued | Days Before | Attorney
XYZ-2025-078 | Botha | Dec 12, 2025 | Dec 5, 2025 | 7 days | Garth ⚠️
XYZ-2025-034 | Naidoo | Nov 3, 2025 | Oct 18, 2025 | 16 days | Linda ⚠️
...
```

**5. Key Metrics:**
```
Average Margin of Safety: 147 days (time between summons issue and prescription)
Near Misses (last 6 months): 3 cases
Missed Prescriptions: 0 ✓ (this is the goal!)
```

---

### ACT 4: RAF & Court Follow-Ups - Assistive Automation (8 minutes)

**Must Have:**

#### Part A: Create Follow-Up Action

**From any case detail view:**
"Create Follow-Up" button in Quick Actions panel

**Follow-Up Form:**
- Action type (dropdown with pre-configured options):
  - Plea Filing Reminder
  - Discovery Affidavit Request  
  - Expert Report Request
  - Settlement Offer Response
  - Undertaking Follow-Up
  - General Document Request
- Responsible party (dropdown): RAF, Court, Expert, Other
- Contact email address(es)
- Due date (date picker)
- Priority level (dropdown): Normal, High, Urgent
- Custom notes (textarea)

**On Create:**
Show configured schedule based on action type:

Example for "Plea Filing Reminder":
```
✓ AUTOMATED FOLLOW-UP SCHEDULE CONFIGURED

Timeline:
→ Day 15: Friendly reminder (5 days before due date)
→ Day 20: Plea now due reminder  
→ Day 22: You are in default notice
→ Day 25: Notice of bar warning
→ Day 27+: Every 2 days until marked complete

⚠️ IMPORTANT: All emails will be DRAFTED for your review.
No emails send automatically without attorney approval.

[Confirm] [Edit Schedule] [Cancel]
```

Action is created and appears in:
- Case timeline
- Pending Actions widget on dashboard
- Follow-Ups dashboard

---

#### Part B: Follow-Ups Dashboard - Draft Email Queue

**Main Follow-Ups Page:**

**Tab 1: Draft Emails Ready (DEFAULT VIEW)**

Show queue of draft emails waiting for attorney review:

```
📧 DRAFT EMAILS AWAITING APPROVAL (3)

════════════════════════════════════════════

[Draft Email Card 1]
┌─────────────────────────────────────────┐
│ PLEA FILING - Day 22 Reminder (Overdue) │
├─────────────────────────────────────────┤
│ Case: XYZ-2023-045 (Sipho Dlamini)     │
│ To: raf-attorney@raf.co.za              │
│ Scheduled: Today 9:00 AM                │
│                                          │
│ Subject: RE: Case XYZ-2023-045 - Plea   │
│ Filing Overdue                           │
│                                          │
│ Preview:                                 │
│ "Dear Sir/Madam, We write further to    │
│ our correspondence of 15 January 2026   │
│ regarding the above matter. We note     │
│ that the plea was due on..."            │
│                                          │
│ [View Full Email] [Edit] [Approve & Send]│
│ [Skip This Follow-up] [Pause Sequence]  │
└─────────────────────────────────────────┘

[Draft Email Card 2]
┌─────────────────────────────────────────┐
│ EXPERT REPORT - Day 14 Follow-up        │
├─────────────────────────────────────────┤
│ Case: XYZ-2024-089 (Zanele Khumalo)    │
│ To: dr.malan@orthopedics.co.za         │
│ Scheduled: Today 2:00 PM                │
│                                          │
│ Subject: RE: Expert Report Request -    │
│ Case XYZ-2024-089                        │
│                                          │
│ Preview:                                 │
│ "Dear Dr. Malan, Further to our request │
│ of 27 December 2025, we would be        │
│ grateful if you could provide an update │
│ on the expert report for..."            │
│                                          │
│ [View Full Email] [Edit] [Approve & Send]│
│ [Skip This Follow-up] [Pause Sequence]  │
└─────────────────────────────────────────┘

[Draft Email Card 3]
[Similar format]

════════════════════════════════════════════

[Batch Actions: Review Selected (3) | Approve All | Export List]
```

**Click "View Full Email":**
Opens modal/page showing complete draft email:

```
══════════════════════════════════════════════════════════════
DRAFT EMAIL FOR REVIEW

From: garth@venters.co.za (Garth Venters - Venters Incorporated)
To: raf-attorney@raf.co.za
CC: (optional)
Subject: RE: Case XYZ-2023-045 - Plea Filing Overdue

══════════════════════════════════════════════════════════════

Dear Sir/Madam,

We write further to our correspondence of 15 January 2026 regarding 
the above matter.

Case Reference: XYZ-2023-045
Client: Sipho Dlamini  
Our Ref: Attorney Garth Venters
Matter: Road Accident Fund Claim - Plea Filing

We note that the plea was due on 20 January 2026, and as of today 
(22 January 2026), we have not received same.

As per the High Court Rules, you are now in default. Should we not 
receive the plea within the next 3 days, we will proceed with filing 
a notice of bar.

Kindly attend to this matter urgently and confirm receipt.

Yours faithfully,

Garth Venters
Director | Venters Incorporated
Tel: +27 21 XXX XXXX | Email: garth@venters.co.za

══════════════════════════════════════════════════════════════

[Edit Email] [Approve & Send Now] [Schedule Send] [Cancel]
```

**Click "Approve & Send":**
1. Show sending animation (1-2 seconds)
   - "Sending via Gmail API..."
   - "Saving to correspondence..."
   - "Updating case timeline..."
2. Success toast: "✓ Email sent successfully and logged to case XYZ-2023-045"
3. Email removed from draft queue
4. Email appears in:
   - Case correspondence tab
   - "Sent Follow-ups" tab
5. Next follow-up in sequence auto-schedules

**Batch Approval:**
- Checkbox on each draft card
- "Approve Selected (3)" button
- Review all → Confirm → All send in sequence

---

#### Part C: Correspondence Tracking Dashboard

**Tab 2: Pending Responses**

```
⏳ AWAITING RESPONSES (47 MATTERS)

Filter: [All] [RAF] [Court] [Experts] [Other]
Sort: [Urgency ▼] [Days Waiting] [Attorney] [Case Ref]

════════════════════════════════════════════════════════════════════════

[Table with horizontal scrolling]

Status | Case Ref | Client | Action Type | Responsible | Last Contact | Days | Follow-ups | Attorney | View
🚨 | XYZ-2024-089 | Khumalo | Discovery | RAF | Dec 15, 2025 | 30 | 8 sent | Garth | [View →]
⚠️ | XYZ-2023-012 | Molefe | Plea Filing | RAF | Jan 10, 2026 | 4 | 3 sent | Linda | [View →]
⚠️ | XYZ-2023-078 | Naidoo | Expert Report | Dr. Singh | Jan 8, 2026 | 6 | 2 sent | Armand | [View →]
⏱️ | XYZ-2024-045 | Botha | Settlement | RAF | Dec 20, 2025 | 25 | 6 sent | Garth | [View →]
... (20+ rows)

Legend:
🚨 Escalated (no response after 10+ follow-ups or 30+ days)
⚠️ Overdue (past due date, no response)  
⏱️ Waiting (within normal timeframe)
✓ Complete (response received)

════════════════════════════════════════════════════════════════════════
```

**Click "View" on specific action:**
Opens full correspondence thread view:

```
═══════════════════════════════════════════════════════════════
CORRESPONDENCE THREAD
Case: XYZ-2024-089 (Zanele Khumalo)
Action: Discovery Affidavit Request to RAF
Status: 🚨 ESCALATED (30 days, 8 follow-ups, no response)

═══════════════════════════════════════════════════════════════

[Timeline view of all correspondence]

📤 [Dec 15, 2025 9:03 AM] INITIAL REQUEST SENT
To: raf-attorney@raf.co.za
Subject: Discovery Affidavit Request - Case XYZ-2024-089
Status: Delivered ✓
[View email content ▼]

📤 [Dec 22, 2025 9:15 AM] FOLLOW-UP 1 SENT  
Subject: RE: Discovery Affidavit Request - Case XYZ-2024-089
Status: Delivered ✓
[View email content ▼]

📤 [Dec 29, 2025 9:30 AM] FOLLOW-UP 2 SENT
Subject: RE: Discovery Affidavit Request - Urgent
Status: Delivered ✓  
[View email content ▼]

📤 [Jan 5, 2026 9:45 AM] FOLLOW-UP 3 SENT
Subject: RE: Discovery Affidavit - Overdue
Status: Delivered ✓
[View email content ▼]

... [show all 8 sent emails]

❌ NO RESPONSE RECEIVED

═══════════════════════════════════════════════════════════════

[Actions Panel]
📧 Send Manual Follow-up Now
📋 Mark as Complete (response received offline)
⏸️ Pause Automation Temporarily  
🚨 Escalate to Director
📞 Log Phone Call/Meeting
❌ Cancel/Delete Action

[Back to Pending Responses]
```

**Reference:** Technical Requirements Doc - Section 2 "RAF & Court Chasing"

---

#### Part D: Email Template System (Admin Config)

**Settings/Admin Section:**
"Follow-Up Templates" page

**Template Library:**
```
📝 EMAIL TEMPLATE LIBRARY

[+ Create New Template] [Import Template]

════════════════════════════════════════════

[Template Card 1]
┌─────────────────────────────────────────┐
│ PLEA FILING REMINDER - Day 15           │
├─────────────────────────────────────────┤
│ Category: RAF Correspondence            │
│ Language: English                        │
│ Last Modified: Jan 10, 2026              │
│                                          │
│ Subject: RE: {case_reference} - Plea    │
│ Filing Due                               │
│                                          │
│ Preview: "Dear Sir/Madam, This serves   │
│ as a reminder that the plea for the     │
│ above matter is due on {due_date}..."   │
│                                          │
│ [Edit] [Preview] [Duplicate] [Delete]   │
└─────────────────────────────────────────┘

[Template Card 2 - similar format]
[Template Card 3 - similar format]
...
```

**Edit Template:**
Rich text editor showing:
- Subject line with merge field buttons
- Email body editor with formatting toolbar
- Merge field picker: {attorney_name}, {case_reference}, {client_name}, {due_date}, {days_overdue}, etc.
- Preview with sample data
- Signature template
- Save/Cancel buttons

---

### ACT 5: Director View - Firm-Wide Oversight (3 minutes)

**Must Have:**

#### User Role Switching (for demo)
**In header/nav:**
User dropdown showing:
- Currently logged in as: "Garth Venters (Attorney)"
- Switch to: "Director View" ← Click this

**When switched to Director View:**
Dashboard changes significantly with enhanced firm-wide visibility

---

#### Director Dashboard (Enhanced Widgets)

**Layout:** More widgets, more data, more analytics than attorney view

**Widget 1: Firm Case Pipeline**
```
📊 ACTIVE CASES BY STAGE (127 Total)

[Horizontal stacked bar chart]
Investigation (43) █████████
Submission (31)    ███████
Litigation (38)    █████████
Settlement (15)    ████

[Drill-down buttons]
[View All Investigation Cases →]
[View All Litigation Cases →]
```

**Widget 2: Attorney Performance Summary**
```
👥 ATTORNEY OVERVIEW

[Table]
Attorney | Active Cases | Critical/Red | Activity (7d) | Avg Settlement Time
Garth    | 32          | 2/3          | 87           | 14 months
Linda    | 28          | 1/4          | 72           | 16 months  
Armand   | 41          | 3/5          | 95           | 13 months
Emil     | 26          | 0/2          | 58           | 15 months

[View Detailed Performance Report →]
```

**Widget 3: Financial Overview (Simulated - PHASE 4 PREVIEW)**
```
💰 PORTFOLIO VALUE (Phase 4 Feature Preview)

Active Case Value: R 12,450,000
Settlement Pipeline: R 4,200,000 (expected next 6 months)
Cases by Value:
  R1M+: 8 cases
  R500K-R1M: 23 cases  
  R100K-R500K: 58 cases
  <R100K: 38 cases

[View Financial Dashboard →]

⚠️ Note: Financial analytics are Phase 4 functionality (preview with simulated data)
```

**Widget 4: Risk Exposure Dashboard**
```
⚠️ FIRM RISK PROFILE

Prescription Risk:
  🔴 Critical: 8 cases
  🟠 High: 15 cases
  🟡 Medium: 23 cases
  ✓ Low: 81 cases

Inactive Cases:
  30+ days no activity: 12 cases 🚨
  60+ days no activity: 3 cases 🚨🚨

Merit Concerns:
  Flagged for director review: 5 cases

[View Risk Dashboard →]
```

**Widget 5: Firm Activity Heatmap**
```
📈 ACTIVITY - LAST 30 DAYS

[Line chart showing daily activity]
Total Activities: 1,247
Daily Average: 41.6
Peak Day: Jan 8 (73 activities)

Activity Breakdown:
  Email Correspondence: 524 (42%)
  Documents: 387 (31%)
  Status Updates: 198 (16%)
  Follow-ups: 138 (11%)

[Most Active Cases →] [Inactive Cases →]
```

---

#### Enhanced Prescription Dashboard (Director View)

Same as shown in Act 3, but with additional director-specific features:

**Additional Metrics:**
```
📊 ATTORNEY ACCOUNTABILITY

[Table showing prescription performance per attorney]
Attorney | Cases | Critical/Red | Avg Response Time | Near Misses (6mo) | Actions This Week
Garth    | 32    | 2/3          | 2.3 days         | 1                 | 18 reviewed
Linda    | 28    | 1/4          | 1.8 days         | 0                 | 22 reviewed
Armand   | 41    | 3/5          | 3.1 days         | 2                 | 15 reviewed

⚠️ Concern: Armand has slowest response time and most near misses
```

**Intervention Options:**
- Email attorney directly
- Reassign cases
- Schedule review meeting
- View detailed attorney case list

---

#### Firm-Wide Activity Dashboard

```
📊 FIRM ACTIVITY ANALYTICS

═══════════════════════════════════════════════════════════════

TIME PERIOD: [Last 7 Days ▼] [This Month] [Last Quarter] [Custom]

ACTIVITY SUMMARY:
Total Activities: 342
Emails Sent: 156
Documents Uploaded: 87
Status Updates: 43
Follow-ups Created: 32
Court Filings: 14
Client Calls: 10

═══════════════════════════════════════════════════════════════

MOST ACTIVE CASES:

1. XYZ-2024-089 (Khumalo) - 23 activities
   Last: Email sent to RAF - 2 hours ago
   Attorney: Garth Venters

2. XYZ-2023-045 (Dlamini) - 18 activities  
   Last: Discovery document uploaded - 4 hours ago
   Attorney: Linda Matthews

3. XYZ-2024-012 (Botha) - 15 activities
   Last: Status changed to Settlement - 1 day ago
   Attorney: Armand Venter
   
... (top 10)

═══════════════════════════════════════════════════════════════

INACTIVE CASES (URGENT ATTENTION):

🚨 XYZ-2022-134 (Naidoo) - 45 days no activity
   Last: Document uploaded - Dec 1, 2025
   Attorney: Emil Petersen
   Status: Litigation
   [View Case] [Contact Attorney]

⚠️ XYZ-2023-078 (Van der Merwe) - 32 days no activity  
   Last: Email sent - Dec 13, 2025
   Attorney: Linda Matthews
   Status: Investigation
   [View Case] [Contact Attorney]

... (all cases with 30+ days inactivity)

═══════════════════════════════════════════════════════════════

ATTORNEY ACTIVITY COMPARISON:

[Bar chart showing activities per attorney this week]
Armand Venter:   ████████████████ (95)
Garth Venters:   ██████████████ (87)
Linda Matthews:  ████████████ (72)
Emil Petersen:   ██████████ (58)
```

---

#### Reports & Export (Director View)

**Reports Page with options:**
- Weekly Performance Report (PDF)
- Monthly Case Summary (Excel)
- Prescription Risk Report (PDF)
- Financial Overview (Excel)
- Attorney Performance Comparison (PDF)
- Custom Report Builder

**Export Options:**
- Date range selector
- Attorney filter
- Case stage filter
- Alert level filter
- Format: Excel, CSV, PDF

---

## DUMMY DATA REQUIREMENTS

### CRITICAL: Realistic South African Context

**Client Names (use variety):**
- Thabo Nkosi, Sipho Dlamini, Zanele Khumalo, Nomsa Mkhize, Bongani Zulu
- Mary Johnson, Linda van der Merwe, Pieter Botha, Johan Kruger
- Fatima Patel, Ravi Naidoo, Ahmed Khan
- Mix of demographics reflecting SA diversity

**Attorneys:**
- Garth Venters (Director)
- Linda Matthews
- Armand Venter  
- Emil Petersen
- Nate Williams

**Offices:**
- Cape Town (primary)
- Bloemfontein
- Pietermaritzburg

**Case References:**
Format: XYZ-YYYY-XXX
- XYZ-2023-001 through XYZ-2026-050
- Mix of years (2021-2026)

**Create 30+ Cases with:**
- Varied accident dates (spread 2021-2024)
- Varied stages (Investigation: 30%, Submission: 25%, Litigation: 30%, Settlement: 15%)
- Varied prescription statuses reflecting alert level distribution
- Realistic activity histories (10-25 activities per case)
- Realistic document lists (5-20 documents per case with proper categories)
- Some cases with follow-up actions (10-15 cases with active follow-ups)

**Critical Cases for Demo:**
1. **Thabo Nkosi** - XYZ-2023-001
   - Accident: Jan 15, 2023
   - Prescription: Jan 15, 2026 (48 days away)
   - Status: CRITICAL
   - Rich audit trail with 30+ alert entries
   - Multiple attorney review notes
   - Demo: "Mark Summons Issued" action

2. **Sipho Dlamini** - XYZ-2023-045
   - Active follow-up: Plea filing overdue
   - Draft email ready in queue
   - Demo: Approve and send email

3. **Zanele Khumalo** - XYZ-2024-089
   - Multiple documents
   - Active follow-up: Discovery request (8 sent, no response)
   - Demo: Document upload simulation

**Activities:** Each case should have realistic timeline:
- Document uploads with specific filenames
- Email correspondence (sent/received)
- Status changes with dates
- Notes from attorneys
- Follow-up actions created
- Timestamps spread realistically over time (not all on same day)

**Documents:** Realistic filenames:
- police_docket_cas_XXX.pdf
- hospital_report_groote_schuur.pdf
- medical_records_tygerberg.pdf
- expert_report_orthopedic_dr_malan.pdf
- summons_XYZ-2024-XXX.pdf
- discovery_affidavit_20240115.pdf
- etc.

---

## TECHNICAL ALIGNMENT

**Reference the attached technical requirements documents for:**
- Exact field names and data structures (Section 5 "Structured Case & Evidence Registry")
- Security requirements (Section 10 "Security & Compliance")
- Color-coding standards
- Alert level thresholds and definitions
- Follow-up schedule configurations
- Document categories and statuses
- User roles and permissions

**Do NOT build:**
- Real NextCloud integration (simulate)
- Real Gmail integration (simulate)
- Real SMS sending (simulate)
- Backend/database (localStorage is fine)
- Authentication (fake it)

---

## VISUAL DESIGN REQUIREMENTS

**Professional Law Firm Aesthetic:**
- Primary: Deep blue (#1e3a8a or similar professional blue)
- Secondary: Neutral grays
- Accent colors for status:
  - Success/Safe: Green (#10b981)
  - Warning: Yellow/Amber (#f59e0b)
  - Danger/Urgent: Red (#ef4444)
  - Info: Blue (#3b82f6)

**Typography:**
- Clean, professional fonts (Inter, Roboto, or similar)
- Clear hierarchy (large case refs, smaller metadata)
- Readable font sizes (not too small)

**Spacing:**
- Generous whitespace
- Clear visual separation between sections
- Not cramped or cluttered

**Components:**
- Rounded corners (subtle, not too round)
- Subtle shadows for elevation
- Clean borders
- Professional button styles
- Smooth transitions (200-300ms)

**Responsive:**
- Desktop-optimized (1920x1080 primary)
- Tablet-friendly (1024x768 secondary)
- Mobile not critical but nice to have

---

## PHASE 1 vs FUTURE PHASES - IMPORTANT NOTES

### ✅ Phase 1 Features (Build These):
All features in Acts 1-4 are Phase 1 requirements from technical docs:
- Dashboard and visibility
- Digital intake
- Case detail and documents
- Prescription monitoring with alerts
- RAF follow-ups (human approval required)
- Work activity capture
- Director views

### 🔮 Phase 2-4 Features (Preview/Simulated Only):

**If Including These, Label Clearly as "Phase X Preview":**

1. **Voice Note Transcription** (Phase 2)
   - If included in manual activity logging, label: "(Phase 2 preview)"
   - Make optional/low-priority

2. **Financial Overview Widget** (Phase 4)
   - Show simulated data with label: "Financial Analytics - Phase 4 Preview"
   - Don't present as current functionality

3. **Settlement Value Estimates** (Phase 3)
   - If showing case values, add: "(Phase 3 Settlement Estimation Preview)"

**Recommendation:** Either exclude Phase 2-4 features entirely from Phase 1 demo, OR include with very clear labeling so Garth understands what's coming vs what's built.

---

## SUCCESS CRITERIA

**Demo-Ready means:**
1. ✅ All 5 acts can be demonstrated smoothly
2. ✅ No console errors
3. ✅ Professional visual polish
4. ✅ Realistic dummy data that tells a story
5. ✅ Smooth animations/transitions
6. ✅ Interactive elements work as expected
7. ✅ Performance feels snappy (<2sec page loads)
8. ✅ Client will believe this is production-ready
9. ✅ Clear distinction between Phase 1 features and future phase previews

---

## DELIVERABLES

Please provide:
1. **Assessment report:** What exists vs what's missing
2. **Implementation plan:** What you'll build and in what order
3. **Completed features:** All Act 1-5 requirements working
4. **Demo data:** Pre-loaded and realistic
5. **Demo guide:** Quick reference for which cases/features to show in each act
6. **README updates:** Any changes to run/demo the platform
7. **Phase labeling:** Clear indicators on any Phase 2-4 preview features

---

## NEXT STEPS

**Phase 1 (Start Here):**
Please first review the existing codebase and provide:
1. Inventory of what's built
2. Assessment of what's missing for Acts 1-5
3. Identification of any Phase 2-4 features already built
4. Proposed implementation approach
5. Time estimate

Then we'll proceed with building the missing features.

**Questions before starting?** Ask me anything about the requirements, demo flow, or technical approach.

Ready when you are.
