# Hosting Changelog

All notable changes to plek.je legal documents are listed here.

Documents are versioned independently using git tags:

| Tag pattern | Document |
|-------------|----------|
| `hosting-tos-{year}.{revision}` | [tos.md](tos.md) |
| `hosting-aup-{year}.{revision}` | [aup.md](aup.md) |
| `hosting-subprocessors-{year}.{revision}` | [subprocessors.md](subprocessors.md) |

Company-wide documents: [CHANGELOG.md](../CHANGELOG.md) (`privacy-`).

### View a tagged version

```bash
git fetch --tags
git show hosting-tos-2026.2:hosting/tos.md
git show hosting-aup-2026.2:hosting/aup.md
git show hosting-subprocessors-2026.2:hosting/subprocessors.md
```

On GitHub: `https://github.com/kaperkunde/legal/releases/tag/<tag-name>`

When publishing a new version, commit the change, create the tag, push both, and add an entry below.

---

## [hosting-subprocessors-2027.1] — 2027-01-01

**Effective date:** 1 January 2027

- Shortened; the subprocessors are unchanged

---

## [hosting-tos-2026.6] — 2026-12-18

**Effective date:** 18 December 2026

- §3 Services covered: "Mailgun setup assistance" is now "Email setup assistance"
- §12 Email (was "Email and Mailgun"): managed email goes through plek.je's own mail server, run on plek.je's hosting infrastructure, with Mailgun used only for sites that have not moved yet; "BYO Mailgun" is now "BYO email provider"
- No new acceptance needed: the commit carries `Acceptance: unchanged`, so plek.je keeps recording acceptance against hosting-tos-2026.5

---

## [hosting-subprocessors-2026.5] — 2026-12-18

**Effective date:** 18 December 2026

- Hetzner Cloud: also hosts plek.je's own mail server for the managed email option, in the EU (Germany) for sites in either region
- Mailgun (Sinch): only for managed-email sites that have not yet moved to plek.je's own mail server; removed once every site has moved

---

## [hosting-tos-2026.5] — 2026-12-01

**Effective date:** 1 December 2026

- §12: if you connect your own mail server, mail your site sends through it is sent by you, under your provider's terms, and plek.je is not responsible for its delivery, limits or reputation

---

## [hosting-tos-2026.4] — 2026-09-09

**Effective date:** 9 September 2026

- §3 Services covered: added dedicated hosting region choice — European Union or United States, selected per site
- §A8 International transfers: documented the EU/US dedicated hosting choice and clarified that transfer safeguards apply when a customer selects US-based hosting, in addition to subprocessor transfers

---

## [hosting-subprocessors-2026.4] — 2026-09-09

**Effective date:** 9 September 2026

- Updated Hetzner Cloud and Mailgun (Sinch) location notes to reflect EU or US data centres, matched to the hosting region selected for each site

---

## [hosting-tos-2026.3] — 2026-06-18

**Effective date:** 18 June 2026

- Section 12: documented managed email (Easy 10k) option where plek.je provisions a dedicated Mailgun sending domain on your behalf; clarified BYO Mailgun as the self-managed alternative; narrowed plek.je's liability scope to exclude deliverability, inbox placement, and third-party enforcement actions for both options

---

## [hosting-aup-2026.3] — 2026-06-18

**Effective date:** 18 June 2026

- Updated email section to cover both managed email (Easy 10k) and BYO Mailgun options; clarified that anti-spam, consent, and compliance obligations apply regardless of which option is used; noted that newsletter content responsibility stays with the operator

---

## [hosting-tos-2026.2] — 2026-06-15

**Effective date:** 12 June 2026

- Rebranded from Kaperkunde Hosting to plek.je trade name; added website and plek.je contact emails

---

## [hosting-aup-2026.2] — 2026-06-15

**Effective date:** 12 June 2026

- Rebranded to plek.je trade name; updated abuse contact email

---

## [hosting-subprocessors-2026.3] — 2026-06-18

**Effective date:** 18 June 2026

- Added Mailgun (Sinch) as a subprocessor for outbound email delivery for sites using the managed email (Easy 10k) option
- Added Porkbun as a subprocessor for DNS record management for `*.plek.je` platform subdomains
- Updated "services you set up yourself" note to reference BYO Mailgun instead of Mailgun generically

---

## [hosting-subprocessors-2026.2] — 2026-06-15

**Effective date:** 12 June 2026

- Rebranded to plek.je trade name

---

## [hosting-tos-2026.1] — 2026-06-12

**Effective date:** 12 June 2026

- Initial Terms of Service (including Data Processing Terms)

---

## [hosting-aup-2026.1] — 2026-06-12

**Effective date:** 12 June 2026

- Initial Acceptable Use Policy

---

## [hosting-subprocessors-2026.1] — 2026-06-12

**Effective date:** 12 June 2026

- Initial Subprocessor List
