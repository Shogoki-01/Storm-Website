# Phase 4 deployment-readiness reassessment — Storm Venture Partners PM site

- Project: `storm-venture-pm-web`
- Reassessed: 2026-05-25T06:22:34Z
- Assessor: Tachikoma
- Scope: narrow unblock pass only; reversible local prep only; no public deploy attempted
- Previous report: `phase4/deployment-readiness-assessment-20260525T061439Z.md`

## Executive decision

**Staging deploy should still not proceed yet.**

This pass cleared the local-prep blockers around Claude skill reachability, missing root `.gitignore`, and missing local git initialization. However, the project is still blocked for a proper staging deploy by the remaining gate/auth/repo-state issues listed below.

## What changed in this unblock pass

### 1) Claude skill reachability improved
Installed local Claude skill symlinks under the Claude home actually used by the local binary:

- `/root/.hermes/home/.claude/skills/cyber-neo` → `reference/cyber-neo/skills/cyber-neo`
- `/root/.hermes/home/.claude/skills/all-deploy` → `reference/all-deploy`

Verification:
- Local binary remains `/root/.hermes/home/.local/bin/claude` version `2.1.150`.
- `claude --help` confirms skills resolve via `/skill-name`.
- `SKILL.md` is present at both installed skill paths.

Important nuance:
- This clears the **local Claude skill install/reachability** blocker.
- It does **not** prove either gate has been run and passed against this app.

### 2) Root `.gitignore` created
Created `/root/projects/storm-venture-pm-web/.gitignore` with at least:
- `.env`, `.env.*`, `!.env.example`, `!.env.sample`
- `.vercel/`
- `node_modules/`
- `dist/`, `.astro/`, `.next/`
- `__pycache__/`, `.venv/`, `venv/`
- `coverage/`, `*.log`
- `.vscode/`, `.idea/`, `.DS_Store`
- `tmp/`

This clears the missing-`.gitignore` blocker from the prior report.

### 3) Local git repo initialized
Initialized a local git repository at project root.

Verification:
- `git rev-parse --is-inside-work-tree` → `true`
- current branch → `main`
- `git remote -v` → no remotes configured

This clears the prior **“not a git repo”** blocker.

## Re-run evidence

### App health
- `npm run build` ✅
- `npm run check` ✅
- Local built preview served successfully at `http://127.0.0.1:4321/` and returned `HTTP/1.0 200 OK` ✅

Operational nuance:
- Background preview required explicitly sourcing Hermes/NVM Node 20.
- The host default background shell otherwise picked Node `v18.19.1`, which Astro rejected (`>=18.20.8` required).
- This reinforces that runtime pinning is still not in place.

### all-deploy audit rerun
Executed:

```bash
python3 /root/.hermes/home/.claude/skills/all-deploy/scripts/audit.py /root/projects/storm-venture-pm-web --skip-cve --json
```

Observed findings:
1. `secret.*` criticals triggered inside vendored `reference/cyber-neo/...` materials.
2. `runtime.missing.node` warning: Node version not pinned.
3. `git.dirty` critical: fresh repo has uncommitted/untracked working tree content.
4. `git.remote.missing` critical: no remote configured.

Important nuance:
- The audit is now **callable** from the installed `all-deploy` skill path.
- It is **not green**.
- The secret findings are still polluted by vendored reference material and are not a trustworthy pass/fail signal for just the app surface.

### Vercel readiness rerun
Evidence:
- `.vercel/project.json` absent
- `/root/.vercel` absent
- `/root/.hermes/home/.vercel` absent
- `vercel whoami` → `Error: No existing credentials found. Please run `vercel login` or pass "--token"`

Interpretation:
- **Vercel auth/linkage still blocks staging precisely because the workspace is not linked to a Vercel project and this host/session has no usable Vercel credentials.**
- No staging deploy was attempted.

## Blocker status: cleared vs still blocking

### Cleared in this pass
1. **Local Claude skill reachability for `cyber-neo`** — cleared
2. **Local Claude skill reachability for `all-deploy`** — cleared
3. **Root `.gitignore` missing** — cleared
4. **Project not initialized as a git repo** — cleared

### Still blocking staging / deploy-readiness
1. **`cyber-neo` gate not actually passed for this app**
   - Installed/reachable as a Claude skill now, but no trustworthy app-scoped green gate result yet.
   - Vendored reference corpus still contaminates naive scanner results.

2. **`all-deploy` gate not green**
   - Reachable now, but current audit still blocks on:
     - vendored-reference secret false positives
     - dirty tree / no initial commit state
     - missing git remote
     - missing pinned Node runtime

3. **Git remote still missing**
   - `git remote -v` is empty.
   - This remains a cloud-deploy blocker for the normal `all-deploy` flow.

4. **Working tree not clean / no commit baseline**
   - Freshly initialized repo with untracked files only.
   - This still blocks a clean deploy audit path.

5. **Vercel auth and linkage still missing**
   - No non-interactive auth state.
   - No project linkage (`.vercel/project.json` absent).
   - This still blocks staging on the intended host.

6. **Node runtime not pinned**
   - No `.nvmrc`, `.node-version`, or `engines.node` pin detected.
   - Background preview behavior showed why this matters operationally.

7. **Production placeholders remain in `src/data/site.ts`**
   - `PLACEHOLDER_PHONE`
   - `PLACEHOLDER_ADDRESS_LINE_1`
   - `PLACEHOLDER_CITY`
   - `PLACEHOLDER_ZIP`
   - `PLACEHOLDER_PORTAL_URL`
   - `PLACEHOLDER_MAINTENANCE_URL`
   - placeholder OG image path `/og-image.png`

## Narrowest truthful conclusion

- **Can staging deploy proceed now?** No.
- **What got unblocked?** Local skill installability, root `.gitignore`, and local git initialization.
- **What still blocks?** No green gate pass, no clean/committed remote-backed repo state, and no Vercel auth/linkage.
- **Precise Vercel blocker statement:** staging remains blocked because `vercel whoami` fails with no existing credentials, and the workspace is not linked to a Vercel project (`.vercel/project.json` absent).

## Files changed by this pass

- `.gitignore`
- `.git/` (local repository metadata created by `git init`)
- no application source files changed

## Recommended next unblock steps (not executed here)

1. Make an initial local commit once the workspace contents are intentionally staged.
2. Add the correct git remote for the canonical repo.
3. Pin Node runtime (`.nvmrc` or `engines.node`).
4. Re-run `all-deploy` audit with a repo/app scope that excludes vendored `reference/` corpora if the operator flow allows it.
5. Authenticate Vercel and link the workspace to the intended Vercel project.
6. Replace or explicitly defer the remaining launch placeholders.
