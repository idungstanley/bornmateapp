/** Everything that changes between now and launch lives here. */
export const site = {
  name: "BornMate",
  /** The bare domain redirects here, so links and previews should use www. */
  url: "https://www.bornmateapp.com",
  tagline: "Connected For Life",
  description:
    "BornMate finds your birthday twins around the world. Connect, chat, call, send gifts and celebrate together.",
  company: "Birthly Technologies Limited",
  supportEmail: "support@bornmateapp.com",

  /** From the CAC certificate. Shown on the contact, about and legal pages. */
  registrationNumber: "9806575",
  address: "No 2 Okaka Street, beside Meniscus Clinic, Yenagoa, Bayelsa State, Nigeria",
  phone: "+234 706 357 4148",

  /** Set these when the apps are live. While empty, the store buttons read "Coming soon". */
  appStoreUrl: "",
  playStoreUrl: "",
  /** Set to https://business.bornmateapp.com when the business site is live. */
  businessUrl: "",

  /** Date the legal pages last changed. */
  legalUpdated: "22 December 2026",
} as const;

export const mailto = (subject: string, body = "") =>
  `mailto:${site.supportEmail}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

export const footerLinks = [
  {
    title: "App",
    links: [
      ["How it works", "/#how-it-works"],
      ["Features", "/#features"],
      ["Premium", "/#premium"],
      ["Download", "/#download"],
      ["Help centre", "/help"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About Birthly", "/about"],
      ["Careers", "/careers"],
      ["Press", "/press"],
      ["Contact", "/contact"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["Terms of service", "/terms"],
      ["Privacy policy", "/privacy"],
      ["Community rules", "/community-rules"],
      ["Child safety", "/child-safety"],
      ["Delete your account", "/delete-account"],
      ["Cookies", "/cookies"],
    ],
  },
] as const;
