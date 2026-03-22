# Product Requirements Document (PRD)

## 1. Overview

This document outlines the requirements for a new AI-powered merchant dashboard. The goal is to create a dynamic and intuitive interface for merchants to complete onboarding, monitor key business metrics, explore data, and interact with an AI assistant for insights.

The onboarding experience is designed around behavioral psychology principles — using preview states, anticipation mechanics, and visual reward loops to motivate merchants to complete setup and begin processing payments.

## 2. Key Features

### 2.1. Main Dashboard Layout

*   **Fixed Top KPI Panel:** A persistent panel at the top displaying KPI cards with sparkline charts.
	*   Users can remove cards from this panel.
	*   The panel is horizontally scrollable (carousel) with drag-and-drop reordering.
	*   Displays in greyscale preview mode until setup is complete (see Section 2.3).
*   **Tab-Based Navigation:** Tasks (default), Overview, Item Sales, Operations, Finance & Tax, AI Assistant.
	*   Clicking a tab displays a sub-session of related information, charts, and data.
	*   All tabs are navigable during setup, but non-Tasks content is in preview mode until setup is complete.
*   **AI Assistant:** A dedicated tab with a chat interface.
	*   Users can ask business-related questions in plain text.
	*   The AI responds with text, data cards, or charts.
	*   Users can "pin" a chart from an AI response to the KPI panel.

### 2.2. Tasks Tab — Merchant Onboarding

The Tasks tab is the default landing page for new merchants. It guides them through setup before they can accept payments.

#### Task Categories

| Category | Behavior | Visual Treatment |
|---|---|---|
| **Required Setup** | Must complete all before processing payments | Emerald container background, green-accented cards |
| **Grow Your Business** | Optional, can be completed anytime | Standard surface, emerald-accented cards |

#### Progress Tracking

*   SVG progress ring showing mandatory task completion (amber while in-progress, emerald when all done).
*   Dynamic messaging: "Complete X more setup tasks..." or "Ready to accept payments!"
*   Total task counter: "X of Y total tasks completed"

#### Task Cards (Grid Layout)

Each task is a compact vertical card with:
*   Icon in a tinted square + status badge (Done/Skipped)
*   Title + description
*   Effort indicator ("3 sections", "Quick verify", "Select features", etc.)
*   Action button with contextual label ("Set up", "Verify", "Begin", "Review")
*   Hover: subtle lift + shadow. Completed: greyed out, no interaction.

#### Setup Tasks (Mandatory)

| Task | Type | Modal | Description |
|---|---|---|---|
| Complete Your Profile | Single-page form | ProfileModal | All fields visible at once: Business Details, Contact Number, Store Address. No wizard steps. |
| Verify Bank Account | Confirmation | BankModal | Shows masked bank account details, micro-deposit explanation, one-click "Confirm & Verify" |
| Plan Recommendation | Wizard + AI chat | PlanWizardModal | 4-step feature selection wizard with anticipation reveal and always-visible AI chat assistant |
| Accept Terms of Service | Review + accept | TermsModal | Scrollable terms text, checkbox agreement, "Accept Terms" button (disabled until checked) |

#### Growth Tasks (Optional)

| Task | Type | Description |
|---|---|---|
| Add Your Team | Quick action | Set up employee accounts and permissions |
| Setup Online Ordering | Quick action | Enable customers to order from website |
| Build Your Inventory | Form modal | InventoryModal: split-panel (form left, item list right), review screen, then save |
| Configure Tax Rates | Quick action | Set up tax collection for region |
| Create Loyalty Program | Quick action | Reward returning customers with points |

#### Plan Recommendation — Detailed Design

The Plan Recommendation is the most complex task flow. It combines structured discovery, anticipation design, and contextual AI assistance.

**Layout (2 panels):**
1.  **Left — Wizard Area:** Segmented progress bar, question title, multi-select feature cards in a 2-column grid, navigation, and animated status bar at the bottom during question steps.
2.  **Right — AI Chat Panel (always visible):** A "Plan Assistant" that merchants can use at any time to ask questions about features, pricing, plan differences, or upgrades. Purple-themed to visually distinguish from the wizard. Includes suggested quick-ask questions when fresh.

**4 Question Steps:**
1.  "How can we help you run your business?" — Gift cards, Loyalty rewards, Cash discounts, Timesheets, Payroll, Tax automation, Online ordering, Bill pay (8 options)
2.  "How can we help you with orders and payments?" — In-person, Online, Contactless, Invoices, Gift cards
3.  "How would you like to manage taxes?" — Auto-calculate, Tax-exempt tracking, Detailed reports
4.  "How can we help you manage your employees?" — Timesheets, Payroll, Permissions, Scheduling

**Anticipation Status Bar:**
During question steps, a bottom bar shows an animated shimmer progress indicator with pulsing dots and contextual messages ("Understanding your business...", "Analyzing your payment needs...", "Evaluating tax requirements...", "Matching employee tools..."). This creates anticipation — the merchant feels the system is working behind the scenes, building excitement for the reveal without spoiling the result.

**The Reveal (after final step):**
1.  The merchant clicks "See my recommendation" (with sparkle icon).
2.  A 1.8-second "calculating" animation plays — spinning emerald ring with sparkle icon, "Finding your perfect plan..." text, pulsing dots.
3.  Three plan cards appear with staggered slide-up animation (0.15s delay between each):
    *   **Starter** ($14.95/mo) — Essential tools
    *   **Standard** ($49.95/mo) — Everything to run your business
    *   **Advanced** ($69.95/mo) — Full power for growth
4.  The recommended plan (middle position when applicable) is scaled up (105%) with emerald border, shadow, and "Recommended for you" floating badge.
5.  "Change my answers" link allows going back to revise selections.

**Plan Determination Logic:**
*   Each selectable feature maps to a minimum tier (starter/standard/advanced)
*   The highest-tier feature selected determines the recommendation
*   The recommendation is NOT revealed during questions — only at the reveal step

**AI Chat Panel (always visible):**
*   Pure Q&A assistant — no plan cards or recommendation previews in the chat
*   Keyword-matched responses covering: pricing, plan comparisons, upgrades, payroll, online payments, employee management, tax, gift cards, contactless/NFC
*   Suggested quick questions appear when chat has no user messages yet
*   Provides comfort and confidence during the decision process without spoiling the reveal

### 2.3. Preview Mode — Neuroscience-Driven Onboarding

When a merchant has incomplete setup tasks, all dashboard features outside the Tasks tab enter **Preview Mode**. This is a deliberate behavioral design pattern grounded in several neuroscience and psychology principles:

#### How It Works

*   **KPI Panel:** Cards render with real mock data but are displayed in full greyscale with 50% opacity. A "PREVIEW" badge appears in the top-right. Drag-and-drop is disabled. Pointer events are blocked.
*   **All Content Tabs** (Overview, Item Sales, Operations, Finance & Tax, AI Assistant): The full content renders — charts, tables, data — but with greyscale filter, 40% opacity, and no interactivity. A floating overlay card appears with:
    *   Lock icon in emerald circle
    *   "Complete your setup first" heading
    *   "Finish the required setup tasks to unlock real-time sales data, analytics, and all dashboard features." description
    *   "Go to Setup" CTA button that navigates to the Tasks tab
    *   "This is a preview of what your dashboard will look like" subtext
*   **Tab Navigation:** Fully functional. Merchants can freely browse all tabs and see what each section offers.
*   **When setup completes:** All greyscale filters, overlays, and restrictions are instantly removed. The dashboard comes alive in full color — a visual reward moment.

#### The Psychology Behind Preview Mode

This design leverages multiple proven behavioral science principles to maximize setup completion rates:

**1. Loss Aversion (Kahneman & Tversky)**
People feel the pain of losing something roughly twice as strongly as the pleasure of gaining it. By showing merchants a fully rendered dashboard they *already have* but can't use, we frame incomplete setup as a loss ("you're missing out on all this") rather than a gain ("complete setup to get this"). The greyed-out state makes the loss tangible and visible on every tab.

**2. The IKEA Effect & Endowment Effect**
The merchant has already invested time creating an account and entering the dashboard. Showing them "their" data (even mocked) creates a sense of ownership. The endowment effect means they value it more simply because it feels like theirs. They're motivated to "unlock" what they already psychologically own.

**3. Zeigarnik Effect (Incomplete Task Tension)**
The brain remembers and fixates on uncompleted tasks more than completed ones. The progress ring showing "2 of 4 completed" creates a psychological tension — an open loop that the brain wants to close. Every greyed-out tab reinforces this open loop. The merchant feels compelled to finish.

**4. Variable Reward & Curiosity Gap**
Each tab the merchant previews reveals a different capability — charts they can't yet interact with, analytics they can't yet drill into. This creates what behavioral designer Nir Eyal calls a "curiosity gap." The merchant wonders: "What will my actual sales velocity chart look like?" The gap between what they can see (structure) and what they can't access (real data) drives action.

**5. Goal Gradient Effect**
The progress ring and "Complete X more tasks" messaging leverage the goal gradient effect — people accelerate effort as they approach a goal. Seeing "1 of 4 remaining" feels dramatically more achievable than "you have 4 tasks." Each completed task makes the next one feel easier and more worthwhile.

**6. Contrast & Reward Moment**
When setup completes, the transition from greyscale to full color creates a powerful contrast effect — a visual "reward burst" that releases dopamine. The dashboard literally comes alive. This positive emotional association reinforces the merchant's decision to complete setup and creates a positive first impression of the live product.

#### Design Principles Applied

*   **Show, don't tell** — Instead of listing features in marketing copy, let merchants see and explore the actual interface. A greyed-out chart is more compelling than a bullet point describing it.
*   **Remove friction, not information** — Merchants can navigate freely. We don't block access to tabs or hide content. The only friction is the inability to interact, which creates motivation without frustration.
*   **Single clear CTA** — Every preview overlay has one action: "Go to Setup." No decision fatigue, no alternative paths. The merchant knows exactly what to do.
*   **Progress over perfection** — The setup flow emphasizes incremental progress (progress ring, task counters, completed badges) rather than an all-or-nothing gate. Each small win builds momentum.

## 3. User Stories

*   As a new merchant, I want to see what setup tasks I need to complete so I can start accepting payments quickly.
*   As a new merchant, I want to browse all dashboard tabs during setup to see what features I'll unlock, so I feel motivated to complete the process.
*   As a merchant, I want to complete my profile in a single form without clicking through multiple wizard steps.
*   As a merchant choosing a plan, I want the recommendation to be revealed at the end after I've answered all questions, so there's a satisfying moment of discovery.
*   As a merchant choosing a plan, I want to ask questions about features and pricing during the selection process without leaving the flow.
*   As a merchant, I want to see the most important KPIs at all times so I can quickly assess business health.
*   As a merchant, I want to customize my KPI panel by removing or reordering charts.
*   As a merchant, I want to explore different aspects of the business by navigating through tabs.
*   As a merchant, I want to ask questions about the business in natural language and get clear, concise answers.
*   As a merchant, I want to pin a chart from an AI response to my main dashboard for persistent monitoring.

## 4. Design & UX

### 4.1. Design System — "Warm Slate"

*   **Color palette:** Warm stone-toned grays (remapped from Tailwind's cold blue-grays to stone tones via CSS custom properties). Emerald/green as the primary brand color for actions, accents, and the header. Purple for AI features.
*   **Typography:** DM Sans (body), Fraunces serif (display headings). Both imported via Google Fonts.
*   **Header:** Emerald-700 background with white Fraunces serif title — ties the header to the brand color used across buttons, progress rings, and task cards.
*   **Surface:** Warm stone (`#F2EFEB`) instead of clinical gray — white cards pop against it.
*   **Cards:** White with warm stone borders and subtle shadows for elevation.
*   **Animations:** Staggered card slide-up on load, modal backdrop blur + content slide-in, checkmark pop on completion, shimmer progress bar, pulsing dots, plan reveal with staggered card animation.
*   **Font smoothing:** Antialiased rendering enabled globally.

### 4.2. UX Principles

*   **Single-page forms over multi-step wizards** — Reduce clicks, show everything at once where possible (Profile task).
*   **Anticipation over instant reveals** — Plan recommendation builds excitement through animated status bars and a "calculating" moment before the big reveal, rather than showing results prematurely.
*   **Contextual AI assistance** — AI chat always visible within the Plan Recommendation flow so merchants can ask questions without leaving the task.
*   **Clear visual hierarchy** — Mandatory tasks in emerald containers, optional tasks on standard surface, completed tasks greyed out.
*   **Effort transparency** — Every task card shows what's involved ("Quick action", "3 sections", "Select features") before the merchant clicks.
*   **Preview mode as motivation** — Greyed-out dashboard features create desire and urgency to complete setup (see Section 2.3 for the neuroscience rationale).
*   **Reward through contrast** — The transition from greyscale preview to full-color live dashboard creates a dopamine-releasing visual reward moment.

## 5. Technical Requirements

### 5.1. Frontend

*   **Framework:** React 19
*   **Styling:** Tailwind CSS v4 (with `@theme` custom properties for warm gray palette override)
*   **Charting Library:** Recharts
*   **State Management:** Zustand (includes `setupComplete` flag synced from TasksTab to control preview mode globally)
*   **Drag & Drop:** @dnd-kit
*   **Icons:** lucide-react
*   **API Client:** Lightweight fetch wrapper (`src/api.ts`) with configurable base URL via `VITE_API_URL` env var (defaults to `http://localhost:8000`)
*   **Tabs:** Tasks (default), Overview, Item Sales, Operations, Finance & Tax, AI Assistant

### 5.2. Backend

*   **Language:** Python
*   **Framework:** FastAPI (async)
*   **Database:** MongoDB via Motor (async driver)
*   **Validation:** Pydantic v2 with camelCase aliases matching frontend field names
*   **Config:** pydantic-settings + `.env`
*   **AI Integration:** Keyword-matching mock (Phase 2); will integrate with an LLM in Phase 3.
*   **Data API:** 12 REST endpoints serving dashboard data from MongoDB (single-document-per-collection pattern, keyed by `merchant_id`).
*   **Seed Script:** `python -m app.seed` populates all 6 collections with mock data (idempotent via upsert).

#### Setup-Aware Data Strategy

All dashboard data endpoints must be aware of the merchant's setup completion status. This keeps JSON structure and data control centralized in the backend, ensuring the frontend always receives the same response shape regardless of setup state.

**Behavior:**
*   **Setup incomplete:** API returns **mock/preview data** — realistic-looking sample values that populate charts and KPIs in preview mode. The data shapes (fields, types, nesting) are identical to real data so the frontend requires zero conditional logic.
*   **Setup complete:** API returns **real data** — actual transaction data, live KPIs, and real analytics from the merchant's account.

**Implementation approach (to be built in a future phase):**
*   A `GET /api/merchant/setup-status` endpoint will return the current setup state (which tasks are complete, whether all mandatory tasks are done).
*   Each data endpoint will check setup completion status internally (via a shared dependency/middleware) and switch between the mock data source and the live data source.
*   The mock data is the same seed data currently used for prototyping — no new data needs to be created.
*   The frontend does **not** need to know whether data is mock or real. It renders whatever the API returns. The greyscale preview overlay is controlled by the frontend's own `setupComplete` flag (synced from the Tasks tab), while the data source is controlled by the backend independently. This separation means:
    *   The backend is the single source of truth for what data a merchant sees.
    *   The frontend is the single source of truth for how that data is visually presented (preview vs. live mode).
    *   Both layers can evolve independently.

### 5.3. Infrastructure

*   **MongoDB:** Runs in Docker (`docker run -d -p 27017:27017 --name mongo mongo:7.0`).
*   **CORS:** Backend allows origins on ports 5173, 5174, and 3000.

## 6. Phases

*   **Phase 1: Frontend Prototype** ✅
	*   Build the main layout with placeholder data.
	*   Implement the navigation (tabs).
	*   Implement the AI assistant chat interface (no backend integration yet).
	*   Implement the pin/unpin functionality for charts.
*   **Phase 2: Backend Development** ✅
	*   Set up FastAPI backend with MongoDB (Motor async driver).
	*   Created 12 REST endpoints across 7 routers (KPIs, Sales, Items, Finance, Operations, Business Hours, Chat).
	*   Seed script (`python -m app.seed`) populates 6 MongoDB collections with mock data matching frontend shapes.
	*   Business hours support full CRUD (GET + PUT).
	*   Chat endpoint mirrors frontend keyword-matching logic, returns text + optional chart payloads from DB.
*   **Phase 2.5: Full-Stack Integration** ✅
	*   Connected all frontend components to the backend API (replaced all hardcoded mock data imports).
	*   KPI bar, Overview, Item Sales, Finance & Tax, Operations, Business Hours, and AI Chat all fetch from API.
	*   Business hours changes persist to MongoDB on every edit (optimistic updates).
*   **Phase 2.7: Tasks Tab & Onboarding** ✅
	*   Tasks tab as default landing page with card grid layout.
	*   Warm Slate design system: warm gray palette, DM Sans + Fraunces fonts, emerald header.
	*   4 mandatory setup task modals: Profile (single-page form), Bank Verification, Plan Recommendation (4-step wizard + always-visible AI chat + anticipation reveal), Terms of Service.
	*   5 optional growth tasks including Inventory modal (split-panel form + review).
	*   Progress ring, task status tracking (pending/completed/skipped), effort indicators.
	*   Preview Mode: all non-Tasks tabs and KPI bar render in greyscale with overlay CTA until setup completes. Neuroscience-driven design to maximize setup completion through loss aversion, the Zeigarnik effect, curiosity gaps, and contrast-based reward moments.
*   **Phase 3: AI Integration:**
	*   Integrate the backend with an LLM.
	*   Replace keyword-matching with real AI responses in the dashboard chat and plan assistant.
	*   Implement the logic for the AI assistant to respond to user queries with real data analysis.
*   **Phase 4: Refinement:**
	*   Persist task completion state to backend (new MongoDB collection + API endpoints).
	*   Persist setup completion state so preview mode is remembered across sessions.
	*   Refine the UI/UX based on the integrated functionality.
	*   Add tests and documentation.
