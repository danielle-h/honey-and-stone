---
title: SMELLiT
client: "Past role: Weizmann Institute of Science, Olfaction Lab"
role: "Development lead: architecture, backend and app logic"
years: "2024–2026"
summary: A research app that asks people what they smell in daily life, several times a day, and turns the answers into data for olfaction science. About 2,000 users in more than 10 countries.
stack: [Flutter, Dart, Appwrite, Push notifications, Android, iOS]
image: /work/smellit.webp
imageAlt: "A SMELLiT question screen: 'Are you currently experiencing a smell?' with five answers from 'Yes, certainly' to 'No, certainly not'"
order: 1
links:
  - label: The project today (d2smell.org)
    url: https://d2smell.org/smellit/
---
## The challenge

Scientists know very little about what people actually smell in their everyday lives. The Olfaction Lab at the Weizmann Institute wanted to collect that data at scale: real smells, in real places, reported in the moment, not remembered later in a lab.

That needs a phone app people will keep answering for days, that prompts them at random times, works in their own language, and produces clean data a research team can trust.

## What I did

SMELLiT is part of the d2smell project. We were two developers and a graphic designer. I headed the development and planned the architecture, in layers. My colleague built most of the user interface; I built everything underneath it. 

**Architecture and backend**

- Compared Backend-as-a-Service options, chose Appwrite, and set it up and ran it.
- Designed the database.
- Wrote the layer between the app and Appwrite: data handling, and sending the answers to the cloud.
- Multilingual support.

**The logic of a study**

- A random notification engine that prompts participants at unpredictable times, within the rules of the study.
- Precise notification timing on both Android and iPhone. On iOS, after trying several packages for scheduling on the phone, I moved the scheduling to the backend and sent push notifications from there.
- The rest of the business logic: what to ask, when, and what happens to the answers.

**Working with the scientists**

- Worked closely with the scientists in the project, in Israel and abroad, to decide what the app should include.
- Privacy by design: for example, whether to store precise or approximate location, and what is processed on the phone versus saved in the cloud.

**Support**

- Error handling, and debugging participants' problems for customer support.

## Result

By the time I left, SMELLiT had reached about 2,000 users in more than 10 countries.

## Since then

SMELLiT has grown a lot since I left the project, and it is now run by the lab's team. Today it runs studies on Android and iOS in 14 languages. 
