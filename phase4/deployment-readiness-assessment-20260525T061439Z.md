# Phase 4 deployment-readiness assessment — Storm Venture Partners PM site

- Project: `storm-venture-pm-web`
- Assessed: 2026-05-25T06:14:39Z
- Assessor: Tachikoma
- Phase 3 status handling: treated fresh QA PASS / phase advancement as authoritative; did **not** reopen Phase 3. Existing dashboard `blocked` state is treated as tracker carryover.

## Executive decision

**Staging deploy should not proceed yet.**

The website itself is buildable and locally previewable, but the required deployment/security gate path is not currently in a runnable state on this host/workspace. The narrowest real blockers are:

1. `cyber-neo` is not installed/reachable as a callable deploy-security gate.
2. `all-deploy` is not installed/reachable as a callable final deploy-analysis gate.
3. The project directory is **not a git repo**, which blocks the `all-deploy` cloud-deploy prerequisite flow.
4. Vercel is the intended host, but this workspace is **not linked to a Vercel project** and there is **no visible Vercel auth state** on the host.

## What is actually ready

### App/package surface
- Astro static site detected from `astro.config.mjs` and `package.json`.
- `npm run build` ✅
- `npm run check` ✅
- Local preview on `http://127.0.0.1:4321/` returned `HTTP/1.0 200 OK` ✅
- Output mode is static and build artifacts emit to `dist/`.

### Deployment target surface actually available
- Intended target per spec: **Vercel**.
- Vercel CLI binary exists on host: `Vercel CLI 54.4.1`.
- But this workspace has:
  - no `.vercel/project.json`
  - no `vercel.json`
  - no `~/.vercel` auth/config directory found
- `vercel whoami` did not complete non-interactively, which is consistent with missing login/auth usability for unattended deploy from this session.

## Required gate reachability

### 1) cyber-neo before internet exposure
**Status: not reachable in the required form**

Evidence:
- `command -v cyber-neo` → not found
- `cyber-neo --help` → command not found

What does exist:
- A vendored reference copy under `reference/cyber-neo/`
- Helper scripts such as:
  - `reference/cyber-neo/skills/cyber-neo/scripts/scan_secrets.py`
  - `reference/cyber-neo/skills/cyber-neo/scripts/check_lockfiles.py`

Important nuance:
- Running the vendored secret scanner against repo root produces many hits from the **reference corpus itself** (example patterns embedded in docs/scripts), so that is **not equivalent to a clean cyber-neo gate pass for the app**.
- Therefore the required security gate is **not satisfied**.

### 2) all-deploy before final deploy analysis
**Status: not reachable in the required form**

Evidence:
- `command -v all-deploy` → not found
- `all-deploy --help` → command not found

What does exist:
- A vendored reference copy under `reference/all-deploy/`
- Local audit helper script: `reference/all-deploy/scripts/audit.py`

Important nuance:
- The local audit script is **not** the same as having the deploy gate installed/usable as the required operator flow.
- Running the local audit script on repo root fails immediately on gate conditions and also misfires on vendored reference material.
- Therefore the required final deploy-analysis gate is **not satisfied**.

## Concrete blockers found

### Blocker A — not a git repo
Evidence:
- `git status` from `/root/projects/storm-venture-pm-web` → `fatal: not a git repository`

Impact:
- `all-deploy` Phase 0 cloud prerequisites require git repo state.
- No clean HEAD / no remote can be established from the current folder state.

### Blocker B — no callable cyber-neo gate
Evidence:
- binary/command absent from PATH.

Impact:
- Cannot perform the required “cyber-neo before internet exposure” gate in the expected operational path.

### Blocker C — no callable all-deploy gate
Evidence:
- binary/command absent from PATH.

Impact:
- Cannot perform the required “all-deploy before final deploy analysis” gate in the expected operational path.

### Blocker D — Vercel deploy path is incomplete
Evidence:
- CLI present, but no workspace link and no visible host auth state:
  - no `.vercel/project.json`
  - no `~/.vercel`
- `vercel whoami` did not complete non-interactively.

Impact:
- Even if we ignored the required gates, preview/staging deploy is not yet an unattended, ready-to-run operation from this session.

### Blocker E — missing `.gitignore`
Evidence:
- `.gitignore` absent at repo root.

Impact:
- Fails bundled deploy-audit expectations.
- Increases risk of accidentally tracking deploy metadata or secrets once repo is initialized.

### Blocker F — unresolved production inputs remain
Evidence in `src/data/site.ts`:
- `PLACEHOLDER_PHONE`
- `PLACEHOLDER_ADDRESS_LINE_1`
- `PLACEHOLDER_CITY`
- `PLACEHOLDER_ZIP`
- `PLACEHOLDER_PORTAL_URL`
- `PLACEHOLDER_MAINTENANCE_URL`
- OG image still placeholder asset path (`/og-image.png` noted as placeholder)

Impact:
- These are **not blocking local preview/build**.
- They are **blocking clean internet launch readiness** unless leadership explicitly accepts email-routing fallbacks and temporary non-final metadata.

## Non-blocking observations

- The app code itself appears launchable as a static-first site.
- Phase 3 remediation appears to have removed customer-visible `PENDING` UI from the rendered experience, replacing it with neutral fallback behavior.
- Tenant portal and maintenance flows degrade to email routing rather than broken links, which is safer than exposed placeholders.

## Why staging cannot proceed now

A direct Vercel preview deploy is **close**, but not ready under the required process controls.

To proceed correctly, the environment needs:
1. an actual git repo / remote-backed deployment working tree,
2. reachable `cyber-neo` gate execution,
3. reachable `all-deploy` gate execution,
4. Vercel authentication and project linkage.

Until those exist, Phase 4 is blocked on **deployment/process readiness**, not on site build quality.

## Recommended next actions

### Priority 1 — restore a proper deployment working tree
1. Rehydrate this project as a real git repo (or move into the canonical repo clone).
2. Confirm `git remote -v` against the intended origin.
3. Add a root `.gitignore` that covers at minimum:
   - `.env`
   - `.vercel`
   - `node_modules`
   - `dist`
   - typical local/runtime artifacts

### Priority 2 — make the required gates runnable
4. Install or otherwise expose the **actual** `cyber-neo` execution path required by ops notes.
5. Install or otherwise expose the **actual** `all-deploy` execution path required by ops notes.
6. Re-run both gates against the **app surface**, excluding vendored `reference/` corpora if those tools support scoping/excludes.

### Priority 3 — complete Vercel staging readiness
7. Authenticate Vercel (`vercel whoami` must succeed non-interactively in-session).
8. Link the workspace to the correct Vercel project (`.vercel/project.json` should exist afterward).
9. Pin Node runtime for deploy reproducibility (`.nvmrc` or `engines.node`).

### Priority 4 — close remaining launch inputs
10. Replace remaining site placeholders in `src/data/site.ts` with final values, or explicitly approve temporary fallback launch behavior for staging only.
11. Add final OG/trust asset package if internet-visible preview will be shared externally.

## Bottom line

- **Can staging deploy proceed now?** No.
- **Is the website itself build-ready?** Yes.
- **Is there an actually runnable public deploy path on this host right now?** Not end-to-end.
- **What is the narrowest truth?** The app is ready for a Vercel preview once the workspace is restored to a real deployable repo and the required `cyber-neo` + `all-deploy` gates are made reachable and passed.
