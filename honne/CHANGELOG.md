# Honne Changelog

All notable changes to Honne legal documents are listed here.

Documents are versioned independently using git tags:

| Tag pattern | Document |
|-------------|----------|
| `honne-privacy-{year}.{revision}` | [privacy.md](privacy.md) |
| `honne-terms-{year}.{revision}` | [terms.md](terms.md) |
| `honne-subprocessors-{year}.{revision}` | [subprocessors.md](subprocessors.md) |

Company-wide documents: [CHANGELOG.md](../CHANGELOG.md) (`privacy-`).

### View a tagged version

```bash
git fetch --tags
git show honne-privacy-2026.1:honne/privacy.md
```

On GitHub: `https://github.com/kaperkunde/legal/releases/tag/<tag-name>`

When publishing a new version, commit the change, create the tag, push both, and add an entry
below. Every push to `main` publishes the documents as `@kaperkunde/legal-docs`, and Honne
picks the new version up as a dependency update, so nothing else needs bumping.

---

## [honne-privacy-2026.1] — 2026-12-17

**Effective date:** 17 December 2026

- Initial Honne Privacy Notice, written for the launch
- Says what is public (the question, its note, the share image and the display name) and what is
  encrypted (answers, with any name or email given, and the word filter)
- States the limits of the encryption in plain words: the emailed copy, the code Honne serves,
  sign-in by link, what the operator can link, passwords, reset by email, and what counts and
  times show
- Says what is held and for how long, the one session cookie, no analytics, the in-memory rate
  limit, and export and deletion
- Access logs: states that the web server keeps none, in one marked block
- Says deleting a question is the most effective way to stop abuse

---

## [honne-terms-2026.1] — 2026-12-17

**Effective date:** 17 December 2026

- Initial Honne Terms of Use
- States that Honne is free and open source (MIT licence)
- Sixteen or over, confirmed at sign-up; what is not acceptable; Kaperkunde can remove questions
  and images and close accounts, giving the reason by email
- Answers cannot be read by Kaperkunde, so Kaperkunde cannot moderate them; the asker controls the link (pause, new
  link, delete answers, require a name, word filter)
- Anonymity does not hold against a lawful legal order; data is disclosed only on a formal legal
  demand; reports go to abuse@kaperkun.de

---

## [honne-subprocessors-2026.1] — 2026-12-17

**Effective date:** 17 December 2026

- Initial Honne Subprocessor List: Hetzner for the server and backups; no mail provider, because
  mail is sent by Kaperkunde's own mail server
