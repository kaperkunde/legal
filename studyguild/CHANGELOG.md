# Study Guild Changelog

All notable changes to Study Guild legal documents are listed here.

Documents are versioned independently using git tags:

| Tag pattern | Document |
|-------------|----------|
| `studyguild-privacy-{year}.{revision}` | [privacy.md](privacy.md) |
| `studyguild-terms-{year}.{revision}` | [terms.md](terms.md) |
| `studyguild-subprocessors-{year}.{revision}` | [subprocessors.md](subprocessors.md) |

Company-wide documents: [CHANGELOG.md](../CHANGELOG.md) (`privacy-`).

### View a tagged version

```bash
git fetch --tags
git show studyguild-privacy-2026.1:studyguild/privacy.md
```

On GitHub: `https://github.com/kaperkunde/legal/releases/tag/<tag-name>`

When publishing a new version, commit the change, create the tag, push both, and add an entry
below. Every push to `main` publishes the documents as `@kaperkunde/legal-docs`, and Study
Guild picks the new version up as a dependency update (Renovate), so nothing else needs bumping.

---

## [studyguild-privacy-2027.1] — 2027-01-01

**Effective date:** 1 January 2027

- Shortened to what is different here; the rest is in the shared Privacy Policy

---

## [studyguild-terms-2027.1] — 2027-01-01

**Effective date:** 1 January 2027

- Shortened to what is different here; the rest moved to the shared `terms.md`
- Shutting down is announced at least 30 days before (was: with enough notice)

---

## [studyguild-subprocessors-2027.1] — 2027-01-01

**Effective date:** 1 January 2027

- Shortened to a list of who, for what and where

---

## [studyguild-privacy-2026.10] — 2026-12-28

**Effective date:** 28 December 2026

- Shorter: describes kinds of data, purposes and access instead of listing features. Rights,
  legal bases, recipients, transfers and retention periods are unchanged, and so is the text on the
  processor for spoken words
- "An assistant you connect" describes two levels of access, reading and acting for you; the consent
  page lists the exact permissions. It no longer says that you tick a box for the second
- Newly stated, though not new in the product: feedback you send about Study Guild goes to Kaido,
  Kaperkunde's own support system, with your email address and whether it is verified, your
  member id, the site it came from and whether you sent it yourself or through an assistant

---

## [studyguild-privacy-2026.9] — 2026-12-22

**Effective date:** 22 December 2026

- The servers and the backups are stated to be in the European Union instead of Falkenstein,
  Germany: since 15 December 2026 the off-site copies of the backups are kept by Hetzner in
  Finland
- No change to what is collected, who receives it or how long it is kept

---

## [studyguild-subprocessors-2026.6] — 2026-12-22

**Effective date:** 22 December 2026

- Hetzner Online GmbH: location stated as the European Union instead of Falkenstein, Germany,
  as Hetzner now keeps Kaperkunde's off-site backups in Finland

---

## [studyguild-privacy-2026.8] — 2026-12-16

**Effective date:** 16 December 2026

- New optional pronunciation audio ("spoken word"): only when a card's author switches it on for a
  side of a card and picks a language, that side's text and the author's member id go to
  Kaperkunde's Token Center, which passes the text alone to OpenAI (United States) to make speech;
  the MP3 is stored in Study Guild's database with the card and played to members who study it
- OpenAI receives card text only, never a name or email; the member id goes to the Token Center
  only, for usage records; Kaperkunde pays, members are not charged; an assistant a member has
  connected can switch it on for the member's own cards
- How long: as long as the card; removed when the author switches it off, deleted with the card
- The Token Center paragraph now says it is also used for this
- Adds information about data that begins to be handled; nothing a member could rely on is taken
  away

---

## [studyguild-subprocessors-2026.5] — 2026-12-16

**Effective date:** 16 December 2026

- OpenAI, L.L.C. added, through Kaperkunde's Token Center, for optional pronunciation audio: the
  text of a card side whose author asked for it; United States, safeguards as in §6 of the
  Privacy Policy; what it receives is not used to train its models
- The Token Center is described as Kaperkunde's own service and not a subprocessor

---

## [studyguild-privacy-2026.7] — 2026-12-07

**Effective date:** 7 December 2026

- Usage statistics: Kaperkunde counts how Study Guild's pages are used, signed-in pages included: the page with any name, number or
  token in the address taken out, the referring site, campaign tag, invite or referral code from a
  link, device class with browser and operating system, approximate country, and a daily-changing
  visitor number from a hashed IP address; no raw IP address, no account or name, no cookie and
  nothing kept in the browser
- Kept in Kaperkunde's own Token Center on its own server, used by Kaperkunde alone and never sold;
  individual records 14 months, daily totals that name nobody indefinitely; legitimate interest, so
  no consent is asked; Do Not Track and Global Privacy Control are honoured; an invite or referral
  code is removed from the statistics when its owner's account is deleted
- Adds information about statistics that begin to be collected; nothing a user could rely on is
  taken away

---

## [studyguild-privacy-2026.6] — 2026-12-05

**Effective date:** 5 December 2026

- Invite links and who joined through them are now kept by Kaperkunde's Token Center instead of
  Study Guild; a friend who opens a link skips the waiting list; the administrator sees the
  records, with a weekly summary of counts; an invite code from Kaperkunde is recorded as the code
  that let an account in
- What an invitation earns: 50 XP once the friend has studied for seven days, at most ten a month,
  and one streak freeze for the friend
- How long: as long as both accounts; deleting an account deletes its links and the invitations
  it received, those it made stay with the name taken off; daily totals that name nobody are kept
- Only adds information; nothing a user could rely on is taken away

---

## [studyguild-privacy-2026.5] — 2026-12-03

**Effective date:** 3 December 2026

- New waiting list for accounts made while Study Guild is in testing, kept by Kaperkunde's Token
  Center: the address, whether it is verified, the name members see, the decision and its date;
  the administrator is emailed about each sign-up; the notice says what is held back until an
  account is let in, which mails are sent, and that accounts from before the list are not on it
- The Token Center is named as Kaperkunde's own service, used for this alone, and not a
  subprocessor
- How long an entry is kept: deleted with the account (the app asks the Token Center to delete it); an application that is turned down is kept 12 months, then deleted automatically
- Only adds information; nothing a member could rely on is taken away

---

## [studyguild-privacy-2026.4] — 2026-11-25

**Effective date:** 25 November 2026

- Embeddings: the processor is named as MongoDB, Inc. (Voyage AI embeddings), used through its
  EU endpoint, so the text is processed in the EU; the US-parent transfer rests on its DPA
  (standard contractual clauses and the EU-US Data Privacy Framework); card text is not used
  for training

---

## [studyguild-subprocessors-2026.4] — 2026-11-25

**Effective date:** 25 November 2026

- Voyage AI Innovations, Inc. replaced by MongoDB, Inc. (Voyage AI embeddings), EU endpoint,
  DPA with SCCs and the DPF, training switched off

---

## [studyguild-privacy-2026.3] — 2026-11-24

**Effective date:** 24 November 2026

- Says where copies exist: Hetzner's automatic server snapshots (seven daily, kept about seven
  days, in Germany), as a fact and not a promise to restore; deleted data can remain in them
  for about that long
- Beta paragraph: no promise to keep, back up or restore data on either site
- Logs described as they are: application logs only (errors and job outcomes), no access log,
  none sent elsewhere, limited by size and gone at the next deploy, no fixed period

---

## [studyguild-terms-2026.3] — 2026-11-24

**Effective date:** 24 November 2026

- §5: free, provided as it is and at your own risk; no promise to keep, back up or restore data,
  on the main site or the beta; download from Settings and keep your own copy; liability limited
  only to the extent the law allows (not for intent or gross negligence); the beta uses the
  same account and data with newer features that may have bugs and carries no extra promise

---

## [studyguild-subprocessors-2026.3] — 2026-11-24

**Effective date:** 24 November 2026

- Hetzner's row names the automatic server snapshots

---

## [studyguild-privacy-2026.2] — 2026-11-23

**Effective date:** 23 November 2026

- Says exactly what is public (XP, level, streak, best streak, guild memberships with per-guild
  XP, Contribution Points, feats, member since, the XP and contributor leaderboards, card pages
  with their history and per-reason feedback counts, never who gave it) and what is private
  (per-card progress, sessions, hidden cards, votes, reports made, email, full name, time zone)
- "What we hold": feats, banners and banner votes, hidden cards, reports, last visit and
  notification state; retention row for a guild you left (30 days) and for reports
- Cookies named precisely: the sign-in cookie and `sg_invite` (invite code only, 30 days)
- Email described in two classes, essential account mail and optional study notifications with
  a switch each and one-click unsubscribe; still no marketing mail
- Connector section: name and email, staying connected, and acting for you, now including
  starting or resuming a study session and recording answers
- Export and deletion are Settings buttons first, email second; deletion rules unchanged
- A paragraph on the beta front door and its shared accounts and data
- Hetzner located in Falkenstein, Germany; VAT number added to the header
- Short statement of legal bases; rate-limit wording corrected
- Matches the built code: card pages, moderation and age records, streak-notice state, report
  digest, what the export covers and exactly what deletion erases or keeps, the nightly sweep
  of expired sessions, links and tokens
- Age: 16 or over confirmed at sign-up (only the confirmation is kept), accounts of under-16s
  closed with reasons, parents can write to privacy@ or support@; the username chosen at
  sign-up is the public name; a connected assistant's own terms and age rules also apply

---

## [studyguild-terms-2026.2] — 2026-11-23

**Effective date:** 23 November 2026

- §1, §5: still being tested, may lose data, and the beta shares data with the main site
- §2: licence made non-exclusive and explicit about hosting, adapting (cropping, re-encoding,
  embeddings) and service providers, and extended to banners; editing another member's card
  needs guild membership and 7 study days; a confirmation that you may share what you add
- §4: reports and decisions aligned with the new shared Notice-and-Action Policy (hide or
  remove cards, pictures, banners and guilds, limit or suspend accounts; reasons to both
  parties); automatic duplicate and edit checks described
- §6: delete the account from Settings; §8: the closed EU ODR platform no longer linked
- §1: age confirmation at sign-up, closure with reasons if the holder is under 16, and the
  username chosen at sign-up is the public name
- VAT number added to the header

---

## [studyguild-subprocessors-2026.2] — 2026-11-23

**Effective date:** 23 November 2026

- Hetzner located in Falkenstein, Germany; VAT number added to the header

---

## [studyguild-privacy-2026.1] — 2026-09-28

**Effective date:** 28 September 2026

- Initial Study Guild Privacy Notice, written for the production launch
- Leads with the fact that guilds are public: every card, picture and guild description is
  published on the open web, listed for search engines and AI crawlers, and reachable by
  members' connected assistants; a member's public name (username, else first name and last
  initial) stands beside their cards, on guild pages, on the leaderboard and on their invite
  link
- Lists everything the app holds, including the per-answer training history, the duplicate
  decision log, invitation credits and the hashed tokens of connected assistants
- Retention periods stated: sessions 30 days from last use, sign-in links 10 minutes, reset
  links 1 hour, the invitation cookie 30 days, unattached pictures 1 day, server logs 30 days,
  assistant tokens 1 hour (access) and 60 days (refresh)
- Names the two processors: Hetzner for the servers in the EU, and Voyage AI in the United
  States for the text embeddings behind the duplicate check, guild-name check, edit-drift
  check and search — with exactly which text is sent, that nothing identifying a member goes
  with it, that it is processed under Voyage AI's data processing agreement, and that
  Kaperkunde has opted out of Voyage AI's training use so each text is deleted once processed
- Records that daily reminders are on at sign-up, at 20:00 in the member's zone, and turn off
  in one click from every reminder or in Settings; no marketing mail
- Defers to the company-wide [Privacy Policy](../privacy.md) for rights, the supervisory
  authority, transfers, security and the minimum age, rather than restating them
- Export and deletion on request to privacy@kaperkun.de, with what deletion removes and what
  stays with the guilds

---

## [studyguild-terms-2026.1] — 2026-09-28

**Effective date:** 28 September 2026

- Initial Study Guild Terms of Use
- §2 sets out the licence a member gives by adding a card, picture, guild or edit: Kaperkunde
  may store and publish it as part of Study Guild, and every member may study, hold, vote on
  and improve it. A card is the member's to delete while its score is 0 or below; once voted
  up it belongs to the guild and stays, credited to the member's public name or to "a former
  member" after the account is gone
- §4 gives the notice-and-action route: reports to abuse@kaperkun.de, a decision with reasons
  to both the reporter and the member concerned, and a second look on request
- Published rather than gated: there is no acceptance step, and creating an account is what
  accepts them

---

## [studyguild-subprocessors-2026.1] — 2026-09-28

**Effective date:** 28 September 2026

- Initial Study Guild Subprocessor List: Hetzner for the servers, and Voyage AI Innovations,
  Inc. for text embeddings, with what each receives; records the Voyage AI DPA and that
  Kaperkunde has opted out of the training use its terms (§3) otherwise allow, so texts are
  deleted after processing
- Records that an AI assistant a member connects, and a site an assistant fetches a picture
  from, are not Kaperkunde subprocessors, and that public guild pages being read by crawlers is
  publication rather than a transfer
