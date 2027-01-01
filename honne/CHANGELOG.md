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

## [honne-privacy-2027.1] — 2027-01-01

**Effective date:** 1 January 2027

- Shortened to what is different here; the rest is in the shared Privacy Policy
- Says that “Report a problem” goes to Kaido

---

## [honne-terms-2027.1] — 2027-01-01

**Effective date:** 1 January 2027

- Shortened to what is different here; the rest moved to the shared `terms.md`
- Shutting down is announced at least 30 days before (was: with enough notice)

---

## [honne-subprocessors-2027.1] — 2027-01-01

**Effective date:** 1 January 2027

- Shortened to a list of who, for what and where

---

## [honne-privacy-2026.5] — 2026-12-28

**Effective date:** 28 December 2026

- Usage statistics: the counted events are described by kind instead of one by one
- No change to what is collected, why, who receives it or how long it is kept

---

## [honne-privacy-2026.4] — 2026-12-22

**Effective date:** 22 December 2026

- The server Honne runs on is stated to be in the European Union instead of Germany, as
  Hetzner now keeps Kaperkunde's off-site backups in Finland
- No change to what is collected, who receives it or how long it is kept

---

## [honne-subprocessors-2026.3] — 2026-12-22

**Effective date:** 22 December 2026

- Hetzner Online GmbH: location stated as the European Union instead of Germany, as Hetzner
  now keeps Kaperkunde's off-site backups in Finland

---

## [honne-privacy-2026.3] — 2026-12-18

**Effective date:** 18 December 2026

- Adds reply threads: an answerer can allow replies, get a private reply link, and write back;
  the asker can reply under the answer
- Says what is held for a thread: a one-way hash that lets the link find it, the answerer's own
  copy of their answer, and each reply as an encrypted block with which side wrote it, when it
  arrived and, for replies to the asker, whether they opened it. No IP address, no browser details,
  no name or email, and not the link
- States that emailed replies are not end-to-end encrypted: an address and a reply pass through
  Honne's server and Kaperkunde's own mail server in readable form for delivery and are not
  stored by Honne, and a copy stays in the mailbox. States that a one-way tag keeps an emailed
  reply to the address the answerer typed, and that an opened reply link stays in the browser's
  history
- States that leaving an email address means an answerer is not anonymous, and that mail sent to
  an address may reach someone else
- Describes the reply link: shown once, a bearer link, cannot be restored; a thread shows the asker
  that its messages come from one writer and when they came back; an answerer can end a thread
- A limited sign-in by link can now also close replies on an answer, but cannot write a reply
- Adds counted events: a reply link is made, a reply or a follow-up is sent. The page a reply link
  opens is counted like the question page, with no visitor number
- Still true and unchanged: no access logs are kept, and the IP address is not stored with an
  answer or a reply

---

## [honne-terms-2026.2] — 2026-12-18

**Effective date:** 18 December 2026

- Covers reply threads: writing in one needs no account and the rules in section 3 apply to
  replies as they do to answers
- Says a thread is locked so that only the asker and the holder of the answerer's private reply
  link can read it
- Adds the asker's control to close replies on an answer (deleting the answer removes the thread),
  states that a new link does not close existing threads, and that an answerer can end a thread
  from their reply link
- Extends the rate-limit sentence, the harassment rule and the reporting section to replies

---

## [honne-privacy-2026.2] — 2026-12-17

**Effective date:** 17 December 2026

- Adds the usage statistics: page views by kind of page (never the link), a sign-up funnel and a
  few bare counted events (question made, paused, deleted, new link, answer sent, "Report"
  clicked), device class, browser and system, and, for askers only, the referring site, an
  approximate country and a daily-rotating visitor number from a keyed hash of the IP address
- States that people who answer a question get no visitor number, country or referring site, that
  no content, link, id, name or email is recorded, and that nothing says which question or
  answer a record was about
- Stored in Kaperkunde's own Token Center on Kaperkunde's own server; individual records kept 14
  months, daily totals that name nobody kept indefinitely; no cookie or browser storage; Do Not
  Track and Global Privacy Control honoured; legitimate interest
- Replaces "no analytics" with "no analytics service run by anyone else". Still true and
  unchanged: no access logs are kept, and the IP address is not stored with an answer

---

## [honne-subprocessors-2026.2] — 2026-12-17

**Effective date:** 17 December 2026

- Says the usage statistics go to Kaperkunde's own Token Center and that this adds no
  subprocessor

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
