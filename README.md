<div align="center">

<img src="public/rafeek-icon.svg" alt="Rafeek logo" width="112" height="112" />

# Rafeek · رفيق

**A calm, bilingual web app for caregivers to record each day, revisit what they noticed, and review care-support suggestions, while the decisions stay theirs.**

<br />

![React](https://img.shields.io/badge/React-18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vitedotjs&logoColor=white)
![Node](https://img.shields.io/badge/Node-22%2B-5FA04E?style=for-the-badge&logo=nodedotjs&logoColor=white)
<br />
![Languages](https://img.shields.io/badge/Languages-English%20%2B%20Arabic%20(RTL)-285B45?style=for-the-badge)
![Theme](https://img.shields.io/badge/Theme-Light%20%C2%B7%20Dark%20%C2%B7%20System-E8A07C?style=for-the-badge)
![AI](https://img.shields.io/badge/AI-Bring%20your%20own%20key-7C5CFC?style=for-the-badge)

[Overview](#overview) · [Features](#features) · [Getting started](#getting-started) · [Configuration](#configuration) · [Project structure](#project-structure)

</div>

---

## Overview

Rafeek is the web client for a caregiver daily-notes platform. Caregivers sign in, manage the people they look after, write structured daily notes in their own words, browse the history, and ask for summaries and care plans over the last 7, 14 or 30 days. Suggestions are always reviewable: you can edit or dismiss anything.

The app is built for careful record-keeping. It is **not** a diagnostic or medical-monitoring tool, and the clinical and AI logic stays on the backend. This repository contains only the front end.

<br />

<table>
  <tr>
    <td align="center" width="50%">
      <img src="assets/landing-light.png" alt="Rafeek landing page in light mode" />
      <br /><sub><b>Landing page</b></sub>
    </td>
    <td align="center" width="50%">
      <img src="assets/workspace-light.png" alt="Rafeek caregiver workspace in light mode" />
      <br /><sub><b>Caregiver workspace</b></sub>
    </td>
  </tr>
</table>

## Features

| Area | What you get |
| --- | --- |
| **Landing page** | A public, bilingual home page that explains the product and leads to sign-up and sign-in. |
| **Accounts** | Caregiver sign-up and login. Everything under `/app` is behind an auth guard. |
| **Recipients** | Add and manage the people you care for, including safety information for each one. |
| **Daily notes** | Create structured notes, add addenda later, and keep a single, consistent record. |
| **History** | Browse past notes by date. |
| **Medications** | A medication list panel on the recipient view. |
| **Overview** | A workspace dashboard showing where each recipient stands. |
| **AI summaries** | Summaries over a 7, 14 or 30 day window, with safety signals shown beside the result. |
| **Care plans** | Generate a plan, edit the draft, then keep or dismiss each suggestion. |
| **Settings** | Choose a theme and set up AI access with your own key (OpenAI, Gemini, xAI or OpenRouter). |

### Design and accessibility

- **Arabic and English.** Full right-to-left layout, with Noto Sans Arabic alongside DM Sans and DM Serif Display.
- **Light, dark and system themes.** A tiny inline script applies the saved theme before first paint, so there is no flash of the wrong colours.
- **Design tokens.** Colours, spacing and type live in one place, `src/styles/tokens.css`.
- **Self-hosted fonts.** Fonts ship with the app through Fontsource, so there are no third-party font requests.
- **Reduced motion** is respected.

## Tech stack

| Layer | Choice |
| --- | --- |
| UI | React 18 |
| Language | TypeScript 5 (strict mode) |
| Routing | React Router 6 |
| Build tool | Vite 5 |
| Styling | Plain CSS with design tokens |
| Fonts | Fontsource: DM Sans, DM Serif Display, Noto Sans Arabic |

## Getting started

**Requirements:** Node.js 22 or newer, and a running Rafeek backend for anything past the landing page.

```bash
# 1. Install dependencies
npm ci

# 2. Point the app at your backend (see Configuration below)
#    edit public/config.json

# 3. Start the dev server
npm run dev
```

The dev server prints a local URL (usually `http://localhost:5173`). The landing page works without a backend; sign-in and the app itself need the API.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server with hot reload. |
| `npm run build` | Type-check with `tsc`, then create the production build in `dist/`. |
| `npm run preview` | Serve the production build locally. |
| `npm run typecheck` | Type-check only. |
| `npm run config:runtime` | Set the API URL in the built `dist/config.json` without rebuilding. |

## Configuration

The API address is read at runtime from `public/config.json`, so the same build can be deployed anywhere.

```json
{
  "apiBaseUrl": ""
}
```

- An empty string means the API is served from the **same origin** as the app.
- For local development, set it to your backend, for example `"http://localhost:8080"`.

To change the address on a finished build without rebuilding:

```bash
npm run build
API_BASE_URL=https://api.example.com npm run config:runtime
```

`API_BASE_URL` must be an `https://` URL (plain `http://` is accepted only for `localhost`, `127.0.0.1` and `[::1]`) and must not contain credentials, a query string or a fragment. The file is public, so never put secrets in it.

## Project structure

```text
.
├── index.html              # Entry page, theme bootstrap, metadata
├── public/                 # Static files: icon, share image, runtime config.json
├── assets/                 # README screenshots
├── scripts/
│   └── configure-runtime.mjs
└── src/
    ├── api/                # Typed calls to the backend
    ├── app/                # App shell, router, theme provider
    ├── components/         # Shared UI: buttons, icons, chips, theme menu
    ├── features/
    │   ├── ai/             # Bring-your-own-key settings and model catalog
    │   ├── auth/           # Login, sign-up, auth provider
    │   ├── history/        # Note history
    │   ├── landing/        # Public landing page
    │   ├── medications/    # Medication list
    │   ├── notes/          # Daily notes and addenda
    │   ├── overview/       # Workspace overview
    │   ├── plans/          # Care plans
    │   ├── recipients/     # Recipients and their safety info
    │   ├── safety/         # Safety signals
    │   ├── settings/       # Theme and AI settings
    │   └── summary/        # AI summaries
    ├── i18n/               # English and Arabic text
    ├── lib/                # Helpers
    ├── routes/             # Route guards and redirects
    ├── styles/             # Design tokens and base styles
    └── types/              # Shared types
```

## Routes

| Path | Page | Access |
| --- | --- | --- |
| `/` | Landing page | Public |
| `/login`, `/signup` | Authentication | Public |
| `/app` | Workspace overview | Signed in |
| `/app/recipients/*` | Recipients, safety, summaries, plans | Signed in |
| `/app/notes/*` | Daily notes and history | Signed in |
| `/app/settings` | Theme and AI settings | Signed in |

<div align="center">
<br />
<sub>Built with care, for the people who give it.</sub>
</div>
