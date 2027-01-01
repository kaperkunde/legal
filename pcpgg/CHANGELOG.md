# pcp.gg Changelog

All notable changes to pcp.gg legal documents are listed here.

Documents are versioned independently using git tags:

| Tag pattern | Document |
|-------------|----------|
| `pcpgg-privacy-{year}.{revision}` | [privacy.md](privacy.md) |
| `pcpgg-terms-{year}.{revision}` | [terms.md](terms.md) |
| `pcpgg-subprocessors-{year}.{revision}` | [subprocessors.md](subprocessors.md) |

Company-wide documents: [CHANGELOG.md](../CHANGELOG.md) (`privacy-`).

### View a tagged version

```bash
git fetch --tags
git show pcpgg-privacy-2026.1:pcpgg/privacy.md
```

On GitHub: `https://github.com/kaperkunde/legal/releases/tag/<tag-name>`

When publishing a new version, commit the change, create the tag, push both, and add an entry
below. pcp.gg pins this repository as a submodule, so a published change also needs the
submodule pointer bumped in the app (`pnpm legal:sync` there) before it reaches the site.

---

## [pcpgg-privacy-2027.1] — 2027-01-01

**Effective date:** 1 January 2027

- Shortened to what is different here; the rest is in the shared Privacy Policy

---

## [pcpgg-terms-2027.1] — 2027-01-01

**Effective date:** 1 January 2027

- Shortened. Price, free month, refunds, erasure, liability and Appendix A are unchanged
- The sections are renumbered: the app is §6

---

## [pcpgg-subprocessors-2027.1] — 2027-01-01

**Effective date:** 1 January 2027

- Shortened to a list of who, for what and where

---

## [pcpgg-terms-2026.3] — 2026-12-29

**Effective date:** 29 December 2026

- Adds hosted PCP: what it is, price (€5 a month or €50 a year), first month free with one per
  card, renewal, pro-rata refunds on cancelling, stopping and erasure after cancelling or not
  paying, availability and backups
- Adds Appendix A, data processing terms for hosted PCP
- Acceptable use (§5) covers hosted PCPs, adds spam, scanning, mining and getting round limits;
  §6 adds limiting or stopping a hosted PCP
- States that hosting by us is less private than running PCP yourself, what is encrypted at rest
  and when the vault is opened, that abuse is met by suspending from outside, and that law and
  orders can bind us
- §2: accounts for hosted PCP need no invite, one hosted PCP per account
- §8: liability for hosted PCP capped at the fees of the last 12 months

## [pcpgg-privacy-2026.9] — 2026-12-29

**Effective date:** 29 December 2026

- Adds hosted PCP, stated as less private than self-hosting: Kaperkunde as processor of what is
  in it, outbound byte counts kept 90 days, what it can see and keep, encrypted
  backups and how long they are kept, Stripe payments, the card fingerprint for one free month per card, and erasure

## [pcpgg-subprocessors-2026.3] — 2026-12-29

**Effective date:** 29 December 2026

- Hetzner also hosts hosted PCPs and their backups; adds Stripe for payments

---

## [pcpgg-privacy-2026.8] — 2026-12-28

**Effective date:** 28 December 2026

- Usage statistics: shorter; what a record holds is in §3 of the Privacy Policy
- No change to what is collected, why, who receives it or how long it is kept

---

## [pcpgg-privacy-2026.7] — 2026-12-22

**Effective date:** 22 December 2026

- The server pcp.gg runs on is stated to be in the European Union instead of Germany, as
  Hetzner now keeps Kaperkunde's off-site backups in Finland
- No change to what is collected, who receives it or how long it is kept

---

## [pcpgg-subprocessors-2026.2] — 2026-12-22

**Effective date:** 22 December 2026

- Hetzner Online GmbH: location stated as the European Union instead of Falkenstein, Germany,
  as Hetzner now keeps Kaperkunde's off-site backups in Finland

---

## [pcpgg-privacy-2026.6] — 2026-12-17

**Effective date:** 17 December 2026

- The relay now adds up, per name, how many bytes passed each way each day (UTC), so abuse of
  the relay can be spotted and stopped; this replaces the statement that the relay writes no byte
  counts down
- Never an address, a single connection, anything of what passed, or anything finer than a day;
  daily totals are kept 90 days; legitimate interest
- The statistics paragraph no longer says the relay's connections are "never measured"; it says
  they are not part of the website statistics
- Adds information about data that begins to be collected; the content of connections stays
  unreadable to pcp.gg

---

## [pcpgg-privacy-2026.5] — 2026-12-07

**Effective date:** 7 December 2026

- Usage statistics: Kaperkunde counts how pcp.gg's website is used, signed-in pages included: the page with any name, number or
  token in the address taken out, the referring site, campaign tag, invite or referral code from a
  link, device class with browser and operating system, approximate country, and a daily-changing
  visitor number from a hashed IP address; no raw IP address, no account or name, no cookie and
  nothing kept in the browser
- Kept in Kaperkunde's own Token Center on its own server, used by Kaperkunde alone and never sold;
  individual records 14 months, daily totals that name nobody indefinitely; legitimate interest, so
  no consent is asked; Do Not Track and Global Privacy Control are honoured; an invite or referral
  code is removed from the statistics when its owner's account is deleted
- pcp.gg's relay and the connections it carries are never measured
- Adds information about statistics that begin to be collected; nothing a user could rely on is
  taken away

---

## [pcpgg-privacy-2026.4] — 2026-12-05

**Effective date:** 5 December 2026

- Invites and invite codes are now kept by Kaperkunde's Token Center: a personal invite's address
  is cleared once it is used or 30 days after it ends; the code that let an account in is
  recorded; invites sent by mail are still sent from pcp.gg's own mail server, at the Token
  Center's request; the administrator sees the records, with a weekly summary of counts
- How long: the record of which code let an account in goes with the account; daily totals that
  name nobody are kept
- Only adds information; nothing a user could rely on is taken away

---

## [pcpgg-privacy-2026.3] — 2026-12-03

**Effective date:** 3 December 2026

- The waitlist is now also kept by Kaperkunde's Token Center: address, whether verified, name,
  the answers to the form (what you hope to connect, kind of computer), how the person joined and
  the decision; the administrator is emailed about each entry; a sign-up with an invite is
  recorded there as let in; no mail if turned down; none of it touches the relay or an owner's PCP
- How long an entry is kept: deleted with the account (the app asks the Token Center to delete it); an application that is turned down is kept 12 months, then deleted automatically
- Only adds information; nothing an owner could rely on is taken away

---

## [pcpgg-privacy-2026.2] — 2026-10-06

**Effective date:** 6 October 2026

- "What we hold": added the web server's request log. pcp.gg shares its server and the proxy in
  front of it with other Kaperkunde services, and that proxy logs the web requests it answers
  (address, time, address asked for, answer, browser): visits to the site, the PCP's connection
  to `tunnel.pcp.gg`, and plain-HTTP requests to a name. The encrypted connections to a name are
  handed to the relay unopened and are not in it
- "That is the whole list" now says pcp.gg's own code keeps no log of requests or connections,
  rather than the site and relay
- "How long": the request log is kept until the server's logs are rotated, as the relay's is
- "Who else ever sees it": the proxy named among the software Kaperkunde runs on the Hetzner
  server

---

## [pcpgg-privacy-2026.1] — 2026-10-06

**Effective date:** 6 October 2026

- Initial pcp.gg Privacy Notice, written for the invite-only alpha
- Leads with what pcp.gg cannot read: connections to an owner's name stay encrypted to the
  owner's PCP, the relay reads only the name asked for, and it holds no certificate or key for
  any owner's name
- Lists everything the service holds: the account, sign-in sessions with IP address and browser,
  the name and a hash of the connection key, whether the PCP is connected, waitlist entries,
  invites, apps allowed through the pcp.gg app, and the relay's log of connects and disconnects
  by internal number only
- States that neither the site nor the relay logs requests or connections, that rate limits are
  in memory only, and that the one cookie is the sign-in cookie
- Names Certificate Transparency logs as where an owner's name becomes public, and GitHub as
  where downloads come from
- Sets out what the pcp.gg app in Claude and ChatGPT changes, once it is available: pcp.gg reads
  app requests in passing to route them, keeps and logs none of them, and never stores the PCP
  token
- Retention table; one processor (Hetzner, Germany); export and deletion on request to
  privacy@kaperkun.de

---

## [pcpgg-terms-2026.2] — 2026-11-23

**Effective date:** 23 November 2026

- §11: removed the link to the EU online dispute-resolution platform, which closed in July 2025

---

## [pcpgg-terms-2026.1] — 2026-10-06

**Effective date:** 6 October 2026

- Initial pcp.gg Terms of Use, accepted by creating an account (no acceptance gate)
- Kept to what an intermediary service needs: the restrictions on use and the point of contact
  the Digital Services Act asks for, and the limit of liability Dutch law only allows in terms
  made available beforehand
- §3: a name is a permission to use a name under pcp.gg while the account lasts, not a domain;
  when a name may be taken back, and that a closed account's name may be given to somebody else
- §4: what runs behind a name is the owner's, as is the certificate their PCP gets from Let's
  Encrypt
- §5: pcp.gg is for reaching PCP: no phishing, malware, general-purpose proxying or attacks;
  good-faith security reports welcome
- §6: reports to abuse@kaperkun.de, acted on by name, key or account because content cannot be
  seen; reasons given; authorities' contact at legal@kaperkun.de in English or Dutch
- §7: the processing commitments for the pcp.gg app, the one place pcp.gg sees content
- §8–9: offered as it is, liability limited except for intent and gross negligence; at least
  thirty days' notice before any shutdown, and nobody charged without being asked

---

## [pcpgg-subprocessors-2026.1] — 2026-10-06

**Effective date:** 6 October 2026

- Initial pcp.gg Subprocessor List: Hetzner Online GmbH (Falkenstein, Germany) for the server
  that runs the site, database, relay and mail
- Records why Let's Encrypt, Porkbun, GitHub, connected assistants and owners' own PCPs are not
  subprocessors
