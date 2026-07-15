export const siteContent = {
  brand: {
    name: "KindPath",
    descriptor: "Community Support",
    phoneDisplay: "1300 000 000",
    phoneHref: "tel:1300000000",
    email: "hello@kindpath.example",
    location: "Western Sydney and surrounding communities",
  },
  hero: {
    eyebrow: "Western Sydney support, shaped around you",
    title: "Your life is already in motion. Support should move with it.",
    body: "A participant-first example for daily living, community access, in-home support and support coordination across Western Sydney.",
    primaryCta: "Check availability",
    secondaryCta: "Make a referral",
  },
  services: [
    { key: "daily", title: "Daily living support", body: "Practical, respectful assistance shaped around routines, preferences and everyday independence." },
    { key: "community", title: "Community participation", body: "Support to build connections, explore interests and take part in local community life." },
    { key: "living", title: "Supported independent living", body: "Flexible in-home support focused on choice, confidence and a home life that feels like yours." },
    { key: "respite", title: "Short-term accommodation", body: "Welcoming short stays and planned respite with clear communication for participants and families." },
    { key: "skills", title: "Life skills & capacity building", body: "Participant-led support to strengthen practical skills and work toward meaningful personal goals." },
    { key: "coordination", title: "Support coordination", body: "Clear guidance to understand a plan, connect with services and keep supports working together." },
  ],
  steps: [
    { number: "01", title: "Tell us what matters", body: "Share what good support looks like, how you prefer to communicate and what you want to work toward." },
    { number: "02", title: "Meet the right team", body: "Talk with us, ask questions and decide whether the people and approach feel right for you." },
    { number: "03", title: "Begin support your way", body: "Agree on the details together, then review and adapt support as your goals or circumstances change." },
  ],
  values: [
    "Choice before convenience",
    "Consistent, respectful relationships",
    "Plain-language communication",
    "Culturally safe and inclusive support",
  ],
  faqs: [
    ["How quickly can support begin?", "A real provider should confirm current capacity, location coverage and the support required before promising a start date. This template uses a one-business-day response example that must be replaced with an achievable timeframe."],
    ["Which areas do you support?", "This example focuses on Parramatta, Blacktown, Penrith, Liverpool, the Hills District and nearby Western Sydney suburbs. Replace the map and suburb list with the provider's verified service area."],
    ["Can I meet the support worker first?", "The sample journey gives participants and families an opportunity to ask questions and decide whether the people and approach feel right before regular support begins."],
    ["How can NDIS funding be used?", "Funding arrangements depend on the participant's plan and the provider's verified services and registration status. The published website should explain the funding types it can genuinely accept in plain language."],
    ["What if the match does not feel right?", "People should know how to raise concerns, request a different worker or stop an enquiry. Add the provider's real feedback, complaints and safeguarding processes before publishing."],
    ["What happens after I enquire?", "The example flow confirms the support of interest, preferred contact method and suburb, then routes the enquiry for a human response. Sensitive intake details should be collected later through an appropriate secure process."],
  ] as const,
};

export type ServiceKey = (typeof siteContent.services)[number]["key"];
