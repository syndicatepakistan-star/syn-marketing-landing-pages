// Rebuilds public/card/contact.vcf from public/card/card.js:  npm run card:contact
import fs from "node:fs";

const dir = new URL("../public/card/", import.meta.url);
await import(new URL("card.js", dir));
const C = globalThis.CARD, c = C.contact;
const esc = (s) => String(s).replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");
const NAMES = { youtube: "YouTube", instagram: "Instagram", facebook: "Facebook", linkedin: "LinkedIn", x: "X", tiktok: "TikTok", whatsapp: "WhatsApp", web: "Website" };

const lines = ["BEGIN:VCARD", "VERSION:3.0", `N:${esc(c.lastName)};${esc(c.firstName)};;;`, `FN:${esc([c.firstName, c.lastName].filter(Boolean).join(" ") || C.name)}`];
if (c.company) lines.push(`ORG:${esc(c.company)}`);
if (c.title) lines.push(`TITLE:${esc(c.title)}`);
if (!c.firstName && !c.lastName) lines.push("X-ABShowAs:COMPANY");
if (c.phone) lines.push(`TEL;TYPE=CELL,VOICE:${c.phone}`);
if (c.email) lines.push(`EMAIL;TYPE=INTERNET:${c.email}`);
let n = 1;
const web = (url, label) => { lines.push(`item${n}.URL:${url}`, `item${n}.X-ABLabel:${label}`); n++; };
if (c.website) web(c.website, "Website");
if (C.url) web(C.url, "Hologram card");
for (const l of C.links) if (l.url) web(l.url, NAMES[l.type] ?? l.type);
if (c.photo) lines.push(`PHOTO;ENCODING=b;TYPE=${/png$/i.test(c.photo) ? "PNG" : "JPEG"}:${fs.readFileSync(new URL(c.photo, dir)).toString("base64")}`);
lines.push("END:VCARD");

// vCard lines are at most 75 bytes; longer ones continue on the next line after a space.
const fold = (s) => {
  const out = [];
  let cur = "", len = 0;
  for (const ch of s) {
    const b = Buffer.byteLength(ch);
    if (len + b > 74) { out.push(cur); cur = " "; len = 1; }
    cur += ch; len += b;
  }
  return [...out, cur].join("\r\n");
};
fs.writeFileSync(new URL("contact.vcf", dir), lines.map(fold).join("\r\n") + "\r\n");
console.log("public/card/contact.vcf written");
