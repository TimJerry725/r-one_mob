# r-one — Analytics (Dev Handoff)

Only the analytics that matter. Tool: **Firebase Analytics** (already added in `src/analytics`).

## Color Code Reference

| Color | Priority | Meaning |
|---|---|---|
| 🔴 | **Must have** | Needed before release |
| 🟠 | **Should have** | Add in the next sprint |
| 🟢 | **Nice to have** | Add later |

| Status | Meaning |
|---|---|
| ✅ Done | Already in the code |
| ⬜ To do | Needs to be built |

---

## 1. Key Events

| Priority | Event | Page | Fires when | Status |
|---|---|---|---|---|
| 🔴 | `login` | Login | Login succeeds | ✅ |
| 🔴 | `login_failure` | Login | Login fails (send `error_reason`) | ⬜ needs real auth |
| 🔴 | `work_status_toggled` | Map | Away ↔ Working (check-out / check-in) | ✅ |
| 🔴 | `location_permission_denied` | Map | Location permission denied | ✅ |
| 🔴 | `task_card_clicked` | Work | Task opened | ✅ |
| 🔴 | `task_accepted` | Work | ✓ Accept tapped | ✅ |
| 🔴 | `checklist_item_completed` | Task Details | A checklist step is completed | ✅ |
| 🔴 | `submit_for_review_clicked` | Task Details | Task submitted for review | ✅ |
| 🔴 | `qr_scan_success` / `qr_scan_failure` | Scan | QR scanned / invalid | ✅ |
| 🔴 | `app_exception` | All | App crash / JS error | ✅ |
| 🟠 | `enter_cp_id` | Scan | CPID typed by hand | ✅ |
| 🟠 | `camera_permission_denied` | Scan | Camera permission denied | ✅ |
| 🟠 | `photo_uploaded` | Task Details | Site photo attached | ⬜ needs camera |
| 🟠 | `notification_open` | All | Push notification tapped | ⬜ needs push |
| 🟢 | `task_share_clicked` | Task Details | Share tapped | ✅ |

## 2. Screen Tracking

| Priority | What | Status |
|---|---|---|
| 🔴 | `screen_view` on every page (Map, Work, Task Details, Scan, Profile, Create Task) | ✅ |

## 3. User Properties

| Priority | Property | Values | Status |
|---|---|---|---|
| 🔴 | `user_role` | `field` / `central` | ⬜ call `setAnalyticsUser()` after login |
| 🟢 | `app_version` | Collected automatically | ✅ |

## 4. Main Funnel

Daily job flow. Check where users drop off.

| Step | Event | Priority |
|---|---|---|
| 1 | `login` | 🔴 |
| 2 | `work_status_toggled` (Working) | 🔴 |
| 3 | `task_card_clicked` | 🔴 |
| 4 | `checklist_item_completed` | 🔴 |
| 5 | `submit_for_review_clicked` | 🔴 |

## 5. Wait Times

| Priority | Page | Moment | Target |
|---|---|---|---|
| 🔴 | Map | Map + location loading | < 3 s |
| 🔴 | Task Details | Submit for review | < 3 s |
| 🟠 | Scan | Camera opening | < 2 s |
| 🟠 | Login | Tap Login → Map | < 2 s |

## 6. Dev Setup Needed

| Priority | Task |
|---|---|
| 🔴 | Add `google-services.json` and `GoogleService-Info.plist` to the project root |
| 🔴 | Use a dev build (`npx expo run:android`); Expo Go doesn't send events |
| 🔴 | Confirm the bundle ID `com.rone.mobv2` matches Firebase |
