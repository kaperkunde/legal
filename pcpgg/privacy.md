# pcp.gg Privacy Notice

**Effective date:** 1 January 2027  
**Controller:** Kaperkunde, the business of Kevin Lohman, trading as **pcp.gg**  
**KVK number:** 42061326  
**VAT number:** NL005465494B06  
**Address:** Prof. E.M. Meijerslaan 1, Amstelveen, The Netherlands  
**Website:** [https://pcp.gg](https://pcp.gg)  
**Support:** support@kaperkun.de  
**Abuse reports:** abuse@kaperkun.de  
**Privacy/GDPR requests:** privacy@kaperkun.de  
**Legal notices:** legal@kaperkun.de  

The [Kaperkunde Privacy Policy](../privacy.md) applies: what we stand for, why we hold data, who receives it, cookies, your rights and how to complain. This page adds what is different in pcp.gg.

---

## Forwarding: we cannot read it

With forwarding, PCP runs on your own computer and pcp.gg passes connections on to it. They stay encrypted until they reach your PCP, with a key that never leaves your computer. So we never have your passwords, keys, mail or files, or what your assistant asks and gets.

While a connection passes, our relay sees the name asked for, where it comes from and how much moves. Of that we keep only how many bytes went each way for your name per day, to stop abuse. The [pcp.gg app](#the-pcpgg-app) is the exception. The [security page](https://pcp.gg/security) says more.

---

## Hosted PCP

**Hosting by us is less private than running PCP yourself.** Your PCP then runs on our servers in the European Union. For what is in it you are the controller and we are your processor, under [Appendix A of the terms](terms.md#appendix-a-data-processing-terms).

- **Encrypted when stored,** also in backups: the passwords, keys and sign-ins in your vault and the names of what you connected. Only your password, recovery key, signed-in browser and tokens open them. Not encrypted: the vault's name, the certificate's key, PCP's settings, and when calls were made and how they ended.
- **What could be read.** To do its work your PCP opens what a call needs, on our server. Whoever runs that server could read it by changing the software. We do not do that, and look inside only if you ask us to or the law requires it.
- **What we keep about it:** its server, status, disk and memory use, and how many bytes it sends out per day.
- **Payment:** Stripe's references for you and your plan, and invoices. A scrambled code of your card stops the free month being taken twice: our legitimate interest, and you can object.

---

## The pcp.gg app

The app for Claude and ChatGPT works only once it is approved there, and only if you choose it. To pass a request on, pcp.gg then decrypts it, so **it could read what the app asks and what your PCP answers.** We do not store, log or use it for anything else. Your passwords and keys do not pass this way, and we do not store the token you give the app. We act on your instructions only, under [§6 of the terms](terms.md#6-the-pcpgg-app-in-claude-and-chatgpt).

---

## What we also hold

- **Your name under pcp.gg,** a scrambled form of your connection key, and whether and when your PCP was last connected. We need these for the service.
- **The waiting list:** what you told us you want to connect and the kind of computer you use.
- **Apps you allowed,** for which PCP, and when.

Your name also appears in public Certificate Transparency logs, as every secure website's name does. So pick one you are happy to have public. Downloads of PCP come from GitHub, which then sees your request.

---

## How long

| What | How long |
|---|---|
| Your account, name and connection key | Until you ask us to delete the account; a key also until you replace it |
| Sign-in sessions | 7 days after last use |
| Bytes per day, for a name or a hosted PCP | 90 days |
| A hosted PCP's data | 30 days after you cancel or it stops for non-payment, or sooner if you ask |
| Its backups | 7 daily and 4 weekly; deleted within a day after the PCP is erased |
| A copy set aside when a backup is restored | 7 days |
| The card's scrambled code | As long as we offer the free month |
| The relay's log of PCPs connecting, by number | Until the logs rotate |

To get a copy of your data or have your account deleted, write to **privacy@kaperkun.de**. Cancel a hosted PCP first to get your refund. What is in a hosted PCP you export yourself. Your name can later go to someone else.
