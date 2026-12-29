# pcp.gg Terms of Use

**Effective date:** 29 December 2026  
**Provider:** Kaperkunde, trading as **pcp.gg**  
**KVK number:** 42061326  
**Address:** Prof. E.M. Meijerslaan 1, Amstelveen, The Netherlands  
**Website:** [https://pcp.gg](https://pcp.gg)  
**Support:** support@kaperkun.de  
**Abuse reports:** abuse@kaperkun.de  
**Security reports:** security@kaperkun.de  
**Legal notices:** legal@kaperkun.de  

pcp.gg does two things, and you choose which:

- **Forwarding (free).** It gives the PCP on your own computer a public name, such as
  `yourname.pcp.gg`, and passes connections for that name to it, still encrypted. It does not run
  that PCP and it cannot read what passes through.
- **Hosted PCP (paid).** Kaperkunde runs a PCP for you on its own servers, under your
  `yourname.pcp.gg`. That is a different promise, and [its own section](#hosted-pcp) says so, with
  [Appendix A](#appendix-a-data-processing-terms) for the data in it.

These terms apply to both; the Hosted PCP section and Appendix A apply only to hosted PCP.
Creating an account accepts them, and buying hosted PCP accepts them again.

The [pcp.gg Privacy Notice](privacy.md) is the other half, and says what pcp.gg holds and why.

---

## 1. What pcp.gg is

Forwarding has three parts: the site, where you make an account and get a name and a connection
key; the relay, which owns the public addresses of every name and passes each connection down
the right tunnel; and the connector, which runs beside your PCP and opens that tunnel from your
side.

The encryption on a connection to your name ends at your PCP, with a certificate whose private
key is made where that PCP runs and never leaves it: your computer, or for a hosted PCP, our
server. The relay reads only the name a connection
asks for, which every connection states in the clear, and passes everything else on unopened.
The site's [security page](https://pcp.gg/security) explains how, and where that promise ends.

pcp.gg is alpha software. During the alpha forwarding is invite-only and free. Hosted PCP is
paid and open to anyone who signs up.

[PCP](https://github.com/kaperkunde/pcp) itself is separate open-source software with its own
[terms](../pcp/terms.md). pcp.gg is optional: PCP works without it.

---

## 2. Your account

You need to be 16 or over, as [§11 of the Privacy Policy](../privacy.md#11-children) sets out
for all our services; to buy hosted PCP you also need to be able to enter into a contract, which
in the Netherlands ordinarily means being 18. Forwarding takes an invite, one per person. Hosted
PCP takes a verified email address, and each account holds one hosted PCP; make another account
for another one. The account is yours, and so
is whatever is done with it, so keep your password to yourself and your email address current:
it is how you sign in and how we reach you.

**The connection key is a key to your name.** Anyone holding it can put a PCP of their own at
your address. Keep it in your PCP and nowhere else. If it leaks, make a new one on your
dashboard: the old one stops working, and any tunnel using it is cut within a minute.

Invites are for the person they were sent to, or for the people a shared invite was meant for.
Do not sell them, and do not use them to get around the waitlist at scale.

---

## 3. Your name

**You may use your name for as long as you have an account.** It is a name under pcp.gg, which
Kaperkunde holds; it is not a domain transferred to you, and it gives you no right in the
`pcp.gg` name itself. When an account is closed, its name may later be given to somebody else.

Some names are reserved and cannot be picked. We may also take back a name, and offer you
another, when it:

- impersonates a person, a company or a brand, or is likely to be mistaken for one;
- is used for anything §5 rules out;
- infringes somebody else's rights, and they have shown us so; or
- is plainly offensive.

We will tell you why, and give you time to move, unless the law or an ongoing abuse makes that
impossible.

Once PCP has a certificate for your name, the name appears in public Certificate Transparency
logs, as every HTTPS site's name does. That is how certificates work, not something pcp.gg
publishes.

---

## 4. What runs behind your name is yours

You are responsible for your PCP, and, when you run it yourself, for the computer it runs on: the servers and secrets you
add to it, the assistants and tokens you let in, what those do, and what passes through your
tunnel. pcp.gg carries the connection and is not a party to what happens over it. With
forwarding it cannot see it, and does not check it; for a hosted PCP, see
[what we can and cannot see](#what-we-can-and-cannot-see).

Your PCP gets its certificate from Let's Encrypt itself, under the subscriber agreement you
accept in PCP. That is between you and Let's Encrypt. pcp.gg only passes their check through.

If other people's data passes through your PCP, you are the one who answers for it. For a PCP
you run yourself, as
[PCP's own terms](../pcp/terms.md#2-whoever-runs-it-is-responsible) say. Using your own PCP for
yourself is ordinarily a personal matter; using it for work is your organisation's to account
for. For a hosted PCP, Kaperkunde processes that data for you under
[Appendix A](#appendix-a-data-processing-terms).

---

## 5. What is not acceptable

pcp.gg is for reaching your PCP. Do not use your name, your tunnel or your hosted PCP to:

- publish anything illegal, or anything sexual involving children, real or fictional;
- phish, impersonate, distribute malware, or run anything whose point is to deceive the people
  who connect to it;
- serve websites or services other than PCP, or use the tunnel as a general-purpose proxy or
  VPN;
- send traffic at a volume that degrades the relay or our servers for everybody else;
- send spam or bulk unsolicited messages, scan or probe other people's machines or networks,
  mine cryptocurrency, or otherwise abuse a mail server, website or service you reach from a
  hosted PCP;
- get round a hosted PCP's limits, or what it does not offer; or
- attack pcp.gg or anyone through it: probing for holes you have not been invited to probe,
  reaching for somebody else's name or tunnel, or trying to make the relay hold a certificate or
  key for a name.

Found a security problem? Tell **security@kaperkun.de**. Reporting a hole in good faith, and
giving us time to fix it before you tell anyone else, is welcome and is not a breach of these
terms.

---

## 6. Reports, and what we do about them

If a name or a hosted PCP under pcp.gg is being used for something §5 rules out, or something illegal, tell
**abuse@kaperkun.de**, with the name and a line on why. A person reads it and looks.

pcp.gg cannot see what passes through a tunnel, so it cannot inspect content or take down a
single page. What it can do is act on a name, an account or a hosted PCP: disconnect a tunnel,
revoke a connection key, take back a name, limit or stop a hosted PCP, or suspend or close an
account. We do that when these terms
or the law call for it, and no further than they call for. Whoever reported it hears what we
decided, and so does the owner of the name, with the reason, unless the law forbids it. If you
think we got it wrong, reply to say so, and a person looks again.

Authorities with an order or a request concerning pcp.gg can reach Kaperkunde at
**legal@kaperkun.de**, in English or Dutch.

---

## 7. The pcp.gg app in Claude and ChatGPT

pcp.gg has an app for the Claude and ChatGPT app directories, at one address for everyone,
`https://pcp.gg/mcp`. It works only once Anthropic and OpenAI approve it, and until then it is
switched off. Once it is available, using it is your choice, per assistant, and it is the one
place where pcp.gg sees content.

A connection to `pcp.gg` ends at pcp.gg's own certificate, so to route an app's request to your
PCP, pcp.gg decrypts it, then sends it on to your PCP over a new encrypted connection that
checks your PCP's own certificate, and passes the answer back. For that, Kaperkunde acts on
your instruction only, and:

- uses what passes only to deliver it, never for anything else;
- does not store or log a request, an answer, or the PCP token you give the app: the token
  travels sealed inside the sign-in the app holds, which only pcp.gg can open;
- keeps it on the servers named in the [subprocessor list](subprocessors.md), and no others;
- lets no one at Kaperkunde read it, and keeps its systems secure, as
  [§7 of the Privacy Policy](../privacy.md#7-security) describes; and
- tells you without undue delay if it learns that anything passing this way has been exposed.

Your passwords and keys never pass this way: PCP adds them to the calls it makes itself. The
token you give the app is one you make in PCP, at the levels you choose. Disconnect the app on
your dashboard, or delete its token in PCP, and it is out.

Your own address stays the private way. There, none of this section applies, because pcp.gg
cannot read anything at all.

---

## Hosted PCP

### What you get

A PCP that Kaperkunde runs for you, on servers in the European Union, under your
`yourname.pcp.gg`. If that name already forwards a PCP you run yourself, buying hosted PCP moves
the name to the hosted one; export and restore is the way to take your data across.

A hosted PCP does not offer everything a PCP you run yourself does, and has limits on storage,
memory, processing and outgoing requests, shown with the plan or in PCP. We may change what is
limited or left out. If we take away something that matters, we tell you at least thirty days
before, unless security or abuse cannot wait, and you can cancel.

Your password and recovery key are yours alone. We cannot reset them, and if you lose both, what
the hosted PCP holds is lost. It gets its certificate from Let's Encrypt for your name, under
Let's Encrypt's subscriber agreement, which you accept by using hosted PCP.

### Less private than running it yourself

**Hosting by us is less private than running PCP yourself.** Self-hosted PCP gives you better
privacy; we strive to provide the best privacy we can for hosted PCP too. With hosted PCP you
trust us much as you trust a mail provider, which keeps your mail encrypted on its disks but runs
the servers. If that is more trust than you want to give, run PCP yourself and use forwarding.

### What we can and cannot see

What you keep in your hosted PCP's vault is encrypted at rest, on disk and in our backups, with
keys that only your credentials open: your password, your recovery key, your signed-in browser and
the tokens you give your assistants. We hold no key of our own.

To do its work, your PCP opens what a call needs, on our server, while it handles a call from you
or from a token you made, and for a short time afterwards. Whoever runs that server could, by
changing the software, read what your PCP opens from your next call or your tokens' next call.

We do not do that. We do not read, copy or use what your hosted PCP holds or passes on, except
where you ask us to for support, or the law requires it. The
[Privacy Notice](privacy.md#hosted-pcp) says more.

### Abuse, and the law

If a hosted PCP is reported for something §5 rules out, or something illegal, we act on it from
the outside, by suspending it: pausing its connection or stopping it, not by looking inside. §6
applies. We can be bound by law and by orders of courts and authorities, for example to hand over
what we hold (with the vault encrypted), to keep it, or to stop the service.

### Price, free month and renewal

Hosted PCP costs €5 a month or €50 a year, including VAT. The first month is free, one free month
per payment card: a card that has had one is charged from the start, and checkout says so before
you pay. A card is required to start. The subscription renews at the end of each period until you
cancel. Stripe takes the payments. We may change the price with at least thirty days' notice for
the next period.

### Cancelling and refunds

You can cancel at any time on your dashboard. The subscription ends at once, and the unused part
of the period you paid for is refunded automatically, by the day, to the card you paid with.
Nothing is charged, so nothing is refunded, during a free month. If you are a consumer, this is at
least what your 14-day right of withdrawal gives you: by asking us to start at once you agree
that, if you withdraw, the days already used are not refunded.

### After cancelling or not paying

- **After you cancel** your hosted PCP keeps running for 7 days, so you can export your data, and
  then stops. Subscribe again within 30 days of cancelling and you get it back. If it has stopped
  and you still need an export, write to support before the 30 days are up.
- **If a payment fails** we tell you and try again for a while. If it stays unpaid, the hosted
  PCP stops.
- **Erasure.** Its data is erased 30 days after you cancel, or after it stops for non-payment. We
  warn you by email 7 days before. Its backups are deleted within a day of the erasure. You can
  ask us to erase it earlier. After erasure it cannot be brought back.

### Availability and backups

We try to keep your hosted PCP running, and back it up every 6 hours, keeping 7 daily and 4
weekly backups, but hosted PCP is alpha
software: there is no uptime promise, and a backup is no guarantee that nothing is ever lost.
Export what you would be sorry to lose.

---

## 8. It is offered as it is

pcp.gg is alpha software, and it is offered as it is. We try to keep it up, but there is no
warranty of any kind and no promise of availability: the relay may go down, a release may
break your tunnel, and a PCP you run yourself is only reachable while your computer is on and
connected. Do
not rely on pcp.gg for anything where an outage would cost you more than an inconvenience.

To the extent the law allows, Kaperkunde is not liable for any loss from using pcp.gg or from
its being unavailable, except loss caused by Kaperkunde's intent or gross negligence. For hosted
PCP, our total liability is instead capped at what you paid for it in the 12 months before the
event, with the same exception. If you are a consumer, nothing here limits a liability the law
does not let us limit.

---

## 9. Ending it

You can stop at any time. A hosted PCP ends as [above](#cancelling-and-refunds). Removing your key on the dashboard disconnects your PCP at once; to
have the account deleted as well, ask **privacy@kaperkun.de**, as the
[privacy notice](privacy.md#taking-it-with-you-or-taking-it-down) says. We can close an account
that is breaking these terms, and we will say why.

If forwarding ever stops being free, nobody is charged without being asked first. If pcp.gg
shuts down,
everyone with an account hears about it at least thirty days before, with time to move to
another way of reaching their PCP, and hosted customers get the unused part of what they paid
back and time to export: PCP has dynamic DNS and Let's Encrypt built in for a home
server, and works behind a tunnel of your own.

---

## 10. Changes

These terms will change as pcp.gg does. If anything changes in a way that matters to you, we
will tell you rather than quietly editing the page, and the effective date at the top shows the
version you are reading. Every version is kept in the public repository these terms are
published from.

---

## 11. Getting in touch

Support goes to **support@kaperkun.de**, reports about a name to **abuse@kaperkun.de**,
vulnerabilities to **security@kaperkun.de**, questions about these terms to
**legal@kaperkun.de**, and anything about your data to **privacy@kaperkun.de**. A person reads
each of them, and you hear back.

Dutch law applies, and pcp.gg is a trade name of [Kaperkunde](https://kaperkunde.com), whose
details are at the top of this page. If you are a consumer, nothing here takes away the
protection the law of the country you live in gives you; see
[§17 of the Privacy Policy](../privacy.md#17-online-dispute-resolution-consumers) on resolving
a dispute.

---

## Appendix A: Data Processing Terms

These terms apply to a hosted PCP, where Kaperkunde processes personal data for you as your
processor under the GDPR (Article 28). Where they conflict with the rest of these terms on
processing, they win. Your account, your subscription and the other data Kaperkunde decides
about itself are in the [Privacy Notice](privacy.md).

### A1. Instructions

Kaperkunde processes the data in your hosted PCP only on your documented instructions: these
terms, what you set up in PCP, and your requests to support. It tells you if it thinks an
instruction breaks the law, and, where allowed, before it processes anything because the law
requires it.

### A2. Subject, purpose and duration

Hosting, securing, backing up, restoring, moving between servers, troubleshooting and supporting
your hosted PCP, for as long as you have it, and until it is erased as the terms above say.

### A3. Data and people

Whatever you, and the assistants you connect, put into or pass through your hosted PCP:
credentials and sign-ins, mail, calendars, files, notes, and the requests and answers of the
services you connect. This may concern you, your contacts, and anyone whose data those services
hold. Do not put special categories of data in it unless you have a lawful basis for doing so.

### A4. Confidentiality

Only people who need to for the purposes in A2 have access to the servers, and they are bound to
confidentiality.

### A5. Security

Kaperkunde takes appropriate technical and organisational measures, including: the vault
encrypted at rest with keys derived from your credentials, encryption in transit, each hosted PCP
separated from the others, restricted administrative access, encrypted backups, monitoring and
security updates.

### A6. Subprocessors

You agree to the subprocessors on the [subprocessor list](subprocessors.md). Kaperkunde binds
them to the data protection duties in these terms and answers for them. It tells you by email at
least thirty days before adding or replacing one; if you object on reasonable grounds you can
cancel. The services you connect to PCP, and the assistants you use, are your own relationships,
not subprocessors.

### A7. International transfers

A hosted PCP and its backups are kept in the European Union. Data is sent outside it only where
your own connections send it, or under a lawful transfer mechanism.

### A8. Helping you

Kaperkunde helps you, as far as it reasonably can, with requests from people about their data,
your security duties, data protection impact assessments and consultations with a supervisory
authority. You can get at your data yourself in PCP.

### A9. Personal data breaches

Kaperkunde tells you without undue delay after it becomes aware of a breach affecting your hosted
PCP, with what it knows.

### A10. Deletion or return

At the end you can export your data as the terms above say, and it is then erased, backups
included, on the schedule there.

### A11. Information and audits

Kaperkunde gives you the information you reasonably need to show these terms are met, and allows
a reasonable audit, arranged in advance, which written answers may satisfy. No audit gives access
to other customers' data.

### A12. Your duties

You are responsible for having a lawful basis for what you put in and for what your assistants do
with it, and for informing the people concerned where the law asks.
