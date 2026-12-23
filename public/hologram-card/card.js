// Everything personal about the card lives in this file.
// After changing it, run:  node build.mjs   (rebuilds contact.vcf and the QR files)
globalThis.CARD = {
  demo: true,                 // true = placeholder figure and unlinked icons are allowed. Set false before going live.
  url: "",                    // the final https:// address, e.g. "https://my-card.vercel.app"

  name: "The Syndicate",
  kicker: "Tap. Meet. Connect.",
  color: "#7dffd9",           // hologram light
  accent: "#ffd23e",          // Save contact button

  contact: {                  // goes into the phone's address book; blank lines are left out
    firstName: "", lastName: "", company: "The Syndicate", title: "",
    phone: "", email: "", website: "",
    photo: ""                 // e.g. "media/photo.jpg" (square, about 400x400)
  },

  // Icons that float beside the hologram. type: youtube instagram facebook linkedin x tiktok whatsapp web
  links: [
    { type: "youtube", url: "" }, { type: "instagram", url: "" }, { type: "facebook", url: "" },
    { type: "linkedin", url: "" }, { type: "x", url: "" }, { type: "web", url: "" }
  ],

  // Videos: vertical, plain light gray background, head to toe, camera still.
  // matte: "key" removes the gray background live; "stacked" = colour on top half, white-on-black mask below.
  // head / feet: where the top of the head and the soles sit, as a fraction of frame height from the top.
  video: { matte: "key", head: 0.08, feet: 0.94, idle: "" },

  // pointAt = seconds into the clip when you point at Save contact (makes the button glow)
  greeting: {
    video: "", pointAt: 5.5,
    text: "Hey, thanks for scanning my card. We're The Syndicate. Tap save contact right down here, and let's build something together."
  },
  questions: [
    { ask: "What do you do?", video: "", text: "This is where your real answer goes. Record one short voice memo and I'll say it in your voice." },
    { ask: "Who is it for?", video: "", text: "Tell people who you help, in one sentence they will remember." },
    { ask: "How do I start?", video: "", text: "Tell them the one next step. Then point them at the save contact button." },
    { ask: "Where are you based?", video: "", text: "Say where you are, and how people usually meet or work with you." }
  ]
};
