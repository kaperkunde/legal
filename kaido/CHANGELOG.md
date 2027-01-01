# Kaido Changelog

All notable changes to Kaido legal documents are listed here.

Documents are versioned independently using git tags:

| Tag pattern | Document |
|-------------|----------|
| `kaido-privacy-{year}.{revision}` | [privacy.md](privacy.md) |
| `kaido-terms-{year}.{revision}` | [terms.md](terms.md) |
| `kaido-subprocessors-{year}.{revision}` | [subprocessors.md](subprocessors.md) |

Company-wide documents: [CHANGELOG.md](../CHANGELOG.md) (`privacy-`).

### View a tagged version

```bash
git fetch --tags
git show kaido-privacy-2026.1:kaido/privacy.md
```

On GitHub: `https://github.com/kaperkunde/legal/releases/tag/<tag-name>`

When publishing a new version, commit the change, create the tag, push both, and add an entry
below. Every push to `main` publishes the documents as `@kaperkunde/legal-docs`.

---

## [kaido-privacy-2027.1] — 2027-01-01

**Effective date:** 1 January 2027

- Shortened to what is different here; the rest is in the shared Privacy Policy
- Corrected: OpenAI’s Codex also works on fixes, log files are kept for 30 days, and confirming an address sets a sign-in cookie

---

## [kaido-terms-2027.1] — 2027-01-01

**Effective date:** 1 January 2027

- Shortened to what is different here; the rest moved to the shared `terms.md`

---

## [kaido-subprocessors-2027.1] — 2027-01-01

**Effective date:** 1 January 2027

- Shortened to a list of who, for what and where
- Adds OpenAI, already in use

---

## [kaido-privacy-2026.2] — 2026-12-28

**Effective date:** 28 December 2026

- The id an app sends with a report is no longer called a hashed id: an app may send its own id for
  you as it is

---

## [kaido-privacy-2026.1] — 2026-12-22

**Effective date:** 22 December 2026

- Initial Kaido Privacy Notice, for Kaperkunde's own install at support.kaperkun.de

---

## [kaido-terms-2026.1] — 2026-12-22

**Effective date:** 22 December 2026

- Initial Kaido Terms of Use

---

## [kaido-subprocessors-2026.1] — 2026-12-22

**Effective date:** 22 December 2026

- Initial list: Hetzner, Voyage AI, Anthropic and GitHub
