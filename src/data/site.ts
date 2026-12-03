// Site-wide details. Edit here, not in the pages.

export const site = {
  name: 'Honey & Stone',
  owner: 'Danielle Honigstein',
  tagline: 'The art and architecture of code',
  description:
    'Danielle Honigstein (PhD) is a freelance developer for mobile apps, research software, and apps that work with sensors and hardware. A physicist who writes production code.',
  url: 'https://honey-and-stone.com',
  personalSite: 'https://danielle-honig.com',
  // Web3Forms key from the contact form on danielle-honig.com. Submissions arrive by email.
  // You can create a separate key for this domain at https://web3forms.com
  formKey: '07400497-0bba-4e59-a636-342a79b01c3b',
};

export const socials = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/danielle-honigstein-a502bb27/' },
  { label: 'GitHub', url: 'https://github.com/danielle-h/' },
  { label: 'Medium', url: 'https://dsavir-h.medium.com/' },
  { label: 'GitLab', url: 'https://gitlab.com/dsavir' },
];

export const services = [
  {
    title: 'Mobile apps',
    body: 'Cross-platform apps in Flutter, plus native Android and iOS when the project calls for it. From the first prototype to the app stores, and the updates after.',
    stack: ['Flutter', 'Dart', 'Android / Java', 'Swift'],
  },
  {
    title: 'Software for research',
    body: 'Data-collection apps, experiment control and analysis tools for labs. I have a PhD in applied physics, so I speak the language of the scientists who use the software.',
    stack: ['Python', 'Matlab', 'LabVIEW', 'Study apps'],
  },
  {
    title: 'Devices & hardware',
    body: 'Apps that talk to sensors and custom hardware over Bluetooth, and the firmware on the other side. Including tests that run without the device on the desk.',
    stack: ['Bluetooth LE', 'Arduino', 'Embedded C'],
  },
  {
    title: 'Interactive & visual',
    body: 'Games, animation and generative visuals for when software needs to feel good, not just work.',
    stack: ['Unity', 'Processing', 'p5.js', 'Flutter animation'],
  },
];

// Workshops you can run for teams, labs and communities.
export const workshops = [
  {
    title: 'Git for teams and labs',
    body: 'From "final_v3_really_final" to branches, pull requests and a shared history everyone trusts. Hands-on, at the level of the room.',
  },
  {
    title: 'Introduction to lab automation',
    body: 'Based on the introductory course I teach as an external lecturer: controlling instruments, collecting data automatically, and saving researchers hours every week.',
  },
  {
    title: 'Arduino for scientists and makers',
    body: 'Sensors, motors and a microcontroller on the desk. Build a small working measurement setup in a day, no electronics background needed.',
  },
];

// Talks and lectures. TODO(Danielle): add talk titles and links (recordings, slides) where you have them.
export const talks = [
  { event: 'Medium Day', year: '2026', title: '', url: '' },
  { event: 'Medium Day', year: '2025', title: '', url: '' },
  { event: 'Intro to lab automation', year: 'Ongoing', title: 'Course, as an external lecturer', url: '' },
  { event: 'Flutter community', year: '', title: '', url: '' },
  { event: 'Tech meetups', year: '', title: 'Various talks', url: '' },
];

// Technical posts worth showing to clients. Add or swap freely.
export const writing = [
  {
    title: 'Mocking Bluetooth in Flutter',
    blurb: 'Testing a Bluetooth app without the device.',
    url: 'https://danielle-honig.com/flutter/2023/10/13/mocking-bluetooth-in-flutter-updated.html',
  },
  {
    title: 'Animating widgets in Flutter grids',
    blurb: 'A three-part series on grid animations.',
    url: 'https://danielle-honig.com/flutter/2023/09/29/animating-widgets-in-flutter-grids-I.html',
  },
  {
    title: 'Testing GPS in Flutter',
    blurb: 'Simulating location for reliable tests.',
    url: 'https://danielle-honig.com/flutter/2024/02/02/test-gps-flutter.html',
  },
];

// Add real quotes here (with permission). The section stays hidden while this is empty.
export const testimonials: { quote: string; name: string; role: string }[] = [];
