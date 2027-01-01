# Changelog

All notable changes to Kaperkunde legal documents in this repository are listed here.

Documents are versioned independently using git tags:

| Tag pattern | Document |
|-------------|----------|
| `privacy-{year}.{revision}` | [privacy.md](privacy.md) |
| `terms-{year}.{revision}` | [terms.md](terms.md) |
| `notice-and-action-{year}.{revision}` | [notice-and-action.md](notice-and-action.md) |

Product-specific documents have changelogs of their own:
[hosting/CHANGELOG.md](hosting/CHANGELOG.md) (`hosting-tos-`, `hosting-aup-`, `hosting-subprocessors-`)
[lorespawner/CHANGELOG.md](lorespawner/CHANGELOG.md) (`lorespawner-privacy-`, `lorespawner-terms-`, `lorespawner-subprocessors-`)
[studyguild/CHANGELOG.md](studyguild/CHANGELOG.md) (`studyguild-privacy-`, `studyguild-terms-`, `studyguild-subprocessors-`)
[honne/CHANGELOG.md](honne/CHANGELOG.md) (`honne-privacy-`, `honne-terms-`, `honne-subprocessors-`)
[pcpgg/CHANGELOG.md](pcpgg/CHANGELOG.md) (`pcpgg-privacy-`, `pcpgg-terms-`, `pcpgg-subprocessors-`)
[pcp/CHANGELOG.md](pcp/CHANGELOG.md) (`pcp-privacy-`, `pcp-terms-`, `pcp-iphone-`)
[aj/CHANGELOG.md](aj/CHANGELOG.md) (`aj-terms-`)
and [kaido/CHANGELOG.md](kaido/CHANGELOG.md) (`kaido-privacy-`, `kaido-terms-`, `kaido-subprocessors-`).

### View a tagged version

```bash
git fetch --tags
git show privacy-2026.2:privacy.md
```

On GitHub: `https://github.com/kaperkunde/legal/releases/tag/<tag-name>`

When publishing a new version, commit the change, create the tag, push both, and add an entry below.

---

## [privacy-2027.3] — 2027-01-01

**Effective date:** 1 January 2027

- Rewritten shorter as the one policy for every app: what we stand for, one table of data with purpose and legal ground, one general rule for how long we keep it, and one table of providers. §2.5 stays AJ’s; the other sections are renumbered
- Names **Orq.ai** (AJ and Lore Spawner) and, for Kaido and Lore Spawner, **OpenAI**, which were already in use or on offer
- How long: records tied to an account go when it is deleted, except what the law makes us keep. The exceptions are named
- The rights and the 16-year age limit are unchanged

---

## [terms-2027.1] — 2027-01-01

**Effective date:** 1 January 2027

- First version: the terms AJ, Honne, Kaido, Lore Spawner and Study Guild have in common

---

## [notice-and-action-2027.1] — 2027-01-01

**Effective date:** 1 January 2027

- Shortened; the procedure is unchanged

---

## [privacy-2027.2] — 2027-01-01

**Effective date:** 1 January 2027

- §2.5 (AJ): says that we receive the app's log with a problem report if you choose to include it

---

## [privacy-2027.1] — 2027-01-01

**Effective date:** 1 January 2027

- §2.5 and §5.4 (AJ): new data and a new use of it. If a host allows it for a party, the DJ reads
  the host's own Apple Music to choose songs, and what it reads goes to the AI provider. §2.5 says
  what is read, how soon it is removed, and that the host can turn it off

---

## [privacy-2026.31] — 2026-12-29

**Effective date:** 29 December 2026

- pcp.gg also sells a hosted PCP: §1, §6 and §11 say so, and it points to its terms and data
  processing terms

---

## [privacy-2026.30] — 2026-12-28

**Effective date:** 28 December 2026

- §2.5, §5.4 and §8.1 (AJ): shorter, by kind of data and purpose instead of feature by feature;
  §2.5 refers to §5.4 for the outside sources
- §3: what website analytics records is listed once, for all products, whose notices now refer to it
- §5.1 and §8.1: Honne's processor and cookie are named in Honne's own documents only
- No change to what is collected, why, who receives it or how long it is kept

---

## [privacy-2026.29] — 2026-12-28

**Effective date:** 28 December 2026

- §2.5 and §5.4 (AJ): music look-ups go from AJ's own server, no longer through a gateway
  Kaperkunde runs on its own hardware. Deezer and Genius are no longer used; Wikipedia, Wikidata
  and Brave Search are added
- §2.5 and §5.4 (AJ): the DJ can search the web and read a page it found; says what is not sent
  or kept, and how long Brave keeps records of queries
- §2.5 and §8.1 (AJ): adds `aj.terms-seen`, the version of the changed terms a host has pressed
  "Got it" on, kept in their browser

---

## [privacy-2026.28] — 2026-12-27

**Effective date:** 27 December 2026

- §2.5 (AJ): new chat messages also show in large type on the host's screen and on screens opened
  with the join code, and a host can delete a message; what the DJ says between songs is now a chat
  message, kept as long as the rest of the chat; "Suggest rules" sends a new party's name to an AI
  model

---

## [privacy-2026.27] — 2026-12-23

**Effective date:** 23 December 2026

- §2.5 (AJ): music searches, with what YouTube answered, are kept for 30 days instead of seven;
  YouTube allows AJ few searches a day
- §2.5 (AJ): adds the daily count of YouTube searches and lookups per host account: why, and that
  it is kept for a week and goes with the account

---

## [privacy-2026.26] — 2026-12-22

**Effective date:** 22 December 2026

- §2.5 (AJ): adds problem reports, sent by a person or by the DJ to Kaido, Kaperkunde's own
  support system: what goes with them, why, and where a copy is kept

---

## [privacy-2026.25] — 2026-12-22

**Effective date:** 22 December 2026

- §5 (Honne) and §5.4 (AJ): Hetzner's location is stated as the European Union instead of Germany;
  since 15 December 2026 the off-site copies of the backups are kept by Hetzner in Finland,
  so Germany alone was no longer right
- No change to what is collected, who receives it or how long it is kept

---

## [privacy-2026.24] — 2026-12-22

**Effective date:** 22 December 2026

- Adds Kaido, Kaperkunde's support portal at support.kaperkun.de, to the intro, §1, §2.4 and §5,
  pointing at [its own notice](kaido/privacy.md) and [subprocessor list](kaido/subprocessors.md)

---

## [privacy-2026.23] — 2026-12-17

**Effective date:** 17 December 2026

- §3 (website analytics) no longer says Honne's pages are not measured: it now points to Honne's
  notice for the narrower measurement there (page kind only, a few counted events, no visitor
  number for people who answer); §8.1 no longer says the statistics do not cover Honne
- Adds information about a product; nothing a user could rely on is taken away

---

## [notice-and-action-2026.1] — 2026-11-23

**Effective date:** 23 November 2026

- New shared document: the single point of contact for authorities and members (DSA Arts. 11
  and 12), what a report should contain (Art. 16), and what a member is told when we remove or
  restrict something (Art. 17), for every product that publishes members' content

---

## [privacy-2026.22] — 2026-12-17

**Effective date:** 17 December 2026

- Scope: named Honne in the introduction and in §1; §2.4: added the Honne row pointing at [honne/privacy.md](honne/privacy.md); §5: linked the [Honne subprocessor list](honne/subprocessors.md) and described Honne's one processor in §5.1
- §3: the moderation of submissions is stated not to cover Honne answers, which are encrypted and cannot be moderated; the analytics statement and §8.1 say Honne's pages are not measured and that it sets one session cookie
- Adds information about a product; nothing a user could rely on is taken away

---

## [privacy-2026.21] — 2026-12-10

**Effective date:** 10 December 2026

- §2.5 (AJ): new "Listening along" entry: a guest can play the party's song on their own phone and music service, in
  time with the host's deck; AJ keeps one entry per listening guest (the device's random id and label, the music
  service, whether it is in sync and why not, how far off, which song, and who the listener is so they are in one place
  at a time, which nobody can read back); the host sees the guest's name, service and state, never the device
- §2.5 retention: the entry is deleted when the guest stops, is removed, the host switches listening off, the party ends
  or the account claims the deck, and an hour after AJ last heard from the device
- Adds information about data that began to be kept; nothing a user could rely on is taken away

---

## [privacy-2026.20] — 2026-12-10

**Effective date:** 10 December 2026

- §2.5 (AJ): new "Song requests" entry: while AJ is not taking the chat (the host is out of tokens, or the DJ is off, paused or
  stopped), a guest can search for a song and ask the host for it; the request (guest, party, song, time, whether it was
  added or dismissed) goes to the host, who adds or dismisses it
- §2.5 retention: song requests are deleted 90 days after they were made, by the same purge as chat;
  account deletion also deletes them
- Adds information about data that began to be kept; nothing a user could rely on is taken away

---

## [privacy-2026.19] — 2026-12-10

**Effective date:** 10 December 2026

- §2.5 (AJ): the product is named AJ Radio, at ajrad.io, with AJ as its DJ; the introduction names it
  too
- §2.5: new "The DJ's thread" entry: the DJ's ongoing conversation per party (what it was told, what it
  answered, its tool calls and notes, a summary of older turns) and the checker's verdicts on proposed
  queue changes, kept so the DJ remembers what it did; read by AJ's server alone, a host reads the
  verdicts for their own parties; the checker is also sent a proposed change
- §2.5: new entry for the browser of the device that plays the music: the party and service last
  played (12 hours), whether music was playing (2 minutes, in the open tab) and the service last
  used; none of it leaves the device
- §2.5 retention: rows for the thread and verdicts (deleted with the party or account, otherwise 48
  hours after the party ended or the thread was last written) and for the browser's memory; account
  deletion also deletes the thread; the legitimate-interest basis names the thread
- §5.4: Anthropic also receives the DJ's thread of earlier turns in the party
- §8.1: AJ's three small entries on the device that plays the music
- Adds information about data that began to be kept; nothing a user could rely on is taken away

---

## [privacy-2026.18] — 2026-12-07

**Effective date:** 7 December 2026

- §2.5 (AJ): the statement that AJ has no analytics is replaced by AJ's usage statistics: Kaperkunde counts how AJ's pages are used, signed-in pages included: the page with any name, number or
  token in the address taken out, the referring site, campaign tag, invite or referral code from a
  link, device class with browser and operating system, approximate country, and a daily-changing
  visitor number from a hashed IP address; no raw IP address, no account or name, no cookie and
  nothing kept in the browser
- Kept in Kaperkunde's own Token Center on its own server, used by Kaperkunde alone and never sold;
  individual records 14 months, daily totals that name nobody indefinitely; legitimate interest, so
  no consent is asked; Do Not Track and Global Privacy Control are honoured; an invite or referral
  code is removed from the statistics when its owner's account is deleted
- §3, "Website analytics": says that nothing at all is kept in the browser (the earlier mention of
  session storage is removed), that signed-in pages are measured by their pattern only, and that each
  product's notice says where its pages are measured
- §8.1: our usage statistics set no cookie
- Adds information about statistics that begin to be collected; nothing a user could rely on is
  taken away

---

## [privacy-2026.17] — 2026-12-05

**Effective date:** 5 December 2026

- §3, "Website analytics": says what Kaperkunde's own websites now record (page, referring site,
  campaign tag, invite or referral code when a link carried one, device class with browser and
  operating system, approximate country, a daily visitor number from a hashed IP address); that it is
  kept in the Token Center on Kaperkunde's own server; that individual rows are kept for 14 months
  and daily totals that identify nobody indefinitely; that Do Not Track and Global Privacy Control
  are honoured; and that a code is removed from the statistics when its owner's account is deleted
- §3: the IP address and user agent are read on the site's server and never sent to the Token Center;
  no cookie, only the browser tab's session storage; the GeoLite2 paragraph is unchanged
- A product's own notice still says whether it takes part; those notices change when each product
  starts measuring
- Adds information about statistics already collected on the websites; nothing a user could rely on
  is taken away

---

## [privacy-2026.16] — 2026-12-05

**Effective date:** 5 December 2026

- §2.5: AJ's invite codes are now checked and recorded by the Token Center: which code let a host
  in, a personal code's address until used or 30 days after it ends, the administrator's weekly
  summary of counts; retention rows for each; §5.4 names the invite codes beside the waiting list
- Only adds information; nothing a user could rely on is taken away

---

## [privacy-2026.15] — 2026-12-03

**Effective date:** 3 December 2026

- §2.5: AJ's waitlist, and accounts made with an invite or by a guest device, are now also
  recorded in the Token Center (address, whether verified, name, how the person joined, the
  decision); the administrator is emailed about each sign-up; the mails sent; retention row for
  the entry: deleted with the account, and 12 months for an application turned down
- §5.4: the Token Center also keeps the waiting list, for AJ and Kaperkunde's other apps
- Only adds information; nothing a user could rely on is taken away

---

## [privacy-2026.14] — 2026-12-01

**Effective date:** 1 December 2026

- §5.3: if you connect your own mail server to a hosted site, we store its login (password encrypted) and send the site's emails, newsletters if chosen, through it; your provider then processes your readers' addresses

---

## [privacy-2026.13] — 2026-11-24

**Effective date:** 24 November 2026

- §8.1: cookies are described as first-party cookies that make something you asked for work,
  including remembering an invitation link, rather than "strictly necessary"; products name theirs
- §17: the EU online dispute-resolution platform closed in July 2025, so the link is removed
- New §18: services in alpha or beta, and betas that share accounts and data
- New §19: pointer to the Notice-and-Action Policy

---

## [privacy-2026.12] — 2026-11-23

**Effective date:** 23 November 2026

- Scope: named AJ, the AI DJ for parties, in the introduction and in §1, covering hosts, the
  waitlist and guests who join a party without an account
- §2.4: added the AJ row, pointing at §2.5 and the [AJ Terms of Use](aj/terms.md)
- §2.5 (new): AJ's notice, kept in this Policy rather than a file of its own: what AJ holds about
  hosts and guests, why, what the AI is told and that the DJ and its voice are an AI, the YouTube
  API Services disclosure with links to the YouTube Terms of Service and Google Privacy Policy,
  Apple Music, retention per category, and how a host deletes their account and a guest has
  their data removed
- §2.5 retention: chat messages are deleted 90 days after they were sent, one by one, whether or
  not the party is still there; a guest's name and votes stay until the party or account is deleted
- §5: pointed at §5.4 for AJ
- §5.4 (new): AJ's subprocessors — Hetzner; Anthropic and OpenAI through Kaperkunde's Token
  Center; Stripe for token purchases — the Token Center named as Kaperkunde's own service, and
  the music services and music databases named as reached on a user's behalf, not processors
- §8.1: AJ's session and device cookies and browser storage, and the music players' own
  cookies and storage on the device that plays the music

---

## [privacy-2026.11] — 2026-10-06

**Effective date:** 6 October 2026

- Scope: named [pcp.gg](https://pcp.gg) alongside plek.je, Lore Spawner and Study Guild in the
  introduction and in §1, so the Policy covers the bridge for owners' PCPs from its alpha
- §2.4: added the pcp.gg row pointing at [pcpgg/privacy.md](pcpgg/privacy.md)
- §5: linked the [pcp.gg subprocessor list](pcpgg/subprocessors.md) beside the others

---

## [privacy-2026.10] — 2026-09-28

**Effective date:** 28 September 2026

- Scope: named Study Guild alongside plek.je and Lore Spawner in the introduction and in §1,
  so the Policy covers the shared flashcard community from its launch
- §2.4: added the Study Guild row pointing at [studyguild/privacy.md](studyguild/privacy.md)
- §5: linked the [Study Guild subprocessor list](studyguild/subprocessors.md) beside the other
  two
- §5.3: noted that Lore Spawner and Study Guild offer the same kind of connected-app
  relationship as plek.je, with each product's notice saying what an app can reach there

---

## [privacy-2026.9] — 2026-09-23

**Effective date:** 23 September 2026

- §5.3: apps you connect to your plek.je account, such as an AI assistant added as a Claude
  connector, act on your hosted sites with the permissions you approve; that relationship is
  between you and the app's provider, and we keep only your approval and the access keys

---

## [privacy-2026.8] — 2026-09-22

**Effective date:** 22 September 2026

- §3: credited MaxMind for the GeoLite2 data the approximate country in website analytics is
  looked up in, as the GeoLite licence requires, and stated that the lookup runs against a copy
  on our own servers, so visitor IP addresses are not sent to MaxMind

---

## [privacy-2026.7] — 2026-09-21

**Effective date:** 21 September 2026

- Scope: named Lore Spawner alongside plek.je, and generalized "websites" to "websites and
  applications" throughout §2 and §8.1, so the Policy reads as the company-wide document it is
- §2.4 added: a table pointing at each product's own notice for processing particular to it
- §4: added giving personal data away to the list of things Kaperkunde does not do
- §4.1 added: the export principle stated as a company commitment — every product offers a full
  export of your own content and account data
- §5: noted that each product publishes its own subprocessor list, and linked both
- §8.1: stated that no consent banner is needed anywhere on our own properties, not only on the
  websites
- §9: pointed at a product's own export as the fastest route to a portable copy
- **§11 Children: the minimum age is now 16 everywhere**, down from 18, matching the age at
  which a person may consent to processing of their own data under the GDPR in the Netherlands.
  Added a clause recording that services involving a payment additionally require the legal
  capacity to contract, so lowering the data-protection floor does not imply a minor can sign a
  paid agreement
- §13: noted that a product's own notice states the retention periods particular to it

---

## [privacy-2026.6] — 2026-09-20

**Effective date:** 20 September 2026

- §3 Website analytics: the approximate country is derived from the visitor's IP address at the time of the request, not from the browser timezone — the timezone cookie that previously supplied it has been removed. Stated that the hashed IP changes every day, that no analytics cookies are used, and that the retention period is currently 14 months
- §8.1 Cookies: replaced the conditional wording with what is actually the case — only strictly necessary cookies are used, no analytics or advertising cookies, and therefore no consent banner

---

## [privacy-2026.5] — 2026-09-09

**Effective date:** 9 September 2026

- §6 International transfers: documented that plek.je hosting customers may select dedicated EU or US hosting infrastructure for each site; clarified that international-transfer safeguards apply when a customer selects US-based hosting, not only for subprocessor transfers

---

## [privacy-2026.4] — 2026-06-26

**Effective date:** 26 June 2026

- Added website analytics to the data processing table: page views, unique visitor counts based on a short-lived hashed IP, and approximate country derived from browser timezone. No raw IP addresses are stored; no cross-site tracking. Lawful basis: legitimate interests.

---

## [privacy-2026.3] — 2026-06-18

**Effective date:** 18 June 2026

- Added Porkbun as a subprocessor for DNS management of the `plek.je` platform domain; noted that customer-chosen subdomain names may constitute personal data under GDPR

---

## [privacy-2026.1] — 2026-06-12

**Effective date:** 12 June 2026

- Initial Privacy Policy

---

## [privacy-2026.2] — 2026-06-15

**Effective date:** 12 June 2026

- Updated hosting service references to plek.je trade name and website
