# projects-hub

One unified interface for my projects. Live on Vercel.

Each project shown here lives in its own GitHub repository. This site is just
the front door.

## Stack

Next.js 16 (App Router, Turbopack) · React 19 · Tailwind CSS 4 · TypeScript

Requires **Node 20+** (Tailwind 4's native binary won't run on 18). `.nvmrc`
pins 22:

```sh
nvm use          # picks up .nvmrc
npm install
npm run dev      # http://localhost:3000
```

## Adding a project

Everything is driven by one file: [`src/data/projects.ts`](src/data/projects.ts).
It starts **empty**, and the site shows an empty state until you add something.

This hub deliberately **does not** read the GitHub API. A project never shows up
just because the repo exists on my account — it shows up because I added it
here. To shelve one without losing the entry, set `visible: false`.

```ts
{
  slug: "my-thing",
  title: "My Thing",
  tagline: "One line that makes someone curious",
  description: "What it does, and why it exists.",
  tags: ["Python", "Security"],
  status: "active",        // live | active | paused | archived
  year: "2026",
  repo: "https://github.com/karansoni08/my-thing",  // omit if private
  demo: "https://my-thing.vercel.app",              // optional
  visible: true,
}
```

Name, role, blurb and social links live in
[`src/data/site.ts`](src/data/site.ts). Blank optional fields (`email`,
`linkedin`, `resume`) simply don't render.

## Starting a new sub-project

```sh
~/Projects/_scripts/new-project.sh my-thing
```

Creates `~/Projects/my-thing` as its own standalone GitHub repo. Then add it to
`projects.ts` to surface it here.

## Deploying

```sh
vercel          # preview
vercel --prod   # production
```

Or connect the repo at vercel.com and every push to `main` deploys itself.
