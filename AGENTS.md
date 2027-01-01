# Editing these documents

## What these pages are for

They tell people, briefly, that their data is in good hands, and hold what the law requires. Nothing
else. The owner's four commitments:

1. **Security:** we protect data with measures that fit the risk.
2. **Only what is needed:** we aim to collect and keep only what the service needs.
3. **No selling:** we never sell data, give it away, pass it to advertisers or train AI on it.
4. **In Europe, on our own systems, wherever possible.** Providers from outside, and outside Europe,
   are the exceptions, and are named.

So:

- **The shortest text that covers the law wins.** Less text is less that can be wrong or out of date.
- **No lists of features.** Group data by kind and purpose.
- **Share first.** What holds for every app is said once, in `privacy.md` or `terms.md`. An app's own
  page has only what differs there and the law wants specific: kinds of data, providers, periods,
  who can see it. The same controller (Kaperkunde) is a condition for sharing.
- **Never promise more than is true.** Check each commitment against the code and the providers, and
  name the exception instead of writing "always" or "best possible".

## Rules

- Use plain language and the least detail the law needs. Say what is legally relevant: rights,
  obligations, real risks, and what GDPR Articles 12 to 14 require.
- Product behaviour belongs in the product's own docs and consent screens. Describe it here only
  when it has legal effect or people need it to understand what happens to their data. No lists of
  features or assistant tools: name the purpose, the kinds of data, who receives them and what
  access is given.
- Before editing, ask what really changes: the data, purpose, legal basis, recipient, transfer,
  retention, permission or obligation. If none does, a new feature needs no edit here. If one does,
  say so plainly in the document and its changelog, and never hide it in general wording.
- Check facts against the product. Do not guess: flag what is unclear, and any change to a right or
  an obligation, for the owner to decide before it is merged. A merge to `main` publishes.
- Edit terms only when a right or an obligation changes, a fact in them is wrong or the owner asks,
  never for style, and in a commit of their own. Any commit that changes `hosting/tos.md` makes plek.je customers accept it again, unless it
  carries the trailer `Acceptance: unchanged`. Tell the owner which applies before the merge.
- Keep file paths, and the heading `2.5 AJ` in `privacy.md`, because products link to them. A changed document gets a new
  effective date and a changelog entry.
