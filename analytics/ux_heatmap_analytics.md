# r-one — UI/UX Tap Heatmap Analytics

Page → Section → Element breakdown of **where field technicians tap** and what each hotspot means for the design.

> **Note:** No real usage data exists yet. "Expected heat" is a **hypothesis** based on the current layout. Replace it with real heatmap results after 2–4 weeks of field use.

### Legend

| Symbol | Meaning |
|---|---|
| 🔴 Hot | Most tapped: the main reason for the screen |
| 🟠 Warm | Often tapped: a supporting action |
| 🟡 Cool | Sometimes tapped: a secondary feature |
| ⚪ Cold | Almost never tapped: not needed, or not found |
| ❌ Dead tap | Taps on something that does nothing yet |
| 😡 Rage tap | 3+ fast taps: feels broken, slow or too small |
| Thumb zone | **Easy** = bottom half · **OK** = middle · **Hard** = top corners |

---

## App overview

| Page | Purpose | Expected heat | Main hotspot |
|---|---|---|---|
| 1. Login | Sign in | 🟡 | Login button |
| 2. Map (home) | See today's sites | 🔴 | Station cards |
| 3. Work board | Find and open tasks | 🔴 | Task cards |
| 4. Task details | Do the checklist | 🔴 | Checklist items + Complete Task |
| 5. Scan (r-vision) | Identify a charger | 🔴 | QR scan / CPID field |
| 6. Create task | Add a new task | 🟡 | Save |
| 7. Profile | Settings | 🟡 | Theme / Log out |
| 8. Search | Search stations / tasks | ⚪ ❌ | Empty screen |
| — Bottom navigation | Move between pages | 🔴 | Work + QR |

---

## 1. Login

| Section | Element | Thumb zone | Expected heat | What it tells us | Watch out for |
|---|---|---|---|---|---|
| **Header** | Logo | Hard | ⚪ | Branding only | Taps → people expect a link to a website or help |
| **Form** | └ Email ID field | OK | 🔴 | Every login starts here | Repeated taps → keyboard is slow to open or field is too small |
| | └ Password field | OK | 🔴 | Every login | Taps around it → people look for a "show password" eye icon |
| **Actions** | └ Login button | Easy | 🔴 | Main action | 😡 Rage taps → no loading state after the tap |

---

## 2. Map (home)

| Section | Element | Thumb zone | Expected heat | What it tells us | Watch out for |
|---|---|---|---|---|---|
| **Top header** | Greeting "Hey Timothy" | Hard | ⚪ | Not a button | ❌ Taps → people expect a profile or day summary |
| | └ Subtitle "Your work for the day" | Hard | ⚪ | Not a button | ❌ Taps → people expect to see the task list |
| | └ **Away / Working toggle** | Hard | 🟠 | Daily check-in | 😡 Too small for gloves, in a hard-to-reach corner |
| **Map area** | Map (pan / zoom) | OK | 🟠 | People explore the area | Lots of zooming → the starting zoom level is wrong |
| | └ Station pins | OK | 🟠 | Picking a site by location | ❌ A pin only highlights, it doesn't open the work |
| | └ Pin count badge | OK | 🟡 | Number of jobs at a site | Taps here → people expect the job list |
| **Floating button** | Recenter (◎) | Easy | 🟡 | Getting back to "where am I" | ❌ 😡 It doesn't move the map yet |
| **Bottom carousel** | **Station cards** | Easy | 🔴 | Quickest way to today's work | Only the 1st card is hot → people don't know it scrolls |
| | └ Station name | Easy | 🔴 | Identifying the site | — |
| | └ Work type badge (Installation / Maintenance) | Easy | 🟡 | Job type | Taps → people expect a filter by type |
| | └ Swipe left / right | Easy | 🟠 | Browsing sites | Very little swiping → show part of the next card |

**Key question:** Do people start from the **Map** or jump straight to the **Work** tab?

---

## 3. Work board

| Section | Element | Thumb zone | Expected heat | What it tells us | Watch out for |
|---|---|---|---|---|---|
| **View switch** | Kanban / List | Hard | 🟡 | Layout preference | Kanban cold on phones → remove it |
| **Filters** | Filter dropdown | Hard | 🟡 | Finding urgent work | Opened but closed without a pick → options don't match needs |
| | └ All / High Priority / Medium / Low / Recent | Hard | 🟡 | Which filter matters | Only "High Priority" used → make it a one-tap chip |
| | └ **Station View** switch | Hard | 🟡 | Grouping by site | Cold → unclear label; try "Group by station" |
| | └ Selected station chip (✕) | OK | 🟡 | Clearing the station filter | Taps on the name, not the ✕ → make the whole chip clear it |
| **Status tabs** | To-Do | OK | 🔴 | New work | — |
| | └ Working | OK | 🔴 | Jobs in progress | — |
| | └ Approvals | OK | 🟡 | Waiting for review | Cold for field users → hide it from them |
| | └ Completed | OK | 🟡 | Done jobs | — |
| **Task card** | **Card body** | Easy | 🔴 | Opening a job | Taps only on the title → people don't know the whole card is tappable |
| | └ Title | Easy | 🔴 | Job name | — |
| | └ CPID / station | Easy | 🟡 | Job location | Taps → people expect it to open the map |
| | └ Assignee avatars | Easy | ⚪ | Team on the job | ❌ Taps → people want to see the team |
| | └ ✓ Accept | Easy | 🟠 | Accepting work | Small and next to ↪ → watch for wrong taps |
| | └ ↪ Forward | Easy | 🟡 | Passing work on | Tapped then Back → it was a mistaken tap |

**Key question:** How many taps from opening the app to the first task? **Target: 2 or fewer.**

---

## 4. Task details

| Section | Element | Thumb zone | Expected heat | What it tells us | Watch out for |
|---|---|---|---|---|---|
| **Header** | ← Back | Hard | 🟠 | Leaving the task | Very hot → people open the wrong task often |
| | └ Station title | Hard | ⚪ | Context | ❌ Taps → people expect station details or directions |
| | └ Action ▾ menu | Hard | 🟡 | More actions | Same actions as the bottom button → may stay cold |
| | │ └ Submit for review | Hard | 🟡 | Sending for approval | — |
| | │ └ Forward | Hard | 🟡 | Passing work on | — |
| | └ Share icon | Hard | ⚪ | Sharing the job | ❌ Does nothing yet → remove if it stays cold |
| | └ Team avatars | Hard | ⚪ | Who's assigned | ❌ Taps → people want contact details |
| **Tabs** | Worklist | OK | 🔴 | The checklist | — |
| | └ Activities | OK | 🟠 | History and comments | Switching tabs changes the bottom button text → confusing |
| **Worklist: checklist** | Item circle / row | OK–Easy | 🔴 | Ticking steps | Taps on the label don't tick it → make the whole row tappable |
| | └ Check network connectivity (tick only) | OK | 🔴 | Simple check | — |
| | └ Intake Temperature (number) | OK | 🔴 | Reading entry | Repeated taps → the number keyboard is slow |
| | └ Technician Name (text) | OK | 🟠 | Typing | Should be pre-filled → remove the typing |
| | └ Reason for Visit (dropdown) | OK | 🟠 | Picking a reason | Opened and closed → options are missing |
| | └ Safety Checks (multi-select) | OK | 🔴 | Required safety items | Only 1 option ticked → people miss that it's multi-select |
| | └ Charger Condition (Good / Damaged / Needs Cleaning) | OK | 🔴 | Condition report | — |
| | └ 3-Phase Voltage (R / Y / B) | OK | 🟠 | Three readings | Big drop-off here → it's the hardest step |
| | └ Installation Date | OK | 🟡 | Date entry | Typed by hand → add a date picker |
| | └ **Capture Site Photos** | Easy | 🔴 | Required evidence | ❌ 😡 Doesn't open the camera yet |
| **Activities** | All / Comments / Timeline filters | OK | 🟡 | Finding history | — |
| | └ Activity cards | OK | ⚪ | Reading only | Taps → people expect to reply |
| | └ Completion comments box | Easy | 🟡 | Final notes | — |
| **Footer** | **Complete Task / Submit for review** | Easy | 🔴 | Finishing the job | Tapped with half the checklist empty → show "3 items left" |

**Key question:** Which checklist step do people **stop** at?

---

## 5. Scan (r-vision)

| Section | Element | Thumb zone | Expected heat | What it tells us | Watch out for |
|---|---|---|---|---|---|
| **Top card** | "Scan QR Code" title | Hard | ⚪ | Instruction | — |
| | └ **Enter CPID field** | Hard | 🟠 | Fallback when QR fails | Hotter than expected → QR stickers are damaged or dirty |
| | └ 🔍 Search button | Hard | 🟠 | Submitting the CPID | — |
| **Camera area** | Scan frame | OK | ⚪ | Camera does the work | Taps → people expect tap to focus |
| | └ "Invalid QR code" message | OK | ⚪ | Error | Shown often → stickers or lighting problem |
| **Controls** | ⚡ Flash | Easy | 🟡 | Dark sites / cabinets | Hot at night → turn on automatically in low light |
| | └ ℹ Help | Easy | ⚪ | First-time users | ❌ Does nothing yet |
| **Permission screen** | Grant Permission | OK | 🟠 | One-time step | Many visits → people denied it and are stuck |
| **Bottom bar** | Map / Work / QR / Profile | Easy | 🟠 | Leaving the scanner | — |
| | └ Search | Easy | ⚪ | — | ❌ Does nothing |

**Key question:** What share of chargers are identified by **QR** vs. **typing the CPID**?

---

## 6. Create task

| Section | Element | Thumb zone | Expected heat | What it tells us | Watch out for |
|---|---|---|---|---|---|
| **Header** | ✕ Close | Hard | 🟡 | Cancelling | Hot → people open this screen by mistake |
| | └ ✓ Save | Hard | 🟠 | Saving | Hard to reach → people look for a Save button at the bottom |
| **Form** | Task fields | OK | 🟠 | Entering details | — |
| | └ Priority: Low / Medium / High | OK | 🟡 | Urgency | Almost always "Low" (default) → people skip it |

---

## 7. Profile

| Section | Element | Thumb zone | Expected heat | What it tells us | Watch out for |
|---|---|---|---|---|---|
| **User info** | Name / avatar | Hard | ⚪ | Identity | ❌ Taps → people want to edit their profile |
| **Appearance** | Light / Dark / System | OK | 🟡 | Theme choice | Tapped once then cold → normal |
| **Account** | Log out | Easy | 🟡 | Ending the session | ❌ 😡 Doesn't log out yet |

---

## 8. Search

| Section | Element | Thumb zone | Expected heat | What it tells us | Watch out for |
|---|---|---|---|---|---|
| **Whole page** | Empty screen | — | ⚪ ❌ | Not built yet | Dead taps, then people leave → build it or hide the tab |

---

## Bottom navigation (all pages)

| Section | Element | Thumb zone | Expected heat | What it tells us | Watch out for |
|---|---|---|---|---|---|
| **Tab bar** | Map | Easy | 🟠 | Home | — |
| | └ **Work** | Easy | 🔴 | Busiest tab | Hotter than Map → make Work the home screen |
| | └ **QR (r-vision)** | Easy | 🔴 | Used at every site | Correct centre placement |
| | └ Search | Easy | ⚪ ❌ | Empty page | Hide until built |
| | └ Profile | Easy | 🟡 | Rare visits | — |

---

## Fix before measuring (known dead taps)

| Page | Element | Problem |
|---|---|---|
| Map | Recenter (◎) | Doesn't move the map |
| Map | Station pins | Only highlight, don't open the work |
| Task details | Capture Site Photos | Doesn't open the camera |
| Task details | Share icon | Does nothing |
| Scan | Help | Does nothing |
| Scan | Bottom bar Search | Does nothing |
| Profile | Log out | Doesn't log out |
| Search | Whole page | Empty screen |

If these aren't fixed first, the heatmap will show broken features instead of real user behaviour.

---

## Key UX questions

| # | Question | Page | Good result |
|---|---|---|---|
| 1 | Do people start from the Map or jump to Work? | Map / Bottom nav | A clear winner → make it the home screen |
| 2 | Taps from opening the app to the first task? | Map → Work | 2 or fewer |
| 3 | Which checklist step do people stop at? | Task details | No sharp drop-off |
| 4 | QR scan vs. typing the CPID? | Scan | Most chargers identified by QR |
| 5 | Where are the dead taps? | All | Close to zero after the fixes |
| 6 | Do gloves cause missed taps? | Map toggle, Work ✓ / ↪ | No rage taps |
| 7 | Are Kanban, Approvals, Share and Station View used? | Work / Task details | Hide whatever stays cold |

---

## Getting real heatmaps

| Item | Detail |
|---|---|
| What Firebase gives you | Counts of **which buttons** are tapped (already added) |
| What it doesn't give you | Visual heatmaps, session replays, rage-tap detection |
| Tools for that (React Native) | UXCam, Smartlook, Contentsquare |
| Privacy | Mask text fields (CPID, readings, names); tell staff their app use is recorded |
| Weekly (first month) | Check dead and rage taps, then fix the worst one |
| Monthly | Compare heatmaps before and after each design change |
| Each release | New buttons should get warm; old ones shouldn't suddenly go cold |
