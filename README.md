# FreshAudit - Physical Stock & Spoilage Auditing Hub

An internal logistics web application designed to orchestrate, track, and verify physical stock levels and inventory health at regional fulfillment Hubs. 

Built as a lightweight, premium-designed MVP with React (Hooks), Vite, Lucide-React, and high-performance custom Vanilla CSS. State is completely persisted using the browser's `localStorage` API.

## Features

- **Strict Role-Based Access Control (RBAC)**: Supports `Central Admin` and `Hub Auditor` scopes.
- **Cycle Count Scheduling**: Central Admins can choose target SKUs, input a count title, select the warehouse, and instantly capture a **frozen snapshot** of expected system quantities.
- **Data Isolation**: Auditors are restricted to viewing and counting items solely in their mapped/authorized warehouse.
- **Blind Scan-to-Count Workflow**:
  - Auditors are guided shelf-by-shelf.
  - **No system counts** are shown to eliminate human bias.
  - Interactive simulator buttons emulate physical barcode scans.
  - Locations must be scanned/unlocked before inputting quantity.
  - Tactile high-contrast numeric keypad minimized taps.
  - Modal confirmations enforce read-only locking on submission.
- **Security Audit Trails**: Every audit execution step records action details, user information, time stamps, and mocked device IP logs.
- **Variance Reports**: Admins can calculate shrinkage rates using the mathematical formula:
  $$\text{Shrinkage Rate} = \frac{\text{Expected Quantity} - \text{Physical Counted Quantity}}{\text{Expected Quantity}} \times 100$$
  Reports can be downloaded directly as CSV spreadsheets.

---

## MVP Default Credentials

For local setup and evaluation, use the following pre-seeded user accounts:

| Username | Password | Role | Assigned Warehouse |
|---|---|---|---|
| `admin` | `123456` | Central Admin | Global Scope |
| `auditor1` | `123456` | Hub Auditor | `WH-EAST-01` (East Coast Fresh Hub) |
| `auditor2` | `123456` | Hub Auditor | `WH-WEST-02` (West Coast Fresh Hub) |

*Note: Central Admin can also map and update auditor-to-warehouse registrations under the "Auditor Mappings" tab.*

---

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm

### Installation & Run

1. Clone or navigate to the project directory:
   ```bash
   cd /Users/madhavkagolanu/Documents/Misc/Practise
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Build for Netlify or production environment:
   ```bash
   npm run build
   ```
