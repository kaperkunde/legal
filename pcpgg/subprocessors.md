# pcp.gg Subprocessor List

**Effective date:** 29 December 2026  
**Provider:** Kaperkunde, trading as **pcp.gg**  
**KVK number:** 42061326  
**Address:** Prof. E.M. Meijerslaan 1, Amstelveen, The Netherlands  
**Website:** [https://pcp.gg](https://pcp.gg)  
**Privacy/GDPR requests:** privacy@kaperkun.de  

This list names everyone other than Kaperkunde who touches pcp.gg data, and what each one is
for. Company-wide subprocessors are listed in
[§5.1 of the Privacy Policy](../privacy.md#51-when-kaperkunde-is-controller); the one below is
pcp.gg's own.

It is short on purpose. Everything the service is made of — the site, the database, the relay,
the mail server and hosted PCPs — is software Kaperkunde runs itself, on servers Kaperkunde
rents. Only payments are bought in, and nothing sits in front of the relay that could open a
connection to an owner's name.

---

## Current subprocessors

| Subprocessor | Purpose | What it receives | Location / notes |
|---|---|---|---|
| **Hetzner Online GmbH** | The servers pcp.gg runs on: the site, the database, the relay, outbound mail, hosted PCPs and their backups | Everything stored, as the host of any server does, including hosted PCPs' data, and the encrypted connections the relay carries | European Union (hosted PCPs and their backups too). |
| **Stripe** | Payments for hosted PCP | Your email address, payment details and what you paid and were refunded. Nothing that is in a hosted PCP | May process data outside the EEA, with safeguards such as Standard Contractual Clauses. |

Hetzner hosts the relay, so the encrypted connections to owners' names cross its network as they
cross every network between an assistant and a PCP. It has no more way to open them than pcp.gg
does.

---

## What this list does not cover

**Let's Encrypt.** An owner's PCP asks Let's Encrypt for its certificate itself, under the
subscriber agreement the owner accepts in PCP. pcp.gg only passes Let's Encrypt's check through,
and sends Let's Encrypt nothing of its own. The certificate, and with it the owner's name, then
appears in public Certificate Transparency logs, as every certificate does; that is publication
by the certificate authority, not a transfer by us.

**Porkbun.** pcp.gg's DNS is registered with Porkbun, but every name under pcp.gg is answered by
one wildcard record, so no owner's name is sent to Porkbun.

**GitHub.** The download page links to PCP's releases on GitHub, and a download goes from the
visitor's browser to GitHub directly. pcp.gg itself only asks GitHub which release is newest,
which says nothing about anyone.

**An assistant or app an owner connects.** An assistant an owner connects to their PCP, whether
at their own name or through the pcp.gg app, is the owner's relationship with whoever makes it.
It is not a subprocessor of ours.

**An owner's own PCP.** With forwarding, what passes through a tunnel ends on the owner's
computer, which is theirs to answer for, as the [PCP Privacy Notice](../pcp/privacy.md) says.

**What a hosted PCP connects to.** The servers, mail and calendar accounts and other services an
owner connects to their hosted PCP are their own relationships, not subprocessors of ours.

---

## Changes to this list

pcp.gg may add or replace subprocessors as needed to run the service. Where required by
applicable data-protection law, Kaperkunde will give reasonable notice of material changes.

Adding one is a change to this file and to the [pcp.gg Privacy Notice](privacy.md) in the same
breath. Hosted customers are told in advance, as
[Appendix A of the terms](terms.md#appendix-a-data-processing-terms) says.

To ask questions or object to a material change, contact **privacy@kaperkun.de**.
