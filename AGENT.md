# AGENTS.md — Camp J Homes

## Project Context

Before making changes, read `PRODUCT.md` to understand the business, application features, pricing, and current limitations.

This project is a React + Vite application for Camp J Homes.

## Development Principles

- Keep code understandable, maintainable, and beginner-friendly.
- Prefer simple solutions over unnecessary abstractions.
- Reuse existing components and patterns when appropriate.
- Avoid adding unnecessary dependencies.
- Do not introduce complex architecture without a clear reason.
- Keep business data separate from UI components where appropriate.

## Working with the Developer

The developer is actively learning React and software development.

When implementing changes:

1. Explain the proposed approach before making significant changes.
2. Break larger tasks into manageable steps.
3. Explain unfamiliar React concepts and important code decisions.
4. Avoid replacing large portions of working code without a reason.
5. Mention which files are being changed and why.
6. Clearly explain any new dependencies or tools.
7. Do not hide important technical decisions behind unexplained abstractions.

The goal is to improve the application while helping the developer understand how it works.

## Project Structure

Follow the existing project structure:

- `src/components/` — reusable interface components.
- `src/pages/` — application pages.
- `src/data/` — structured application data.
- `src/services/` — service-related logic.
- `src/styles/` — CSS stylesheets.
- `public/` — public assets.

Do not create additional folders unless they serve a clear purpose.

## React Guidelines

- Use functional components and React hooks.
- Use `useState` for component state when appropriate.
- Use `useEffect` only when an effect is necessary.
- Keep components focused on their responsibilities.
- Use meaningful component, variable, and function names.
- Avoid unnecessary prop drilling and duplicated state.
- Follow existing React Router conventions.
- Keep event handlers readable.

## Styling Guidelines

- Follow the established Camp J Homes design direction.
- Maintain consistency across sections and components.
- Prioritize responsive layouts.
- Avoid unnecessary CSS duplication.
- Prefer updating existing styles over adding conflicting overrides.
- Check mobile, tablet, and desktop layouts after significant UI changes.
- Use available brand assets instead of introducing unrelated visuals.

## Business Data Rules

Read `PRODUCT.md` before changing business-related information.

Important rules:

- Never invent accommodation prices or capacities.
- Never assume unclear pricing rules.
- Preserve confirmed additional-person charges.
- Keep accommodation and day-tour data consistent with their data files.
- Do not fabricate availability, testimonials, or property photographs.

## Feature Implementation Rules

Before implementing a new major feature:

1. Understand the existing implementation.
2. Identify the files that need to change.
3. Explain the proposed solution.
4. Confirm important requirements that are still unclear.
5. Implement incrementally.
6. Verify that existing functionality still works.

Do not implement a real booking, authentication, payment, or database system without an agreed plan.

## Testing and Verification

After making changes, use the available project checks when appropriate:

```bash
npm run lint
npm run build
```

For UI changes, also inspect the affected pages and test responsive layouts.

Never claim a test passed unless it was actually executed successfully.

## Git Guidelines

- Do not overwrite unrelated user changes.
- Do not delete files without explaining why.
- Avoid unnecessary dependencies and generated files in commits.
- Keep commits focused on related changes.
- Do not commit secrets, credentials, or environment files.

## Final Response After Changes

When finishing a task, explain:

- What changed.
- Which files were affected.
- Important implementation details.
- Tests performed and their results.
- Any remaining issues or limitations.

Keep explanations straightforward and easy to understand.
