---
# The home page. Edit the text below freely; the layout lives in src/pages/index.astro.
# Sections are listed in the order they appear on the page.
# In headings, *stars* mark words shown in honey colour.
# Text with a colon (:) or starting with a quote must stay inside "double quotes".

# The description search engines and link previews show.
description: "Danielle Honigstein is a physicist and freelance developer who builds apps, websites, research software and hardware-connected systems for labs, startups and teams."

# ── Top of the page ──
hero:
  # The tagline, above the heading.
  tagline: "The art and architecture of code"
  # The heading: what I make.
  heading: "Apps, websites & lab software, *built by a physicist who codes*"
  # For whom, shown larger, then a second paragraph about me.
  offer: "For labs, startups and teams: from the first prototype to release and the updates after."
  lede: "I'm Danielle Honigstein, PhD. I'm at my best where science, technology and people come together."
  primaryButton: Start a project
  secondaryButton: See the work
  # The small lines under the buttons: a result, with [the project name] as a link to its page, and a few words from a recommendation.
  proof: "Led development of [SMELLiT], a research app with about 2,000 users in more than 10 countries."
  proofUrl: /work/smellit/
  # Also shown on the Hebrew page, in English.
  proofQuote: An outstanding programmer
  proofBy: Liron Pinchover, CEO, Sniff Logic

# ── The four boxes under the top section ──
highlights:
  - title: Apps & websites
    text: Android, iOS, desktop & web
  - title: Hardware
    text: Bluetooth, Arduino, firmware
  - title: Lecturer
    text: Courses, workshops & conference talks
  - title: Physicist
    text: PhD in applied physics

# ── Recommendations (hidden while the list is empty) ──
# Add real quotes here, with permission. Example:
#   - quote: "Danielle turned our idea into an app our users love."
#     name: Jane Doe
#     role: CTO, Example Ltd
#     url: https://example.com   (optional: links the name)
#     more: "The rest of a long one."   (optional: opens with "Read more")
# The Hebrew page shows the same quotes, in English.
testimonials:
  label: Working with me
  quotes:
    - quote: |
        I have the pleasure of working with Danielle Honigstein at Sniff Logic, where she works as a software developer under my management.

        Danielle is an outstanding programmer who combines excellent technical skills with a deep understanding of the science behind the software she develops. Her ability to bridge the gap between scientific concepts and software implementation is a rare and particularly valuable quality.
      more: |
        Beyond her technical abilities, Danielle is attentive, thoughtful, and genuinely caring. She listens carefully, understands the needs of others, and brings her own perspective and professional judgment to the table. Her opinions are highly valued and play an important role in our decision-making processes.

        She is serious, dedicated, hardworking, and reliable. She approaches challenges with commitment and responsibility, and consistently delivers high-quality work.

        I highly recommend Danielle to any organization looking for an excellent programmer, a sharp scientific mind, and a thoughtful and dedicated team member.
      name: Liron Pinchover
      role: CEO, Sniff Logic
      url: https://www.linkedin.com/in/liron-pinchover-846716307/
    - quote: "I had the pleasure of working with Danielle for several years on various projects. She is sharp, focused and extremely capable, bringing each project, as complicated and messy as they are, to a clean, robust finish line. And on a personal note, a person that is a pleasure to brainstorm with, always positive, always fun."
      name: Eva Mishor, PhD
      role: founder and data scientist, former colleague at the Weizmann Olfaction Lab
      url: https://evamishor.com/

# ── What I do ──
services:
  label: What I do
  heading: "Software built like stone, *finished like honey.*"
  items:
    - title: Apps and websites
      text: Cross-platform apps in Flutter for Android, iOS, desktop and the web, plus native code when the project calls for it. Websites and web apps too, including the backend. From the first prototype to release, and the updates after.
      stack: [Flutter, Dart, Android / iOS, Desktop & web, Appwrite, Firebase]
    - title: Software for research
      text: Data acquisition apps, experiment control and analysis tools for labs. I speak the language of the scientists who will use the software, so we can plan together.
      stack: [Python, Matlab, LabVIEW, Study apps]
    - title: Devices & hardware
      text: Apps that talk to sensors and custom hardware over Bluetooth, Wi-Fi and more. Firmware for custom devices. Mocks for all the hardware, so apps can be tested without them.
      stack: [Bluetooth LE, Arduino, Embedded C]
    - title: Interactive & visual
      text: Games, animation and generative visuals for when software needs to feel good, not just work.
      stack: [Unity, Processing, p5.js, Flutter animation]

# ── Projects (the cards themselves come from src/content/work/) ──
work:
  label: Selected work
  heading: Projects
  # A link to the Work page, shown when there are more projects there than here. Example: link: All projects →
  link: ""

# ── How I work ──
process:
  label: How I work
  heading: From a fuzzy idea to an app in people's hands
  steps:
    - title: Understand.
      text: We talk about the problem, the users and the constraints, often before anyone mentions a framework.
    - title: Lay the foundations.
      text: Architecture, a clickable prototype and a plan you can follow, with honest estimates.
    - title: Build in small steps.
      text: Regular builds, so you see progress every week, not only at the end. Fast feedback. I use AI tools where they speed things up, and I review and understand every line that ships.
    - title: Ship and support.
      text: Store releases, documentation and the updates afterwards.
    - title: Hand over.
      text: I show you or your team how the code works and how to maintain or change it, so you're never stuck waiting for me.

# ── Teaching & talks ──
teaching:
  label: Lectures & workshops
  heading: I teach what I build
  lede: I co-teach an introductory course on lab automation as an external lecturer, taught computer science in high school, and speak at conferences and meetups. I give talks and run hands-on workshops for your team, lab or community.
  # Each card has a kind (shown above the title): Workshop or Talk.
  offers:
    - kind: Workshop
      title: Git for teams and labs
      text: 'From "final_v3_really_final" to branches, pull requests and a shared history everyone trusts. Hands-on, at the level of the room.'
    - kind: Talk
      title: Introduction to lab automation
      text: "Based on the introductory course I co-teach as an external lecturer. AI can do wonders, but you need to know what to ask and what exists: controlling instruments, collecting data automatically, synchronisation and latency."
  # A line under the cards, for topics you can prepare on request.
  more: Other topics on request, such as a first Arduino workshop. Kits need a few weeks to order.
  button: Book a talk or workshop
  talksHeading: Where I've spoken
  # Newest first. Links can be recordings, slides or a write-up.
  talks:
    - event: Medium Day
      year: "2026"
      title: "From idea to Flutter mobile mockup in 2 hours using AI tools"
      url: "https://youtu.be/ACSaXpU-0JA?si=qmWLCdHulGPB2jBm"
    - event: Flutter community
      year: "2026"
      title: "Stakeholder-ready prototypes, fast"
      url: "https://www.youtube.com/live/7iB8U8nKyDI?si=-XjF2HUBjSIp2mcl"
    - event: Mobile Meetup
      year: "2026"
      title: "Pray. Prompt. Submit."
      url: "https://youtu.be/pJwubYKT7kk?si=CqEYr-JcPNlCPapE&t=2774"
    - event: Flutteristas Conference
      year: "2025"
      title: "Hosting Flutter web apps on GitLab Pages"
      url: "https://www.youtube.com/watch?v=ftTXXAx8AxM&t=31060s"
    - event: Medium Day
      year: "2025"
      title: "Write about your code workshop"
      url: "https://danielle-h.medium.com/how-to-write-about-your-code-2214ae46f2c2"
    - event: Intro to lab automation
      year: Ongoing
      title: Course, as an external lecturer
      url: ""

# ── Writing & videos ──
writing:
  label: Writing & videos
  heading: How I built it
  # The links at the top right. "site" is one of the names in src/data/site.ts (socials).
  links:
    - site: Medium
      text: Medium →
    - site: YouTube
      text: YouTube →
  # Newest first. "kind" is the small label above the title (Video, Post, Tool…).
  posts:
    - kind: Video · in Hebrew
      title: How I made an animated video with Claude, without drawing a single line
      text: Animation by prompting instead of drawing.
      url: https://youtu.be/rQd5ysbqq14
    - kind: Video · in Hebrew
      title: "My first (not quite) agent: a daily news digest, without writing code"
      text: A daily news summary built with AI tools.
      url: https://youtu.be/UuXpDVFZ1EU
    - kind: Video
      title: Slide-in animations in Flutter
      text: From my Code Closeups series.
      url: https://youtu.be/bcdVxweFhzI
    - kind: Post
      title: Mocking Bluetooth in Flutter
      text: Testing a Bluetooth app without the device.
      url: https://danielle-honig.com/flutter/2023/10/13/mocking-bluetooth-in-flutter-updated.html
    - kind: Tool
      title: Int to byte array converter
      text: A free online converter, with the JavaScript code.
      url: https://danielle-honig.com/tools/2023/12/01/int-to-byte-array-converter.html

# ── The dark band at the bottom ──
cta:
  heading: Have a project in mind?
  text: An app, a tool for your lab, or a device that needs to talk to a phone. Tell me about it, and let's build it together.
  button: Start a conversation →
---
