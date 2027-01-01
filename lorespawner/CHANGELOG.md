# Lore Spawner Changelog

All notable changes to Lore Spawner legal documents are listed here.

Documents are versioned independently using git tags:

| Tag pattern | Document |
|-------------|----------|
| `lorespawner-privacy-{year}.{revision}` | [privacy.md](privacy.md) |
| `lorespawner-terms-{year}.{revision}` | [terms.md](terms.md) |
| `lorespawner-subprocessors-{year}.{revision}` | [subprocessors.md](subprocessors.md) |

Company-wide documents: [CHANGELOG.md](../CHANGELOG.md) (`privacy-`).

### View a tagged version

```bash
git fetch --tags
git show lorespawner-privacy-2026.1:lorespawner/privacy.md
```

On GitHub: `https://github.com/kaperkunde/legal/releases/tag/<tag-name>`

When publishing a new version, commit the change, create the tag, push both, and add an entry
below. Lore Spawner pins this repository as a submodule, so a published change also needs the
submodule pointer bumped in the app before it reaches the site.

---

## [lorespawner-privacy-2027.1] — 2027-01-01

**Effective date:** 1 January 2027

- Shortened to what is different here; the rest is in the shared Privacy Policy
- Corrected: we keep what the AI was sent and answered; a player can pick a model of OpenAI or behind Orq.ai; problem reports go to Kaido
- Server logs: until they rotate (was: 30 days)

---

## [lorespawner-terms-2027.1] — 2027-01-01

**Effective date:** 1 January 2027

- Shortened to what is different here; the rest moved to the shared `terms.md`
- Shutting down is announced at least 30 days before (was: with enough notice)

---

## [lorespawner-subprocessors-2027.1] — 2027-01-01

**Effective date:** 1 January 2027

- Shortened to a list of who, for what and where
- Adds OpenAI and Orq.ai, already on offer

---

## [lorespawner-privacy-2026.7] — 2026-12-28

**Effective date:** 28 December 2026

- Usage statistics: shorter; what a record holds is in §3 of the Privacy Policy
- No change to what is collected, why, who receives it or how long it is kept

---

## [lorespawner-privacy-2026.6] — 2026-12-07

**Effective date:** 7 December 2026

- Usage statistics: Kaperkunde counts how Lore Spawner's pages are used, signed-in pages included: the page with any name, number or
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

## [lorespawner-privacy-2026.5] — 2026-12-05

**Effective date:** 5 December 2026

- Invite codes and friend invitations are now recorded by Kaperkunde's Token Center: which code
  or whose invitation let a player in, whether a player may let friends in and how many, seen by
  the administrator with a weekly summary of counts
- How long: the record of what let you in goes with your account; the record that you let a
  friend in stays after you delete your account with your name taken off; daily totals that name
  nobody are kept
- Only adds information; nothing a user could rely on is taken away

---

## [lorespawner-privacy-2026.4] — 2026-12-03

**Effective date:** 3 December 2026

- The waiting list for early access is now kept by Kaperkunde's Token Center: the address,
  whether it is verified, the display name, how the person joined, the decision and its date,
  and the administrator is emailed about each sign-up; a mail tells the person they are on the
  list and another that they are in, which may mention free tokens; no mail if turned down
- The Token Center now knows a player by their account id rather than their display name, and
  keeps the verified email address of the account
- How long an entry is kept: deleted with the account (the app asks the Token Center to delete it); an application that is turned down is kept 12 months, then deleted automatically
- Only adds information; nothing a player could rely on is taken away

---

## [lorespawner-terms-2026.2] — 2026-11-24

Tagged on the merge commit of PR #9 (bb03155), together with the other tags of that PR; the package
published before the tags existed is republished so its manifest names them.

**Effective date:** 24 November 2026

- New §5, Tokens: the AI is paid for in tokens held by the Token Center, bought on the tokens
  page and paid through Stripe, which do not expire while Lore Spawner runs and have no cash
  value except as below; (later sections renumbered, §4 now says the alpha is free apart from
  tokens)
- Unused bought tokens can be refunded in full or in part within 90 days of the purchase, on
  the tokens page or by asking support@kaperkun.de, to the payment method that paid, as the share
  of what you paid (VAT included) that matches the unused tokens, rounded down to the cent;
  tokens are spent from the oldest purchase first; tokens not bought are not refundable; unused
  bought tokens are refunded if Lore Spawner shuts down
- Same token terms as AJ §7. This change only favours users: nothing is taken away, a refund
  right is added, so no notice period applies and it takes effect at once

---

## [lorespawner-privacy-2026.3] — 2026-11-24

**Effective date:** 24 November 2026

- Names Stripe, which takes payment when a player buys tokens, and says what is kept about a
  purchase (balance, and when, how much and how many tokens); "two processors" is now three.
  Only adds information; nothing a player could rely on is taken away

---

## [lorespawner-subprocessors-2026.3] — 2026-11-24

**Effective date:** 24 November 2026

- Added Stripe, for taking and returning payment for tokens, as in AJ's list

---

## [lorespawner-privacy-2026.2] — 2026-11-24

**Effective date:** 24 November 2026

- Corrected "one processor" and "none of your data leaves the EU": the AI at the fire is
  Anthropic's Claude, reached through Kaperkunde's Token Center, and what it is sent goes to the
  United States

---

## [lorespawner-subprocessors-2026.2] — 2026-11-24

**Effective date:** 24 November 2026

- Corrected the statement that no model provider is in use: Anthropic (Claude) is Lore
  Spawner's only model provider, named with what it receives, where it is processed and the
  safeguard used, as in AJ's entry; every call goes through Kaperkunde's own Token Center, which
  is not a subprocessor

---

## [lorespawner-privacy-2026.1] — 2026-09-21

**Effective date:** 21 September 2026

- Initial Lore Spawner Privacy Notice, moved here from the hand-written page on the site
- States the controller's registered address and KVK number, which the page had carried as
  placeholders since it was written
- Retention periods stated for the first time: server logs 30 days; notifications for the life
  of the account; device records until forgotten or reported gone by the push service
- Defers to the company-wide [Privacy Policy](../privacy.md) for rights, the supervisory
  authority, transfers, security and the minimum age, rather than restating them
- Names what the AI at the fire holds: the conversations a player has had with it about a world,
  and the ledger of what each call cost. Separates that AI from an assistant a player connects
  themselves over OAuth, since the two hold different things and reach different people

---

## [lorespawner-terms-2026.1] — 2026-09-21

**Effective date:** 21 September 2026

- Initial Lore Spawner Terms of Use, moved here from the hand-written page on the site
- Published rather than gated: there is no acceptance step, and signing up is what accepts them

---

## [lorespawner-subprocessors-2026.1] — 2026-09-21

**Effective date:** 21 September 2026

- Initial Lore Spawner Subprocessor List: Hetzner for the servers, and Google, Apple and Mozilla
  named as relays of ciphertext for browser push
- Records that an AI assistant a player connects themselves is not a Kaperkunde subprocessor
- Records the language model as a conditional subprocessor: off unless the campfire is given a
  model, no additional processor where Kaperkunde serves it, and named here before any
  third-party provider is turned on
