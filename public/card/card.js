// Everything personal about the card lives in this file.
// After changing it, run:  npm run card:contact   (rebuilds contact.vcf)
globalThis.CARD = {
  demo: false,                // true = placeholder figure and unlinked icons are allowed. Set false before going live.
  url: "https://thesyndicatecreators.org/card",                    // the final https:// address, e.g. "https://my-card.vercel.app"

  name: "The Syndicate",
  color: "#7dffd9",           // hologram light
  accent: "#ffd23e",          // Save contact button

  contact: {                  // goes into the phone's address book; blank lines are left out
    firstName: "", lastName: "", company: "The Syndicate", title: "",
    phone: "", email: "", website: "https://the-syndicate.com",
    photo: ""                 // e.g. "media/photo.jpg" (square, about 400x400)
  },

  // Icons that float beside the hologram. type: youtube instagram facebook linkedin x tiktok whatsapp web
  links: [   // the two accounts the-syndicate.com itself links to
    { type: "instagram", url: "https://www.instagram.com/followthesyndicate" },
    { type: "tiktok", url: "https://www.tiktok.com/@followthesyndicate" }
  ],

  // The buttons under the hologram. Each opens its page in a new tab. neon: cyan pink lime violet orange gold.
  buttons: [
    { label: "Website", neon: "cyan", url: "https://the-syndicate.com" },
    { label: "Free Diagnosis", neon: "lime", url: "https://the-syndicate.com/quiz" },
    { label: "View Programs", neon: "pink", url: "https://the-syndicate.com/programs" },
    { label: "View Profile", neon: "violet", url: "https://the-syndicate.com/our-methods" }
  ],

  // Videos: vertical, plain light gray background, head to toe, camera still.
  // matte: "packed" = made by notes/pack.py (picture, mask and glow side by side); "stacked" = colour above a white-on-black mask;
  // "key" removes a plain gray background live. poster: still shown until the video plays.
  // head / feet: where the top of the head and the soles sit, as a fraction of frame height from the top.
  // idle: one file, or a list of looks [{ src, head, feet }, ...]. With a list each look plays once, then he glitches into the next.
  video: { matte: "packed", head: 0.072, feet: 0.967, idle: "media/founder-final.mp4", poster: "media/founder-final.jpg" },

  // The spoken greeting is media/greeting.mp3; its words and timing are in voice.js, made by notes/voice.py.
  // To use a talking video instead, set video, its text, and pointAt = seconds in when you point at Save contact.
  greeting: { video: "", pointAt: 0, text: "" },
  questions: []   // optional spoken answers: { ask, video, text }. Shown as buttons beside the links above.
};
