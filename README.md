
# PANZER ATLAS
### A Digital Archive of German Armoured Vehicle Development

<p align="center">
  <strong>HISTORY · ENGINEERING · INDUSTRIAL DEVELOPMENT</strong>
</p>

<p align="center">
  An interactive historical archive documenting the evolution, engineering, production and technological lineage of German armoured vehicles.
</p>

---

## Overview

**PANZER ATLAS** is an educational digital archive dedicated to documenting the historical and technical development of German armoured vehicles, from early interwar prototypes to contemporary armoured platforms.

The project aims to bring historical research, engineering specifications, production records and vehicle development relationships together in a single structured platform.

Rather than functioning as a conventional vehicle catalogue, PANZER ATLAS is being designed around the relationships between machines: how designs evolved, which platforms influenced later developments, and how engineering decisions shaped successive generations of armoured vehicles.

The long-term objective is to build a research-oriented archive of **30 initial vehicles**, with an architecture that can accommodate further expansion.

## Project Objectives

- **Historical Documentation** — Record the origins, development timelines and service histories of individual vehicles.
- **Technical Reference** — Organise specifications, armour configurations, armament and automotive characteristics.
- **Industrial History** — Document production periods, manufacturers, variants and manufacturing developments.
- **Development Lineage** — Visualise historically supported relationships between vehicles and their engineering developments.
- **Archival Research** — Associate historical claims with sources, references and relevant visual material.
- **AI-Assisted Research** — Introduce an AI research assistant to help users explore and understand the archive.

## Core Sections

| Section | Description |
|---|---|
| **Home** | Featured vehicles, historical periods and an introduction to the archive. |
| **Equipment Catalogue** | A searchable and filterable collection of armoured vehicles. |
| **Equipment Dossiers** | Individual vehicle records containing historical, technical and production information. |
| **Development Lineage** | An interactive visualisation of vehicle development relationships. |
| **Archival Documents** | A structured collection of historical documents, technical drawings and reference material. |

## Historical Scope

The initial collection is organised into four broad periods:

1. **Interwar Development** — Early armoured vehicle concepts, prototypes and experimental platforms.
2. **Second World War** — The development and production of German armoured fighting vehicles during the war.
3. **Cold War** — Post-war German armoured engineering and the development of the Bundeswehr's vehicle platforms.
4. **Contemporary Systems** — Modern German armoured vehicles and their technological development.

The archive will cover historical and modern platforms, including tanks, infantry fighting vehicles, armoured personnel carriers and related vehicle systems.

## Development Philosophy

PANZER ATLAS is being developed with a focus on historical accuracy and traceable information.

- Historical relationships will be represented using clearly defined relationship types.
- Direct design influence will be distinguished from successor relationships and shared-platform connections.
- Technical values will be identified according to their verification status.
- Unconfirmed information will remain explicitly marked rather than presented as established fact.
- Images and archival materials will be attributed wherever source and licensing information is available.

A visual connection between two vehicles should communicate a documented historical relationship, not merely a chronological association.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend application |
| TypeScript | Type-safe application development |
| Vite | Development server and build tooling |
| Tailwind CSS | Utility-first styling |
| React Router | Application navigation |
| Lucide React | Interface iconography |
| React Flow | Interactive development lineage visualisations |
| Supabase | Planned PostgreSQL database and authentication |
| Google Gemini | Planned AI-assisted research capabilities |
| Vercel | Planned deployment platform |

*Some technologies listed above are part of the planned architecture and have not yet been integrated.*

## Project Structure

```text
panzer-atlas/
│
├── .stitch/
│   └── designs/             # Original UI design references
│
├── public/
│   └── images/              # Public static assets
│
├── src/
│   ├── assets/              # Application assets
│   │
│   ├── components/
│   │   ├── dossier/         # Reusable vehicle dossier sections
│   │   ├── home/            # Homepage components
│   │   └── layout/          # Shared navigation and layout
│   │
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Catalogue.tsx
│   │   └── EquipmentDossier.tsx
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── index.html
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate into the project directory:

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

Open the local URL provided by Vite in your browser.

### Production Build

To generate a production build:

```bash
npm run build
```

To run the TypeScript and ESLint checks:

```bash
npx tsc -b
npm run lint
```

## Development Roadmap

PANZER ATLAS is being developed in stages.

- [x] Initial project setup and React foundation
- [x] Shared navigation and application layout
- [x] Homepage visual structure
- [x] Interactive equipment catalogue
- [x] Reusable equipment dossier foundation
- [ ] Complete all 30 initial vehicle dossiers
- [ ] Archival plate gallery and technical illustrations
- [ ] Historical source verification and researched vehicle data
- [ ] Supabase database integration
- [ ] Interactive development lineage graph
- [ ] Vehicle comparison functionality
- [ ] AI-assisted historical research
- [ ] Administrative and content management tools
- [ ] Production deployment

*The roadmap reflects the development plan; completed items refer to the current frontend prototype.*

## Research & Accuracy

PANZER ATLAS is an educational and historical research project.

The current development version contains provisional interface content and demonstration data. These should not be interpreted as fully researched or independently verified historical records.

As the archive develops, vehicle information will be progressively checked against historical literature, technical documentation and credible archival references.

The project does not claim that every historical relationship, specification or production figure is established until supporting evidence has been reviewed.

## Project Status

**Current Stage:** Frontend Foundation & Visual Development

The application currently includes the initial homepage, catalogue, navigation system and the first stages of the reusable vehicle dossier.

The next development stages will focus on completing the dossier structure, building the archival gallery and preparing the data architecture for the full collection.

---

<p align="center">
  <strong>PANZER ATLAS</strong>
  <br />
  <sub>A structured record of armoured engineering and historical development.</sub>
</p>
