# Editing these documents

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
- Edit terms only when a right or an obligation changes or a fact in them is wrong, never for
  style, and in a commit of their own. Any commit that changes `hosting/tos.md` makes plek.je customers accept it again, unless it
  carries the trailer `Acceptance: unchanged`. Tell the owner which applies before the merge.
- Keep file paths and headings, because products link to them. A changed document gets a new
  effective date and a changelog entry.
