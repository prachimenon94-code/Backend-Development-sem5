# Experiment 04: Responsive Web Pages with Bootstrap and Tailwind CSS

Implements the same responsive landing page (navbar, hero, 3-card services grid, responsive contact form, and footer) using both Bootstrap 5 and Tailwind CSS.

## Files

- [exp04-bootstrap.html](./exp04-bootstrap.html) — Component-based implementation using Bootstrap 5.3.3 CDN.
- [exp04-tailwind.html](./exp04-tailwind.html) — Utility-first implementation using Tailwind CSS CDN.

## Comparison (Exercise 3)

| Metric / Aspect | Bootstrap (`exp04-bootstrap.html`) | Tailwind (`exp04-tailwind.html`) |
|---|---|---|
| Approach | Component classes (`card`, `btn`, `navbar`) | Atomic utility classes (`px-4`, `rounded-xl`, `flex`) |
| Readability | Shorter `class=""` strings, standard Bootstrap conventions | Longer `class=""` strings, styling visible inline without reading CSS |
| Customization | Requires Sass overrides or custom CSS | Direct composition via utility tokens |
