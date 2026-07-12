# Performance Engineering Report

This document records the production-readiness optimizations applied to the ecommerce application and the Lighthouse / Core Web Vitals metrics they target.

## Baseline

- TypeScript strict mode: passing
- ESLint (`next/core-web-vitals`): passing
- Production build: validated via `npm run build`
- Bundle analysis: run with `ANALYZE=true npm run build` (Windows PowerShell: `$env:ANALYZE='true'; npm run build`)

## Optimizations by Category

### Rendering & Hydration (TBT, INP, JS execution)

| Change | Metric |
|--------|--------|
| Split `ProductCatalogLayout` into server layout + `ProductCatalogControls` client island | TBT, INP |
| Lazy-load PDP gallery, reviews, recently viewed via `next/dynamic` | TBT, LCP |
| Lazy-load header cart/wishlist with `ssr: false` | TBT, INP |
| Removed global Zustand UI store; local state for mobile nav & filter drawer | TBT |
| Removed unused `framer-motion` dependency | Bundle size, TBT |

### Server Data & Caching (TTFB, network)

| Change | Metric |
|--------|--------|
| `React.cache()` wrappers for product/order server fetches | TTFB |
| Deduplicated `generateMetadata` + page product/order fetches | TTFB |
| SSR review + rating summary prefetch on PDP | Network, TBT |
| `revalidate = 60` on product detail routes (ISR) | TTFB |
| Mock repository delays skipped during SSR | TTFB |

### React Query (network, TBT)

| Change | Metric |
|--------|--------|
| Reviews seeded with `initialData` from server | Network, LCP |
| Cart/wishlist mutations sync cache on success instead of broad invalidation | Network, INP |
| Review mutations invalidate only affected product keys on error | Network |
| Global `gcTime` tuning (5 minutes) | Memory |

### Images & CLS (LCP, CLS)

| Change | Metric |
|--------|--------|
| `next.config.ts` AVIF/WebP formats, responsive `deviceSizes` | LCP |
| Remote image patterns configured | LCP (production CDN) |
| `motion-reduce` on product image hover transforms | CLS, a11y |
| Preserved aspect-ratio wrappers on all product images | CLS |

### Accessibility (Lighthouse Accessibility)

| Change | Metric |
|--------|--------|
| Focus trap + escape + scroll lock hooks for dialogs/drawers | Accessibility |
| Mobile navigation & filter drawer focus management | Accessibility |
| Cart item links now route to product detail (`productSlug`) | Accessibility |
| Unique `useId()` for loading state headings | Accessibility |

### SEO & Security (Best Practices, SEO)

| Change | Metric |
|--------|--------|
| Product metadata Open Graph type set to `article` | SEO |
| Security headers (HSTS, X-Frame-Options, nosniff, referrer policy) | Best Practices |
| `poweredByHeader: false` | Best Practices |

### Bundle (Performance)

| Change | Metric |
|--------|--------|
| `@next/bundle-analyzer` integrated behind `ANALYZE` env flag | DX / audit |
| Removed `framer-motion`, `zustand` | Bundle size |

## Server vs Client Decisions

| Area | Decision |
|------|----------|
| Catalog layout shell | Server |
| Search, sort, filters | Client (URL-driven interactivity) |
| Product detail static content | Server |
| Gallery, reviews, recently viewed | Client islands (lazy) |
| Cart, wishlist, checkout, profile, addresses | Client (session/local state) |
| Orders list/detail data | Server fetch |
| Theme + React Query providers | Client (required globally for header/session) |

## Verification Commands

```bash
npm run typecheck
npm run lint
npm run build
# Bundle analysis
ANALYZE=true npm run build   # macOS/Linux
$env:ANALYZE='true'; npm run build   # Windows PowerShell
```

## Residual Risks

- Lighthouse scores depend on production API latency, real image assets, and CDN configuration.
- Auth tokens remain in-memory; cookie/session hardening is a follow-up for production auth.
- `apiRequestServer` is prepared but HTTP repositories still use browser client paths when `*_DATA_SOURCE=http`.
- Run Lighthouse against a Vercel production deployment for final score validation.

## Target Scores

| Category | Target |
|----------|--------|
| Performance | ≥ 95 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |
