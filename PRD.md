# Product Requirements Document (PRD)

## 1. Overview

This document outlines the requirements for a new AI-powered merchant dashboard. The goal is to create a dynamic and intuitive interface for merchants to complete onboarding, monitor key business metrics, explore data, and interact with an AI assistant for insights.

## 2. Key Features

### 2.1. Main Dashboard Layout

*   **Fixed Top KPI Panel:** A persistent panel at the top displaying KPI cards with sparkline charts.
	*   Users can remove cards from this panel.
	*   The panel is horizontally scrollable (carousel) with drag-and-drop reordering.
*   **Tab-Based Navigation:** Tasks (default), Overview, Item Sales, Operations, Finance & Tax, AI Assistant.
	*   Clicking a tab displays a sub-session of related information, charts, and data.
*   **AI Assistant:** A dedicated tab with a chat interface.
	*   Users can ask business-related questions in plain text.
	*   The AI responds with text, data cards, or charts.
	*   Users can "pin" a chart from an AI response to the KPI panel.

### 2.2. Tasks Tab — Merchant Onboarding

The Tasks tab is the default landing page for new merchants. It guides them through setup before they can accept payments.

#### Task Categories

| Category | Behavior | Visual Treatment |
|---|---|---|
| **Required Setup** | Must complete all before processing payments | Amber container background, amber-accented cards |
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
| Complete Your Profile | Multi-step form | ProfileModal | Single scrollable form: Business Details, Contact Number, Store Address — all visible at once, no wizard steps |
| Verify Bank Account | Confirmation | BankModal | Shows masked bank account details, micro-deposit explanation, one-click "Confirm & Verify" |
| Plan Recommendation | Wizard + AI chat | PlanWizardModal | 3-step feature selection wizard with live plan comparison strip and collapsible AI chat assistant |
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

The Plan Recommendation wizard is the most complex task flow. It combines structured discovery with AI assistance.

**Layout (3 zones):**
1.  **Top — Wizard Area:** Segmented progress bar (Payments → Taxes → Employees), question title, multi-select feature cards in a 2-column grid
2.  **Right — Collapsible AI Chat Panel:** A "Plan Assistant" that merchants can toggle open with an "Ask about plans" pill button. Provides contextual tips, answers questions about pricing/features/upgrades, shows suggested quick questions
3.  **Bottom — Plan Comparison Strip:** 3 plan cards (Starter $14.95, Standard $49.95, Advanced $69.95) always visible. "Recommended" badge shifts between plans based on selected features. Any plan can be selected at any step.

**3 Question Steps:**
1.  "How can we help you with orders and payments?" — In-person, Online, Contactless, Invoices, Gift cards
2.  "How would you like to manage taxes?" — Auto-calculate, Tax-exempt tracking, Detailed reports
3.  "How can we help you manage your employees?" — Timesheets, Payroll, Permissions, Scheduling

**AI Chat Panel Features:**
*   Collapsible — slides in/out from the right side of the wizard
*   Contextual tips auto-appear when the recommendation changes (e.g., "Your selections now point to the Advanced plan")
*   Suggested quick-ask questions when chat is fresh
*   Keyword-matched responses covering pricing, plan comparison, upgrades, specific features
*   Purple-themed (Bot icon, send button) to distinguish from the amber wizard UI

**Plan Determination Logic:**
*   Each selectable feature maps to a minimum tier (starter/standard/advanced)
*   The highest-tier feature selected determines the recommendation
*   Default recommendation is Standard if no selections made

## 3. User Stories

*   As a new merchant, I want to see what setup tasks I need to complete so I can start accepting payments quickly.
*   As a merchant, I want to complete my profile in a single form without clicking through multiple wizard steps.
*   As a merchant choosing a plan, I want to see how my selections affect the recommended plan in real-time so there are no surprises.
*   As a merchant choosing a plan, I want to ask questions about features and pricing during the selection process without leaving the flow.
*   As a merchant, I want to see the most important KPIs at all times so I can quickly assess business health.
*   As a merchant, I want to customize my KPI panel by removing or reordering charts.
*   As a merchant, I want to explore different aspects of the business by navigating through tabs.
*   As a merchant, I want to ask questions about the business in natural language and get clear, concise answers.
*   As a merchant, I want to pin a chart from an AI response to my main dashboard for persistent monitoring.

## 4. Design & UX

### 4.1. Design System — "Warm Slate"

*   **Color palette:** Warm stone-toned grays (remapped from Tailwind's cold blue-grays to stone tones via CSS custom properties). Amber accents for mandatory/action states, emerald for success/growth, purple for AI features.
*   **Typography:** DM Sans (body), Fraunces serif (display headings). Both imported via Google Fonts.
*   **Header:** Dark warm background (`gray-900` stone) with Fraunces serif title and subtle emerald bottom accent.
*   **Surface:** Warm stone (`#F2EFEB`) instead of clinical gray — white cards pop against it.
*   **Cards:** White with warm stone borders and subtle shadows for elevation.
*   **Animations:** Staggered card slide-up on load, modal backdrop blur + content slide-in, checkmark pop on completion.
*   **Font smoothing:** Antialiased rendering enabled globally.

### 4.2. UX Principles

*   **Single-page forms over multi-step wizards** — Reduce clicks, show everything at once where possible (Profile task).
*   **Live feedback over end-of-flow reveals** — Plan recommendation updates in real-time as merchants select features.
*   **Contextual AI assistance** — AI chat available within task flows, not just as a separate tab.
*   **Clear visual hierarchy** — Mandatory tasks in amber containers, optional tasks on standard surface, completed tasks greyed out.
*   **Effort transparency** — Every task card shows what's involved ("Quick action", "3 steps", "Select features") before the merchant clicks.

## 5. Technical Requirements

### 5.1. Frontend

*   **Framework:** React 19
*   **Styling:** Tailwind CSS v4 (with `@theme` custom properties for warm gray palette override)
*   **Charting Library:** Recharts
*   **State Management:** Zustand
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
	*   Warm Slate design system: warm gray palette, DM Sans + Fraunces fonts, dark header.
	*   4 mandatory setup task modals: Profile (single-page form), Bank Verification, Plan Recommendation (3-step wizard + collapsible AI chat + live plan comparison), Terms of Service.
	*   5 optional growth tasks including Inventory modal (split-panel form + review).
	*   Progress ring, task status tracking (pending/completed/skipped), effort indicators.
*   **Phase 3: AI Integration:**
	*   Integrate the backend with an LLM.
	*   Replace keyword-matching with real AI responses in the dashboard chat and plan assistant.
	*   Implement the logic for the AI assistant to respond to user queries with real data analysis.
*   **Phase 4: Refinement:**
	*   Persist task completion state to backend (new MongoDB collection + API endpoints).
	*   Refine the UI/UX based on the integrated functionality.
	*   Add tests and documentation.
