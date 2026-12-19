---
title: Renewal Desk
tagline: An internal tool that shows which renewals are at risk in the next 90 days, and why.
status: Open source
order: 3
size: small
problem: >-
  Most customer success teams track renewals in a spreadsheet next to the CRM. Health scores, where
  they exist, are a number nobody can explain, so they get ignored, and risky renewals surface too
  late.
solution: >-
  A sign-in tool for the team. Accounts come in from a CRM export, each gets a health score built
  from seat use, usage trend, open tickets, last contact and NPS, and every point lost is listed in
  plain English. Renewals in the next 90 days that aren't healthy go to the top.
features:
  - Explainable health score; the rules live in one file and are meant to be tuned
  - Admin, CSM and viewer roles; CSMs edit only their own accounts
  - CSV import matched on account name, with row-by-row error messages
  - Notes per account that update the last-contact date
  - CSRF protection, hashed passwords and parameterised SQL throughout
stack: [Python, Flask, SQLite, HTML/CSS]
value: >-
  A CSM sees what to fix on each account instead of arguing with a score, leaders see renewal risk
  by dollar value, and the team stops maintaining a side spreadsheet.
image: /images/projects/renewal-desk.jpg
images:
  - src: /images/shots/renewal-desktop.webp
    alt: Renewals dashboard with ARR by health band and the at-risk accounts listed with their reasons
    url: localhost:5002
  - src: /images/shots/renewal-account.webp
    alt: Account page listing the reasons behind a low health score, with notes and an update form
    url: localhost:5002/accounts
repo: https://github.com/abdulmuzammil134/renewal-desk
tests: 17
---
