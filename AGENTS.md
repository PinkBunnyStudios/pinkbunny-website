# PinkbunnyStudios Homepage: Project Instructions (GEMINI.md)

Welcome to the central command for the PinkbunnyStudios Official Website. This file serves as the foundational architectural and workflow guide for all agents and contributors.

## 1. Core Architecture

- **Framework:** React 19 (TypeScript), SPA estática
- **Build Tool:** Vite
- **Styling:** Tailwind CSS 4 + `@pinkbunny/design-system`.
- **State Management:** TanStack Query for server data; React hooks for UI state. Redux Toolkit only when global state appears.
- **Production Server:** Nginx (for serving the static distribution bundle with SPA routing)
- **Containerization:** Docker & Docker Compose for isolation, consistency, and dev-to-prod alignment.

## 2. Workspace Conventions

- **Components:** Functional components only. Use PascalCase for filenames and directory names.
- **File Structure:** feature-based. See `CLAUDE.md` and `.claude/rules/`, the source of truth.
- **Naming:** camelCase for variables/functions; PascalCase for Types/Interfaces/Components.

## 3. Engineering Mandates

- **Type Safety:** 100% TypeScript coverage. No `any`.
- **Testing:** Vitest for unit/integration tests.
- **Performance:** Optimize for LCP and minimal bundle size.

## 4. Containerization & Environment Orchestration

We maintain container parity across environments using Docker:

- **Local Dev:** Handled via @Dockerfile.localdev. It runs the Vite dev server with host binding and filesystem polling to ensure seamless hot-reloading on Windows hosts.
- **Production Build:** Handled via @Dockerfile which performs a multi-stage compilation using Node 22 and packages the static assets into Nginx Alpine.
- **Nginx Config:** Custom @nginx.conf ensures proper SPA routing (fallback to `index.html`), performance headers, and cache-control rules.
- **Orchestration:** @docker-compose.yml configures the services, while @Makefile provides simple shortcuts for developers:
    - `make dev` starts the local development environment (`http://localhost:5173`)
    - `make prod` spins up the production Nginx server (`http://localhost:8080`)
    - `make test` runs Vitest tests inside the container
    - `make down` stops and cleans up the running containers
    - `make build-dev` and `make build-prod` trigger container rebuilds

## 5. Sub-Agent Coordination

- Use `context_optimizer` for large refactors.
- Use `uxui_designer` for aesthetic feedback.

---
*Authorized by Agent Pinky*
