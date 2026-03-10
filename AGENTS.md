# AGENTS.md

## Project Overview
This project is a Vue 3 + Vite + TypeScript frontend project.
State management uses Pinia.
Routing uses vue-router.
API is currently mocked with local json files imported into src/api/mock.ts style modules.

## Primary Goal
Generate production-style frontend code from requirement documents.
Prefer modifying existing files over creating unnecessary duplicates.

## Architecture Rules
- Pages go in `src/views`
- Reusable UI goes in `src/components`
- Pinia stores go in `src/stores`
- API functions go in `src/api`
- Type definitions go in `src/types`
- Mock json files go in `src/mock`
- Router definitions go in `src/router`

## Coding Rules
- Use Vue 3 `<script setup lang="ts">`
- Use TypeScript types/interfaces for API response and view model
- Avoid any unless necessary
- Keep components focused and small
- Prefer composable and readable code
- Do not add libraries unless explicitly required
- Do not delete user-authored requirement docs

## Workflow Rules
When implementing a feature:
1. Read `ai/workflow.md`
2. Read `ai/rules.md`
3. Read `docs/api.md`
4. Read the current requirement file in `jira/`
5. Create or update types
6. Create or update mock data and api modules
7. Create or update store
8. Create or update page/components
9. Update router if needed
10. Run build and fix errors
11. Summarize changed files