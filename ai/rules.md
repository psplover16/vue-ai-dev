# AI Rules

## UI Source
UI is described in natural language by the user.
Do not assume Figma exists.

## Preferred Output Style
- Clean and practical business UI
- Simple layout first
- Prioritize readability and maintainability
- Do not overdesign

## Vue Conventions
- Use `<script setup lang="ts">`
- Separate page and reusable components
- Keep page files responsible for orchestration
- Keep reusable components dumb when possible

## Pinia Conventions
- One store per feature when reasonable
- Store handles fetch / transform / loading / error state
- Page consumes store state and actions

## API Conventions
- API modules return typed data
- Local mock data is acceptable
- mock data may import json files from `src/mock`

## Router Conventions
- Every major page should have route config
- Use lazy loading for views when practical

## Modification Rules
If user is unhappy with generated output:
- Do not rewrite everything blindly
- First read `ai/review.md`
- Apply requested changes precisely
- Preserve unrelated working code