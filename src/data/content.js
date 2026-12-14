/* =========================================================================
   All site content lives here. Edit copy, links and media in this one file.
   Images and clips are imported so Vite fingerprints and optimises them.
   ========================================================================= */

import petAdoptionShot from "../../visuals/web/pet-ad-pixel.webp";
import threadsShot from "../../visuals/web/threads-pixel.webp";
import notesShot from "../../visuals/web/notes-pixel.webp";
import decisionShot from "../../visuals/web/decision-pixel.webp";
import megacatShot from "../../visuals/web/megacat-pixel.webp";
import gutenverseShot from "../../visuals/web/gutenverse-pixel.webp";

import vrCert from "../../visuals/web/cert-virtual-reality.webp";
import cyberCert from "../../visuals/web/intro-cybersec.webp";
import pythonCert from "../../visuals/web/python-cert.webp";
import ncCert from "../../visuals/web/ncII-ss.webp";

import ugcVid from "../media/web/UGC-Sample.mp4";
import facelessVid from "../media/web/faceless-channel-vid.mp4";
import feverVid from "../media/web/fever-dream.mp4";
import lyricVid from "../media/web/lyric-vid.mp4";
import typographyVid from "../media/web/typography.mp4";
import transitionVid from "../media/web/transitional-vid.mp4";

export const profile = {
  name: "Aaron Philip C. Pagente",
  brand: "Aaron Pagente",
  eyebrow: "Hi, I’m",
  role: "Full-stack developer and video editor",
  intro: "I build web apps and create UGC and short-form videos.",
};

/* Interface labels, kept here so every string on the page is editable in one place. */
export const ui = {
  skipLink: "Skip to content",
  cta: "Get in touch",
  emailMe: "Email me",
  backToTop: "Back to top",
  menuOpen: "Open menu",
  menuClose: "Close menu",
  play: "Play",
  live: "Live site",
  code: "Code",
  demo: "Watch demo",
  linksSoon: "Links coming soon",
  screenshotSoon: "Screenshot coming soon",
  newTab: "(opens in a new tab)",
};

export const sections = {
  work: {
    kicker: "Portfolio",
    title: "Selected work",
    lead: "Web apps from my internship, academic and personal projects.",
  },
  videos: {
    kicker: "Video",
    title: "UGC & short-form videos",
    lead: "Creator-style and short clips edited to hold attention and tell a story.",
  },
  about: {
    kicker: "About me",
    title: "I build web apps and edit content",
    experience: "Experience",
    education: "Education",
    skills: "Skills",
  },
  certifications: {
    kicker: "Credentials",
    title: "Certifications",
    lead: "Courses and credentials that back up my skills.",
  },
  contact: {
    kicker: "Contact",
    title: "Contact me",
    lead: "Have a project or an opportunity in mind? Send me a message.",
  },
};

export const navItems = [
  { id: "work", label: "Work" },
  { id: "videos", label: "Videos" },
  { id: "about", label: "About" },
  { id: "certifications", label: "Certifications" },
];

export const highlights = [
  { no: "#01", label: "Web apps" },
  { no: "#02", label: "UGC & short-form" },
  { no: "#03", label: "Annotation" },
  { no: "#04", label: "Deployment" },
];

export const tools = [
  "React.js",
  "Node.js",
  "Express.js",
  "Python",
  "MySQL",
  "PostgreSQL",
  "Docker",
  "Git",
  "GitHub",
  "Postman",
  "Tailwind CSS",
  "CapCut",
];

export const projects = [
  {
    id: "project-s",
    name: "Project S",
    mark: "PS",
    blurb:
      "An order tracking platform with real-time status updates, a cash flow management system, and a real-time chat feature that enables seamless communication between customers and managers.",
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "MySQL", "Socket.io"],
    image: threadsShot,
    imageAlt: "Project S login screen with an email and password form",
    live: "https://project-s-nhsi.onrender.com/",
    code: "https://github.com/ronAa21/Project-CashFlow",
    demo: "https://www.youtube.com/watch?v=7gD3Z_tc0Rw",
  },
  {
    id: "pet-adoption",
    name: "Pet Adoption",
    mark: "PA",
    blurb:
      "A pet adoption app with the format of a dating app: browse rescues, match with a pet, and start the adoption conversation.",
    tech: ["React", "Node.js", "Tailwind", "MySQL", "Axios"],
    image: petAdoptionShot,
    imageAlt: "Pet Adoption app login screen with a cat photo and sign-in form",
    live: "https://pet-adoption-web-t3i8.onrender.com",
    code: "https://github.com/ronAa21/Pet-Adoption/tree/main",
    demo: "",
  },
  {
    id: "notes",
    name: "Notes App",
    mark: "NA",
    blurb:
      "A simple notes app that highlights full CRUD: create, read, update and delete notes through a small Node + MySQL backend.",
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "MySQL"],
    image: notesShot,
    imageAlt: "Notes App login screen with an email and password form",
    live: "https://first-notes.onrender.com/index.html",
    code: "https://github.com/ronAa21/Notes-Website",
    demo: "",
  },
  {
    id: "decision-app",
    name: "Decision-App",
    mark: "DA",
    blurb:
      "A decision support tool focusing on weighted scoring logic, and also highlights the use of a scalable MVC backend architecture.",
    tech: ["ReactJS", "JavaScript", "Node.js", "MySQL"],
    image: decisionShot,
    imageAlt: "Decision-App screen showing weighted criteria and a scored option list",
    live: "",
    code: "https://github.com/ronAa21/Decision-app/tree/main",
    demo: "",
  },
  {
    id: "library",
    name: "Library",
    mark: "LB",
    blurb:
      "A gallery site focusing on masonry layouts that also highlights the use of CRUD across the collection.",
    tech: ["HTML/CSS", "JavaScript", "Node.js", "MySQL", "Grid"],
    image: null,
    imageAlt: "",
    live: "",
    code: "https://github.com/ronAa21/mock-library",
    demo: "",
  },
  {
    id: "megacat",
    name: "Megacat About-me",
    mark: "MC",
    blurb: "A commissioned about-me website for a client I worked with previously at Megacat.",
    tech: ["HTML/CSS", "JavaScript"],
    image: megacatShot,
    imageAlt: "Megacat About-me site with a game banner and a welcome login panel",
    live: "https://about-me-website-five.vercel.app/",
    code: "https://github.com/ronAa21/About-me-website",
    demo: "",
  },
  {
    id: "gutenverse",
    name: "Gutenverse Clone",
    mark: "GV",
    blurb:
      "A static rebuild of the Gutenverse site, focused on matching the original layout with a clean CSS grid.",
    tech: ["HTML", "CSS", "Grid"],
    image: gutenverseShot,
    imageAlt: "Gutenverse Clone home page with the AiYou masthead and post grid",
    live: "https://gutenverse-clone-3q4z.vercel.app/",
    code: "https://github.com/ronAa21/Gutenverse-Clone-",
    demo: "",
  },
];

export const videos = [
  {
    id: "ugc",
    title: "UGC Sample",
    tag: "UGC · short-form",
    src: ugcVid,
  },
  {
    id: "faceless",
    title: "Faceless Channel",
    tag: "Voiceover edit",
    src: facelessVid,
  },
  {
    id: "suno",
    title: "Suno Shorts",
    tag: "Music reels",
    src: feverVid,
  },
  {
    id: "lyric",
    title: "Lyrical Vid",
    tag: "Lyrics on beat",
    src: lyricVid,
  },
  {
    id: "typography",
    title: "Typography",
    tag: "Kinetic type",
    src: typographyVid,
  },
  {
    id: "transitions",
    title: "Transitions",
    tag: "Match cuts",
    src: transitionVid,
  },
];

export const about = {
  summary: [
    "I’m a 4th-year BS Information Technology student with hands-on experience building web applications through academic, personal and internship work. I work with JavaScript, React.js, Node.js, Express.js, MySQL and PostgreSQL, and use Python for machine learning.",
    "I have also produced video content with CapCut and AI tools, and my time in chat support and reception strengthened how I communicate with clients and teams.",
  ],
  experience: [
    {
      role: "Full-stack Developer",
      org: "Cloudwalk Inc. · Intern",
      when: "Sep – Oct 2026",
    },
    {
      role: "Receptionist",
      org: "Prince Jun Devt. Corp · Project-based",
      when: "Jun – Aug 2026",
    },
    {
      role: "Video Editor",
      org: "Suno · Intern",
      when: "Oct 2025 – Jun 2026",
    },
    {
      role: "Chat Support",
      org: "Synagie · Intern",
      when: "Mar – Nov 2023",
    },
  ],
  education: {
    program: "BS Information Technology",
    school: "Quezon City University",
    when: "2023 – 2027",
  },
  skills: [
    { group: "Frontend", items: ["React.js", "JavaScript", "HTML", "CSS", "Tailwind CSS"] },
    { group: "Backend", items: ["Node.js", "Express.js", "Python", "REST APIs", "Socket.io"] },
    { group: "Data", items: ["MySQL", "PostgreSQL"] },
    { group: "Tools", items: ["Git", "GitHub", "Docker", "Render", "Postman"] },
    { group: "Creative", items: ["CapCut", "Canva", "ibisPaint", "Suno"] },
  ],
};

export const certifications = [
  {
    id: "vr",
    name: "Virtual vs. Reality",
    issuer: "QCU · League of Excellent Students in IT",
    year: "2025",
    note: "Certificate of Participation for the short film “Virtual vs. Reality”, Show IT to the World — Nyx Project 2025.",
    image: vrCert,
  },
  {
    id: "cybersec",
    name: "Intro to Cybersecurity",
    issuer: "Cisco Networking Academy",
    year: "2026",
    note: "Completed the Introduction to Cybersecurity course.",
    image: cyberCert,
  },
  {
    id: "python",
    name: "Python Fundamentals",
    issuer: "Data Analytics Philippines",
    year: "2025",
    note: "Fundamentals of Python Programming — 3 training hours, 4 skills.",
    image: pythonCert,
  },
  {
    id: "nc2",
    name: "NC II · Computer Systems Servicing",
    issuer: "TESDA",
    year: "2025",
    note: "National Certificate II, valid until August 05, 2030.",
    image: ncCert,
  },
];

export const contact = {
  email: {
    label: "Email",
    value: "aaronpagente19@gmail.com",
    href: "mailto:aaronpagente19@gmail.com",
  },
  phone: {
    label: "Phone",
    value: "0926 444 6769",
    href: "tel:09264446769",
  },
  github: {
    label: "GitHub",
    value: "github.com/ronAa21",
    href: "https://github.com/ronAa21",
  },
  linkedin: {
    label: "LinkedIn",
    value: "Aaron Philip Pagente",
    href: "https://www.linkedin.com/in/aaron-philip-pagente-a606283a5/",
  },
  form: {
    title: "Send me a message",
    intro: "Tell me what you’re working on and I’ll get back to you.",
    name: "Name",
    namePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "you@example.com",
    message: "Message",
    messagePlaceholder: "A few lines about the project or role…",
    submit: "Send message",
    sending: "Sending…",
    successTitle: "Message sent",
    successBody: "Thanks for reaching out. I’ll reply as soon as I can.",
    successAction: "Send another",
    errorTitle: "Message not sent",
    errorBody: "Something went wrong on the way. Try again, or email me directly at",
    errorAction: "Try again",
    close: "Close dialog",
    closeAction: "Close",
    direct: "Or email me directly at",
  },
};

/* EmailJS keys for the contact form. These are public browser credentials. */
export const emailjs = {
  serviceId: "service_9c0qg7q",
  templateId: "template_iq7uu1j",
  publicKey: "uriJ2YF-eL2YRHeVa",
};
