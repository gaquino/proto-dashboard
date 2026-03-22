# Product Requirements Document (PRD)

## 1. Overview

This document outlines the requirements for a new AI-powered dashboard concept. The goal is to create a dynamic and intuitive interface for users to monitor key business metrics, explore data, and interact with an AI assistant for insights.

## 2. Key Features

### 2.1. Main Dashboard Layout

*   **Fixed Top KPI Panel:** A persistent panel at the top of the dashboard displaying key performance indicators (KPIs) as charts.  
	*   Users can remove charts from this panel.  
	*   The panel should be horizontally scrollable (carousel) to accommodate multiple charts.  
*   **Tab-Based Navigation:** A set of buttons or tabs below the KPI panel.  
	*   Clicking a tab will display a sub-session of related information, including charts and data.  
*   **AI Assistant:** A floating action button that opens a chat interface.  
	*   Users can ask business-related questions in plain text.  
	*   The AI assistant can respond with text, data cards, or charts.  
	*   Users can "pin" a chart from the AI's response to the fixed top KPI panel.

## 3. User Stories

*   As a user, I want to see the most important KPIs at all times so I can quickly assess the health of the business.  
*   As a user, I want to be able to customize my KPI panel by removing charts that are not relevant to me.  
*   As a user, I want to explore different aspects of the business by navigating through different data sessions.  
*   As a user, I want to ask questions about the business in a natural way and get clear, concise answers.  
*   As a user, I want to be able to add a chart from an AI-generated response to my main dashboard for persistent monitoring.

## 4. Design & UX

*   The design should be clean, modern, and data-driven.  
*   The interface should be intuitive and easy to navigate.  
*   Visualizations (charts) should be clear and easy to understand.  
*   The AI assistant interaction should feel conversational and helpful.

## 5. Technical Requirements

### 5.1. Frontend

*   **Framework:** React
*   **Styling:** Tailwind CSS
*   **Charting Library:** Recharts
*   **State Management:** Zustand
*   **API Client:** Lightweight fetch wrapper (`src/api.ts`) with configurable base URL via `VITE_API_URL` env var (defaults to `http://localhost:8000`).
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
	*   Added Tasks tab as the new default landing tab (placeholder, ready for implementation).
*   **Phase 3: AI Integration:**
	*   Integrate the backend with an LLM.
	*   Implement the logic for the AI assistant to respond to user queries with real data analysis.
*   **Phase 4: Refinement:**
	*   Refine the UI/UX based on the integrated functionality.
	*   Add tests and documentation.

