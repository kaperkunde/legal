# Kaido Subprocessor List

**Effective date:** 1 January 2027  
**Provider:** Kaperkunde  
**KVK number:** 42061326  
**VAT number:** NL005465494B06  
**Address:** Prof. E.M. Meijerslaan 1, Amstelveen, The Netherlands  
**Website:** [https://support.kaperkun.de](https://support.kaperkun.de)  
**Privacy/GDPR requests:** privacy@kaperkun.de  

This list names everyone other than Kaperkunde who touches data in the Kaido that Kaperkunde
runs, and what each one is for. Company-wide subprocessors are listed in
[§5.1 of the Privacy Policy](../privacy.md#51-when-kaperkunde-is-controller); the ones below are
Kaido's own. Somebody else's Kaido has its own providers.

---

## Current subprocessors

| Subprocessor | Purpose | What it receives | Location / notes |
|---|---|---|---|
| **Hetzner Online GmbH** | The server Kaido runs on: the application, the database, outbound mail and backups | Everything stored, as the host of any server does | European Union. |
| **Voyage AI** (MongoDB, Inc.) | Text embeddings, used to group reports that say the same thing | The text of reports and replies | United States, through Kaperkunde's Token Center. A transfer outside the EEA under the safeguards in [§6 of the Privacy Policy](../privacy.md#6-international-transfers). Not used for training. |
| **Anthropic, PBC** | The AI issue reviewer (a Claude model) and the coding agent (Claude Code) | Report and reply text, how each arrived and how trusted it is, the names and sizes of log files that came with them, the issue and our rules for the app. The coding agent can also read the log files | United States. The reviewer is reached through Kaperkunde's Token Center; the coding agent runs on Kaperkunde's own Claude account. A transfer outside the EEA under the safeguards in [§6 of the Privacy Policy](../privacy.md#6-international-transfers). Not used for training. |
| **GitHub, Inc.** | The repositories of the apps: copies of issues, and fixes | Issue titles and summaries, code changes and their descriptions, which may describe or quote a report | United States. A transfer outside the EEA under the safeguards in [§6 of the Privacy Policy](../privacy.md#6-international-transfers). |

The **Token Center** is Kaperkunde's own service, which runs the AI models for Kaperkunde's apps;
it is not a subprocessor. It records each call and its cost, not the text.

**Mail** is sent by Kaperkunde's own mail server, so there is no mail provider. A message then
travels on to the mailbox of the person it is for.

---

## What this list does not cover

**The app you reported from.** Updates go back to it so it can tell you; its own notice says who
runs it and who it relies on.

**What you post on GitHub yourself** is between you and GitHub.

---

## Changes to this list

Kaido may add or replace subprocessors as needed to run the service. Where required by applicable
data-protection law, Kaperkunde will give reasonable notice of material changes.

Adding one is a change to this file and to the [Kaido Privacy Notice](privacy.md) in the same
breath.

To ask questions or object to a material change, contact **privacy@kaperkun.de**.
