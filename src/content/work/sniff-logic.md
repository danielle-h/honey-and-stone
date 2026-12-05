---
title: Sniff Logic
client: Sniff Logic
role: Mobile developer
years: "20__–20__"
summary: Apps for a startup whose devices turn nasal airflow into information. One helps people with severe disabilities communicate; the other measures breathing in the lab.
stack: [Flutter, Bluetooth LE, Android, iOS]
order: 2
links:
  - label: SniffConnect on Google Play
    url: https://play.google.com/store/apps/details?id=com.snifflogic.communication
  - label: SniffScience on Google Play
    url: https://play.google.com/store/apps/details?id=com.snifflogic.sniff_science
  - label: Sniff Logic
    url: https://www.snifflogic.com/
---
<!-- TODO(Danielle): years, role, stack, and the bracketed notes under "What I did". -->

## The challenge

Sniff Logic makes small devices that measure airflow at the nose and turn it into information. The same sensor serves two very different groups of people.

- **Communication.** For people with severe disabilities, a sniff may be the last reliable signal they have. With the Sniff Controller they can answer yes or no, pick a message such as "Help" or "Drink", or write freely, just by breathing in or out through the nose.
- **Research.** Scientists need precise, real-time breathing data for olfaction research, EEG, fMRI, psychophysiology and more.

Each group needs its own app: one simple enough for someone who can only communicate by breathing, the other precise enough for a lab.

## The apps

- **SniffConnect**, for communication, with three tools: SniffReply (choose between two answers, such as a spoken "Yes" and "No"), SniffPick (pick a message) and SniffWrite (type with a keyboard controlled by sniffs).
- **SniffScience Mobile**, for the lab: view the airflow trace live, save each session with a participant ID, and share the data for analysis.

Both are on Android and iPhone and connect wirelessly to the Sniff Controller Air.

## What I did

- [Which of the apps you built, and for which platforms]
- [Talking to the device: Bluetooth, real-time data, detecting sniffs]
- [Making it usable for people with severe disabilities]
- [Testing without hardware: see my post on mocking Bluetooth in Flutter]
