# Constellation

> Separate stars, one sky.

The front door to everything I've built. Each project here lives in its own
GitHub repository and stands on its own; this site is what lets someone see
the pattern across them.

Live: https://constellation-one-zeta.vercel.app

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

One file drives everything: [`src/data/projects.ts`](src/data/projects.ts). It
starts empty, and the site shows an empty sky until you add something.

Constellation deliberately **does not** read the GitHub API. A project never
appears just because the repo exists on my account — it appears because I put
it here. To shelve one without losing the entry, set `visible: false`.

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

Wordmark, tagline, blurb and links live in
[`src/data/site.ts`](src/data/site.ts). Blank optional fields (`email`,
`linkedin`, `resume`) simply don't render.

## The sky

[`src/components/Starfield.tsx`](src/components/Starfield.tsx) draws the hero.
Star positions come from a **seeded** PRNG, not `Math.random` — a random
starfield would differ between server and client and break hydration. Same
seed, same sky, every build. Change the seed to redraw it.

`ASTERISM` in that file is the hand-placed figure at the right of the headline.

## Starting a new sub-project

```sh
~/Projects/_scripts/new-project.sh my-thing
```

Creates `~/Projects/my-thing` as its own standalone GitHub repo. Then add it to
`projects.ts` to put it in the sky.

## Deploying

The Vercel project is connected to this repository, so **every push to `main`
deploys to production** on its own. Pull requests get their own preview URL.

```sh
git push            # that's the deploy
```

To deploy without a commit, or to roll something out from a dirty tree:

```sh
vercel --prod
```
