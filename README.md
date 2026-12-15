# Espoo Business Advisor (Espoo Pre-Advisor)

A web app that helps first-time entrepreneurs in Espoo, Finland get ready for their first business-advisory meeting: a short intake turns into a personalised roadmap, a pre-meeting checklist and a one-page brief for the advisor.

[![Junction 2025](https://img.shields.io/badge/Junction-2025%20Helsinki-1f2937)](https://www.hackjunction.com/)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)

![Landing page](docs/screenshots/landing.jpg)

## Context

We built this in a weekend at **Junction 2025**, the hackathon held in Helsinki/Espoo in November 2025. The prototype is framed around a city business-advisory service ("Business Espoo" in the UI): before a founder sits down with a human advisor, they spend five minutes describing who they are and what they want to do, and both sides walk into the meeting better prepared.

This repository is my fork of the team repo, [Tully9/BusinessAdvisor2Project](https://github.com/Tully9/BusinessAdvisor2Project). See [Team](#team) below.

## The problem

Advisory meetings for new businesses are short, typically 45 to 60 minutes. A lot of that time can go on basics: what a *toiminimi* is versus an *osakeyhtiö*, whether you need to register for VAT, what documents to bring, or (for international founders) whether a residence permit affects anything. The advisor also starts the meeting knowing very little about the person in front of them.

The idea was to move that groundwork in front of the meeting. The founder gets a plain-language plan of what to prepare, and the advisor gets a structured summary of the client's situation and questions.

## Features

- **Five-step intake wizard** with a progress stepper: about you, business idea, experience and topics, questions and concerns, then a review page where any step can be edited.
- **Personalised roadmap** of up to nine steps (business form, PRH registration, tax and accounting, banking, funding, residence permits, hiring, Finnish business culture, balancing studies with a business). Each step has a "what to prepare" list and a note linking it back to the topics the user picked.
- **Pre-meeting checklist** with tickable items: ID, business-plan drafts, permit details, banking documents, funding information and so on, depending on the answers.
- **Advisor brief**: a separate page summarising client type, background, stage, business idea, needs, key questions, preparation status and three recommended focus points for the meeting.
- **English / Finnish switcher** in the header. Finnish translations cover the landing page, header, footer, the intake stepper and step 1; the remaining intake steps and the results pages are English only.
- Dark, responsive UI built with Tailwind.

The "Book your advisory meeting", "Privacy notice" and "Contact" links are mock placeholders.

### Screenshots

| Results dashboard | Advisor brief |
| --- | --- |
| ![Results dashboard](docs/screenshots/results.png) | ![Advisor brief](docs/screenshots/advisor-brief.png) |

## How it works

Everything runs in the browser. There is no backend, no database and no call to an external AI or LLM API. The intake answers are held in React context, and three pure functions turn them into the outputs.

```mermaid
flowchart LR
    W[Intake wizard<br/>steps 1-5] -->|IntakeData| C[(IntakeContext<br/>in-memory state)]
    C --> R[generateRoadmap]
    C --> K[generateChecklist]
    C --> A[generateAdvisorBrief]
    R --> D[Results dashboard]
    K --> D
    A --> D
    A --> B[Advisor brief page]
```

**Data model** (`src/types/intake.ts`). `IntakeData` has four parts:

| Section | Fields |
| --- | --- |
| `aboutYou` | in Finland, lives in Espoo, immigrant background, country of origin, preferred language, previous founder experience, residence-permit question |
| `businessIdea` | name, description, type (solo, tech startup, local service, online shop, consulting, other), legal form (toiminimi, osakeyhtiö, not sure, other), stage |
| `experience` | knowledge level of Finnish procedures, selected topics, business-plan status |
| `questions` | up to three top questions, concerns, timeline |

**Rules** (`src/utils/`). The generators are hand-written conditional logic, for example:

- *Register your company* is skipped if the business is already registered.
- *Tax and accounting* and *banking* appear if the user picked that topic or rated their knowledge as "nothing" or "basic".
- *Funding* appears for the funding topic or any technology startup.
- *Residence permits* appears only for users with an international background who raised the topic.
- A country of origin containing "Ireland" or "EU" switches several texts to an EU-citizen / student-founder variant (no residence permit needed, student income limits, university support programmes).
- The advisor brief always returns three recommended focus points, padded with stage-based defaults if the rules produce fewer.

Note that the "Generate my plan" button waits a random 8 to 12 seconds before showing results. That delay was added for the demo; the actual generation is instant.

State is not persisted, so refreshing the results page sends you back to the start.

## Tech stack

- [React 19](https://react.dev/) with TypeScript 5.9
- [Vite 7](https://vite.dev/) for dev server and build
- [React Router 7](https://reactrouter.com/) (`/`, `/intake`, `/intake/step/:stepNumber`, `/results`, `/advisor-brief`)
- [Tailwind CSS 3](https://tailwindcss.com/) with PostCSS and Autoprefixer
- [React Icons](https://react-icons.github.io/react-icons/)
- ESLint 9 with `typescript-eslint`, `react-hooks` and `react-refresh` plugins

## Getting started

### Prerequisites

- Node.js 20.19+ or 22.12+ (required by Vite 7)
- npm

No environment variables or API keys are needed.

### Install and run

```bash
git clone https://github.com/TyuDaniel/junction-2025-business-advisor.git
cd junction-2025-business-advisor
npm install
npm run dev
```

The app is served at <http://localhost:5173>. Alternatively, `./start.sh` installs dependencies if `node_modules` is missing and then runs the dev server.

### Other scripts

| Command | What it does |
| --- | --- |
| `npm run build` | Type-checks (`tsc -b`) and builds to `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs ESLint over the project |

## Project structure

```text
src/
├── App.tsx                  # Routes and providers
├── main.tsx
├── index.css                # Tailwind layers and shared component classes
├── assets/                  # Helsinki photos used on the landing page
├── components/
│   ├── Landing/             # Hero, How it works, Who is this for, image section
│   ├── Intake/              # IntakeWizard, ProgressStepper, Step1-Step5
│   ├── Results/             # Dashboard, Roadmap, Checklist, AdvisorSummary
│   ├── Advisor/             # Full advisor brief page
│   └── Layout/              # Header, Footer, LanguageSelector
├── context/
│   ├── IntakeContext.tsx    # Intake answers (in-memory)
│   └── LanguageContext.tsx  # EN/FI strings and t() helper
├── pages/LandingPage.tsx
├── types/intake.ts          # Data model
└── utils/                   # roadmapGenerator, checklistGenerator, advisorBriefGenerator
```

## Team

Built at Junction 2025 by:

- [Tully9](https://github.com/Tully9)
- [MarkIsMyNames](https://github.com/MarkIsMyNames)
- [TyuDaniel](https://github.com/TyuDaniel) (Daniel)

The original repository is [Tully9/BusinessAdvisor2Project](https://github.com/Tully9/BusinessAdvisor2Project).

## Disclaimer

This is a hackathon prototype, not an official City of Espoo service. The guidance it produces is generic and rule-based and has not been reviewed by a business advisor, so treat it as a starting point for a conversation rather than legal or tax advice.

## License

No license has been chosen for this project yet, so default copyright applies.
