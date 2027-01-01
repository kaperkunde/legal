# AJ Changelog

All notable changes to AJ legal documents are listed here.

Documents are versioned independently using git tags:

| Tag pattern | Document |
|-------------|----------|
| `aj-terms-{year}.{revision}` | [terms.md](terms.md) |

AJ's privacy notice and subprocessors are §2.5 and §5.4 of the company-wide Privacy Policy:
[CHANGELOG.md](../CHANGELOG.md) (`privacy-`).

### View a tagged version

```bash
git fetch --tags
git show aj-terms-2026.1:aj/terms.md
```

On GitHub: `https://github.com/kaperkunde/legal/releases/tag/<tag-name>`

When publishing a new version, commit the change, create the tag, push both, and add an entry
below. AJ reads the documents from `@kaperkunde/legal-docs`, which every push to `main`
publishes, so a published change reaches the site when AJ's dependency on it moves.

---

## [aj-terms-2027.1] — 2027-01-01

**Effective date:** 1 January 2027

- Shortened to what is different here; the rest moved to the shared `terms.md`
- Shutting down is announced in time, without a fixed period (was: at least thirty days before)
- The refund rules for tokens are unchanged, and now also name the legal 14-day right of withdrawal

---

## [aj-terms-2026.3] — 2026-12-28

**Effective date:** 28 December 2026

- §4: Deezer and Genius are no longer used; Wikipedia, Wikidata and Brave Search are added, with
  the credit for Wikipedia's text; song tempo is no longer looked up
- §4: the DJ can search the web with Brave Search and read a page that search found
- §4: says the DJ may quote one short line of a song's lyrics to comment on it, which is what it
  is told
- §5: what AJ found on the web is for use in the party, and may not be collected, stored, resold,
  used to train or test AI models, or used for surveillance or anything unlawful; getting round
  AJ's limits now includes those on searches

---

## [aj-terms-2026.2] — 2026-11-24

Tagged on the merge commit of PR #9 (bb03155), together with the other tags of that PR; the package
published before the tags existed is republished so its manifest names them.

**Effective date:** 24 November 2026

- §7: unused bought tokens can now be refunded, in full or in part, within 90 days of the purchase
  (was: on request within 14 days), on the tokens page where it offers a refund button or by
  asking support@kaperkun.de
- §7: the refund goes back to the payment method that paid, and is the share of what you paid,
  VAT included, that matches the unused tokens from that purchase, rounded down to the cent;
  tokens are spent from the oldest purchase first; free tokens are not refundable
- §7: unchanged: unused bought tokens are refunded if AJ shuts down
- This change only favours users: a longer window, partial refunds and a self-service route, so
  no notice period applies and it takes effect at once

---

## [aj-terms-2026.1] — 2026-11-23

Tagged on the merge commit of PR #6 (83ced67), together with `privacy-2026.12`; the package published
before the tags existed is republished so its manifest names them.

**Effective date:** 23 November 2026

- Initial AJ Terms of Use, for the alpha
- §1 says the DJ is an AI and its voice synthetic (AI Act, Article 50)
- §4 says the music is the host's music service's, under Apple's and YouTube's terms, for
  private parties only; links the YouTube Terms of Service and Google Privacy Policy as the
  YouTube API Services Terms require; names the music databases the DJ looks songs up in, and
  that lyrics are read by the DJ and never shown
- §5 and §6 are the conduct rules for hosts and guests and how reports are handled, with a point
  of contact for authorities (Digital Services Act)
- §7 says what AJ tokens are, and that unused bought tokens are refunded on request within 14
  days of purchase
- Published rather than gated: creating an account accepts them for a host, joining a party for
  a guest
