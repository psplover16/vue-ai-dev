# AI Workflow

## For New Feature
1. Read requirement document from `jira/`
2. Summarize feature goal
3. Identify page, components, store, api, types, route changes
4. Create typed mock data structure if backend is not ready
5. Implement API module
6. Implement Pinia store
7. Implement page and child components
8. Register router
9. Run `npm run build`
10. Fix build errors
11. Output a short implementation summary

## For Revision
1. Read `ai/review.md`
2. Compare requested revision with current implementation
3. Change only what is needed
4. Keep naming / architecture stable
5. Run `npm run build`
6. Output a short revision summary

## Guardrails
- Do not introduce large dependencies without explicit need
- Do not refactor unrelated modules
- Do not remove comments from requirement files
- Keep code understandable for junior developers