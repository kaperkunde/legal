# PCP Terms of Use

**Effective date:** 29 December 2026  
**Provider:** Kaperkunde  
**KVK number:** 42061326  
**Address:** Prof. E.M. Meijerslaan 1, Amstelveen, The Netherlands  
**Website:** [https://github.com/kaperkunde/pcp](https://github.com/kaperkunde/pcp)  
**Licence:** [MIT](https://github.com/kaperkunde/pcp/blob/main/LICENSE)  
**Security reports:** security@kaperkun.de  
**Privacy/GDPR requests:** privacy@kaperkun.de  
**Legal notices:** legal@kaperkun.de  

PCP is free, open-source software that Kaperkunde writes and publishes. These terms are about
running it yourself. It is offered as it is, under the MIT licence. These terms add nothing to that licence
and take nothing from it: they say, in plain words, what running PCP means for you.

The [PCP Privacy Notice](privacy.md) is the other half, and says what an instance holds and who
is answerable for it.

---

## 1. What PCP is

PCP is a self-hosted gateway between an assistant and the servers you use. You install it on a
machine you control, add your servers and the secrets they need, and connect an assistant to it
with an API token.

Kaperkunde publishes the code. Running it yourself needs no account with Kaperkunde and no
service, and nothing you do with it reaches Kaperkunde. Kaperkunde also offers a paid hosted PCP
on [pcp.gg](https://pcp.gg), which is covered by the [pcp.gg terms](../pcpgg/terms.md#hosted-pcp)
and its [privacy notice](../pcpgg/privacy.md#hosted-pcp) instead of these.

---

## 2. Whoever runs it is responsible

If you run PCP, you are the operator, and you run it at your own risk. That includes the machine
it is on, the network it is reachable from, the backups you keep, the servers you connect, the
assistant you connect to it, and whatever those do.

If other people's data passes through your instance, you are the one who answers for it, under
the law that applies to you. Kaperkunde is not a party to that, is not your processor and has no
access to it.

Keep the recovery key somewhere safe. It is shown once. PCP holds nothing that could recover an
instance without a password or that key, and neither does Kaperkunde, so if they are all lost,
the secrets in that instance are lost with them.

---

## 3. What stays yours

The secrets, the server list, the API tokens and the request log in your instance are yours.
Kaperkunde does not see them, does not claim any right in them and does not ask for a copy.

---

## 4. It is offered as it is

PCP is offered as it is, without warranty of any kind. It may have bugs, it may lose data, and
it may be unsafe to expose to the internet if you do not look after it. Kaperkunde does not
promise it is fit for any purpose, and to the extent the law allows, is not liable for any loss
from running or relying on it.

This is the plain-words version of the warranty disclaimer and the limit of liability in the
[licence](https://github.com/kaperkunde/pcp/blob/main/LICENSE). Where these words and the licence
differ, the licence controls.

---

## 5. Using the name

You may say that your instance runs PCP. Do not present an instance or a modified copy you run
as operated, hosted or endorsed by Kaperkunde. The MIT licence covers the code; it does not give
you Kaperkunde's name to put on your service.

---

## 6. Contributions

If you send a change to the project, it is licensed under the same MIT licence, as the
[contributing guide](https://github.com/kaperkunde/pcp/blob/main/CONTRIBUTING.md) says.

---

## 7. Changes

These terms will change as PCP does. If anything changes in a way that matters to you, the
change is published here rather than quietly edited in, and the effective date at the top shows
the version you are reading. Every version is kept in the public repository these terms are
published from.

---

## 8. Getting in touch

Questions and bugs go to [issues on GitHub](https://github.com/kaperkunde/pcp/issues).
Vulnerabilities go to **security@kaperkun.de**, questions about these terms to
**legal@kaperkun.de**, and anything about your data to **privacy@kaperkun.de**.

Dutch law applies to these terms, and PCP is published by [Kaperkunde](https://kaperkunde.com),
whose details are at the top of this page. If you are a consumer, nothing here takes away the
protection the law of the country you live in gives you.
