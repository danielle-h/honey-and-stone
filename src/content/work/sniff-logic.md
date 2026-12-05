---
title: Sniff Logic
client: Sniff Logic
role: "Co-inventor; lead mobile developer"
years: "20__–today"
summary: Mobile apps for devices that turn nasal airflow into information, from a startup whose technology I co-invented. One app helps people with severe disabilities communicate; the other measures breathing in the lab.
stack: [Flutter, Bluetooth LE, Android, iOS]
image: /work/sniff-logic.png
imageAlt: "The Sniff Logic app: an on-screen keyboard typed with nasal airflow, with suggested words and a message box"
order: 2
links:
  - label: SniffConnect on Google Play
    url: https://play.google.com/store/apps/details?id=com.snifflogic.communication
  - label: SniffScience on Google Play
    url: https://play.google.com/store/apps/details?id=com.snifflogic.sniff_science
  - label: Sniff Logic
    url: https://www.snifflogic.com/
---
<!-- TODO(Danielle): the start year. -->

## The challenge

Sniff Logic makes small devices that measure airflow at the nose and turn it into information. The same sensor serves two very different groups of people.

- **Communication.** For people with severe disabilities, a sniff may be the last reliable signal they have. With the Sniff Controller they can answer yes or no, pick a message such as "Help" or "Drink", or write freely, just by breathing in or out through the nose.
- **Research.** Scientists need precise, real-time breathing data for olfaction research, EEG, fMRI, psychophysiology and more.

Each group needs its own app: one simple enough for someone who can only communicate by breathing, the other precise enough for a lab.

## The apps

- **SniffConnect**, for communication, with three tools: SniffReply (choose between two answers, such as a spoken "Yes" and "No"), SniffPick (pick a message) and SniffWrite (type with a keyboard controlled by sniffs).
- **SniffScience Mobile**, for the lab: view the airflow trace live, save each session with a participant ID, and share the data for analysis.

Both are built for Android and iPhone and connect wirelessly to the Sniff Controller Air.

## What I did

I'm one of the co-inventors of the technology behind Sniff Logic, and I've been the main mobile developer from the beginning. I built all of the company's mobile apps.

- **One app between a device and very different people.** The aim was an intuitive, useful app that connects the device to each of its users, from someone who can only communicate by breathing to a researcher who needs precise data.
- **Talking to the device.** The apps connect to the Sniff Controller Air over Bluetooth LE.
- **Working in parallel with the firmware.** The firmware engineer and I agreed on the API together, then each of us built our own side. We both test against mocks, so neither of us has to wait for the other or for the hardware. I wrote about this in [Mocking Bluetooth in Flutter](https://danielle-honig.com/flutter/2023/10/13/mocking-bluetooth-in-flutter-updated.html).

I'm still involved, and the apps keep developing with the devices.
