/** Homepage mid-page copy — from ukfs-home 2.html (PM preview, changes v1) */

export const HOME_FEATURES = {
  headlineMuted: "Everyone is talking about AI for field service.",
  headlineDark: "The difference is we focus on the engineer on site.",
  lede: "Check out these AI features that an engineer uses on every job.",
  cta: "See how it works",
  items: [
    {
      id: "ai-voice",
      chip: "AI Voice",
      titleLines: ["Hands free,", "on the unit."],
      body: "Ask the job a question out loud and hear the answer back while both hands stay on the work.",
    },
    {
      id: "ai-proximity",
      chip: "AI Proximity",
      titleLines: ["Surprise your", "customer."],
      body: "AI Proximity knows when you are closing in on the next site and briefs you before you get there. Who logged the job, the full history, and anything else you want to ask.",
    },
    {
      id: "ai-assist",
      chip: "AI Assist",
      titleLines: ["Power diagnostics,", "in your pocket."],
      body: "Your device carries the latest service manuals for the kit in front of you and every visit ever logged on it, and works like a second engineer, fault finding and fixing with you in real time.",
    },
    {
      id: "ai-call-sheet",
      chip: "AI call sheet complete",
      titleLines: ["Who loves", "paperwork?"],
      body: "It is the overhead nobody escapes, and the one that bites is the sheet nobody noticed was missing. Ask before you leave and we check every sheet the job needs, then name what is still outstanding.",
    },
    {
      id: "ai-asset-assist",
      chip: "AI Asset Assist",
      titleLines: ["Photograph it,", "and we know it."],
      body: "Point the camera at any unit and we check whether it is already on your system. If it is, you get everything we hold on it. If it is not, we read the plate, ask you to confirm the rest, and add it for you.",
    },
  ],
} as const;

export const HOME_INTEGRATIONS = {
  title: "Connects with what you already run.",
  titleLines: ["Connects with", "what you already run."],
  subtitle: `Accounts, parts suppliers, client portals. UK Field Service Solutions fits round the tools your office already depends on — no migration weekend.`,
  steps: [
    "Browse the supported integrations",
    "Connect your account securely",
    "Keep one job record, everywhere",
  ],
  cta: "Explore all integrations",
  ctaTo: "/integration",
  dashboardImage:
    "https://framerusercontent.com/images/RpPzk7y869q0E3wAV5v25QFy64.png?width=2880&height=1920",
  landscapeImage:
    "https://framerusercontent.com/images/dAtIyqlXQOUbqwdsMawGvkatiuk.webp?width=2400&height=1343",
} as const;

export const HOME_AUDIENCES = {
  title: "What it looks like in your trade.",
  subtitle:
    "The work is different and so is the paperwork, so the AI reads whatever your trade has to carry.",
  tabs: [
    {
      id: "fire",
      label: "For fire and sprinklers",
      heading: "Every head, every panel, every door.",
      body: "AI Proximity briefs the system, the last inspection and anything still open before you reach the gate. AI Voice answers zone and device questions while your hands stay on the panel. AI Assist takes the fault in your own words and reads the manual for that exact panel next to your own history on the site. Ask before you leave the building and every inspection sheet the job needs is checked, with anything unfinished named. AI Asset Assist names a head or a panel from a photo and tells you what the system already holds on it.",
      bullets: [
        {
          icon: "🎙",
          title: "AI Voice",
          detail: "Which zones failed at the last test, answered out loud.",
        },
        {
          icon: "📍",
          title: "AI Proximity",
          detail: "Two devices left open since March, flagged on approach.",
        },
        {
          icon: "🔧",
          title: "AI Assist",
          detail: "The panel fault traced to the manual page that names it.",
        },
        {
          icon: "📋",
          title: "AI call sheet complete",
          detail:
            "Every inspection sheet checked before you leave the building.",
        },
        {
          icon: "📷",
          title: "AI Asset Assist",
          detail: "Photograph a sprinkler head, get its make and its history.",
        },
      ],
    },
    {
      id: "gas",
      label: "For gas engineers",
      heading: "Know the appliance before you open the case.",
      body: "AI Proximity briefs the appliance history on the drive in. AI Voice answers site questions with your hands still on the case. AI Assist takes the fault in your own words and reads the manual for that exact unit alongside every call out logged against it. One question before you pack up tells you whether the service sheets are complete, or which one is not. AI Asset Assist adds a new appliance from a photo of the data plate and asks you only for what it cannot see.",
      bullets: [
        {
          icon: "🎙",
          title: "AI Voice",
          detail: "Seven visits since 2021, read back to you out loud.",
        },
        {
          icon: "📍",
          title: "AI Proximity",
          detail: "Repeat ignition lockout flagged before you park.",
        },
        {
          icon: "🔧",
          title: "AI Assist",
          detail:
            "Flame sensor first, then the condensate trap, with the source named.",
        },
        {
          icon: "📋",
          title: "AI call sheet complete",
          detail:
            "The sheets the job needs, confirmed complete before you drive off.",
        },
        {
          icon: "📷",
          title: "AI Asset Assist",
          detail: "Data plate photographed, appliance on the system.",
        },
      ],
    },
    {
      id: "boiler",
      label: "For boiler servicing",
      heading: "The boiler you serviced last winter, remembered.",
      body: "AI Proximity reads the last service, the parts fitted and the faults still open while you drive. AI Voice pulls the tech comments and the site contact without a glove coming off. AI Assist works a lockout back through the manual for that model and every visit you have logged on it. Ask on the doorstep whether the maintenance sheets are done and you hear which ones are not. AI Asset Assist finds the boiler from a photo when the job was booked against an address and not a unit.",
      bullets: [
        {
          icon: "🎙",
          title: "AI Voice",
          detail: "Last service and the parts fitted, answered out loud.",
        },
        {
          icon: "📍",
          title: "AI Proximity",
          detail: "Third lockout this year flagged before you knock.",
        },
        {
          icon: "🔧",
          title: "AI Assist",
          detail: "Fault code checked against the manual for that model.",
        },
        {
          icon: "📋",
          title: "AI call sheet complete",
          detail:
            "Which maintenance sheet is still outstanding, named on the doorstep.",
        },
        {
          icon: "📷",
          title: "AI Asset Assist",
          detail: "A photo of the boiler is enough to find it, or add it.",
        },
      ],
    },
    {
      id: "hvac",
      label: "For HVAC and air con",
      heading: "Plant rooms with no signal, and no time to read.",
      body: "AI Proximity briefs the unit and the last engineer's notes before you are on the roof. AI Voice answers unit and system questions with both hands on the plant. AI Assist checks the fault against the documentation for that exact model instead of handing you forty pages to skim. Before you are back down off the roof, ask whether every sheet on the job is complete. AI Asset Assist photographs a condenser onto the system with the model and serial already read off the plate.",
      bullets: [
        {
          icon: "🎙",
          title: "AI Voice",
          detail: "The last set of readings, read back on the roof.",
        },
        {
          icon: "📍",
          title: "AI Proximity",
          detail: "The unit and the last engineer's notes on the way in.",
        },
        {
          icon: "🔧",
          title: "AI Assist",
          detail: "Pressure fault checked against this exact model.",
        },
        {
          icon: "📋",
          title: "AI call sheet complete",
          detail: "Sheets checked before you are back down the ladder.",
        },
        {
          icon: "📷",
          title: "AI Asset Assist",
          detail: "One photo puts a new condenser on the contract.",
        },
      ],
    },
    {
      id: "elec",
      label: "For electrical contractors",
      heading: "Every board on the site, before you open one.",
      body: "AI Proximity reads the circuits, the last test results and the open remedials while you drive. AI Voice pulls contacts, sheets and tech comments without a glove coming off. AI Assist works a fault back through the documentation and your own history on that installation. Ask before you leave site and the sheets for that job are checked against the record, not against memory. AI Asset Assist adds a board or a distribution panel from a photo and asks you for the rest.",
      bullets: [
        {
          icon: "🎙",
          title: "AI Voice",
          detail: "Which circuits were tested last visit, answered out loud.",
        },
        {
          icon: "📍",
          title: "AI Proximity",
          detail: "Board history and open remedials briefed on approach.",
        },
        {
          icon: "🔧",
          title: "AI Assist",
          detail: "The fault in your words, the answer with its source.",
        },
        {
          icon: "📋",
          title: "AI call sheet complete",
          detail: "Every sheet on the job checked before you leave site.",
        },
        {
          icon: "📷",
          title: "AI Asset Assist",
          detail: "Photograph the board and it is on the system.",
        },
      ],
    },
    {
      id: "plumb",
      label: "For plumbers",
      heading: "Know the system before you drain it.",
      body: "AI Proximity briefs the property, the last visit and the parts left behind before you pull up. AI Voice answers questions with both hands under the sink. AI Assist takes the symptom in plain words and points at the likely cause with the page it came from. One question before you pack the van names anything still outstanding on the job sheet. AI Asset Assist logs a pump, a cylinder or a manifold from a photo instead of a hunt for the model number.",
      bullets: [
        {
          icon: "🎙",
          title: "AI Voice",
          detail: "What we fitted last time, answered out loud.",
        },
        {
          icon: "📍",
          title: "AI Proximity",
          detail: "Same leak, third visit, flagged on the drive in.",
        },
        {
          icon: "🔧",
          title: "AI Assist",
          detail: "Symptom in plain words, cause with the page named.",
        },
        {
          icon: "📋",
          title: "AI call sheet complete",
          detail:
            "Anything unfinished on the job sheet, named before you pack up.",
        },
        {
          icon: "📷",
          title: "AI Asset Assist",
          detail: "Cylinder photographed, model and serial read for you.",
        },
      ],
    },
    {
      id: "solar",
      label: "For solar and renewables",
      heading: "Inverters, strings and the day it stopped exporting.",
      body: "AI Proximity briefs the array, the inverter and the faults still open before you are on site. AI Voice answers string and yield questions with both hands on the rail. AI Assist reads the inverter documentation for that model next to your own call out history. Ask before you leave the array and the commissioning and service sheets are checked for anything missing. AI Asset Assist adds panels, optimisers and inverters from a photo rather than serial numbers typed out on a roof.",
      bullets: [
        {
          icon: "🎙",
          title: "AI Voice",
          detail: "String layout and the last yield check, read out loud.",
        },
        {
          icon: "📍",
          title: "AI Proximity",
          detail: "Inverter fault history briefed before you unload.",
        },
        {
          icon: "🔧",
          title: "AI Assist",
          detail: "Error code matched to the inverter manual for that model.",
        },
        {
          icon: "📋",
          title: "AI call sheet complete",
          detail:
            "Commissioning and service sheets confirmed before you leave the array.",
        },
        {
          icon: "📷",
          title: "AI Asset Assist",
          detail: "Serials read off the photo, not typed on a roof.",
        },
      ],
    },
    {
      id: "sec",
      label: "For security systems",
      heading: "Every camera and every door, with its own history.",
      body: "AI Proximity briefs the site, the devices and the faults still open before you arrive. AI Voice answers device and zone questions while you are up the ladder. AI Assist takes the fault in your own words and reads the documentation for that panel or camera with your own history beside it. Ask at the end of the visit and every service sheet the job requires is checked off. AI Asset Assist identifies a camera or a reader from a photo and adds it with whatever it can read off the label.",
      bullets: [
        {
          icon: "🎙",
          title: "AI Voice",
          detail: "Which devices failed the last test, answered out loud.",
        },
        {
          icon: "📍",
          title: "AI Proximity",
          detail: "Two doors faulty since the last visit, flagged on approach.",
        },
        {
          icon: "🔧",
          title: "AI Assist",
          detail: "Reader fault traced through the panel documentation.",
        },
        {
          icon: "📋",
          title: "AI call sheet complete",
          detail: "Every device sheet checked off before the visit ends.",
        },
        {
          icon: "📷",
          title: "AI Asset Assist",
          detail: "Photograph a camera and it is logged with its model.",
        },
      ],
    },
    {
      id: "lift",
      label: "For lift engineers",
      heading: "Machine rooms remember, so you do not have to.",
      body: "AI Proximity briefs the car, the controller and the call outs since the last service before you reach the lobby. AI Voice answers questions in the machine room with no phone in your hand. AI Assist works a fault back through the controller documentation and every visit logged on that lift. Ask before you leave the machine room and any maintenance sheet still outstanding is named. AI Asset Assist adds a controller or a drive from a photo of the label.",
      bullets: [
        {
          icon: "🎙",
          title: "AI Voice",
          detail: "Call outs since the last service, read back out loud.",
        },
        {
          icon: "📍",
          title: "AI Proximity",
          detail: "Door fault repeating on car two, flagged before you arrive.",
        },
        {
          icon: "🔧",
          title: "AI Assist",
          detail: "Controller fault checked against the docs for that drive.",
        },
        {
          icon: "📋",
          title: "AI call sheet complete",
          detail:
            "The maintenance sheets confirmed before you leave the machine room.",
        },
        {
          icon: "📷",
          title: "AI Asset Assist",
          detail: "Photograph the controller and it is on the contract.",
        },
      ],
    },
    {
      id: "drain",
      label: "For drainage and septic",
      heading: "Tanks, pumps and the call outs that keep repeating.",
      body: "AI Proximity briefs the tank, the pump and the history of blockages before you are down the lane. AI Voice answers questions with both hands on the hose. AI Assist takes what you are looking at and points at the likely cause with the source named. Ask before you are back down the lane and anything left open on the job sheet is named. AI Asset Assist adds a pump or a treatment plant from a photo when nobody can find the paperwork.",
      bullets: [
        {
          icon: "🎙",
          title: "AI Voice",
          detail: "What we found last time, answered out loud.",
        },
        {
          icon: "📍",
          title: "AI Proximity",
          detail: "Fourth blockage at this chamber, flagged on the way in.",
        },
        {
          icon: "🔧",
          title: "AI Assist",
          detail: "The likely cause, with where the answer came from.",
        },
        {
          icon: "📋",
          title: "AI call sheet complete",
          detail:
            "Anything outstanding on the sheet, named before you leave the lane.",
        },
        {
          icon: "📷",
          title: "AI Asset Assist",
          detail: "Pump photographed, make and model on the system.",
        },
      ],
    },
  ],
} as const;

export const HOME_TESTIMONIALS_COPY = {
  title: "What our customers say.",
  subtitle: "",
} as const;

export const HOME_CLOSING = {
  title: "Try it on a job of your own.",
  titleLines: ["Try it on a job", "of your own."],
  subtitle:
    "Thirty days of full Professional access, on your own sites and your own assets.",
  primary: "Start for free",
  secondary: "Book a demo",
} as const;
