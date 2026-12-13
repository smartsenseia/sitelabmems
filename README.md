# LabMEMS website

Source code of a website for **LabMEMS**, the Laboratory of Nano- and Microfluidics and Microsystems (PEM/COPPE/UFRJ).

Built with **React 19 + TypeScript + Vite + Tailwind CSS 4**, using React Router for navigation and Framer Motion for animations. The design started in Figma Make.

## Pages

Home, About, Expertise, Services, Oil & Gas, Infrastructure, Cases, How We Work, Partners, Publications, News, Blog, Contact and a project request form.

## Running

```bash
cd FRONTEND
npm install
npm run dev      # development server
npm run build    # production build in dist/
```

## Repository layout

| Path | Content |
|---|---|
| `FRONTEND/src/pages/` | One component per page |
| `FRONTEND/src/components/` | Shared components |
| `FRONTEND/src/routes.ts` | Routes |
| `FRONTEND/CLAUDE.md`, `AGENTS.md` | Instructions for AI coding assistants |
