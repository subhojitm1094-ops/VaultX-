# VaultX — 3D Obsidian Fintech & Digital Plan Platform

VaultX is a native Android application featuring a dark glassmorphic UI, an interactive touch-responsive 3D geometric hero centerpiece, digital subscription plans with strictly real-time automatic daily return settlement, a custom UPI + UTR recharge flow, a Bonus Hub, and cloud-synced wallet & withdrawal tracking powered by Firebase Authentication and Cloud Firestore.

## User Review & Critical Decisions

> [!IMPORTANT]
> **Cloud Authentication Method (Google Sign-In + Synced Mobile ID)**
> Because you requested Firebase Authentication and Cloud Firestore for cross-device cloud sync, this environment automatically provisions **Firebase Auth with Google Sign-In** (via Android Credential Manager) and **Cloud Firestore**. Password-based and Phone-OTP Firebase Auth providers are not auto-provisioned in this sandbox and would require manual setup in the Firebase Console.
>
> **Recommended Approach:** Authenticate users with one-tap **Google Sign-In** on a sleek obsidian welcome screen so cloud sync works immediately out of the box across devices, and let users link or edit their **10-digit Mobile Number** inside their cloud-synced VaultX profile (displayed masked in the Profile Header, e.g., `629087**95`). Once you approve this plan, I will launch the Firebase setup confirmation dialog to provision your project's Auth and Firestore backend.

- **Confirmed Brand Name:** **VaultX** (used across the Android launcher, app bar, and adaptive obsidian crystal icon).
- **Confirmed Persistence & Sync:** **Firebase Authentication + Cloud Firestore** so user profiles, wallet balances, purchased plans, daily check-in streaks, redeemed promo codes, and full recharge/income/withdrawal records sync in real time across devices.
- **Confirmed Center Floating Gift Button:** Opens the **Bonus Hub** combining a 7-day Daily Check-In streak reward tracker and an interactive Redeem Code drawer.
- **Confirmed Daily Plan Progression:** **Strictly real-time automatic daily credit only** — elapsed 24-hour intervals since each plan's server-recorded purchase time automatically settle into the wallet without manual claim buttons or time-skip controls.
- **Native Share Substitution:** Because VaultX runs natively on Android, the profile menu's "App Download" row is implemented as a working **"Share VaultX"** action using the native Android share sheet (avoiding dead-end download links).

---

## 1. Overview & Core Concept

- **What It Does:** VaultX lets authenticated users browse tiered Daily and VIP digital product plans, top up their in-app wallet through a guided UPI payment and 12-digit UTR verification gateway, monitor active and completed plans as real-time 24-hour returns credit automatically, claim daily check-in bonuses or promo codes from the Bonus Hub, and submit withdrawal requests to saved UPI or Bank accounts.
- **Target Audience / Persona:** Mobile-first users seeking a dark-mode, tactile, high-contrast digital wallet and subscription-plan tracking experience with instant cross-device cloud continuity.
- **Key Value:** Combines fluid native 3D canvas interactivity and crisp financial typography with atomic, cloud-backed ledger updates so balances, active plans, and history stay consistent across sessions and devices.

---

## 2. User Experience & Visual Design

### Key User Flows

1. **Onboarding & Cloud Sign-In:**
   - Users land on a dark obsidian authentication screen crowned by the live interactive 3D rotating crystal and a prominent **Sign in with Google** action (with silent returning-user auto sign-in).
   - On first sign-in, VaultX provisions their cloud profile document and invites them to link their 10-digit mobile number (skippable and editable anytime in Profile) to populate the masked header ID (`629087**95`).
2. **Home / Products (Daily Plans & VIP Plans):**
   - Top hero showcases the interactive 3D floating geometric crystal that rotates continuously and responds with spring inertia to finger drag/touch, alongside a live wallet balance pill.
   - Segmented toggle switches smoothly between **Daily Plans** (*Starter Pack ₹295*, *Pro Bundle ₹700*, *Elite Pack ₹1,500*, *Ultra Pack ₹3,200*) and **VIP Plans** (*VIP Silver ₹1,200*, *VIP Gold ₹2,800*, *VIP Platinum ₹5,500*, *VIP Obsidian ₹12,000*).
   - Tapping **Buy Plan** checks the live Firestore wallet balance:
     - *Sufficient balance:* Atomically deducts funds, activates the order with a server timestamp, logs the transaction, and confirms with a glowing toast.
     - *Insufficient balance:* Displays *"Insufficient Balance! Redirecting to Recharge..."* and opens the UPI Payment Gateway modal pre-filled with that plan's exact price.
3. **Wallet / Recharge & Custom UPI Payment Gateway Modal:**
   - Dedicated Wallet tab offers quick-select chips (`₹295`, `₹700`, `₹800`, `₹1,000`, `₹2,100`, `₹5,000`), a custom numeric amount input, a **Recharge Now** trigger, and recent recharge activity.
   - **Step 1 — Payment Method:** Official-style vector cards for **PhonePe** (purple accent) and **Google Pay / GPay** (multi-color accent).
   - **Step 2 — Live UPI & UTR Verification:** Opens immediately on method tap with a live **60-second countdown timer** (`00:60` -> `00:00`, circular + linear glowing indicator, and *"Session Expired — Retry"* recovery state), bold payable amount, copyable UPI box (`samirnishad665@okaxis`) with working clipboard copy & `"Copied!"` feedback, strict **12-digit numeric UTR** input, and a **Submit Payment** button that runs a 2-second verification animation before atomically crediting the wallet (or activating the pending plan) with a success celebration.
4. **My Purchased (Active & Completed Orders):**
   - Toggle between **Active Orders** and **Completed Orders**.
   - Each glassmorphic order card shows plan badge, purchase timestamp, invested amount, daily benefit, credited amount, remaining amount, total duration, an animated glowing linear progress bar, and a live countdown to the next automatic 24-hour payout.
   - Automatic settlement checks elapsed 24-hour intervals on launch, resume, and minute ticks, crediting newly matured days straight to the wallet and moving finished plans into Completed Orders.
5. **Center Floating Glowing Gift Button -> Bonus Hub:**
   - Launches a frosted dark sheet featuring a **7-Day Daily Check-In** streak board (day-based rewards credited once per calendar day) and a **Redeem Gift Code** panel validating one-time promo codes (e.g., `VAULTX50`, `WELCOME100`, `OBSIDIAN25`) against the user's cloud record.
6. **Profile & Withdrawal:**
   - Header displays user avatar, masked mobile ID, live balance card, and quick **Recharge** CTA.
   - 3-column stats strip tracks **Total Recharge**, **Total Withdraw**, and **Total Income**.
   - Menu provides working screens/sheets for **About Company**, **Income Record**, **Withdraw Record**, **Redeem Code**, **Edit Mobile Number**, **Share VaultX**, and **Sign Out**.
   - **Withdrawal Modal** validates minimum `₹180`, displays live 10% processing fee & net payout preview, supports editable **Bank / UPI Account Information** saved to Firestore, deducts funds atomically on **Withdraw Now**, logs into Withdraw Record, and presents the withdrawal rules strip (*Minimum ₹180, 24x7 availability, arrival within 0–5 minutes, 10% processing fee*).

### Visual Identity & Theme

- **Aesthetic Direction:** Ultra-sleek Obsidian Fintech Glassmorphism — deep void canvas layered with translucent indigo-slate surfaces, luminous hairline borders, subtle neon aura gradients, and tactile 3D crystal geometry.
- **Color Palette & Mood:**
  - Deep Obsidian Background: `#09090B`
  - Glassmorphic Card Surface: `#12121A` with luminous violet border (`#8B5CF6` at 30% alpha) and subtle cyan edge highlights (`#22D3EE` at 25% alpha)
  - Primary Neon Violet: `#8B5CF6` | Secondary Neon Cyan: `#22D3EE`
  - Positive Yield Emerald: `#10B981` | VIP Amber Gold: `#F59E0B` | Alert Crimson: `#F43F5E`
  - High-Contrast Ink: `#F4F4F5` primary text, `#A1A1AA` secondary labels
- **Typography & Hierarchy:**
  - **Space Grotesk** for display headers, hero titles, and plan names.
  - **Plus Jakarta Sans** for clean UI body copy, labels, and rules lists.
  - **JetBrains Mono** for currency amounts (`₹`), 60-second countdown timers, UTR inputs, and masked mobile IDs so digits remain strictly tabular without layout jitter.
- **Component Styling & Adaptive Layout:**
  - Floating bottom glassmorphic navigation dock with a raised glowing center Gift button on compact phones, respecting `WindowInsets.navigationBars` and edge-to-edge safe areas.
  - Adapts on medium/expanded tablet widths using centered max-width columns and a side navigation rail.
- **Interactive Feedback & Motion:**
  - Spring-physics press scaling on CTAs and plan cards, animated tab indicators, animated glowing progress fills, custom floating dark glass toast notifications for every user action, and friendly empty states when no orders or records exist yet.

---

## 3. Key Product Decisions & Trade-Offs

- **Native 3D Canvas Engine vs. Embedded WebView (Three.js):**
  - *Chosen Approach:* Custom 60fps 3D perspective-projected crystal engine built directly in Jetpack Compose `Canvas` (with 3D rotation matrices, depth-sorted translucent facets, neon wireframe edges, specular glints, and touch-drag velocity).
  - *Why:* Eliminates WebView startup lag, works completely offline without external CDN scripts, integrates seamlessly with native gestures/haptics, and matches Material 3 edge-to-edge rendering.
  - *Alternatives Considered:* Loading Three.js inside a WebView — rejected due to slower load times, gesture conflicts with Compose scrolling, and broken offline resilience.
- **Google Sign-In + Cloud Profile Mobile ID vs. Custom Password Auth:**
  - *Chosen Approach:* Firebase Auth via Android Credential Manager (`GetSignInWithGoogleOption`) paired with a synced mobile number field in Firestore.
  - *Why:* Guaranteed to work cleanly with the provisioned Firebase backend, avoids insecure client-side password storage, and delivers seamless cross-device sync.
  - *Alternatives Considered:* Email/Password or Phone Auth — requires manual enablement in the Firebase Console outside this environment's automated provisioning.
- **Client-Triggered Atomic Settlement for Real-Time Daily Returns:**
  - *Chosen Approach:* Whenever an authenticated user opens or resumes VaultX (or crosses a 24-hour boundary while active), an atomic Firestore transaction compares current time against each active plan's server `purchasedAt` timestamp, computes newly elapsed 24-hour cycles, credits exact daily returns, and updates order completion status without double-crediting.
  - *Why:* Delivers strict real-time automatic daily progression without requiring external scheduled Cloud Functions, while Firestore transactions prevent duplicate payouts across multiple devices.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

### Architecture & Component Diagram

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                       VaultX Android App (Compose)                      │
├─────────────────────────────────────────────────────────────────────────┤
│  Auth Gate (Firebase Auth + Jetpack Credential Manager)                 │
│  ├─ Unauthenticated ──► Obsidian SignInScreen (3D Crystal + Google CTA) │
│  └─ Authenticated ────► key(uid) { VaultXShell (Scaffold + Toasts) }    │
│                                                                         │
│  Navigation Shell (Floating Glass Bottom Dock / Rail + Center Gift FAB) │
│  ├─ Home / Products ──► 3D Crystal Hero + Daily/VIP Toggle + Plan Cards │
│  ├─ My Purchased ─────► Active/Completed Toggle + Live Progress Cards   │
│  ├─ Wallet / Recharge ► Quick Chips + Custom Amount + Recharge History  │
│  ├─ Profile ──────────► Balance Card + Stats + Menu + Withdraw Trigger  │
│  └─ Overlays/Modals ──► UPI Payment Gateway (2-Step + 60s Timer + UTR)  │
│                       ► Bonus Hub (7-Day Check-In + Redeem Code)        │
│                       ► Withdrawal Sheet (₹180 min + 10% fee + Bank/UPI)│
│                       ► Records Sheets (Income, Withdraw, About, Mobile)│
├─────────────────────────────────────────────────────────────────────────┤
│  MVVM State Layer (VaultXViewModel + StateFlow + Auto-Settlement Ticker)│
├─────────────────────────────────────────────────────────────────────────┤
│  Repository Layer (VaultXRepository — Named Firestore DB Instance)      │
│  ├─ Real-time snapshot listeners scoped strictly to /users/{uid}/...    │
│  └─ Atomic Firestore runTransaction() mutations + Result<T> errors      │
├─────────────────────────────────────────────────────────────────────────┤
│  Cloud Firestore (Named Database) + Hardened Security Rules             │
│  ├─ /users/{uid}                      (profile, wallet, bank/UPI, bonus)│
│  ├─ /users/{uid}/orders/{orderId}     (active & completed plans)        │
│  └─ /users/{uid}/transactions/{txId}  (recharge, purchase, income, wd)  │
└─────────────────────────────────────────────────────────────────────────┘
```

### Data Model & State

- **User Profile (`/users/{uid}`):** Holds `userId`, `displayName`, `mobileNumber`, `walletBalance`, `totalRecharge`, `totalWithdraw`, `totalIncome`, `bankAccountHolder`, `upiId`, `bankAccountNumber`, `ifscCode`, `checkInStreak`, `lastCheckInDate`, `redeemedCodes`, `usedUtrNumbers`, `createdAt`, and `updatedAt`.
- **Plan Order (`/users/{uid}/orders/{orderId}`):** Holds `userId`, `planId`, `planTitle`, `category` (`DAILY` | `VIP`), `investedAmount`, `dailyReturn`, `totalValue`, `totalDays`, `creditedDays`, `creditedAmount`, `remainingAmount`, `status` (`ACTIVE` | `COMPLETED`), `purchasedAt`, and `lastCreditedAt`.
- **Ledger Transaction (`/users/{uid}/transactions/{txId}`):** Holds `userId`, `type` (`RECHARGE` | `PURCHASE` | `INCOME` | `BONUS` | `WITHDRAWAL`), `title`, `amount`, `feeAmount`, `netAmount`, `paymentMethod`, `reference`, `destination`, `status`, and `createdAt`.
- **Catalog Definitions (Static App Data):** 4 Daily Plans and 4 VIP Plans with deterministic pricing, durations, daily returns, and total values.

### Interactive Component & State Mapping

- **Plan Purchase Flow:** `Buy Plan` tap -> ViewModel validates `walletBalance >= plan.price` -> if short, emits toast and opens UPI Gateway with `prefillAmount = plan.price` and `pendingPlan = plan`; if sufficient, executes atomic Firestore transaction deducting balance, writing active order (`FieldValue.serverTimestamp()`), and logging a `PURCHASE` transaction.
- **UPI Gateway State Machine:** Manages `IDLE` -> `SELECT_METHOD` (PhonePe/GPay) -> `AWAITING_UTR` (60s coroutine countdown, clipboard copy for `samirnishad665@okaxis`, 12-digit numeric UTR validation & duplicate check) -> `EXPIRED` (retry resets timer) / `VERIFYING` (2s animation) -> `SUCCESS` (atomic wallet credit + optional pending plan activation).
- **Automatic Daily Settlement Engine:** Coroutine observer runs on authenticated session start, foreground resume, and periodic 60-second ticks; computes elapsed full 24-hour periods per active order and executes an atomic Firestore transaction crediting `newlyEarnedDays * dailyReturn` to `walletBalance` and `totalIncome` while preventing double-credits.
- **Bonus Hub & Withdrawal Flows:** Daily check-in validates current UTC/local date against `lastCheckInDate` inside a transaction; promo code redemption checks allowlisted codes against `redeemedCodes`; withdrawal validates `amount >= 180`, `amount <= walletBalance`, and non-empty UPI/Bank details before atomically deducting balance and recording the 10% fee breakdown.

### Security & Data Integrity Safeguards

- **Zero-Trust User Isolation:** Firestore security rules enforce strict `request.auth.uid == userId` ownership and field-level schema/range validation across `/users/{uid}`, `orders`, and `transactions`, verified with local emulator tests before deployment.
- **Server Timestamps & Atomic Ledger Mutations:** All wallet credits, purchases, automatic daily return settlements, bonuses, and withdrawals execute inside atomic Firestore transactions using server timestamps to prevent race conditions or duplicate credits.
- **Input Validation & Credential Hygiene:** All numeric inputs (12-digit UTR, ₹180 minimum withdrawal, 10-digit mobile number) are validated before submission, and authentication relies exclusively on Android Credential Manager with no hardcoded secrets.
