---
title: Ticket Triage
tagline: Reads every new support ticket and pings Slack only when a person needs to act now.
status: Open source
order: 1
size: large
problem: >-
  Support queues are sorted by time, not by risk. The ticket that matters most is often the polite
  one that says "we won't renew", or the customer who has quietly written in three times. By the
  time someone notices, the account is already unhappy.
solution: >-
  A small service that sits behind the helpdesk. Each new ticket arrives by webhook, Claude reads
  it and returns structured tags (category, urgency, sentiment and a customer-effort score) plus a
  draft first reply. A few plain rules decide what goes to Slack, and a daily digest lists the
  customers who are working hardest to get help.
features:
  - Works with Zendesk-style webhooks or any helpdesk that can send JSON
  - Claude output forced into a fixed JSON schema, so ticket text can't change the fields
  - Keyword rules take over if the AI call fails, so nothing is dropped
  - Slack alerts for outages, cancellations, repeat contacts and blocked enterprise users
  - Webhook retries are recognised, so nobody is pinged twice
  - Dashboard for the last 24 hours and a daily digest for the team channel
stack: [Python, Flask, Claude API, Slack webhooks, SQLite]
value: >-
  Support leads see the risky tickets first instead of finding them in the queue, account managers
  hear about cancellations the same day, and agents start from a drafted reply. The escalation
  rules are a few lines a support lead can change.
image: /images/projects/ticket-triage.jpg
images:
  - src: /images/shots/triage-desktop.webp
    alt: Triage dashboard with eight sample tickets tagged by category, urgency and effort, five of them flagged for Slack
    url: localhost:5001
repo: https://github.com/abdulmuzammil134/ticket-triage
tryIt: triage
tests: 14
---
