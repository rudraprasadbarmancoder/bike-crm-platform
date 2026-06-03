# BikeHub: Scalable Ride-Hailing & Admin CRM Platform

A modern, high-performance dual-interface web application built for the urban mobility ecosystem. BikeHub seamlessly bridges the gap between consumers looking for fast bike-rides and fleet administrators managing operations, all within a single responsive codebase.

🔗 **Live Demo:** [Launch BikeHub](https://rudraprasadbarmancoder.github.io/bike-crm-platform/)

---

## 🚀 Key Features

### 1. Dual-Role Architecture
* **Rider Interface:** Features a full-screen interactive tracking map, floating checkout panel, pickup/drop-off validation, dynamic fare estimation, and asynchronous ride-matching simulations.
* **Admin CRM Dashboard:** A centralized control panel providing fleet overview metrics, live revenue metrics, interactive fleet distribution maps, and data tables with multi-state filtering (Active, Completed, Cancelled).

### 2. High Responsiveness & Device Agnostic
* Completely breaks away from screen-size constraints. Both the consumer-facing app and the dense admin management tables adapt perfectly to mobile viewports, tablets, and full-screen desktop displays.

### 3. Built for Scalability
* Designed using a modular, component-driven architecture with clean separation of concerns.
* State management utilizes centralized React hooks, optimized for simple integration with live backend APIs (REST/GraphQL).
* Session security handled seamlessly via tokenized mock workflows using `localStorage`.

---

## 🛠️ Tech Stack

* **Frontend:** React 18 (Functional Components, Hooks)
* **Styling:** Tailwind CSS (Utility-First, CDN Optimised Modern Theme)
* **Routing:** React Router DOM V6
* **Icons:** Lucide React
* **Build System:** Vite

---

## 💻 Local Development

To run this project locally, clone the repository and run the following commands in your terminal:

```bash
# Install dependencies
npm install

# Start development server
npm run dev
