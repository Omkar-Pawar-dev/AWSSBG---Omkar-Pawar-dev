# AWS SBG @ RMDSTIC

Official student-builder community website for **AWS Student Build Guild (AWS SBG) — RMDSTIC, Pune** (Founding Chapter).

> Building Tomorrow's Innovators, Today.

## Overview

A hands-on student builder community focused on cloud engineering, AI & emerging tech, workshops, hackathons, real-world project development, and industry mentorship.

## Local Development

```powershell
npm install
npm run dev
```

## Verification

```powershell
npm run typecheck
npm run test
npm run build
```

## Branching & CI/CD

- All feature and fix work happens on short-lived branches (`feat/...`, `fix/...`) off `dev`.
- Pull requests and pushes to `dev` run GitHub Actions CI (`typecheck`, `test`, `build`).
- Passing `dev` builds can be promoted to `main` via the `Promote dev to main` workflow, keeping `main` clean of internal development logs.
