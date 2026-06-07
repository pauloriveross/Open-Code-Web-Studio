---
report-id: {{id}}
target: {{url-or-build}}
date: {{date}}
owner: {{name}}
status: Draft | Final
---

# Performance Report — {{target}}

## Test Conditions

- **Device:** {{device-class — Moto G4 / mid-range mobile / desktop}}
- **Network:** {{4G throttling / 3G / WiFi / cable}}
- **CPU throttling:** {{4x slowdown / none}}
- **Build:** {{commit-or-version}}

## Core Web Vitals

| Metric | Value | Target | Status |
|---|---|---|---|
| LCP | {{value}} | {{target}} | Pass / Fail |
| INP | {{value}} | {{target}} | Pass / Fail |
| CLS | {{value}} | {{target}} | Pass / Fail |
| TTFB | {{value}} | {{target}} | Pass / Fail |
| FCP | {{value}} | {{target}} | Pass / Fail |

## Bundle Analysis

| Chunk | Size | Gzipped | Notes |
|---|---|---|---|
| {{chunk}} | {{size}} | {{gz}} | {{notes}} |

- **Initial JS:** {{X}}kb (budget: {{Y}}kb)
- **Initial CSS:** {{X}}kb (budget: {{Y}}kb)
- **Total initial transfer:** {{X}}kb

## Network

- **Requests on initial load:** {{N}}
- **Largest request:** {{url}} ({{size}})
- **Third-party requests:** {{N}} ({{size}} total)

## Runtime Profile

- **Long task (>50ms):** {{list}}
- **Layout thrashing:** {{observation}}
- **Memory usage after 5min idle:** {{mb}}

## Lighthouse / Synthetic

- **Performance:** {{score}}
- **Accessibility:** {{score}}
- **Best Practices:** {{score}}
- **SEO:** {{score}}

## Findings

### {{finding-1}}

- **Severity:** Critical | High | Medium | Low
- **Impact:** {{metric-improvement}}
- **Recommendation:** {{fix}}
- **Effort:** S | M | L

## Recommendations

1. {{rec-1}} — estimated impact: {{X}}ms LCP
2. {{rec-2}} — estimated impact: {{X}}kb bundle

## Sign-off

- [ ] {{name}}, {{date}}
