# Fix: Migrate Cloudflare config to cloudflare.config.ts

**Type:** Fix

**Status:** verified

**Branch:** `fix/migrate-cloudflare-config-to-cloudflare-config-ts`

## The problem

`npm run dev` and `npm run build` both fail at startup. `@astrojs/cloudflare` 15
no longer reads `wrangler.jsonc` and stops when that file exists without a
`cloudflare.config.ts`.

The command in the adapter's error, `npx cf migrate --bundler vite`, also fails:
`cf` 1.1.0 has no `--bundler` flag. Plain `cf migrate` works.

## The fix

Move the Worker settings to `cloudflare.config.ts` using Cloudflare's `cf migrate`,
then remove the Wrangler leftovers it does not clean up.

Must not change:

- Worker name `jbj-astro`, compatibility date `2026-12-01`, flag
  `global_fetch_strictly_public`, entrypoint, `ASSETS` binding, and observability
- Versions of the existing Astro, adapter, and Tailwind dependencies in
  `package.json`
- The page output

Dependency and script changes:

| Item | Change | Reason |
| :-- | :-- | :-- |
| `cf` | Add as dev dependency | `cloudflare.config.ts` imports `cf/config` |
| `wrangler` | Remove | Its config is gone and no remaining script uses it |
| `@cloudflare/vite-plugin` | Do not keep the direct entry `cf migrate` adds | The adapter already depends on it |
| `generate-types` script | Remove | Dev and build now write `.cloudflare/types/index.d.ts` |
| `deploy` script | Keep `cf deploy`, which `cf migrate` adds | Replaces the Wrangler deploy path; not run in this fix |

Out of scope: deploying, and anything in the Cloudflare account.

## Build steps

- [x] 1. **Migrate the config and clean up**
   - Run `npx cf@1.1.0 migrate` on the fix branch and review its diff.
   - Delete `wrangler.jsonc`, apply the dependency and script changes above, and
     refresh `package-lock.json` with `npm install`.
   - Replace the `worker-configuration.d.ts` entry in `tsconfig.json` with
     `.cloudflare/types/index.d.ts`. In `.gitignore`, add `.cloudflare/` and drop
     `.wrangler/` and `worker-configuration.d.ts`.
   - Update `AGENTS.md` and `README.md`: remove the known-issue notes and the
     `generate-types` command, add `deploy`, and correct the build output path from
     `dist/` to `.cloudflare/output/`.
   - Update `blueprint/context/coding-standards.md`: replace the `generate-types`
     instruction with a note that dev and build regenerate the types.
   - **Done when:** build, dev, and preview all work, and no tracked project file
     outside this spec refers to `wrangler.jsonc`, `generate-types`, or
     `worker-configuration.d.ts`.

## Verify

1. `npm run build` completes and writes `.cloudflare/output/`.
2. `npm run dev`, then open http://localhost:4321: the page shows the "Astro" heading.
3. `npm run preview` after a build shows the same page.
4. `cloudflare.config.ts` carries every setting listed under "Must not change".
5. `git status` shows no generated Cloudflare files.

No unit tests: no runner is configured and this adds no logic.


<!-- blueprint:completion {"schemaVersion":2,"specBytes":2993,"specSha256":"fc0e371d6ae86c3420ec556e25066d50b30d4f86c0e6d63344272586b1908b34","branch":"refs/heads/fix/migrate-cloudflare-config-to-cloudflare-config-ts","head":"c0b953868c8491b97d3517b2469171661deabb9c","baseRef":"refs/heads/main","baseCommit":"c0b953868c8491b97d3517b2469171661deabb9c","sourceTree":"86a3fb18435ebd981e2ee4d9947f350e8b5ff0b5","landing":"local-merge","absentOptional":[]} -->

## Try it now

Run or do:

`npm run dev`, then open http://localhost:4321

Expected:

A page with the heading "Astro", and no error about `wrangler.jsonc` in the terminal.

This proves:

The dev server starts with `cloudflare.config.ts` in place of `wrangler.jsonc`.
