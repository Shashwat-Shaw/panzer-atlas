
# PANZER ATLAS

### From Panzer I to Leopard 2.

**A Digital Archive of German Armoured Vehicle Development**

<p align="center">
  <em>HISTORY · ENGINEERING · INDUSTRIAL DEVELOPMENT</em>
</p>

---

## Overview

**PANZER ATLAS** is a historical and technical archive documenting the development of German armoured fighting vehicles, from the interwar period to contemporary platforms.

The project aims to bring historical research, engineering specifications, production records, archival material, and documented vehicle relationships together in one structured digital archive.

Rather than presenting vehicles as isolated entries, PANZER ATLAS is being designed to help users explore the wider historical and technological context behind their development.

The final archive is planned to cover **30 carefully selected vehicle and platform records**.

---

## Current Development Status

**Milestone 3 — Visual Shell: Complete**

The frontend foundation and visual structure of the application are implemented.

Current functionality includes:

- Responsive homepage and navigation.
- Equipment catalogue interface.
- Reusable vehicle dossier layout.
- Historical overview and technical specification sections.
- Armour profile and production history sections.
- Archival plate gallery interface.
- Sources and historical references interface.
- Historically related vehicles interface.
- Desktop and mobile layouts.
- Basic route handling and unknown-vehicle handling.

The dossier currently uses provisional demonstration content. Historical claims, technical figures, photographs, and vehicle relationships will undergo research and source verification before being treated as authoritative archive records.

---

## Interface Preview

*Screenshots will be added here as the application and its data-driven features mature.*

Planned captures:

- Homepage
- Equipment catalogue
- Vehicle dossier
- Historical development graph
- Vehicle comparison

---

## Technology Stack

| Layer | Technology |
|---|---|
| Language | TypeScript |
| Frontend | React |
| Build Tool | Vite |
| Routing | React Router |
| Styling | Custom CSS |
| Icons | Lucide React |
| Development Environment | GitHub Codespaces |
| Version Control | Git and GitHub |

### Planned Technologies

The following technologies are part of the approved architecture but have not yet been integrated:

| Technology | Planned Purpose |
|---|---|
| Supabase PostgreSQL | Structured archive database |
| Supabase Auth | Protected administration |
| Supabase Edge Functions | Secure server-side operations |
| React Flow | Interactive historical development graph |
| Google Gemini API | Archive-grounded research assistant |
| Vitest | Automated testing |
| GitHub Actions | Continuous integration |
| Docker + Nginx | Reproducible deployment preview |
| Vercel | Production hosting |

---

## Planned Archive Structure

### 1. Equipment Catalogue

A curated catalogue of 30 German armoured vehicle and platform records.

Planned catalogue capabilities include:

- Search by vehicle name and designation.
- Historical period and category filters.
- Dedicated vehicle dossiers.
- Consistent classification and metadata.

### 2. Vehicle Dossiers

Each vehicle will have a dedicated research-oriented dossier.

The planned dossier structure contains eight sections:

| Section | Description |
|---|---|
| Identity & Classification | Vehicle designation, category, and identification |
| Historical Overview | Development background and chronological milestones |
| Technical Specifications | Technical characteristics with verification states |
| Armour Profile | Armour characteristics and engineering illustrations |
| Production History | Production records and historical variants |
| Archival Plate Gallery | Photographs and technical illustrations with attribution |
| Sources & References | Research references and historical documentation |
| Related Vehicles | Historically supported development and technical relationships |

Not every vehicle will have information available for every section. Missing or inapplicable information will be identified rather than fabricated.

### 3. Historical Development Graph

A central planned feature of PANZER ATLAS.

The graph will represent vehicles as nodes and historically documented relationships as connections.

Planned capabilities:

- Interactive navigation.
- Zooming and panning.
- Historical period filters.
- Relationship-type filters.
- Navigation between connected vehicle dossiers.

Relationships will distinguish design influence, development succession, shared chassis, derived platforms, and operational replacement. Chronology alone will not be treated as evidence of direct design inheritance.

### 4. Vehicle Comparison

A structured comparison interface for examining selected vehicles and variants.

Planned features:

- Side-by-side technical specifications.
- Compatible attribute comparisons.
- Derived engineering calculations.
- Clear representation of unavailable and disputed values.

### 5. Research Assistant

An AI-assisted research interface powered by Google Gemini.

The intended system will retrieve relevant archive records and references before generating responses.

The assistant will be designed to distinguish documented facts from interpretation and acknowledge when the archive does not contain sufficient evidence.

### 6. Administration

A simple protected administrative workflow for maintaining:

- Vehicle records.
- Technical specifications.
- Historical events.
- Variants.
- Sources.
- Archival media.
- Vehicle relationships.

The research and verification process will remain manually supervised.

---

## Historical Research Standards

Historical accuracy is a core principle of PANZER ATLAS.

The archive will follow these guidelines:

- Important historical and technical claims should be traceable to credible references.
- Specifications should identify their applicable vehicle variant where necessary.
- Estimates, disputed figures, and uncertain information should be represented transparently.
- Archival photographs and illustrations should include appropriate attribution and rights information.
- Historical relationships should be supported by evidence.
- AI-generated summaries will not be treated as independent historical verification.

The objective is not simply to collect information, but to organise it into a traceable and useful historical reference.

---

## Development Roadmap

| Milestone | Focus | Status |
|---|---|---|
| M1 | Repository and development environment | Complete |
| M2 | React, Vite, TypeScript foundation and routing | Complete |
| M3 | Homepage, catalogue and reusable dossier visual shell | Complete |
| M4 | Domain types and offline data foundation | Upcoming |
| M5 | Supabase database and security | Planned |
| M6 | Historical research and initial vehicle dataset | Planned |
| M7 | Data-driven dossier integration | Planned |
| M8 | Interactive historical development graph | Planned |
| M9 | Vehicle comparison | Planned |
| M10 | Gemini research assistant | Planned |
| M11 | Administration, testing and CI | Planned |
| M12 | Deployment and release | Planned |

The final archive will contain 30 vehicle/platform records. Initial research and integration will begin with a smaller batch of 6–8 carefully selected vehicles.

---

## Local Development

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/Shashwat-Shaw/panzer-atlas.git
```

Navigate into the project:

```bash
cd panzer-atlas
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Vite will provide a local development URL, normally:

```text
http://localhost:5173
```

### Available Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Type-check and create production build |

---

## Project Philosophy

PANZER ATLAS is being developed around three principles:

**Historical Integrity**

A credible archive must distinguish established facts, conflicting accounts, estimates, and unknown information.

**Engineering Context**

Technical specifications become more meaningful when examined alongside design decisions, industrial constraints, and historical development.

**Structured Research**

Information should be organised, referenced, and connected rather than presented as disconnected collections of facts.

---

## Project Information

**Project:** PANZER ATLAS  
**Category:** Full-Stack Web Development · Historical Research · Digital Archiving  
**Repository:** [Shashwat-Shaw/panzer-atlas](https://github.com/Shashwat-Shaw/panzer-atlas)  
**Development Environment:** GitHub Codespaces

---

*PANZER ATLAS is an independent educational and historical research project. It is intended for public learning and documentation.*
