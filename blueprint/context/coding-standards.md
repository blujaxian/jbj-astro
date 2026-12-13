# Coding Standards

> Tuned for Astro 7 + TypeScript + Tailwind CSS v4 on Cloudflare Workers. Edit as
> the project establishes its own conventions.

## TypeScript

- Strict mode enabled (`astro/tsconfigs/strict`)
- No `any` types - use proper typing or `unknown`
- Type component props with an `interface Props` in the frontmatter
- Use type inference where obvious, explicit types where helpful

## Astro

- Use `.astro` components by default; they ship no client JavaScript
- Pages are prerendered by default. Opt a route into on-demand rendering with
  `export const prerender = false` only when it needs request-time data
- For small interactions, prefer a `<script>` in the component over adding a UI
  framework. None is installed; adding one is an explicit decision
- If a UI framework is added, hydrate only the components that need it, with the
  least eager `client:*` directive that works
- Keep components focused - one job per component

## Cloudflare Workers

- Server code runs in the Workers runtime, not Node.js. Check that a dependency
  supports Workers before adding it
- Read bindings and secrets with `import { env } from "cloudflare:workers"`
- Never commit secrets. Keep local values in the gitignored `.dev.vars` or `.env`
- Declare bindings in `cloudflare.config.ts`. Dev and build regenerate their types
  in `.cloudflare/types/`

## Package Manager

- Use npm and commit `package-lock.json`

## File Organization

`src/pages/` and `src/styles/` exist today. Create the others when first needed.

- Pages and endpoints: `src/pages/`
- Global styles: `src/styles/global.css`
- Components: `src/components/ComponentName.astro`
- Layouts: `src/layouts/LayoutName.astro`
- Shared logic: `src/lib/[utility].ts`
- Files served unprocessed: `public/`

## Naming

- Components and layouts: PascalCase (`ItemCard.astro`)
- Page files: kebab-case, since the filename becomes the URL
- Functions: camelCase
- Constants: SCREAMING_SNAKE_CASE
- Types/Interfaces: PascalCase (no prefix)

## Styling

- Tailwind CSS for all styling
- Tailwind v4: CSS-first config (`@theme` in `src/styles/global.css`), no
  `tailwind.config.js`
- No inline styles

> TODO: theme direction (colors, type, light or dark) once the plan covers UI/UX.

## Data and Validation

> TODO: no database, content collection, API, or auth is configured. Record the
> conventions when the plan establishes one.

- Validate untrusted input on the server wherever a form or endpoint accepts it

## Error Handling

- Return meaningful HTTP status codes from endpoints
- Show user-friendly messages; do not expose internal error details

## Testing

The blueprint installs no test runner; testing is opt-in at the project level,
because the overlay can't know your stack. Adding unit testing is an explicit
setup task the AI can do through the normal workflow, either as a build-plan item
or with `/tests`. The setup should choose the stack-native runner, wire the
scripts or commands, add a small example test, and update the Commands section
of `AGENTS.md`.

When `AGENTS.md` declares a `Verify` command, treat it as the umbrella automated
gate. It combines only the checks this project actually has, in this order when
available: typecheck, tests, then build. The command does not enable an absent
test runner or replace focused evidence. It gives local work and optional CI one
exact command to run. `/ci` owns Verify and CI setup. `/tests` adds the real test
command to Verify when it already exists, but never creates CI only because
testing was configured.

**The opt-in switch is one signal: a `test` command in the Commands section of
`AGENTS.md`.** Declare one and **tests become a gate for logic-bearing steps**,
not an optional extra; leave it out and the loop verifies logic with the evidence
it already uses (run it, a screenshot, the build). Adding the runner is itself a
deliberate step, never a silent mid-step install. This is the single definition
of the switch; the skills and `ai-interaction.md` only point back here.

- **What to test (the scope rule):** pure logic where a wrong answer is possible -
  parsers, formatters, validators, id/slug builders, server actions. These have
  assertable inputs and outputs and real edge cases (empty, missing, malformed).
- **What not to test:** UI components and integration-level surfaces (render or
  export routes, anything driving a real browser or external service). Verify those
  with a screenshot and the build, not brittle unit tests.
- **The gate (when a runner is configured):** a build step that adds in-scope logic
  must ship a passing test in the same reviewable diff. The project's test command
  must be green before the step is approved, before any checkpoint commit, and
  before `/complete` merges. UI and integration-only steps are exempt and ride on
  screenshot plus build evidence.
- **When it's named:** the `/feature` spec's Testing section predicts the coverage,
  `/implement` writes the test with the step, and if a step surfaces logic the spec
  didn't foresee, add a focused test then.
- An empty suite should fail, not pass, so "no tests ran" never looks like "passed".
- Test files live next to source files (for example `feature.test.ts`).
- Run them via the project's test command (see Commands in `AGENTS.md`), not a
  hardcoded tool name.

Stack binding: no runner is installed. If `/tests` adds one, prefer Vitest, which
shares Astro's Vite pipeline.

## Browser Verification

For UI and integration behavior, prefer real browser evidence over reading the
code and assuming it works.

- Browser automation is separately opt-in through `/tests browser`. That setup
  reuses a compatible runner or prefers Playwright for supported projects, then
  documents the exact command as `Browser tests` in `AGENTS.md`.
- When `Browser tests` is declared, add focused coverage for stable behavioral
  done-whens when it is proportionate, and run the documented command during
  `/check`. Do not assume it proves visual fidelity, real authenticated-profile
  behavior, browser chrome, or another claim the test does not observe.
- If no Browser tests command is declared, do not add a runner silently in the
  middle of an unrelated feature. Use the available dev server, browser
  screenshots, build output, API output, or manual evidence instead.
- Browser tests are not part of the default Verify command or CI unless the user
  separately chooses that slower gate.
- Browser evidence is especially important for flows that click, type, submit,
  navigate, download files, render complex layouts, or depend on client-side
  state.

## Code Quality

- No commented-out code unless specified
- No unused imports or variables
- Keep functions under 50 lines when possible

## Comments

Write code that explains itself; comment only what the code cannot say.
Over-commenting is a common AI tell, so resist it.

- Comment the **why**, not the **what**. Delete any comment that restates the code.
- No banner/header blocks, section dividers, or step-by-step narration of obvious
  code. A file does not need a comment announcing each region.
- A comment earns its place only when it captures something the code can't: a
  non-obvious decision, a gotcha or workaround, why a value is what it is, or a
  link to a spec or issue.
- Prefer self-documenting names and small functions over explanatory comments.
- Keep doc comments minimal: a one-line purpose on an exported type or function is
  plenty; don't write JSDoc that just repeats the signature.
- When in doubt, leave the comment out.

## Writing

- No em dashes (U+2014) in generated content: docs, comments, commit messages,
  READMEs, specs. They read as AI-generated.
- Use a hyphen for `term - description` separators; rephrase prose with commas,
  parentheses, or a colon. Avoid en dashes and the ellipsis character too.
