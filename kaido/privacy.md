# Kaido Privacy Notice

**Effective date:** 1 January 2027  
**Controller:** Kaperkunde  
**KVK number:** 42061326  
**VAT number:** NL005465494B06  
**Address:** Prof. E.M. Meijerslaan 1, Amstelveen, The Netherlands  
**Website:** [https://support.kaperkun.de](https://support.kaperkun.de)  
**Support:** support@kaperkun.de  
**Abuse reports:** abuse@kaperkun.de  
**Privacy/GDPR requests:** privacy@kaperkun.de  
**Legal notices:** legal@kaperkun.de  

Kaido takes bug reports and requests about apps, groups the ones that say the same thing, has an
AI sort them, and can have a coding agent work on a fix. This notice says what happens to what
you send, who sees it, and how long it is kept.

It sits on top of the [Kaperkunde Privacy Policy](../privacy.md), which is the company-wide
document and covers your rights, how to complain, international transfers, security, and the
promises that hold across everything Kaperkunde runs. This notice adds what is particular to
Kaido. It never takes away anything the company policy gives you.

---

## Who you are dealing with

**This notice covers the Kaido that Kaperkunde runs, at
[support.kaperkun.de](https://support.kaperkun.de), and nothing else.** Kaperkunde is the data
controller for what is described here under the General Data Protection Regulation.
[Kaperkunde](https://kaperkunde.com) is the independent software business of Kevin Lohman,
registered in the Netherlands (KVK 42061326).

Kaido is also open source, and other people run their own. Whoever runs a Kaido is its
operator and answers for it. Kaperkunde is not their controller or processor, sees nothing of
theirs, and these words are not their notice.

Anything on this page, and any request about your data, goes to **privacy@kaperkun.de**. A
person reads it.

---

## How a report reaches us

- **The portal.** You write it on a page at support.kaperkun.de. No account is needed, and you
  choose whether to give an email address.
- **An app you were using.** The app sends the report to Kaido for you. It sends the text, an id
  that stands for you in that app (not your name), your email address if the app passes it on and
  whether the app vouches for it, and any details about the report or log files the app attaches.
  What the app itself holds about you is covered by that app's own notice.
- **GitHub.** Where an app's repository is linked, an issue or a comment posted there is taken in
  as a report, with the GitHub username of whoever wrote it. GitHub's own terms apply to what you
  post there.

---

## What we hold

- **Your report.** The text, when it arrived, which app it is about, how it reached us, the
  details an app attached, and any replies you send. Do not put passwords, secrets or other
  people's personal details in a report.
- **Log files an app attached.** What the app recorded about its own working; the app's notice says
  what that is. Before we store one, a program takes out what looks like a secret or an email
  address, which can miss some.
- **Who sent it.** The id the app gave, or your GitHub username, or your email address, and, if
  you gave one, the address and whether you confirmed it. With it: how trusted the report is, how
  many reports came from the same sender, how many were judged to be spam, and whether the sender
  is flagged or blocked.
- **A scrambled form of your internet address.** For reports sent through the portal or the API
  we store a hash of the address they came from, to limit floods and abuse. With an API report it
  is the address of whatever sent it, which is often the app's server rather than yours.
- **A list of numbers made from the text** (an embedding), used to find reports that say the same
  thing.
- **The issue.** Reports about the same thing are grouped into one issue, with a title, a short
  public summary, its progress, who follows it, the decisions taken and why, notes and replies,
  and the record of any attempt to fix it.
- **Messages we sent you**, and whether they were delivered.

**Anonymous means we are given no contact details.** It does not mean untraceable: the hash of
your internet address is still kept, and your own words may say who you are.

Administrators of the install have accounts of their own (name, email address, a hashed
password, and sign-in sessions with the internet address and browser they were made from).

---

## The AI, and what it is told

Much of the sorting is done by AI, without a person reading along first.

1. **Grouping.** The text of each report is sent to Voyage AI, through Kaperkunde's Token Center,
   which returns the embedding. A report that is close enough to an existing issue is added to it
   automatically.
2. **The AI issue reviewer.** On a schedule, or when an administrator asks, the text of the
   reports on an issue, with how each arrived and how trusted it is, and our rules for that app,
   are sent to a Claude model made by Anthropic, through the Token Center. It can ask you a
   question, close the issue with a reason (fixed, will not fix, not a bug, spam), mark it as a
   duplicate, leave it open, pass it to a fix, or pass it to a person.
3. **Fixing.** When an issue is to be fixed, the text of its reports may be given to Claude Code,
   Anthropic's coding agent, running on Kaperkunde's own Claude account, which works on the code.
   It can also read the log files that came with them. The reviewer in step 2 is told only their
   names and sizes.

We do not add your email address or the id that stands for you to what is sent to these
providers. What you write is sent as you wrote it, so whatever is in your words goes with them.
The providers are named in the [subprocessor list](subprocessors.md). We train no model on your
reports, and the providers are not permitted to train on them.

The Token Center is Kaperkunde's own service. It records each call to a model and what it cost,
not the text that was sent or answered.

**A machine decides some things about your report.** It may be closed, or counted as spam,
without a person having looked. A sender with many spam decisions or many identical copies is
flagged for an administrator, who can block them. Nothing here has a legal effect on you. If you
think a report was closed or counted wrongly, or you are blocked, write to
**support@kaperkun.de** and a person looks again. You may also object to this processing by
writing to **privacy@kaperkun.de**.

---

## What others can see

- **The issue's status page.** Its number, title, short summary, progress and how many people
  reported it. It never shows report text, names or addresses. Treat it as public: anyone with
  the address can open it, and issue numbers can be guessed. The title and summary are written
  by the AI from the reports.
- **GitHub.** For an app set up to do so, a new issue is also created in its GitHub repository,
  with the title, summary, number of reports and a link back. Your email address is not put
  there, and report text is only repeated for reports that came from GitHub. Code changes made
  for a fix, and their descriptions, are also kept on GitHub and may describe or quote the
  problem you reported. Where a repository is public, so is all of this.
- **The app you reported from.** When there is news on an issue you follow through an app, Kaido
  sends that app a signed message so it can tell you.
- **Our administrators** see the reports, log files, senders and history.

---

## Email

We email only about an issue you reported or follow: a link to confirm your address, questions,
and news such as that it was merged with another, is being fixed, was fixed or was closed. Updates
go only to a confirmed address. The messages are sent by Kaperkunde's own mail server. To stop
them, write to **privacy@kaperkun.de**. We send no marketing mail.

---

## Why we hold it

Handling reports, telling you what came of them, and fixing our software rest on our legitimate
interest in supporting what we make and on your own request that we look at your problem.
Limiting floods, counting spam and blocking senders rest on our legitimate interest in keeping
the service usable and safe. Where you are our customer and report something about what you use,
it is also part of our contract with you. You can object to anything resting on legitimate
interest.

---

## Cookies and statistics

The pages for reporting set no cookie, and Kaido keeps no usage statistics or analytics: the
website analytics in [§3 of the Privacy Policy](../privacy.md#3-what-we-collect-and-why) does not
cover it. Administrators who sign in get the cookies that keep them signed in and remember which
organisation they are looking at.

Kaido shares its server, and the web proxy in front of it, with other Kaperkunde services. The
server keeps ordinary logs, which may include the internet address, time and page asked for, until
they are rotated.

---

## How long

| What | How long |
|---|---|
| Reports, senders, issues and their history | No fixed period: they are the record of what was wrong and what was done, and are kept while the app they concern is supported, or until you ask us to delete yours |
| Log files that came with a report | 30 days, then they are deleted automatically, or sooner with the report |
| Email addresses of senders and followers | As the reports and follows they belong to |
| Counts kept in memory to limit floods | Until the window passes or the program restarts |
| Administrator accounts | Until the account is removed |
| Server logs | Until they are rotated |

Nothing else about your report is deleted automatically. Ask **privacy@kaperkun.de** to delete
your reports and your email address and we do so within 30 days. We may keep the little that is
needed to keep a block on an abusive sender in place. Copies already on GitHub, in another app or
in a mailbox are removed by us where we control them; what other people have copied we cannot
recall. Deleted data can remain for a time in backups until they expire or are overwritten.

---

## Who else ever sees it

**We do not sell your data, rent it, give it away, or hand it to advertisers, data brokers or AI
training sets.** The providers who help run this Kaido are in the
[subprocessor list](subprocessors.md): Hetzner for the server, Voyage AI for grouping, Anthropic
for the AI review and fixing, and GitHub for repositories. Those outside the European Economic
Area receive data under the safeguards in
[§6 of the Privacy Policy](../privacy.md#6-international-transfers). We also disclose data on a
formal legal demand from a court or an authority entitled to ask.

---

## Your rights, and who to complain to

These are the same across everything Kaperkunde runs and are set out in
[§9](../privacy.md#9-your-rights) and [§10](../privacy.md#10-supervisory-authority) of the
Privacy Policy: access, correction, deletion, restriction, objection and portability, and the
right to complain to the Dutch Data Protection Authority (Autoriteit Persoonsgegevens). Write to
**privacy@kaperkun.de** for a copy of what you sent. If you gave no email address, tell us the
issue number and enough for us to be sure the report is yours.

You must be 16 or over to send a report through the portal
([§11](../privacy.md#11-children)).

---

## Changes to this notice

If this notice changes in a way that matters to you, the effective date at the top shows the
current version, and every version is kept in the public repository it is published from.
