# pcp.gg Privacy Notice

**Effective date:** 29 December 2026  
**Controller:** Kaperkunde, trading as **pcp.gg**  
**KVK number:** 42061326  
**Address:** Prof. E.M. Meijerslaan 1, Amstelveen, The Netherlands  
**Website:** [https://pcp.gg](https://pcp.gg)  
**Support:** support@kaperkun.de  
**Abuse reports:** abuse@kaperkun.de  
**Privacy/GDPR requests:** privacy@kaperkun.de  
**Legal notices:** legal@kaperkun.de  

pcp.gg gives the PCP on your own computer a public name, and passes connections for that name to
it, still encrypted. That forwarding is built so that pcp.gg cannot read what passes between your
assistant and your PCP. pcp.gg also offers a paid [hosted PCP](#hosted-pcp), which runs on our
servers and is a different promise. This notice says plainly what pcp.gg does keep about you, what it is for, who else
ever sees it, and how to take it with you or have it deleted.

It sits on top of the [Kaperkunde Privacy Policy](../privacy.md), which is the company-wide
document and covers your rights, how to complain, international transfers, security, and the
promises that hold across everything Kaperkunde runs. This notice adds what is particular to
pcp.gg. It never takes away anything the company policy gives you.

---

## Who you are dealing with

pcp.gg is a trade name of [Kaperkunde](https://kaperkunde.com), the independent software
business of Kevin Lohman, registered in the Netherlands (KVK 42061326), at Prof. E.M.
Meijerslaan 1, Amstelveen. Kaperkunde is the data controller for everything described here
under the General Data Protection Regulation, except what is inside a hosted PCP: there you are
the controller and Kaperkunde your processor, under
[Appendix A of the terms](terms.md#appendix-a-data-processing-terms).

Anything on this page, and any request about your data, goes to **privacy@kaperkun.de**. A
person reads it. Support goes to **support@kaperkun.de**, and a name that is being misused to
**abuse@kaperkun.de**.

---

## What passes through is not ours to read

This section is about forwarding, where PCP runs on your own computer. For a hosted PCP, see
[Hosted PCP](#hosted-pcp).

This is the one thing to know before anything else. When your assistant connects to your name,
the encryption on that connection ends at your PCP, with a certificate whose private key is made
on your computer and never leaves it. pcp.gg's relay reads only the name the connection asks
for, which every HTTPS connection states in the clear, and passes every other byte down your
tunnel unopened. The relay holds no certificate and no key for any owner's name.

So pcp.gg never has what your assistant asks for, what your PCP answers, your mail, your files,
or the passwords, API keys and sign-ins PCP keeps for you. It never has the tokens your
assistants use to reach your PCP either: you make those in PCP, and an app such as claude.ai
signs in for one on your PCP, inside the encrypted connection.

While a connection passes, the relay does see where it came from, when, and roughly how much
moved, because it has to carry it. It does not write down where from or when, and nor does the
proxy in front of it, which hands an encrypted connection for your name to the relay without
opening it. The one thing the relay does add up is how many bytes passed each way for your name
each day, so abuse of the relay can be stopped: no addresses, no single connections, nothing of
what passed, and nothing finer than a day.

The one exception is the pcp.gg app in Claude and ChatGPT, which you choose per assistant once
it is available; see [The pcp.gg app](#the-pcpgg-app) below. The site's
[security page](https://pcp.gg/security) explains all of this in more detail, including where
the promise ends.

---

## Hosted PCP

A hosted PCP is a PCP of yours that we run, on servers in the European Union. Connections to your
name still pass through the relay encrypted and end at your PCP, but that PCP, and the private key
of its certificate, are on our server.

**Hosting by us is less private than running PCP yourself.** Self-hosted PCP gives you better
privacy; we strive to provide the best privacy we can for hosted PCP too. It is like a mail
provider, which keeps your mail encrypted on its disks but runs the servers.

**Encrypted at rest.** What you keep in the vault (passwords, API keys, sign-ins, and the names of
what you connected) is encrypted on disk and in our backups with keys that only your credentials
open: your password, your recovery key, your signed-in browser and the tokens you give your
assistants. We hold no key of our own. A disk or a backup alone does not give it up, though a
weak password can be guessed. Some things are not encrypted: the vault's name, the certificate's
key, PCP's settings including its pcp.gg connection key, the timing and outcome of the calls in
the request log, and how much is stored.

**What could be read.** To do its work, your PCP opens what a call needs, on our server, while it
handles a call from you or from a token you made, and for a short time afterwards. Whoever runs
the server, and we have full administrator access to it, could, by changing the software, read
what your PCP opens from your next call or your tokens' next call.

**What we do.** We do not change the software to read your data, we do not look inside a hosted
PCP except when you ask us to for support or the law requires it, and nothing reads the traffic.
If a hosted PCP is reported for abuse or something illegal, we act on it from the outside, by
suspending it, not by looking inside. We can be bound by law and by orders of courts and
authorities. If you do not want to rest on all this, run PCP yourself and use forwarding.

**What we keep about running it:** which server it is on and its region, whether it is running
and connected, how much disk and memory it uses, how many bytes it sends out each day, and when it was
made, stopped, erased or updated. Not what it sends, or where to. The daily outbound byte counts
are kept for 90 days.

**What it reaches.** The servers, mail, calendars and other services you connect are reached from
our server, so they see its address. They are your own relationships.

**Backups.** Every 6 hours we back up each hosted PCP, encrypted, to Hetzner's storage in the
European Union, to restore it if something breaks. We keep 7 daily and 4 weekly backups. When we
restore one, a copy of what it replaces is kept for 7 days.

**Billing.** Stripe takes your payment; your card number goes to Stripe, never to us. We keep
your Stripe customer and subscription references, the plan, its status, what was charged and
refunded, and invoices. We also keep the card's *fingerprint*, a code Stripe derives from the card
number that is not the number, for one reason: one free month per card. We rely on our legitimate
interest in stopping the free month from being taken again and again, and keep it for as long as
we offer the free month, even after the account is gone. You can object.

**Erasure.** A cancelled or unpaid hosted PCP is erased as
[the terms](terms.md#after-cancelling-or-not-paying) say: 30 days after you cancel or after it stops
for non-payment, and its backups are deleted within a day of that.

---

## What we hold

- **Your account.** The email address you signed up with, your name, and your password — stored
  hashed, so nobody at Kaperkunde can read it — and which invite you joined with. Each sign-in
  session records the IP address and browser it was started from. Password-reset links are kept
  until they are used or expire.
- **Your name and connection.** The name you picked under pcp.gg, a hash of your connection key
  (never the key itself, which is shown to you once) and its first few characters so you can
  tell keys apart, when it was made, whether your PCP is connected right now, and when it last
  connected and was last seen.
- **The waitlist.** If you joined it: your email address, and, if you gave them, your name, what
  you hope to connect and which kind of computer you use; when you joined and when you were sent
  an invite. The list is kept in two places: here, and in Kaperkunde's Token Center (tokens.kaperkun.de), Kaperkunde's
  own service, which holds the address, whether it is verified (a form entry is not), the name,
  your answers to the form (what you hope to connect and which kind of computer), how you joined,
  and the decision with its date. Kaperkunde's administrator is emailed about each new entry and
  decides there; being let in sends you an invite. Somebody who signs up with an invite is
  recorded there too, as let in. None of this involves your PCP or what passes between it and
  your assistants.
- **Invites.** An invite sent to you records your email address, so only you can use it. Invites
  and invite codes are now kept by Kaperkunde's Token Center (tokens.kaperkun.de), Kaperkunde's own
  service: a personal invite keeps your address there until it is used, or for 30 days after it
  ends, and then the address is cleared. The Token Center also records which code let an account
  in, and when; pcp.gg keeps the code as it was typed on the account. When Kaperkunde's
  administrator sends an invite by mail, the Token Center asks pcp.gg to send it, so the mail
  still goes out from pcp.gg's own mail server; the address is passed to pcp.gg for that and the
  Token Center sends nothing itself. The administrator sees these records in the Token Center,
  with a weekly summary of counts per campaign.
- **Apps you allow, once the pcp.gg app is available.** Which app you allowed, for which PCP,
  when, when it was last used, and whether you disconnected it. Never the PCP token you give it.
- **The relay's own log.** One line each time a PCP connects or disconnects, naming the
  connection by an internal number and the time. No addresses and no names asked for.
- **Daily byte totals per name.** For each name, how many bytes passed through the relay in each
  direction on each day (UTC), added up as they pass. Never a total for a single connection or an
  hour, never an address, and nothing of what passed.
- **The web server's request log.** pcp.gg shares its server, and the proxy in front of it, with
  other Kaperkunde services, and that proxy keeps an ordinary log of the web requests it
  answers: the internet address, the time, the address asked for, the answer and the browser.
  That covers visits to pcp.gg itself, your PCP's connection to `tunnel.pcp.gg`, and plain-HTTP
  requests to your name, which pcp.gg answers with a redirect to HTTPS. It does not cover the
  encrypted connections to your name that carry what your assistant and your PCP say to each
  other: those are handed to the relay unopened, as above.
- **Usage statistics of pcp.gg's own pages.** Kaperkunde counts how pcp.gg's website is used,
  signed-in pages included. Your name, email address and account are never part of a record. Your
  IP address is not kept, only a visitor number made from a hash of it that changes every day.
  Individual records are kept for 14 months, and daily totals that name nobody indefinitely. We
  rely on our legitimate interest in understanding how the website is used. Nothing is recorded if
  your browser sends Do Not Track or Global Privacy Control. What a record holds is in [§3 of the
  Privacy Policy](../privacy.md#3-what-we-collect-and-why). This covers pcp.gg's pages only:
  nothing about the encrypted connections to your name, or what they carry, is part of it.

That is the whole list, apart from what [Hosted PCP](#hosted-pcp) adds. pcp.gg's own code keeps no log of requests or connections beyond the
statistics above. There is no advertising, no tracking pixel and no profiling of you anywhere in
pcp.gg. The statistics set no cookie and keep nothing in your browser. The only cookie pcp.gg
sets is the one that keeps you signed in, which is why you have never been asked to dismiss a
cookie banner here.

### Rate limits

To keep a runaway script from spoiling the site for everyone, the sign-in pages count requests
by IP address over the last minute, and the pcp.gg app counts app registrations by address over
the last hour. These counts live in memory and are gone as soon as the window passes; they are
never written down.

### The download page

The download page works out which build of PCP suits your computer inside your browser, from
what your browser says about itself. That guess is not sent to pcp.gg. The download itself comes
straight from GitHub, which then sees your request, as it would for any download from there.

---

## Why we hold it

Your account, your name and the hash of your key are there because pcp.gg cannot do what you
asked it to without them — that is the contract between us. Whether your PCP is connected is how
the relay knows where to send a connection for your name, and how your dashboard tells you. The
waitlist is there because you asked to be told when there is room. The relay's log, the daily byte totals, the session
records and the rate limits rest on our legitimate interest in keeping the service up, secure
and worth using. What a hosted PCP needs to run and be billed rests on our contract with you, and tax
law requires us to keep invoices. The daily byte totals are there to spot and stop abuse of the relay, so that
one name cannot use up what is meant for everyone.

We email you about your account: that you are on the waitlist, your invite (which is the mail
telling you that you are let in), verifying your address, password resets, and, for a hosted PCP,
about payment, the free month ending, cancellation and erasure. We do not mail you if an application is
turned down.
Mail goes out from a mail server Kaperkunde runs itself. We send no marketing mail.

---

## How long

| What | How long |
|---|---|
| Your account and your name | Until you ask us to delete the account |
| The hash of your connection key | Until you remove or replace the key, or the account goes |
| Whether your PCP is connected, and when it last was | Overwritten each time it changes; gone with the account |
| Sign-in sessions | Seven days from their last use; signing out ends one, a password reset ends all of them |
| Password-reset links | One hour |
| A waitlist entry | Until you have an account, or ask to be taken off; at the latest when the waitlist closes |
| A waitlist entry in the Token Center | Until you delete your account, which deletes the entry with it. An application that is turned down is kept for 12 months and then deleted automatically. |
| An invite sent to your address | As long as the account made with it, or until it expires unused |
| The address of a personal invite, in the Token Center | Cleared once the invite is used, or 30 days after it ends |
| The record of which invite code let an account in, in the Token Center | Until you delete your account, which deletes it |
| Daily totals of sign-ups per campaign, which name nobody | Without end |
| An app you allowed | Until the account goes; disconnecting stops it at once, and only the record that you once allowed it remains |
| Daily byte totals per name | 90 days |
| A hosted PCP's daily outbound byte counts | 90 days |
| A hosted PCP's data | Until it is erased: 30 days after cancelling or after it stops for non-payment, or when you ask |
| Backups of a hosted PCP | 7 daily and 4 weekly; deleted within a day once the PCP is erased |
| The copy set aside when a backup is restored | 7 days |
| Subscription, invoices and refunds | 7 years, as Dutch tax law requires |
| A card's fingerprint | As long as we offer the free month |
| The relay's log of connects and disconnects | Until the server's logs are rotated |
| The web server's request log | Until the server's logs are rotated |
| Rate-limit counts | A minute, or an hour for app registrations, and never written down |

Everything else goes when the account does. Deleted data may remain in backups until those
expire or are overwritten.

---

## Who else ever sees it

**We do not sell your data, share it, rent it, give it away, or hand it to advertisers, data
brokers or AI training sets.**

**Two processors.** pcp.gg runs on servers rented from [Hetzner](https://www.hetzner.com), in
the European Union. Everything the service is made of — the site, the database, the relay, the
proxy in front of them, the mail server that sends your invite and reset links, hosted PCPs and
their backups — runs there. No outside analytics service, no content delivery network, no mail
provider, and nothing in front of the relay that could open a connection to your name.
[Stripe](https://stripe.com) takes hosted PCP payments, and may process data outside the EEA with
safeguards such as Standard Contractual Clauses.

**Certificate Transparency logs, for your name.** Once your PCP has a certificate for your name,
the name appears in public Certificate Transparency logs, as every HTTPS site's name does. Your
PCP asks Let's Encrypt for that certificate itself; pcp.gg only passes Let's Encrypt's check
through. A name can say something about you, so pick one you are content to have public.

**Assistants you connect.** What an assistant reads through your PCP, it reads under the token
you gave it, and what it does with that is between you and whoever makes it. It is your
assistant, not ours, and not a Kaperkunde subprocessor.

The full list is in the [pcp.gg subprocessor list](subprocessors.md). If it ever has to change,
that list and this page will say so, and who they are, before it does.

The exception every service has to name: if we are ever legally required to hand something
over, we will, and we will tell you unless we are forbidden to. Because of how pcp.gg is built,
what passes through your tunnel is not something we have to hand over. A hosted PCP is
different: what we hold of it has its vault encrypted, and [Hosted PCP](#hosted-pcp) says where
that ends.

---

## The pcp.gg app

pcp.gg has an app for the Claude and ChatGPT app directories, at one address for everyone,
`https://pcp.gg/mcp`. It works only once Anthropic and OpenAI approve it, and until then it is
switched off. Once it is available, using it is your choice, per assistant, and it changes what
pcp.gg can see:

- **pcp.gg reads app requests to route them.** A connection to `pcp.gg` ends at pcp.gg's own
  certificate, so to know whose PCP a request is for, pcp.gg decrypts it. It then sends it on to
  your PCP over a new encrypted connection that checks your PCP's own certificate. While a
  request passes, pcp.gg could read what the app asks and what your PCP answers: the same things
  the AI company sees. It does not keep or log them, and uses them for nothing but delivering
  them.
- **Your passwords and keys still never leave PCP.** PCP adds them to the calls it makes itself,
  so they never travel to the app, or through pcp.gg, either way.
- **The PCP token you give the app is never stored.** You make it in PCP, at the levels you
  choose. It travels sealed inside the sign-in the app holds, which only pcp.gg can open, so a
  copy of our database would not give anyone your PCP. Disconnect the app on your dashboard, or
  delete its token in PCP, and it is out.

For what passes this way, Kaperkunde acts on your instruction only, on the terms in
[§7 of the terms of use](terms.md#7-the-pcpgg-app-in-claude-and-chatgpt). Your own address stays
the private way: there, pcp.gg cannot read anything at all.

---

## Taking it with you, or taking it down

Email **privacy@kaperkun.de** and we will send you a machine-readable copy of everything pcp.gg
holds about you, or delete your account, or take you off the waitlist, whichever you ask for.
Either way you hear back within 30 days, and normally a great deal sooner than that. This is how
Kaperkunde's company-wide export promise is kept here — see
[§4.1 of the Privacy Policy](../privacy.md#41-what-we-do-instead) — and there is not much to
export, because pcp.gg holds so little.

Deleting your account removes it, your name, your key's hash, your sessions and the apps you
allowed, and erases any hosted PCP (cancel it first to get your refund). Your PCP is
disconnected at once. The name may later be given to somebody else. Invoices and the card
fingerprint stay as the table above says. A hosted PCP's own data you take out yourself, with
PCP's export and its file download.

---

## Your rights, and who to complain to

These are the same across everything Kaperkunde runs and are set out in
[§9](../privacy.md#9-your-rights) and [§10](../privacy.md#10-supervisory-authority) of the
Privacy Policy: access, correction, erasure, restriction, objection, portability, withdrawing
consent, and a complaint to the Dutch **Autoriteit Persoonsgegevens** if we get it wrong. We
will not make you jump through hoops for any of it.

You need to be 16 or over to use pcp.gg, as [§11](../privacy.md#11-children) of the Privacy
Policy sets out for all our services.

If you are somebody whose data passes through another person's PCP, that PCP's owner is the one
answerable for it, as the [PCP Privacy Notice](../pcp/privacy.md) says. pcp.gg cannot see it,
find it or change it.

---

## Changes to this notice

If anything here changes in a way that matters to you, we will tell you rather than quietly
editing the page. The effective date at the top shows the current version, and every version is
kept in the public repository this notice is published from. A change to what pcp.gg can see
changes this notice and the site's security page together.

The [terms of use](terms.md) say what we each agree to.
