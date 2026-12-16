# Study Guild — Legal

Legal documentation for **Study Guild**, the shared flashcard community at
[studyguild.my](https://studyguild.my), operated by Kaperkunde.

**Effective date: 23 November 2026** · [Repository overview](../README.md)

---

## Documents

| Document | Description |
|----------|-------------|
| [Privacy Notice](privacy.md) | What Study Guild holds, why, how long, who else ever sees it, and exactly what is public |
| [Terms of Use](terms.md) | The terms: who may be here, when a card becomes the guild's, what is not acceptable, how reports are handled, and that it is offered as it is |
| [Subprocessor List](subprocessors.md) | Hetzner for the servers, MongoDB (Voyage AI) for the text embeddings behind the duplicate check, and OpenAI for optional pronunciation audio |
| [Notice-and-Action Policy](../notice-and-action.md) | Shared: how to report content, and what you are told when we act |
| [Privacy Policy](../privacy.md) | The company-wide policy: rights, transfers, security, and the promises that hold across everything Kaperkunde runs |

Study Guild is free. There is **no acceptance gate** — these documents are published rather
than agreed to, and creating an account is what accepts them; the sign-up form says so and
links to them.

---

## Privacy Notice — table of contents

1. [Who you are dealing with](privacy.md#who-you-are-dealing-with)
2. [What is public, and what is not](privacy.md#what-is-public-and-what-is-not)
3. [What we hold](privacy.md#what-we-hold)
4. [Why we hold it](privacy.md#why-we-hold-it)
5. [How long](privacy.md#how-long)
6. [Who else ever sees it](privacy.md#who-else-ever-sees-it)
7. [An assistant you connect](privacy.md#an-assistant-you-connect)
8. [What you add is the guild's, and what stays yours](privacy.md#what-you-add-is-the-guilds-and-what-stays-yours)
9. [Taking it with you, or taking it down](privacy.md#taking-it-with-you-or-taking-it-down)
10. [While Study Guild is in beta](privacy.md#while-study-guild-is-in-beta)
11. [Your rights, and who to complain to](privacy.md#your-rights-and-who-to-complain-to)
12. [Changes to this notice](privacy.md#changes-to-this-notice)

## Terms of Use — table of contents

1. [Who may be here](terms.md#1-who-may-be-here)
2. [What you add belongs to the guild](terms.md#2-what-you-add-belongs-to-the-guild)
3. [What is not acceptable](terms.md#3-what-is-not-acceptable)
4. [Reports, and what we do about them](terms.md#4-reports-and-what-we-do-about-them)
5. [It is offered as it is](terms.md#5-it-is-offered-as-it-is)
6. [Ending it](terms.md#6-ending-it)
7. [Changes](terms.md#7-changes)
8. [Getting in touch](terms.md#8-getting-in-touch)

---

## How these are published

Every push to `main` publishes these files as the npm package `@kaperkunde/legal-docs`. Study
Guild installs it as a dependency (Renovate sends each patch), and renders the markdown on its
pages, so `/terms`, `/privacy` and `/subprocessors` on the site are this folder, and
`/privacy/kaperkunde` is the company-wide policy beside them. Changing a document here is what
publishes it.

---

## Contact

| Purpose | Email |
|---------|-------|
| Support | support@kaperkun.de |
| Abuse reports | abuse@kaperkun.de |
| Privacy / GDPR | privacy@kaperkun.de |
| Legal notices | legal@kaperkun.de |
