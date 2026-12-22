# Honne Privacy Notice

**Effective date:** 22 December 2026  
**Controller:** Kaperkunde  
**KVK number:** 42061326  
**VAT number:** NL005465494B06  
**Address:** Prof. E.M. Meijerslaan 1, Amstelveen, The Netherlands  
**Website:** [https://honne.kaperkun.de](https://honne.kaperkun.de)  
**Support:** support@kaperkun.de  
**Abuse reports:** abuse@kaperkun.de  
**Privacy/GDPR requests:** privacy@kaperkun.de  
**Legal notices:** legal@kaperkun.de  

Honne lets you ask people one question and hear their honest answers, with names left off if
they like. This notice says plainly what we keep, what is public, what is encrypted, and where
the promise of privacy stops.

It sits on top of the [Kaperkunde Privacy Policy](../privacy.md), which is the company-wide
document and covers your rights, how to complain, international transfers, security, and the
promises that hold across everything Kaperkunde runs. This notice adds what is particular to
Honne. It never takes away anything the company policy gives you.

---

## Who you are dealing with

Honne is built and run by [Kaperkunde](https://kaperkunde.com), the independent software
business of Kevin Lohman, registered in the Netherlands (KVK 42061326), at Prof. E.M.
Meijerslaan 1, Amstelveen. Kaperkunde is the data controller for everything described here
under the General Data Protection Regulation.

Anything on this page, and any request about your data, goes to **privacy@kaperkun.de**. A
person reads it. Support goes to **support@kaperkun.de**, and a question page that should not be
there to **abuse@kaperkun.de** (see the [notice-and-action policy](../notice-and-action.md)).

---

## What is public, and what is not

**Public: not encrypted, visible to anyone who has the link, and to whoever runs the
database.** That is Kaperkunde, or you, if you run Honne yourself.

- The text of your question, and the note shown above the answer box.
- The share image: the one we generate from your question, or the one you upload. An uploaded
  image is re-encoded, which drops the camera, date and place stored in the file.
- Your display name, if you set one. It is shown as "Kevin asks"; without one, the page says
  "Someone asks".

So write into a question only what you are content for anyone with the link to read.

**Encrypted, so that we cannot read it:**

- The answers people send you.
- The name and email address an answerer chose to add to an answer. They are inside the
  encrypted answer.
- Replies. If an answerer allowed replies, the messages you and they write under that answer, and the answerer's own copy of what they first wrote. They are locked with a key that exists only in the answerer's private reply link and, sealed, inside their answer to you.
- Your word filter: the list of words you ask Honne to blur. It is stored encrypted to you.

Your answers are locked in the answerer's browser with your public key, and only your password
can open them, in your browser. We hold the locked copy and cannot open it. We do not moderate
answers, and we cannot: the [terms](terms.md#2-who-controls-an-answer) say what you can
do about them yourself.

**Private, but not encrypted:** your email address, when an answer arrived (to the second), how
long it is (in steps of 512 bytes), whether you have opened it, whether you have email
notifications on, whether an answer allows replies, how many replies it has, which side wrote each one and when (to the second), their length (in steps of 512 bytes), whether and when you have opened a reply sent to you, and whether and when a thread was closed, and by which side.

---

## The limits of what we promise

"Encrypted" can be a bigger word than the facts. These are the places it stops, in plain words.

1. **The emailed copy.** If you leave email notifications on, each answer is also sent to you
   by email. For that to work, the answer passes through our server and our mail server in
   readable form while it is delivered, and a copy stays in your mailbox. We cannot read the
   answers we store, and we can read an answer that is being emailed. If you turn notifications
   off, the answer never leaves the answerer's browser in readable form, and your answers can
   be read only by opening Honne with your password.
2. **Emailed replies.** If an answerer left an email address and allowed replies, each reply the asker writes is also emailed to that address. For that one message the address and the reply are sent from the asker's browser to our server, pass through our server and Kaperkunde's own mail server in readable form for delivery, and are not stored by Honne; a copy stays in the answerer's mailbox. An emailed reply is not end-to-end encrypted. When an answerer writes back and the asker has notifications on, that message is emailed to the asker in the same way. With no email address and notifications off, a reply never leaves the browser in readable form.
3. **The reply link.** An answerer who allows replies gets a private link, shown once. Whoever holds it can read the thread and write as the answerer. We do not have the link and cannot send it again or restore it. A thread also shows the asker that its messages come from the same person, and when they came back to write.
4. **We serve the code.** Your browser gets Honne's code, and your public key, from our server.
   An operator who turned dishonest, or whose server was taken over, could serve altered code
   or a different key. Encryption protects answers from a leaked database, a stolen backup and a
   demand for what we have stored. It does not protect against the people who run Honne choosing
   to cheat. The code is open source (MIT licence) and you can run your own copy.
5. **Sign-in by link.** The email about a new answer or a reply carries a link that signs you in for
   seven days. Anyone who gets that email, because it was forwarded or the mailbox was read, can
   use the link. It opens a limited sign-in: it can show that an answer exists, pause a question,
   delete an answer and close replies on an answer, but it cannot read one or write a reply, because only your password does that.
6. **Passwords.** We never see your password, so we cannot check that it is strong or that you
   have not used it elsewhere. If you forget it, we cannot recover it, and the answers you
   already hold cannot be read again; the sign-up form says so, and asks you to tick it.
7. **A reset by email.** Whoever controls your mailbox can reset your password and take over
   the account, though not read the answers sent before, which stay locked.
8. **What the pattern shows.** Even encrypted, the number of answers, the time of each, and
   their length (in steps of 512 bytes) are visible to us.

---

## Your IP address

<!-- ACCESS_LOG -->
We don't store your IP address with your answer. Our web server doesn't keep access logs.
<!-- /ACCESS_LOG -->

To keep one script from flooding a question, Honne counts requests per link and per address in
memory only, using a scrambled form of the address (a keyed hash whose key is made when the
program starts and is never written anywhere). The counts are not written to the database, and
a restart forgets them. The usage statistics (below) do not change this: they hold no IP
address, and for someone answering a question, no number made from one either.

---

## What we hold

- **Your account.** The email address you signed up with, whether it is verified, your display
  name if you set one, a passkey if you add one, and a sign-in secret derived from your
  password in your browser, which we hash again, so nobody at Kaperkunde can read your password.
  We also keep your public key, and your private key in a form that only your password can open.
  That you confirmed you are 16 or over, and when. No date of birth.
- **Your settings.** Whether email notifications are on, and your word filter (encrypted).
- **Your questions.** The text, the note, the link, whether it is live or paused, whether it
  asks for a name, the colour of the share image, and an uploaded image if you added one.
- **Answers.** Each answer as an encrypted block, with the time it arrived, which question it
  belongs to, and whether you have opened it. No IP address, no browser details, no name or email
  in the clear.
- **Replies.** For an answer that allows replies: a one-way hash that lets the answerer's link find the thread, the answerer's own copy of their answer (encrypted), and each reply as an encrypted block with which side wrote it, the time it arrived and, for replies sent to you, whether and when you have opened it. We also keep a one-way tag that lets us check an emailed reply goes to the address the answerer typed; the address cannot be read from it. No IP address, no browser details, no name or email, and not the link itself.
- **Sign-in links.** The links emailed to you with a new answer or a reply, stored only as a one-way
  hash, and the sessions made from them.
- **Sessions.** Each sign-in session is kept so you stay signed in.
- **Reports.** A report is an email you send to abuse@kaperkun.de from your own mail app, and
  you can change it before sending. To stop abuse of a question yourself, delete the question: nobody can then send anything further through its link (pausing it or making a new link are softer options). We keep the report and our decision as the
  [notice-and-action policy](../notice-and-action.md) sets out.
- **Application logs.** What the app writes while it runs, such as errors and the outcome of
  scheduled jobs, so we can fix things that break. They do not hold answers or the addresses of
  visitors. They are kept for a limited time, stay on the server, and are not sent to any other service.

- **Usage statistics.** Kaperkunde counts, in totals, how Honne is used and reached, so it can see
  whether the service works and what to improve. It is a count of visits and clicks, not of
  what anyone says or does with a question. What is recorded:
  - *Pages.* Which kind of page was opened, never which one: "a question page", "the
    dashboard", "the sign-up page". The address is replaced by its kind before it is recorded, so
    no question link, question, answer, account or name is in the statistics.
  - *A few counted events.* Sign-up steps (the landing page, the sign-up page, an account made,
    an email verified, a first question made), and the number of times a question is made,
    paused, deleted or given a new link, an answer is sent, a reply link is made, a reply or a follow-up is sent, and a "Report" link is clicked.
    Each is a bare count: nothing about which question, answer or person is attached.
  - *The visit itself.* The time, whether the device is a desktop, mobile or tablet, and its
    browser and operating system. For people who ask questions, also the site that sent them, any
    campaign tag in the link and an approximate country when the connection shows one.
  - *Not for answerers.* On a question page, on the page a reply link opens, and when an answer or a follow-up is sent, only the kind of page,
    the time, and the device, browser and system are recorded. Nobody who answers is given a
    visitor number, and no country and no sending site is recorded for them.
  - *A visitor number, for askers only.* On the pages for people who ask questions, a visitor
    number lets us count a returning visitor once a day. It is made from your IP address with a
    secret key that only Honne knows, changes every day, and means nothing outside its day. The
    IP address itself is used only for that and is not recorded or sent anywhere.

  The statistics are sent from Honne's server to Kaperkunde's own Token Center, which runs on
  Kaperkunde's own server (no new processor: see the [subprocessor list](subprocessors.md)).
  They are used by Kaperkunde alone and are never sold or given to anyone. Individual records
  are kept for 14 months; daily totals that name nobody are kept indefinitely. They set no
  cookie and keep nothing in your browser. If your browser sends Do Not Track or Global Privacy
  Control, nothing is recorded about your visit. Nothing in a statistics record says which
  question or answer it was about, or who sent it.

That is the whole list. There is no advertising, no tracking pixel, no profiling of you and no
analytics service run by anyone else in Honne.

### What an answerer gives us

Somebody who answers a question needs no account. What they type, and the name and email address
they add if they choose to, is locked in their browser before it is sent, and then stored as in
"Answers" above. If the asker has notifications on, the same text, name and email are also put
in the email to the asker, as the limits section says, and then dropped from our server's memory
once the message is sent; they are not written to the database. An answerer who gives an email address is trusted only as far as they typed it: Honne does not check it, and mail sent to it may reach someone else.

**Leaving an email address means you are not anonymous.** The asker sees it and can write to you directly. We cannot read it where it is stored, inside your encrypted answer, but it passes through our server and mail server in readable form whenever an email is sent that carries it or goes to it.

If you tick "Allow replies", your browser makes a private reply link and shows it to you once. To stay anonymous, leave no email address and use the link to check back for replies. Honne keeps nothing in your browser, but once you open the link your browser's history holds it, and may sync it to your other devices. On a shared or work device, open it in a private window. If you lose the link the thread cannot be recovered. You can end a thread from the link at any time; after that nothing more can be posted to it or emailed to you from it.

### Cookies and what stays in your browser

Honne sets one cookie: the session cookie that keeps you signed in. It is its own, it tracks
nothing, and no consent is asked for it. The usage statistics set no cookie and use no browser
storage. In the browser's own storage, Honne keeps your choice
of light or dark theme, and, after you unlock it with your password, your private key, locked
under a key that never leaves that device. Signing out removes it.

### Fonts and requests to others

Honne's pages load nothing from anybody else: its fonts and scripts come from Honne itself.

---

## Why we hold it

Your account and your questions are there because we cannot run the service you asked for
without them: that is the contract between us. The rate limit, the application logs and the
reports rest on our legitimate interest in keeping Honne up, secure and free of abuse. The usage
statistics rest on our legitimate interest in understanding how the service is used, which is why
no consent is asked for them. Nothing
here is decided about you by a machine. Honne sends three kinds of email: account mail (verifying
your address, resetting your password), unless you turn it off, a note for each new answer and each reply written back to you, and, to an answerer who left an email address and allowed replies, the replies the asker writes.
We send no marketing mail.

---

## How long

| What | How long |
|---|---|
| Your account, questions and settings | Until you delete the account |
| Answers | Until you delete them, or delete the question or the account |
| Replies | As long as the answer they belong to |
| An uploaded share image | As long as the question |
| Sign-in links emailed with an answer or a reply | Seven days |
| An account whose email address was never verified | Seven days, then deleted |
| Sessions | One hundred and eighty days from last use; signing out ends one, and a password reset ends all of them |
| The request counts for the rate limit | In memory only, until the program restarts or the window passes |
| Reports you send, and our decisions | As the [notice-and-action policy](../notice-and-action.md) sets out |
| Application logs | A limited time, with no fixed period stated here |
| Usage statistics: individual records | Fourteen months |
| Usage statistics: daily totals, which name nobody | Kept indefinitely |

Everything else goes when the account does.

Deleted data can remain for a time in the backups of the database. Answers in them are still
locked.

---

## Who else ever sees it

**We do not sell your data, share it, rent it, give it away, or hand it to advertisers, data
brokers or AI training sets.**

**One processor.** Honne runs on a server rented from [Hetzner](https://www.hetzner.com), in the
European Union. The database, the app and the mail server that sends Honne's email are Kaperkunde's own
software on that server, and the database is backed up, with a copy kept by Hetzner. No outside
analytics service, no content delivery network, no mail provider. The full list is the
[Honne subprocessor list](subprocessors.md).

**The email path.** An emailed answer goes from our server through our own mail server, and then
on to the mailbox of the person it is for, which belongs to them and their email provider.

**Everyone with the link, for what is public.** What the first section lists as public is
public. A link preview shown by a messaging app or social network shows the question and its
image, as they are public.

**When the law demands it.** We disclose data only on a formal legal demand, from a court or an
authority entitled to ask, and we will tell you unless we are forbidden to. What we can give is
what we hold, which is the list above, with the answers still locked.

---

## Taking it with you, or taking it down

In **Account** you can **download your data** as one file (your account and questions, and the
answers and replies decrypted in your browser, which needs you to be signed in with your password) and
**delete your account**, both at once and by yourself. If you cannot use Honne to do it, email
**privacy@kaperkun.de** and we will do either for you; you hear back within 30 days, and
normally a great deal sooner than that. You can also delete single answers, pause a question,
or give it a new link at any time. This is how Kaperkunde's company-wide export promise is kept
here: see [§4.1 of the Privacy Policy](../privacy.md#41-what-we-do-instead).

Deleting your account removes it at once, with your keys, questions, share images, answers,
replies, sessions and sign-in links.

---

## Your rights, and who to complain to

These are the same across everything Kaperkunde runs and are set out in
[§9](../privacy.md#9-your-rights) and [§10](../privacy.md#10-supervisory-authority) of the
Privacy Policy: access, correction, deletion, restriction, objection and portability, and the
right to complain to the Dutch Data Protection Authority (Autoriteit Persoonsgegevens). You must
be 16 or over to use Honne ([§11](../privacy.md#11-children)).

---

## Changes to this notice

If this notice changes in a way that matters to you, the effective date at the top shows the
current version, and every version is kept in the public repository it is published from.
