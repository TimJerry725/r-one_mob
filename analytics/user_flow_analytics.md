# r-one — User Flow & Wait Time Analytics

A simple guide to **how users move through the app**, **how long they wait**, and **where they drop off** on each page.

> **Note:** No real data yet. Targets and "watch out for" points are based on the current design. Fill in the **Actual** columns once the app is used in the field.

---

## 1. Functional Analytics

| # | Area | What we track | Why |
|---|---|---|---|
| 1 | **Custom Event Tracking** | `login`, `login_failure`, `work_status_toggled` (Away / Working = check-out / check-in), `task_accepted`, `checklist_item_completed`, `complete_task_clicked`, `submit_for_review_clicked`, `qr_scan_success`, `location_permission_denied`, `camera_permission_denied` | Shows whether the core field workflow works end to end |
| 2 | **Screen Tracking** | Map, Work, Task Details, Scan (r-vision), Create Task, Profile, Search | Finds unused or confusing screens |
| 3 | **User Properties** | `user_role` (Field Team / Central Team), `region`, `app_version`, `device_type` | Compares behaviour by role and finds problems in specific versions |
| 4 | **Engagement Metrics** | Session length, DAU, WAU, sessions per shift, tasks per day | Shows how the app is used during work shifts |
| 5 | **Funnel Tracking** | First login → first task opened → first checklist done → first task submitted | Shows where new users drop off |
| 6 | **Notification Analytics** | Notification received, opened, type (new task / review result), screen it opened, did it land on the right screen | Shows if notifications bring people to the right work |
| 7 | **Sharing Analytics** | Share tapped, what was shared (task / station), share method, share completed | Shows whether sharing is useful or can be removed |
| 8 | **Wait Time Tracking** | Loading time on each page (map, camera, login, submit) | Shows where users are left waiting |

---

## 2. Main User Flows

### Flow A — Daily job flow (most important)

```
Login → Map → Check in (Working) → Station card → Work board → Task card
      → Task Details → Checklist → Photos → Complete Task → Submit for review
```

| Step | Page | User action | Target time | Drop-off risk | Actual |
|---|---|---|---|---|---|
| 1 | Login | Enter email + password, tap Login | < 20 s | 🟠 Forgotten password, slow network | |
| 2 | Map | Wait for map to load | < 3 s | 🔴 "Initializing satellite link" screen, location permission | |
| 3 | Map | Tap Away → **Working** (check-in) | < 2 s | 🟡 Toggle is small and in the top corner | |
| 4 | Map | Tap a station card | < 5 s | 🟡 People may not know the cards scroll | |
| 5 | Work board | Find the task in To-Do | < 10 s | 🟠 Long lists, unclear filters | |
| 6 | Work board | Tap ✓ Accept | < 2 s | 🟡 ✓ and ↪ are close together | |
| 7 | Task Details | Open the task | < 2 s | — | |
| 8 | Task Details | Fill in the checklist | 5–15 min | 🔴 3-phase voltage and photo steps | |
| 9 | Task Details | Capture site photos | < 1 min | 🔴 Camera not connected yet | |
| 10 | Task Details | Tap Complete Task → Submit for review | < 5 s | 🟠 Two buttons with different names | |

**Goal:** Login to "Submit for review" with **no step losing more than 10% of users**.

---

### Flow B — Scan a charger

```
QR button → Camera permission → Scan QR  ─┬→ Charger found → Task Details
                                          └→ Scan fails → Type CPID → Search
```

| Step | Page | User action | Target time | Drop-off risk | Actual |
|---|---|---|---|---|---|
| 1 | Bottom nav | Tap the QR button | < 1 s | — | |
| 2 | Scan | Allow camera (first time only) | < 5 s | 🔴 People who deny it get stuck | |
| 3 | Scan | Wait for camera to open | < 2 s | 🟠 Black screen while loading | |
| 4 | Scan | Point at QR, scan succeeds | < 5 s | 🟠 Dark site, dirty sticker | |
| 4b | Scan | Scan fails → type CPID → 🔍 | < 20 s | 🟡 Typing with gloves | |
| 5 | Task Details | See the charger's task | < 2 s | 🟡 Not connected yet | |

**Goal:** 80%+ of chargers identified by **QR on the first try**.

---

### Flow C — First-time user (onboarding funnel)

| Step | Milestone | Event | Target conversion | Actual |
|---|---|---|---|---|
| 1 | App installed and opened | `first_open` | 100% | |
| 2 | Logged in | `login` | 95% | |
| 3 | Location allowed | `location_permission_granted` | 90% | |
| 4 | Checked in (Working) | `work_status_toggled` | 85% | |
| 5 | First task opened | `task_card_clicked` | 80% | |
| 6 | First checklist item done | `checklist_item_completed` | 75% | |
| 7 | First task submitted | `submit_for_review_clicked` | 65% | |

---

### Flow D — Notification to task

```
Notification received → Opened → App opens on the right task → Task started
```

| Step | What happens | Event | Target | Actual |
|---|---|---|---|---|
| 1 | Notification arrives | `notification_receive` | 100% | |
| 2 | User taps it | `notification_open` | 40%+ | |
| 3 | Lands on the correct screen | `notification_open` → `taskDetailScreen` | 95%+ of opens | |
| 4 | Starts the task | `checklist_item_completed` | 60%+ of opens | |
| — | Dismissed instead | `notification_dismiss` | < 50% | |

---

### Flow E — Sharing

| Step | What happens | Event | Actual |
|---|---|---|---|
| 1 | Share icon tapped on Task Details | `task_share_clicked` | |
| 2 | Share method chosen (WhatsApp, email, …) | `share_method_selected` | |
| 3 | Share completed | `share_completed` | |
| 4 | Share cancelled | `share_cancelled` | |

If fewer than 5% of task views lead to a share after a month, consider removing the button.

---

## 3. Wait Time Analytics (how long users wait)

| Page | Waiting moment | What the user sees | Target | 🟡 Slow | 🔴 Too slow | Actual |
|---|---|---|---|---|---|---|
| App start | Splash → first screen | Splash logo | < 2 s | 2–4 s | > 4 s | |
| Login | Tap Login → Map | Button (no spinner yet) | < 2 s | 2–5 s | > 5 s | |
| Map | Location + map load | "Initializing satellite link…" | < 3 s | 3–6 s | > 6 s | |
| Map | Station card tap → Work board | Screen change | < 1 s | 1–2 s | > 2 s | |
| Work board | Task list loads | List | < 1 s | 1–3 s | > 3 s | |
| Task Details | Task opens | Checklist | < 1 s | 1–2 s | > 2 s | |
| Task Details | Photo upload | (not built yet) | < 5 s | 5–10 s | > 10 s | |
| Task Details | Submit for review | (no confirmation yet) | < 3 s | 3–6 s | > 6 s | |
| Scan | Camera opens | Black screen | < 2 s | 2–4 s | > 4 s | |
| Scan | QR found → result | Code fills the field | < 1 s | 1–2 s | > 2 s | |

**Rules of thumb**
- Over **1 s** → show a loading indicator.
- Over **3 s** → show progress or a message ("Finding your location…").
- Over **10 s** → offer a way out (Retry / Continue offline).

---

## 4. Page-by-Page UX Flow

For each page: **how people arrive → what they do → how they leave**, and how long they should stay.

### Map

| Part | Detail |
|---|---|
| **Arrives from** | Login · Bottom nav · Scan bottom bar |
| **Main actions** | Check in (Working) → Browse stations → Tap a station card |
| **Leaves to** | Work board (station card) · QR scan · Profile |
| **Target time on page** | 10–30 s |
| **Good sign** | Most visits end in a station card tap |
| **Bad sign** | Long time on the page with lots of pan/zoom → can't find the station |
| **Wait points** | Location loading on open |

### Work board

| Part | Detail |
|---|---|
| **Arrives from** | Map station card · Bottom nav · Back from Task Details |
| **Main actions** | Pick a status tab → (Filter) → Tap a task card → ✓ Accept |
| **Leaves to** | Task Details · Create Task |
| **Target time on page** | 10–40 s |
| **Good sign** | Opening a task within 2–3 taps |
| **Bad sign** | Filters opened and changed many times → can't find the task |
| **Wait points** | List loading |

### Task Details

| Part | Detail |
|---|---|
| **Arrives from** | Work board · QR scan · Notification |
| **Main actions** | Worklist → Fill checklist → Photos → Complete Task / Submit for review |
| **Leaves to** | Back to Work board (after submit) |
| **Target time on page** | 5–15 min (real field work) |
| **Good sign** | All items completed, then Submit |
| **Bad sign** | Leaving with half the checklist done; switching Worklist ↔ Activities many times |
| **Wait points** | Photo upload · Submit |

**Checklist step timing**

| Step | Type | Target time | Actual | Drop-off |
|---|---|---|---|---|
| Check network connectivity | Tick | < 10 s | | |
| Intake Temperature | Number | < 30 s | | |
| Technician Name | Text | < 15 s | | |
| Reason for Visit | Dropdown | < 10 s | | |
| Safety Checks | Multi-select | < 20 s | | |
| Charger Condition | Single choice | < 10 s | | |
| 3-Phase Voltage (R / Y / B) | 3 numbers | < 1 min | | |
| Installation Date | Date | < 15 s | | |
| Capture Site Photos | Photos | < 1 min | | |

The step with the **longest time** or the **biggest drop-off** is the first one to redesign.

### Scan (r-vision)

| Part | Detail |
|---|---|
| **Arrives from** | QR button in the bottom nav |
| **Main actions** | Scan QR → or type CPID → Search |
| **Leaves to** | Task Details (when connected) · Map / Work via the bottom bar |
| **Target time on page** | < 15 s |
| **Good sign** | QR succeeds within 5 s |
| **Bad sign** | Many CPIDs typed → QR stickers or lighting problem |
| **Wait points** | Camera start · Permission |

### Login

| Part | Detail |
|---|---|
| **Arrives from** | App start · Log out |
| **Main actions** | Email → Password → Login |
| **Leaves to** | Map |
| **Target time on page** | < 20 s |
| **Bad sign** | Many failed logins → password or network problems |

### Create Task · Profile · Search

| Page | Main action | Target time | Bad sign |
|---|---|---|---|
| Create Task | Fill details → ✓ Save | < 1 min | Opened then closed without saving |
| Profile | Change theme / Log out | < 20 s | Log out tapped but nothing happens |
| Search | (not built) | — | Users open it and leave straight away |

---

## 5. Engagement Summary (fill in monthly)

| Metric | Field Team | Central Team | Target |
|---|---|---|---|
| Daily Active Users (DAU) | | | |
| Weekly Active Users (WAU) | | | |
| DAU / WAU (stickiness) | | | > 60% for field team |
| Average session length | | | 5–20 min |
| Sessions per shift | | | 3–8 |
| Tasks completed per user per day | | | |
| Average time per task | | | |
| Check-in → check-out time (Working → Away) | | | Matches the shift length |
| Most visited page | | | Work / Task Details |
| Least visited page | | | Candidate for removal |
