# Otacon QA — Round 1

Project: Storm Venture Partners Property Management Website
Date: 2026-05-25
Phase: 3
Verdict: FAIL

## Scope tested
- Homepage
- Primary nav and footer nav
- CTA links
- Contact flow / mailto behavior
- Tenant-resource routes
- FAQ interactions
- Console/runtime errors on sampled pages

## Findings
### High — blocks Phase 4
1. Customer-facing placeholder/trust-breaker content was visible on live pages.
   - Homepage proof/stats area showed `⚠ PENDING`
   - Footer exposed pending phone/address/legal labels
   - `/pay-rent/` exposed placeholder-led portal copy

### Medium
2. Homepage trust/proof module felt unfinished.
3. Header nav density looked tight and was flagged as a mobile-risk area.

## Validated working
- Expected routes returned 200 OK
- No JS/runtime errors observed during sampled pass
- FAQ interactions worked
- Contact page behavior worked
- Tenant-resource routes were live and internally linked

## Remediation status
- Round 1 fixes applied after QA:
  - Removed visible `PENDING` / placeholder language from homepage trust strip
  - Replaced placeholder-led pay-rent messaging with neutral support copy
  - Replaced visible phone/address/legal placeholder badges with customer-safe fallback copy
  - Silenced Astro structured-data/check hints

## Remaining launch-hardening inputs
These remain intentionally unresolved but are now tracked out of the customer UI:
- Business phone
- Office address
- Resident portal URL
- Maintenance request URL
- Legal/fair-housing policy links
- Final branded OG image / trust assets
