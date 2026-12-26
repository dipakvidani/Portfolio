# Dipak Vidani — Portfolio

A responsive personal portfolio built with Next.js App Router, React and TypeScript, featuring selected work, a dated professional timeline, education, skills, and LinkedIn/GitHub contact links.

## Development

Requirements: Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run typecheck
npm run build
npm start
```

## Customize

- `lib/profile.ts`: public profile, career timeline, education and skills.
- `app/page.tsx`: biography and page sections.
- `components/Experience.tsx`: professional experience and education timeline.
- `components/Projects.tsx`: project data and project filters. Illustrations are conceptual, not screenshots of the products.
- `app/globals.css`: visual design, responsive breakpoints and reduced-motion support.
- `app/layout.tsx`: page metadata.

Public career history and earlier projects were checked against [LinkedIn](https://www.linkedin.com/in/dipak-vidani-b546492b4) (profile data dated December 10, 2026). Recent projects are based on public repositories and previously supplied development progress. Trivansh and Maro Hisab are presented as work in development, not deployed products. Private internship source code is not linked.

## Deploy

Import this repository into Vercel and select the Next.js preset. Use the default build command and no environment variables.
