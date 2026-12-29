import { brandShortName, supportEmail, isAfsgoHost } from "../../../statics/brand";
/** Product + Contact page copy — sourced from PM HTML (ukfs-product, ukfs-contact 2) */

export type FlowIcon =
  | "pin"
  | "pulse"
  | "check"
  | "mic"
  | "sheet"
  | "sheetCheck"
  | "question"
  | "download";

export type ProductFeatureBlock = {
  id: string;
  chip: string;
  chipDot: "green" | "amber" | "grey";
  titleLines: string[];
  body: string;
  stats: { num: string; label: string }[];
  reverse: boolean;
  visual: "chat" | "flow";
  gradient: "peach" | "dusk" | "slate" | "sand";
  bubble?: string;
  answer?: string;
  answerSource?: string;
  icons?: string[];
  prompts?: string[];
  flowSteps?: { title: string; tag: string; body: string; icon: FlowIcon }[];
};

export const PRODUCT_HERO = {
  chip: "Product",
  titleLines: ["You arrive", "already briefed."],
  subtitle: `Pick an AI feature inside ${brandShortName} and see how it performs on a real job.`,
} as const;

export const PRODUCT_BLOCKS: ProductFeatureBlock[] = [
  {
    id: "ai-voice",
    chip: "AI Voice",
    chipDot: "green",
    titleLines: ["Ask out loud.", "Your day, and every job in it."],
    body: `Talk to Dave, the voice assistant inside ${brandShortName}, the way you would talk to the office. Ask what jobs you have today, who to call at the site, what the asset is, what issues are still open, what the last engineer wrote. He answers out of the live job and asset records, so what you hear is the state of the job right now, not somebody's best guess. No screen, no typing, no glove coming off.`,
    stats: [
      { num: "8", label: "Kinds of job question, from today's queue to the tech comments" },
      { num: "Hands free", label: "Ask out loud, hear it back. Both hands stay on the work." },
    ],
    reverse: false,
    visual: "chat",
    gradient: "peach",
    bubble: "What jobs have I got today?",
    answer:
      "Two today, neither of them high priority. Want me to run through both, or open one? The 11am at Circuit Fixers has two issues still open from the last visit.",
    icons: ["🎙", "📋", "↺"],
    prompts: [
      '"What jobs do I have today?"',
      '"Group them by customer."',
      '"Open the one at Circuit Fixers."',
      '"What’s the site contact’s number?"',
      '"Are all the maintenance sheets completed at this job?"',
      '"Are there any tech comments?"',
      '"Are all the issues resolved on this one?"',
      '"What’s the serial number on that unit?"',
    ],
  },
  {
    id: "ai-proximity",
    chip: "AI Proximity",
    chipDot: "green",
    titleLines: ["Nobody taps", "anything."],
    body: "Put the phone in the cradle and drive. Ten kilometres from the job, Travelling Mode wakes Dave on its own and the briefing starts: the job and who logged it, what is still open, what the last engineer wrote. Nothing to pick, unlock or type. Ask him anything else on the way in, hands on the wheel. You walk in knowing the site, which is the part the customer notices. Set the wake radius your patch needs, and one tap ends it.",
    stats: [
      { num: "10 km", label: "Default wake radius. You can change it." },
      { num: "One tap", label: "Ends it. He is not listening the rest of the day." },
    ],
    reverse: true,
    visual: "flow",
    gradient: "dusk",
    flowSteps: [
      {
        title: "Ten kilometres out",
        tag: "Input",
        body: "Travelling Mode wakes Dave against the job you are heading to and the briefing starts. Nobody touches the phone.",
        icon: "pin",
      },
      {
        title: "On the drive in",
        tag: "Sequence",
        body: "He runs through the job, then answers whatever else you ask: the assets, the open issues, the site contact.",
        icon: "pulse",
      },
      {
        title: "You walk in",
        tag: "Output",
        body: "Already briefed. The phone never left the cradle.",
        icon: "check",
      },
    ],
  },
  {
    id: "ai-assist",
    chip: "AI Assist",
    chipDot: "green",
    titleLines: ["Describe the fault out loud.", "Get an answer that shows its working."],
    body: "Same voice, same conversation, one step further on: AI Voice answers what happened at this site, Assist answers what to do about it now. Describe the fault in your own words instead of scrolling forty pages with the customer waiting. It reads the manual for this exact unit alongside every call out logged against it, gives you the next check to make, and names the page and the job number behind it.",
    stats: [
      { num: "3", label: "Confidence grades on every answer" },
      { num: "1 tap", label: "To open the manual page or job behind it" },
    ],
    reverse: false,
    visual: "chat",
    gradient: "slate",
    bubble: "It's locking out on ignition, third time this month.",
    answer:
      "Check the flame sensor first, then the condensate trap. The same lockout was cleared on this unit in June by replacing the flue seal, and the engineer logged it as recurring.",
    answerSource: "High confidence: manual p.48 + job #4471",
    icons: ["📖", "🔧", "↺"],
    prompts: [
      '"Describe the fault in your own words"',
      '"It keeps locking out on ignition."',
      '"Low pressure fault, F1 on the display."',
    ],
  },
  {
    id: "ai-call-sheet",
    chip: "AI call sheet complete",
    chipDot: "green",
    titleLines: ["Leave site knowing", "nothing is outstanding."],
    body: "Before you pack the van, ask whether the job is finished. Dave checks the live job record against every maintenance sheet the job requires and tells you straight: all complete, or these two are still outstanding. You hear it standing next to the unit, not a week later when the office cannot invoice.",
    stats: [
      { num: "2", label: "Sheet types checked: maintenance and call out" },
      { num: "By name", label: "It names the sheets still outstanding, not just a warning" },
    ],
    reverse: true,
    visual: "flow",
    gradient: "sand",
    flowSteps: [
      {
        title: "You ask before you leave",
        tag: "Input",
        body: "Are all the maintenance sheets done on this job?",
        icon: "mic",
      },
      {
        title: "He checks the live record",
        tag: "Sequence",
        body: "Every sheet the job requires, against what has actually been completed.",
        icon: "sheet",
      },
      {
        title: "You hear what is left",
        tag: "Output",
        body: "All complete, or the exact sheets still outstanding, named.",
        icon: "sheetCheck",
      },
    ],
  },
  {
    id: "ai-asset-assist",
    chip: "AI Asset Assist",
    chipDot: "green",
    titleLines: ["A photo is enough", "to find it, or add it."],
    body: "Photograph the unit in front of you, or share a picture you already have, and we check it against your own database. If it is there, you get everything held against it: make, model, serial, location, history. If it is not, we read what we can off the plate, ask your permission to add it, and put the missing questions to you one at a time. Confirm, and it is on your system. No model number hunt on a rusted plate, and no kit running on a contract nobody recorded.",
    stats: [
      { num: "1 photo", label: "Camera to asset record. No model number typed out." },
      { num: "Your say so", label: "Nothing is added to your database until you have confirmed it." },
    ],
    reverse: false,
    visual: "chat",
    gradient: "slate",
    bubble: "Is this one already on the system? Photo attached.",
    answer:
      "I cannot find this one on your system. Off the plate I have read Vaillant, ecoTEC plus 630, serial 21-4471. Shall I add it to the Meadow Court contract? If yes, I will ask you for the location, the install date and the service interval.",
    icons: ["🏷", "⇅", "↺"],
    prompts: [
      '"Is this one already on the system?"',
      '"What do we hold on this unit?"',
      '"Read the serial off the plate."',
      '"Add it to the Meadow Court contract."',
    ],
  },
  {
    id: "whatsapp",
    chip: "WhatsApp integration",
    chipDot: "green",
    titleLines: ["No new app for", "your engineers to install."],
    body: "Every field rollout dies the same way: the engineers will not open the new app. So Dave goes where they already are. The question is asked in WhatsApp, answered in the same thread off the same live job data, and kept on the job record. Nothing lives in a chat nobody can find later.",
    stats: [
      { num: "0", label: "New apps to install" },
      { num: "Logged", label: "The question, the answer and who asked, on the job record" },
    ],
    reverse: true,
    visual: "flow",
    gradient: "peach",
    flowSteps: [
      {
        title: "The engineer asks",
        tag: "Input",
        body: "He asks in the thread he already has open, in his own words.",
        icon: "question",
      },
      {
        title: "Logged against the ticket",
        tag: "Sequence",
        body: "The question, the answer and who said it, on the job record.",
        icon: "sheet",
      },
      {
        title: "Nothing left in the chat",
        tag: "Output",
        body: "It leaves with the job record, not on someone's phone.",
        icon: "download",
      },
    ],
  },
];

/** Hero jump buttons — the five AI modules, in page order. WhatsApp is an integration, so it has none. */
export const PRODUCT_JUMP_IDS = [
  "ai-voice",
  "ai-proximity",
  "ai-assist",
  "ai-call-sheet",
  "ai-asset-assist",
] as const;

export const PRODUCT_HOW = {
  title: "Switch it on. Drive. Ask.",
  subtitle: "Three steps, and only the first one happens at a desk.",
  steps: [
    {
      title: "Turn Travelling Mode on",
      body: "One switch in Dave's settings, once. After that he briefs you on the way to every job.",
      tone: "lilac" as const,
    },
    {
      title: "Drive to the job",
      body: "Ten kilometres out, Dave starts the briefing. Then ask him the assets, the open issues, anything else.",
      tone: "butter" as const,
    },
    {
      title: "Ask out loud on site",
      body: "Call history, contacts, sheets, tech comments, asset details, or a photo of a unit nobody has recorded yet. Hands on the unit, answer in your ear.",
      tone: "sky" as const,
    },
  ],
};

export const PRODUCT_FAQ = {
  titleLines: ["The questions we get", "about the product."],
  subtitle: "What Dave can see, how he works, and where the answers come from.",
  items: [
    {
      q: "What can Dave actually see?",
      a: "Your own data, and nothing else. The job queue, the site's full call out history, contacts, assets, open issues, tech comments, and the maintenance and call out sheets on the job. He does not reach into another company's records, and he does not answer from the open internet.",
    },
    {
      q: "What about certificates like CP12, EICR and F-Gas?",
      a: "Built one trade at a time. CP12 is a landlord gas certificate, so it is not the right first document for an electrical or refrigeration firm. We build per trade rather than ship one generic compliance feature. In every case AFS fills the form in and the competent person signs it off exactly as they do today.",
    },
    {
      q: "Is Dave listening all day?",
      a: "No. He wakes inside the radius of a job on your list, ten kilometres by default, and one tap ends the session there and then. Outside that he is not running. The radius is yours to set, so a city patch and a rural patch can work to different numbers, and Travelling Mode is a switch the engineer controls rather than something the office turns on for them.",
    },
    {
      q: "Where do Assist's answers come from?",
      a: "The asset's own technical documentation and your own past call outs on that unit. Every answer names the manual section or the job it came from and carries a high, medium or low confidence grade you can open and check. If it is not confident, it says so, and every answer stays on the job record afterwards.",
    },
    {
      q: "Do my engineers have to learn a new app?",
      a: "They talk to it. The questions on this page are the interface, so there is no new screen to teach. Travelling Mode starts him briefing without anyone tapping anything, and teams who would rather install nothing at all can ask Dave in WhatsApp.",
    },
  ],
};

export const PRODUCT_CLOSING = {
  titleLines: ["See it on", "the drive in."],
  subtitle: "A demo on a real job, with the phone in the cradle.",
  primary: "Book a demo",
  secondary: "Talk to sales",
} as const;

export const CONTACT_HERO = {
  chip: "Contact",
  titleLines: ["Start with a real job."],
  subtitle:
    "Tell us what trade you are in, how many engineers you run, and what is costing you time on site. We will build the demo round one of your own jobs, on your own assets.",
} as const;

export const CONTACT_ROLES = [
  "Owner or director",
  "Operations or service manager",
  "Engineer",
  "Something else",
] as const;

export const CONTACT_HEADCOUNT = [
  "Just me",
  "2–5",
  "6–20",
  "21–50",
  "More than 50",
] as const;

export const CONTACT_CARDS = [
  {
    title: "Email us",
    body: "Got a question? Send it over and we will come back within one working day.",
    value: supportEmail,
    href: `mailto:${supportEmail}`,
    type: "email" as const,
  },
  {
    title: "Talk to sales",
    body: "Prefer to talk it through? Ring us and ask what you like.",
    value: "+44 7553 135 940",
    href: "tel:+447553135940",
    type: "phone" as const,
  },
] as const;

export const CONTACT_FAQ = {
  titleLines: ["The questions we get", "before a demo."],
  subtitle: "What happens next, who we build for, and where we are.",
  items: [
    {
      q: "When will I hear back?",
      a: "Within one working day. You will get either a straight answer to your question, or two or three times to pick from for a twenty-minute demo.",
    },
    {
      q: "Which trades do you work with?",
      a: "Gas, boiler servicing, electrical, HVAC and air conditioning, plumbing, fire and sprinklers, security systems, lifts, solar and renewables, drainage and septic. If your trade is not on that list, put it in the form and we will tell you straight whether it fits.",
    },
    {
      q: "Who should join from our side?",
      a: "Whoever books the work, and one of your engineers if you can spare them. The engineers ask the questions that matter, and they are the ones who will be using it on site.",
    },
    {
      q: "Can we try it before we commit?",
      a: "Yes: 30 days of the full Professional plan, on your own sites and your own assets, with no card details taken. After day 30 you drop to Essential free for a further 60 days, so you can keep using it while you decide.",
    },
    {
      q: "Where are you based?",
      a: isAfsgoHost
        ? "Dublin, Ireland. The people who answer the phone are the same team that builds the software."
        : "Warwick in the UK, with a second office in Dublin. The software is built for UK paperwork and the people who answer the phone are here.",
    },
    {
      q: "Do you work with companies our size?",
      a: `We are built for ${isAfsgoHost ? "" : "UK "}contractors who run their own engineers, from a few vans up to fifty plus. If you are a sole trader, or you run several hundred, say so in the form and we will tell you early whether it is a fit.`,
    },
  ],
};
