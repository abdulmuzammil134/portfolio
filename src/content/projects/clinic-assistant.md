---
title: Clinic Assistant
tagline: A website chat that answers patients from the clinic's own FAQ and books callbacks.
status: Open source
order: 2
size: small
problem: >-
  Small clinics answer the same questions all day: timings, fees, parking, whether they see
  children. Calls go unanswered at busy times, and people who wanted to book simply don't.
solution: >-
  A chat assistant on the clinic's website. It searches the clinic's FAQ, and with an API key
  Claude turns the matching entries into a short answer, told to use only the clinic's text. When
  someone wants an appointment, it asks for a name and number and saves the request for the front
  desk.
features:
  - Answers only from a plain-text FAQ the clinic can edit
  - Emergencies (pain, swelling, bleeding) always get fixed safety instructions, never the model
  - Works with no API key at all, returning the best FAQ entry
  - Callback requests saved with what the person asked about
  - Password-protected front-desk page with called / booked / no answer status
  - CSV export that opens cleanly in Excel
stack: [Python, Flask, Claude API, BM25 search, SQLite]
value: >-
  Common questions get answered at any hour, booking intent turns into a callback list instead of
  a missed call, and the clinic controls every answer by editing one file.
image: /images/projects/clinic-assistant.jpg
images:
  - src: /images/shots/clinic-desktop.webp
    alt: Demo clinic website with the chat open, answering a booking question and showing the callback form
    url: localhost:5000
  - src: /images/shots/clinic-mobile.webp
    alt: The same chat on a phone, answering questions about Sunday hours and teeth whitening
    device: mobile
repo: https://github.com/abdulmuzammil134/clinic-assistant
tryIt: clinic
tests: 11
---
