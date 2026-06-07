---
description: "Author the user-facing changelog. Group by Added, Changed, Fixed, Removed. Use semantic versioning. Read by humans, not just machines."
---

# Changelog

Write the changelog entry for a release.

## Process

1. **Get the version** (semver) and the list of merged stories since the last release.
2. **Group** by:
   - **Added** — new features
   - **Changed** — changes in existing functionality
   - **Deprecated** — soon-to-be removed features
   - **Removed** — features removed this release
   - **Fixed** — bug fixes
   - **Security** — security fixes (CVE if applicable)
3. **For each entry**, write in user language (not internal jargon). Lead with the user value, not the implementation.
4. **Link** to the relevant FDSD, story, or doc.
5. **Output** to `CHANGELOG.md` (append, don't replace) and `production/releases/<version>/changelog.md`.

A changelog is a contract with users. Don't bury fixes in feature announcements. Don't use marketing fluff.

**Verdict: COMPLETE** — changelog written.
