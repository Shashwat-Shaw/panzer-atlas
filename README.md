
<div align="center">

# PANZER ATLAS

### A DIGITAL ARCHIVE OF GERMAN ARMOURED VEHICLE DEVELOPMENT

**HISTORY · ENGINEERING · INDUSTRIAL DEVELOPMENT**

<br/>

An interactive historical and technical research platform documenting the evolution of German armoured vehicles — from early experimental designs to contemporary armoured systems.

<br/>

[![Project](https://img.shields.io/badge/PROJECT-PANZER%20ATLAS-45483F?style=for-the-badge)](https://github.com/Shashwat-Shaw/panzer-atlas)
[![Status](https://img.shields.io/badge/STATUS-IN%20DEVELOPMENT-B99A58?style=for-the-badge)](https://github.com/Shashwat-Shaw/panzer-atlas)
[![TypeScript](https://img.shields.io/badge/TYPESCRIPT-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/REACT-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)

<br/>

**A structured record of armoured engineering and historical development.**

</div>

---

## 01 — Project Overview

**PANZER ATLAS** is an educational digital archive dedicated to the historical, technical and industrial development of German armoured vehicles.

The platform aims to bring together historical research, engineering specifications, production records, archival material and vehicle development relationships within a single structured environment.

Rather than functioning as a conventional vehicle catalogue, PANZER ATLAS focuses on the evolution of armoured engineering.

It explores how individual vehicles originated, how their designs developed, which engineering concepts influenced later platforms, and how historical and industrial circumstances shaped successive generations.

The initial collection is planned to document **30 German armoured vehicles**, with an expandable architecture designed to accommodate additional platforms.

### Core Philosophy

> Every vehicle is part of a larger engineering and historical story. PANZER ATLAS aims to document not only the machines themselves, but also the relationships, decisions and developments that connect them.

---

## 02 — Historical Scope

The archive is organised around four broad historical periods.

| Period | Coverage |
|:---|:---|
| **Interwar Development** | Early armoured vehicle concepts, experimental platforms, prototypes and the development of German armoured doctrine. |
| **Second World War** | Tanks, assault guns, tank destroyers, reconnaissance vehicles and other armoured platforms developed and used during the war. |
| **Cold War** | Post-war German armoured engineering, Bundeswehr vehicle development and the evolution of NATO-compatible platforms. |
| **Contemporary Systems** | Modern German armoured vehicles, advanced protection systems and contemporary military engineering. |

The collection will include different categories of armoured platforms:

- Main battle tanks
- Light and medium tanks
- Heavy tanks
- Infantry fighting vehicles
- Armoured personnel carriers
- Assault guns and tank destroyers
- Reconnaissance vehicles
- Experimental and prototype platforms
- Specialised armoured systems

---

## 03 — Platform Features

### A. Historical Equipment Catalogue

A central searchable collection of German armoured vehicles.

Planned capabilities:

- Browse the complete vehicle collection.
- Filter by historical period.
- Filter by vehicle classification.
- Search by designation, alternate name or manufacturer.
- Access individual vehicle dossiers.
- Explore vehicles chronologically.
- Navigate between historically related platforms.

The initial collection will contain 30 researched vehicle records.

### B. Individual Equipment Dossiers

Each vehicle will have a dedicated historical and technical dossier using a consistent archival layout.

The planned dossier structure includes:

| Section | Information |
|:---|:---|
| **Vehicle Identity** | Official designation, alternate names, classification, manufacturer, country and service introduction. |
| **Historical Overview** | Origins, development history, operational context and chronological milestones. |
| **Technical Specifications** | Dimensions, weight, engine, mobility, armament, optics, communications and crew configuration. |
| **Armour Profile** | Armour thickness, layout, material information, protection characteristics and technical illustrations. |
| **Production & Variants** | Manufacturing history, production periods, factories, production batches and historical variants. |
| **Archival Plate Gallery** | Historical photographs, technical drawings, vehicle profiles and archival visual material. |
| **Sources & References** | Bibliographic references, archival collections, source notes and verification information. |
| **Related Vehicles** | Historically supported relationships to other vehicles in the collection. |

The dossier architecture will be reusable across the entire collection, while the content remains specific to each vehicle.

### C. Historical Development Lineage

One of the central features of PANZER ATLAS will be an interactive development graph.

It will visualise the historical and engineering relationships between vehicles across different periods.

Planned relationship categories:

| Relationship | Meaning |
|:---|:---|
| `DESIGN_INFLUENCE` | A documented design or engineering influence. |
| `DEVELOPMENT_SUCCESSOR` | A vehicle developed as a successor to an earlier platform. |
| `SHARES_CHASSIS` | Vehicles sharing a common chassis or platform. |
| `DERIVED_FROM` | A vehicle directly derived from another design. |
| `REPLACED_IN_SERVICE` | A vehicle that replaced another in a service role. |

Planned graph capabilities:

- Interactive vehicle nodes.
- Historical development connections.
- Relationship-specific visual indicators.
- Vehicle information on node selection.
- Navigation from graph nodes to individual dossiers.
- Chronological exploration of vehicle development.
- Filtering by historical period and vehicle category.

**Historical accuracy is essential:** chronological succession will not automatically be treated as direct design influence. Every relationship should have supporting historical evidence.

### D. Archival Documents

A dedicated archival section for historical and technical reference material.

Planned material includes:

- Technical manuals
- Original production drawings
- Vehicle assembly documentation
- Maintenance and service manuals
- Historical photographs
- Experimental and trial documentation
- Engineering reports
- Period-specific reference material

Where available, documents will include source attribution, dates, descriptions and relevant licensing information.

### E. Vehicle Comparison

A comparison interface allowing users to examine multiple vehicles side by side.

Planned comparison categories:

- Dimensions and weight
- Engine and automotive characteristics
- Maximum speed and mobility
- Main and secondary armament
- Armour protection
- Crew configuration
- Production periods
- Historical development context

The objective is to make technical differences understandable without separating them from their historical context.

### F. AI-Powered Historical Research Assistant

PANZER ATLAS will include an AI-assisted research companion powered by Google Gemini.

The assistant is intended to help users explore the archive, understand historical developments and discover relationships between vehicles.

Planned capabilities:

- Natural-language questions about vehicles.
- Explanations of historical development.
- Technical specification queries.
- Side-by-side vehicle comparisons.
- Exploration of development relationships.
- Discovery of related vehicles and historical events.
- Assistance in locating relevant archival references.
- Contextual links to vehicle dossiers and source records.

The assistant will retrieve relevant information from the PANZER ATLAS database before generating responses.

**Evidence-aware responses are a core requirement.** The assistant should distinguish documented facts from estimates and uncertain information. It should not invent specifications, historical relationships or archival references.

---

## 04 — Research & Historical Verification

PANZER ATLAS is intended to be a research-oriented archive rather than a collection of unsourced vehicle descriptions.

The research process will prioritise:

- Historical literature and technical reference books.
- Original technical documentation where accessible.
- Archival photographs and production records.
- Manufacturer and institutional publications.
- Credible historical research.
- Cross-verification of conflicting information.

### Information Classification

Technical and historical information will be assigned appropriate verification states.

| Status | Meaning |
|:---|:---|
| **Verified** | Supported by reviewed and documented sources. |
| **Estimated** | An approximate value supported by available evidence. |
| **Unverified** | Information awaiting sufficient source confirmation. |
| **Not Available** | No reliable information currently available in the archive. |

Sources will be associated with relevant records wherever possible.

The archive will also distinguish between historical photographs, modern museum photographs, technical illustrations and reconstructed visual material.

Images and documents will be attributed appropriately, with licensing and usage information recorded where available.

---

## 05 — Database Architecture

The platform is planned around **Supabase and PostgreSQL**.

Instead of hardcoding vehicle information into frontend components, the final application will retrieve structured records from a central database.

### Planned Database Schema

| Table | Purpose |
|:---|:---|
| `equipment` | Primary vehicle identity and classification records. |
| `variants` | Historical and production variants. |
| `specifications` | Technical specifications and verification status. |
| `relationships` | Typed connections between vehicles. |
| `development_events` | Historical milestones and development events. |
| `sources` | Bibliographic references and archival sources. |
| `media` | Photographs, drawings and other visual material. |

### Database Objectives

- Centralised vehicle information.
- Consistent records across all dossiers.
- Structured technical specifications.
- Evidence and source attribution.
- Historical relationship management.
- Searchable and filterable records.
- Expandability beyond the initial 30 vehicles.

The database will act as the primary source of structured information for the catalogue, dossiers, comparison interface and AI research assistant.

---

## 06 — AI & Application Architecture

The planned application architecture separates the user interface, historical data and AI integration.

### Technology Stack

| Technology | Role |
|:---|:---|
| **React** | Frontend application framework. |
| **TypeScript** | Type-safe application development. |
| **Vite** | Development environment and build tooling. |
| **Tailwind CSS** | Utility-first styling. |
| **React Router** | Application navigation and routing. |
| **Lucide React** | Interface iconography. |
| **React Flow** | Interactive historical development graph. |
| **Supabase** | PostgreSQL database and authentication. |
| **Supabase Edge Functions** | Secure backend operations and AI integration. |
| **Google Gemini** | AI-assisted historical research. |
| **Vercel** | Planned application deployment. |
| **GitHub** | Version control and project collaboration. |

### Planned AI Request Flow

1. A user submits a question through the PANZER ATLAS interface.
2. A secure backend function receives the request.
3. Relevant vehicle records and supporting references are retrieved from Supabase.
4. The retrieved context is passed to Google Gemini.
5. Gemini generates a response grounded in the available archive information.
6. The frontend displays the response with links to relevant records and sources.

API credentials will remain on the server side rather than being exposed in the frontend.

---

## 07 — Visual Identity & Interface Design

PANZER ATLAS follows a restrained military-technical archival design language.

The interface is intended to resemble a digital historical reference archive rather than a conventional commercial website.

### Design Direction

| Element | Direction |
|:---|:---|
| **Primary Background** | Charcoal and graphite. |
| **Surface Colours** | Dark grey and muted metallic tones. |
| **Accent Colours** | Olive green and antique gold. |
| **Headings** | Gelasio. |
| **Body Typography** | PT Sans. |
| **Technical Labels** | Spline Sans Mono. |
| **Visual Language** | Archival grids, technical annotations, structured tables and restrained detailing. |

The visual system will be consistent across the homepage, catalogue, vehicle dossiers, development graph and archival sections.

Technical illustrations and vehicle imagery will be progressively replaced with appropriately sourced and attributed material.

---

## 08 — Planned Application Structure

```text
panzer-atlas/
│
├── public/
│   └── images/
│       └── vehicles/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── dossier/
│   │   ├── home/
│   │   ├── catalogue/
│   │   ├── lineage/
│   │   ├── archive/
│   │   ├── comparison/
│   │   └── layout/
│   │
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Catalogue.tsx
│   │   ├── EquipmentDossier.tsx
│   │   ├── Lineage.tsx
│   │   ├── Archive.tsx
│   │   └── Comparison.tsx
│   │
│   ├── services/
│   │   ├── equipment.ts
│   │   ├── relationships.ts
│   │   └── researchAssistant.ts
│   │
│   ├── types/
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── supabase/
│   └── functions/
│
├── .stitch/
│   └── designs/
│
├── package.json
└── README.md
```

*This represents the intended architecture. Additional modules and directories will be introduced as development progresses.*

---

## 09 — Development Roadmap

The project will be developed incrementally, with the frontend foundation preceding database integration and historical data population.

| Milestone | Development Stage |
|:---:|:---|
| **M1** | Development environment and project setup |
| **M2** | React and TypeScript foundation |
| **M3** | Frontend visual shell and reusable components |
| **M4** | Supabase database foundation |
| **M5** | Historical research and initial vehicle data |
| **M6** | Equipment database and catalogue integration |
| **M7** | Dynamic vehicle dossiers |
| **M8** | Interactive development lineage graph |
| **M9** | Vehicle comparison functionality |
| **M10** | Gemini-powered research assistant |
| **M11** | Administration, data quality and content management |
| **M12** | Deployment and final platform refinement |

### Final Project Objectives

The intended completed platform will provide:

- A researched collection of 30 initial German armoured vehicles.
- Individual, database-driven vehicle dossiers.
- Historical and technical documentation.
- Interactive equipment catalogue and search.
- A historically supported development lineage graph.
- Archival photographs, documents and technical illustrations.
- Vehicle comparison functionality.
- Source attribution and information verification.
- An AI-powered historical research assistant.
- A scalable database architecture.
- A responsive, publicly accessible web application.

---

## 10 — Installation & Local Development

### Prerequisites

- Node.js
- npm
- Git

### Clone the Repository

```bash
git clone https://github.com/Shashwat-Shaw/panzer-atlas.git
cd panzer-atlas
```

### Install Dependencies

```bash
npm install
```

### Start the Development Server

```bash
npm run dev
```

Open the local URL provided by Vite.

### Production Build

```bash
npm run build
```

### TypeScript Check

```bash
npx tsc -b
```

### Lint

```bash
npm run lint
```

Database and AI functionality will require the relevant Supabase project configuration and securely managed environment variables once those stages are implemented.

---

## 11 — Current Development Status

**PANZER ATLAS is currently under active development.**

The initial frontend foundation has been established, including:

- React and TypeScript application setup.
- Shared navigation and footer.
- Homepage visual structure.
- Interactive historical period navigation.
- Equipment catalogue with search and filters.
- Reusable equipment dossier foundation.
- Historical overview section.
- Technical specifications section.
- Armour profile and schematic.
- Production history and variants section.

The remaining dossier sections, database integration, researched records, interactive graph, comparison functionality and AI assistant are planned development stages.

The current frontend includes provisional demonstration content. It should not be interpreted as a completed or independently verified historical archive.

---

## 12 — Project Information

| Attribute | Details |
|:---|:---|
| **Project Name** | PANZER ATLAS |
| **Project Type** | Full-Stack Historical Research & Digital Archive |
| **Domain** | Military History · Armoured Engineering · Industrial Development |
| **Initial Collection** | 30 Vehicles |
| **Frontend** | React + TypeScript |
| **Database** | Supabase / PostgreSQL |
| **AI Integration** | Google Gemini |
| **Repository** | [GitHub — PANZER ATLAS](https://github.com/Shashwat-Shaw/panzer-atlas) |

---

<div align="center">

### PANZER ATLAS

**HISTORY · ENGINEERING · INDUSTRIAL DEVELOPMENT**

<br/>

*A structured digital record of German armoured vehicle development.*

<br/>

<sub>Built for historical exploration, technical understanding and archival research.</sub>

</div>
