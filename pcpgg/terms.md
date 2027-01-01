# pcp.gg Terms of Use

**Effective date:** 1 January 2027  
**Provider:** Kaperkunde, trading as **pcp.gg**  
**KVK number:** 42061326  
**VAT number:** NL005465494B06  
**Address:** Prof. E.M. Meijerslaan 1, Amstelveen, The Netherlands  
**Website:** [https://pcp.gg](https://pcp.gg)  
**Support:** support@kaperkun.de  
**Abuse reports:** abuse@kaperkun.de  
**Security reports:** security@kaperkun.de  
**Legal notices:** legal@kaperkun.de  

pcp.gg offers two things:

- **Forwarding (free):** a public name, such as `yourname.pcp.gg`, for the PCP on your own computer. We pass connections on, still encrypted, and cannot read them.
- **[Hosted PCP](#hosted-pcp) (paid):** we run a PCP for you on our servers.

Creating an account accepts these terms, and buying hosted PCP accepts them again. The Hosted PCP section and Appendix A apply only to hosted PCP. The [privacy notice](privacy.md) says what we hold. PCP itself has [its own terms](../pcp/terms.md).

---

## 1. Your account

You must be 16 or older, and able to enter into a contract (usually 18) to buy hosted PCP. Forwarding takes an invite, one per person, not to be sold. Each account holds one hosted PCP.

What is done with your account is your responsibility. Keep your password to yourself and your email address current. **Your connection key is the key to your name:** keep it in your PCP only, and replace it on your dashboard if it leaks.

---

## 2. Your name

You may use your name as long as you have an account. It stays a name under pcp.gg, and can go to someone else once your account is closed.

We may refuse a name, or take it back and offer another, if it passes for someone else or a brand, infringes someone's rights, is plainly offensive, or is used for something §4 rules out. We say why, and give you time to move unless the law or ongoing abuse makes that impossible.

---

## 3. What runs behind your name is yours

You are responsible for your PCP: what you connect to it, whom you let in, and what passes through it. If you run it yourself, also for the computer it runs on. If other people's data passes through it, you answer for that; for a hosted PCP we then act as your processor under [Appendix A](#appendix-a-data-processing-terms).

Your PCP gets its certificate from Let's Encrypt, under Let's Encrypt's own terms, which you accept. Your name then appears in public certificate logs.

---

## 4. What is not allowed

Do not use your name, tunnel or hosted PCP to:

- do anything illegal, or publish anything sexual involving children, real or fictional;
- phish, impersonate, spread malware or otherwise deceive people;
- serve anything other than PCP, or act as a general proxy or VPN;
- overload our relay or servers, send spam, scan other people's systems or mine cryptocurrency;
- get round a hosted PCP's limits; or
- attack pcp.gg or anyone through it, or reach for someone else's name or tunnel.

Reporting a security hole in good faith to **security@kaperkun.de**, and giving us time to fix it, is welcome.

---

## 5. Reports

Report abuse to **abuse@kaperkun.de**, with the name and why. We cannot see what passes through a tunnel, so we act on the name, connection, hosted PCP or account: pause, limit, take back or close it, as far as these terms or the law call for. Whoever reported it and the person concerned hear what we decided and why, unless the law forbids that, and a person looks again if you disagree. The [Notice-and-Action Policy](../notice-and-action.md) applies, also for authorities.

---

## 6. The pcp.gg app in Claude and ChatGPT

This app works only once Anthropic and OpenAI approve it, and only if you choose it. To pass its requests on to your PCP, pcp.gg decrypts them. For that, we act on your instructions only, and:

- use what passes only to deliver it;
- do not store or log a request, an answer, or the PCP token you give the app;
- keep it on the servers in the [subprocessor list](subprocessors.md);
- let no one at Kaperkunde read it, and keep our systems secure; and
- tell you without undue delay if something that passed this way was exposed.

Disconnect the app on your dashboard, or delete its token in PCP, to stop it.

---

## Hosted PCP

### What you get

A PCP that we run for you on servers in the European Union, under your `yourname.pcp.gg`. If that name already forwards a PCP of your own, buying hosted PCP moves the name to the hosted one; export and restore takes your data across.

It offers less than a PCP you run yourself and has limits, shown with the plan or in PCP. If we take away something that matters, we tell you at least thirty days before, unless security or abuse cannot wait, and you can cancel.

We cannot reset your password or recovery key. If you lose both, what your PCP holds is lost.

### Less private than running it yourself

**Hosting by us is less private than running PCP yourself.** What you keep in your vault is encrypted when stored, with keys that only your credentials open. But to do its work your PCP opens what a call needs on our server, and whoever runs that server could read it by changing the software. We do not do that. We do not read, copy or use what your PCP holds or passes on, unless you ask us to for support or the law requires it. If that is more trust than you want to give, run PCP yourself and use forwarding.

### Abuse, and the law

If a hosted PCP is used for something §4 rules out, we act from the outside, by pausing or stopping it, not by looking inside. Courts and authorities can oblige us to hand over what we hold (with the vault encrypted), to keep it, or to stop the service.

### Price, free month and renewal

Hosted PCP costs €5 a month or €50 a year, including VAT. The first month is free, one free month per payment card: a card that has had one is charged from the start, and checkout says so before you pay. A card is required to start. The subscription renews at the end of each period until you cancel. Stripe takes the payments. We may change the price with at least thirty days' notice for the next period.

### Cancelling and refunds

You can cancel at any time on your dashboard. The subscription ends at once, and the unused part of the period you paid for is refunded automatically, by the day, to the card you paid with. During a free month nothing is charged. If you are a consumer, this is at least what your 14-day right of withdrawal gives you: by asking us to start at once you agree that, if you withdraw, the days already used are not refunded.

### After cancelling or not paying

- **After you cancel** your PCP keeps running for 7 days, so you can export your data, and then stops. Subscribe again within 30 days of cancelling and you get it back. If you still need an export, write to support before the 30 days are up.
- **If a payment fails** we tell you and try again for a while. If it stays unpaid, your PCP stops.
- **Erasure.** Its data is erased 30 days after you cancel, or after it stops for non-payment. We warn you by email 7 days before. Its backups are deleted within a day of the erasure. You can ask us to erase it earlier. After erasure it cannot be brought back.

### Availability and backups

We back up your PCP every 6 hours, keeping 7 daily and 4 weekly backups, but there is no uptime promise, and a backup is no guarantee. Export what you would be sorry to lose.

---

## 7. Offered as it is

pcp.gg is alpha software, offered as it is, without warranty or a promise of availability.

As far as the law allows, Kaperkunde is not liable for loss from using pcp.gg or from its being unavailable, unless we caused it on purpose or by gross negligence. For hosted PCP our total liability is instead capped at what you paid for it in the 12 months before the event, with the same exception. If you are a consumer, nothing here limits a liability the law does not let us limit.

---

## 8. Ending it

You can stop at any time. Removing your key on the dashboard disconnects your PCP at once. To have the account deleted, ask **privacy@kaperkun.de**. We can close an account that breaks these terms, and say why.

If forwarding stops being free, nobody is charged without being asked first. If pcp.gg shuts down, everyone with an account hears about it at least thirty days before, and hosted customers get back the unused part of what they paid and time to export.

---

## 9. Changes, law and contact

If we change these terms in a way that matters to you, we tell you. Every version is in [our public repository](https://github.com/kaperkunde/legal).

Dutch law applies. If you are a consumer, you keep the protection of the law of the country you live in. Complaints go to **legal@kaperkun.de**; see also [the Privacy Policy](../privacy.md#10-complaints-as-a-consumer).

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
