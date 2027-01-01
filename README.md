# Kaperkunde Legal

Public legal documentation for [Kaperkunde](https://kaperkun.de) products and services.

This repository is the source of truth for terms, privacy notices, and related policies. Documents are written in plain English, governed by Dutch law where stated, and updated with an effective date at the top of each file.

---

## Documents

Shared by everything Kaperkunde runs:

| Document | What it is |
|----------|------------|
| [Privacy Policy](privacy.md) | For every website, app and service; §2.5 is AJ's |
| [Terms](terms.md) | Shared by AJ, Honne, Kaido, Lore Spawner and Study Guild |
| [Notice-and-Action Policy](notice-and-action.md) | How to report content, and what you are told when we act |

What is different per product:

| Product | Privacy | Terms | Subprocessors |
|---------|---------|-------|---------------|
| [AJ](aj/README.md) | [§2.5](privacy.md#25-aj) | [terms](aj/terms.md) | [§4](privacy.md#4-who-receives-data) |
| [Honne](honne/README.md) | [privacy](honne/privacy.md) | [terms](honne/terms.md) | [list](honne/subprocessors.md) |
| [Kaido](kaido/README.md) | [privacy](kaido/privacy.md) | [terms](kaido/terms.md) | [list](kaido/subprocessors.md) |
| [Lore Spawner](lorespawner/README.md) | [privacy](lorespawner/privacy.md) | [terms](lorespawner/terms.md) | [list](lorespawner/subprocessors.md) |
| [Study Guild](studyguild/README.md) | [privacy](studyguild/privacy.md) | [terms](studyguild/terms.md) | [list](studyguild/subprocessors.md) |
| [pcp.gg](pcpgg/README.md) | [privacy](pcpgg/privacy.md) | [terms](pcpgg/terms.md) | [list](pcpgg/subprocessors.md) |
| [PCP](pcp/README.md), run by yourself | [privacy](pcp/privacy.md), [iPhone app](pcp/iphone.md) | [terms](pcp/terms.md) | none |
| [plek.je](hosting/README.md) | [Privacy Policy](privacy.md) | [terms](hosting/tos.md), [acceptable use](hosting/aup.md) | [list](hosting/subprocessors.md) |

plek.je and pcp.gg keep complete terms of their own, because a customer's acceptance is recorded
against that one file. PCP's terms follow its MIT licence.

---

## How this repository is laid out

The root holds what is the same for every product. A product's folder holds only what differs, and
a changelog with its own tag prefix. [AGENTS.md](AGENTS.md) has the writing rules.

---

## How the documents reach the products

Every push to `main` publishes the documents to npm as
[`@kaperkunde/legal-docs`](https://www.npmjs.com/package/@kaperkunde/legal-docs)
(`.github/workflows/publish.yml`). The version is `1.0.` followed by the number of commits on
`main`, so every change is a patch, and the products pick it up the way they pick up any other
dependency. The package holds the markdown exactly as it is here, at the same paths, and
`manifest.json` beside it, which `scripts/manifest.mjs` writes from the history:

- the commit the package was made from;
- for every document, its git blob SHA, the last commit that changed it and that commit's date,
  and its latest release tag, with whether the document is still word for word what was tagged.

The last commit that changed a document is what a product records acceptance against. plek.je
asks customers to accept its Terms of Service again only when `hosting/tos.md` itself changes,
never because the Privacy Policy or a subprocessor list was corrected.

The products read the package through `@kaperkunde/legal` (in
[kaperkunde/common-public](https://github.com/kaperkunde/common-public)), which renders the
markdown and checks at start-up that the documents served are the ones the manifest names.
Changing what a product says is a commit here; nothing in a product's own repository changes
the words.

The package is published as `UNLICENSED`: it is public so the products can install it without a
token, but the documents remain Kaperkunde's, and publishing them grants no right to reuse them.

**A tag must exist before the publish run that should carry it.** The manifest reads the tags at
publish time, so a run that starts before a document's release tag exists publishes a manifest
naming the previous tag, and that version is never rewritten (a version already published is
skipped). Tag the merge commit as soon as the pull request is merged, and the next commit on
`main` publishes the manifest with the new tag; or tag the pull request's head before merging, so
the merge's own run already sees it, provided the tag points at a commit that stays in `main`'s
history (a plain merge commit keeps it).

Every pull request into `main` is checked first (`.github/workflows/checks.yml`): the manifest has
to build and verify as it does when publishing, and every changed document needs a new effective
date and a new changelog entry with the same date. The date may stay only for a second version on
the same day. Run `node scripts/manifest.mjs changes origin/main` to check your own commits. It
does not judge the words: who has to agree to a change is in `AGENTS.md`.

The changelogs, `AGENTS.md` (the rules for editing these documents) and the tooling are not in
the package. Run `node scripts/manifest.mjs` in a full clone to see the manifest a commit would
publish.

---

## Contact

| Purpose | Email |
|---------|-------|
| Support | support@kaperkun.de |
| Abuse reports | abuse@kaperkun.de |
| Privacy / GDPR | privacy@kaperkun.de |
| Legal notices | legal@kaperkun.de |

**Kaperkunde** · KVK 42061326 · VAT NL005465494B06 · Prof. E.M. Meijerslaan 1, Amstelveen, The Netherlands

---

## Disclaimer

These documents are provided for transparency and customer reference. They are not legal advice. If you need advice on your own compliance obligations, consult a qualified professional.
