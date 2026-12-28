import { avatarUrl } from "@/lib/avatars";
import type { Plan } from "@/lib/pricing";

/**
 * SAMPLE CATALOG — shown with "Sample" tags until the live MyAgent backend is connected.
 * No ratings, download counts or reviews are stored here on purpose.
 */

type Flag = "f" | "t" | "s" | "n"; // featured, trending, top selling, new
type AgentSeed = [id: string, name: string, intro: string, plan: Plan, langs: string, flags?: string];

type CategorySeed = {
  slug: string;
  name: string;
  code: string;
  blurb: string;
  caps: [string, string, string, string];
  chat: [[string, string], [string, string]];
  agents: [AgentSeed, AgentSeed, AgentSeed];
};

const seeds: CategorySeed[] = [
  {
    slug: "education", name: "Education", code: "EDU",
    blurb: "Helpers for schools, coaching centres and students.",
    caps: ["Answers admission and fee questions", "Shares class timetables and homework", "Explains lessons in simple words", "Sends reminders to parents"],
    chat: [["When does the new batch start?", "I'd check your batch calendar and reply with the start date, timings and the seats left."], ["Explain fractions simply", "A fraction is a part of a whole. Cut a roti into 4 pieces and eat 1 — you ate one-fourth."]],
    agents: [
      ["edumate", "EduMate", "Front-desk helper for schools and coaching centres.", "pro", "EN HI", "fts"],
      ["milo", "Milo", "Patient homework buddy that explains step by step.", "free", "EN HI BN", "tn"],
      ["classpilot", "ClassPilot", "Plans timetables, tests and parent reminders.", "starter", "EN HI MR"],
    ],
  },
  {
    slug: "hotel", name: "Hotel", code: "HTL",
    blurb: "Friendly hosts for hotels, resorts and homestays.",
    caps: ["Answers room and price questions", "Takes booking requests", "Shares check-in and check-out details", "Handles guest requests politely"],
    chat: [["Do you have a room this weekend?", "I'd look at your room calendar and offer the rooms that are free, with prices."], ["What time is check-in?", "I'd share your check-in and check-out times, plus early check-in options if you allow them."]],
    agents: [
      ["stayhost", "StayHost", "Round-the-clock front desk for hotels and homestays.", "pro", "EN HI", "fs"],
      ["kora", "Kora", "Warm concierge who looks after guest requests.", "premium", "EN HI FR AR", "ft"],
      ["roomrover", "RoomRover", "Keeps room availability and booking requests tidy.", "starter", "EN HI GU"],
    ],
  },
  {
    slug: "healthcare", name: "Healthcare", code: "MED",
    blurb: "Calm reception helpers for clinics and hospitals.",
    caps: ["Books and reminds about appointments", "Shares doctor timings", "Answers common visit questions", "Passes urgent cases to your staff"],
    chat: [["Book me with a skin doctor", "I'd show the doctor's free slots, confirm the one you pick and send a reminder."], ["What are the OPD timings?", "I'd share today's OPD timings for each department from your clinic's schedule."]],
    agents: [
      ["meddesk", "MedDesk", "Appointment desk for clinics and hospitals.", "pro", "EN HI", "fts"],
      ["careping", "CarePing", "Gentle reminders for visits and follow-ups.", "starter", "EN HI TA TE", "n"],
      ["cliniccue", "ClinicCue", "Keeps the waiting queue moving smoothly.", "starter", "EN HI"],
    ],
  },
  {
    slug: "pos-retail", name: "POS & Retail", code: "POS",
    blurb: "Billing and shop-floor helpers for stores.",
    caps: ["Helps make bills quickly", "Answers price and offer questions", "Tracks daily sales totals", "Reminds about low stock"],
    chat: [["How much did we sell today?", "I'd add up today's bills and tell you the total, with the top-selling items."], ["Is there an offer on rice?", "I'd check your current offers and tell the customer the price and any discount."]],
    agents: [
      ["billease", "BillEase", "Quick, simple billing help for busy shops.", "pro", "EN HI", "fs"],
      ["tilltap", "TillTap", "Counter assistant for payments and receipts.", "starter", "EN HI MR"],
      ["shopspark", "ShopSpark", "Tells customers about prices and offers.", "free", "EN HI", "n"],
    ],
  },
  {
    slug: "real-estate", name: "Real Estate", code: "RE",
    blurb: "Property helpers for agents and builders.",
    caps: ["Answers property questions", "Books site visits", "Shares photos and price details", "Follows up with interested buyers"],
    chat: [["Show 2 BHK flats under my budget", "I'd match your budget and area with your listings and share the best few options."], ["Can I visit on Sunday?", "I'd offer the open visit slots for Sunday and confirm one with your team."]],
    agents: [
      ["propkey", "PropKey", "Answers buyers and books site visits for you.", "pro", "EN HI", "ft"],
      ["homescout", "HomeScout", "Matches buyers with the right homes.", "starter", "EN HI GU"],
      ["leaselark", "LeaseLark", "Rental helper for owners and tenants.", "starter", "EN HI"],
    ],
  },
  {
    slug: "inventory", name: "Inventory", code: "INV",
    blurb: "Stock keepers for shops and warehouses.",
    caps: ["Tells you what is in stock", "Warns before items run out", "Records items coming in and going out", "Suggests what to reorder"],
    chat: [["What is running low?", "I'd list the items below your safe level, with how many days of stock are left."], ["Add 50 boxes received", "I'd record 50 boxes received today and update the stock count."]],
    agents: [
      ["stocknest", "StockNest", "Always knows what is on your shelves.", "pro", "EN HI", "s"],
      ["shelfsense", "ShelfSense", "Scan-and-count helper for store rooms.", "starter", "EN HI TA"],
      ["cratecount", "CrateCount", "Simple in-and-out record for warehouses.", "free", "EN HI"],
    ],
  },
  {
    slug: "sales", name: "Sales", code: "SAL",
    blurb: "Helpers that follow up and close deals.",
    caps: ["Replies to new enquiries fast", "Follows up at the right time", "Keeps a simple list of leads", "Prepares quotes"],
    chat: [["Who should I call today?", "I'd list today's follow-ups, starting with the people most likely to buy."], ["Send a quote to this customer", "I'd prepare the quote from your price list and send it for your approval."]],
    agents: [
      ["nova", "Nova", "Friendly sales partner who never forgets a follow-up.", "premium", "EN HI ES", "ft"],
      ["dealdash", "DealDash", "Keeps every deal moving to the finish.", "pro", "EN HI"],
      ["leadloop", "LeadLoop", "Collects and sorts new enquiries.", "starter", "EN HI", "n"],
    ],
  },
  {
    slug: "marketing", name: "Marketing", code: "MKT",
    blurb: "Helpers for SEO, campaigns and brand growth.",
    caps: ["Suggests search words people use", "Writes simple campaign ideas", "Checks pages for search basics", "Plans a posting calendar"],
    chat: [["How do I get found on Google?", "I'd check your pages, suggest the words people search for and list simple fixes."], ["Give me a festival offer idea", "I'd suggest three offer ideas with a short message for each one."]],
    agents: [
      ["rankpilot", "RankPilot", "SEO helper that explains fixes in plain words.", "pro", "EN HI", "fts"],
      ["brandbeam", "BrandBeam", "Plans campaigns and tracks what works.", "pro", "EN HI ES"],
      ["adally", "AdAlly", "Fresh ad ideas whenever you need them.", "starter", "EN"],
    ],
  },
  {
    slug: "social-media", name: "Social Media", code: "SOC",
    blurb: "Helpers for posts, replies and comments.",
    caps: ["Writes post captions", "Plans a weekly posting list", "Drafts replies to comments", "Suggests hashtags"],
    chat: [["Write a caption for our new shop", "I'd write three short captions in your style, with matching hashtags."], ["Plan posts for this week", "I'd make a simple 7-day posting list with one idea per day."]],
    agents: [
      ["postpal", "PostPal", "Captions and post ideas in seconds.", "starter", "EN HI", "t"],
      ["trendtide", "TrendTide", "Spots topics your followers care about.", "pro", "EN"],
      ["chatterchip", "ChatterChip", "Drafts polite replies to comments.", "free", "EN HI"],
    ],
  },
  {
    slug: "travel", name: "Travel", code: "TRV",
    blurb: "Trip planners for agencies and tour operators.",
    caps: ["Builds day-by-day trip plans", "Answers package questions", "Shares document checklists", "Collects traveller details"],
    chat: [["Plan 3 days in Jaipur", "I'd build a 3-day plan with places, timings and rough costs from your packages."], ["What documents do I need?", "I'd share the checklist for that trip so nothing is missed."]],
    agents: [
      ["triptrail", "TripTrail", "Day-by-day trip plans for your customers.", "pro", "EN HI", "t"],
      ["visavista", "VisaVista", "Clear document checklists for travellers.", "starter", "EN HI AR"],
      ["routeroo", "RouteRoo", "Answers package and route questions.", "starter", "EN ES FR"],
    ],
  },
  {
    slug: "finance", name: "Finance", code: "FIN",
    blurb: "Helpers for accounts, invoices and tax dates.",
    caps: ["Tracks money in and out", "Reminds about unpaid invoices", "Explains reports simply", "Keeps tax dates in view"],
    chat: [["Who has not paid yet?", "I'd list unpaid invoices by due date and draft polite reminders."], ["How was this month?", "I'd sum up income, spending and what is left, in three simple lines."]],
    agents: [
      ["ledgerlux", "LedgerLux", "Tidy accounts without the headache.", "pro", "EN HI", "s"],
      ["coincraft", "CoinCraft", "Simple view of money in and money out.", "free", "EN HI"],
      ["taxtide", "TaxTide", "Never miss a tax date again.", "starter", "EN HI GU"],
    ],
  },
  {
    slug: "banking", name: "Banking", code: "BNK",
    blurb: "Front-desk helpers for banks and lenders.",
    caps: ["Answers account and loan questions", "Explains forms in simple steps", "Collects enquiry details", "Hands over to your staff when needed"],
    chat: [["How do I apply for a loan?", "I'd explain the steps and the papers needed, then pass your details to the branch."], ["What are the branch timings?", "I'd share branch timings and holidays from your bank's schedule."]],
    agents: [
      ["vaultvera", "VaultVera", "Safe, clear answers for bank customers.", "premium", "EN HI"],
      ["loanlark", "LoanLark", "Explains loans in simple steps.", "pro", "EN HI MR"],
      ["cardcove", "CardCove", "Helps with common card questions.", "starter", "EN HI"],
    ],
  },
  {
    slug: "e-commerce", name: "E-commerce", code: "ECM",
    blurb: "Helpers for online stores and orders.",
    caps: ["Answers product questions", "Shares order status", "Handles return requests", "Recovers forgotten carts"],
    chat: [["Where is my order?", "I'd look up the order and share where it is and when it should arrive."], ["Can I return this?", "I'd explain your return rules and start the request if it is allowed."]],
    agents: [
      ["cartcrew", "CartCrew", "Store helper for product and order questions.", "pro", "EN HI", "ts"],
      ["orderowl", "OrderOwl", "Wise order tracker that keeps buyers updated.", "starter", "EN HI", "n"],
      ["shopsync", "ShopSync", "Keeps your online shop details in step.", "starter", "EN"],
    ],
  },
  {
    slug: "content-writing", name: "Content Writing", code: "WRT",
    blurb: "Writing helpers for blogs, emails and pages.",
    caps: ["Drafts blogs and emails", "Fixes grammar and tone", "Shortens long text", "Suggests titles"],
    chat: [["Write a welcome email", "I'd draft a short, warm welcome email in your brand's voice."], ["Make this shorter", "I'd cut the text to the key points and keep it easy to read."]],
    agents: [
      ["inkwell", "InkWell", "Clean first drafts for any topic.", "starter", "EN HI", "t"],
      ["draftdove", "DraftDove", "Polishes grammar and tone gently.", "free", "EN"],
      ["blogbloom", "BlogBloom", "Blog ideas and outlines every week.", "pro", "EN ES FR"],
    ],
  },
  {
    slug: "video-youtube", name: "Video & YouTube", code: "VID",
    blurb: "Helpers for scripts, titles and channel plans.",
    caps: ["Writes video scripts", "Suggests titles and descriptions", "Plans an upload calendar", "Drafts replies to viewers"],
    chat: [["Give me a video idea", "I'd suggest three ideas that fit your channel, each with a title."], ["Write a 1-minute script", "I'd write a short script with a hook, three points and a closing line."]],
    agents: [
      ["clipcub", "ClipCub", "Short video ideas and scripts.", "starter", "EN HI", "tn"],
      ["reelray", "ReelRay", "Plans your shoots and upload days.", "pro", "EN HI"],
      ["tubetutor", "TubeTutor", "Titles and descriptions that fit your video.", "free", "EN"],
    ],
  },
  {
    slug: "hr", name: "HR", code: "HR",
    blurb: "Helpers for hiring, leave and staff questions.",
    caps: ["Answers staff policy questions", "Screens job applications", "Tracks leave requests", "Welcomes new joiners"],
    chat: [["How many leaves do I have?", "I'd check your leave record and tell you the days left."], ["Shortlist for the sales job", "I'd sort applications by your must-haves and list the best matches."]],
    agents: [
      ["hirehive", "HireHive", "Sorts applications so you meet the right people.", "pro", "EN HI"],
      ["payrollpip", "PayrollPip", "Answers salary slip and payday questions.", "starter", "EN HI"],
      ["teamtune", "TeamTune", "Welcomes new joiners and tracks leave.", "starter", "EN HI TA", "n"],
    ],
  },
  {
    slug: "legal", name: "Legal", code: "LGL",
    blurb: "Office helpers for law firms. Not legal advice.",
    caps: ["Books client meetings", "Collects case details", "Explains documents in simple words", "Tracks hearing dates"],
    chat: [["When is my next hearing?", "I'd check the case diary and share the next date and what to bring."], ["Explain this agreement simply", "I'd summarise the main points in plain words and flag parts to ask your lawyer about."]],
    agents: [
      ["lexledger", "LexLedger", "Keeps hearing dates and case notes in order.", "premium", "EN HI"],
      ["clausecat", "ClauseCat", "Explains documents in plain words.", "pro", "EN"],
      ["pactpilot", "PactPilot", "Client intake helper for law offices.", "starter", "EN HI"],
    ],
  },
  {
    slug: "restaurant", name: "Restaurant", code: "RST",
    blurb: "Helpers for menus, orders and table bookings.",
    caps: ["Shares the menu and prices", "Takes table bookings", "Notes food orders", "Answers timing and location questions"],
    chat: [["Book a table for 4 tonight", "I'd check free tables for tonight and confirm a time with you."], ["What is today's special?", "I'd share today's specials and prices from your menu."]],
    agents: [
      ["chefcue", "ChefCue", "Takes orders and bookings with a smile.", "pro", "EN HI", "ft"],
      ["menumint", "MenuMint", "Always-fresh menu and price answers.", "free", "EN HI"],
      ["tabletap", "TableTap", "Table booking helper for busy evenings.", "starter", "EN HI BN"],
    ],
  },
  {
    slug: "logistics", name: "Logistics", code: "LOG",
    blurb: "Helpers for deliveries, fleets and tracking.",
    caps: ["Shares delivery status", "Plans delivery routes", "Books pickups", "Alerts about delays"],
    chat: [["Where is the parcel now?", "I'd check the latest scan and tell you where it is and the expected time."], ["Book a pickup tomorrow", "I'd offer pickup slots for tomorrow and confirm one."]],
    agents: [
      ["fleetfox", "FleetFox", "Keeps an eye on every vehicle and trip.", "pro", "EN HI"],
      ["parcelpath", "ParcelPath", "Clear parcel tracking answers.", "starter", "EN HI", "s"],
      ["dockduo", "DockDuo", "Loading and unloading planner.", "starter", "EN HI"],
    ],
  },
  {
    slug: "manufacturing", name: "Manufacturing", code: "MFG",
    blurb: "Shop-floor helpers for factories.",
    caps: ["Tracks daily production", "Reminds about machine service", "Records quality checks", "Shares order progress"],
    chat: [["How much did we make today?", "I'd total today's production by line and compare it with the plan."], ["Which machine needs service?", "I'd list machines that are due for service this week."]],
    agents: [
      ["gearguide", "GearGuide", "Daily production numbers made simple.", "pro", "EN HI"],
      ["linelogic", "LineLogic", "Service reminders for every machine.", "starter", "EN HI GU"],
      ["forgeflow", "ForgeFlow", "Tracks orders from start to dispatch.", "premium", "EN HI"],
    ],
  },
  {
    slug: "construction", name: "Construction", code: "CON",
    blurb: "Site helpers for builders and contractors.",
    caps: ["Tracks site progress", "Lists materials needed", "Records daily labour", "Shares updates with clients"],
    chat: [["What is needed on site tomorrow?", "I'd list the materials and workers planned for tomorrow."], ["Send the client an update", "I'd write a short progress update with what was done this week."]],
    agents: [
      ["sitesage", "SiteSage", "Daily site diary without paperwork.", "pro", "EN HI"],
      ["brickbuddy", "BrickBuddy", "Material lists and delivery reminders.", "starter", "EN HI"],
      ["planplumb", "PlanPlumb", "Keeps the plan and the site in step.", "starter", "EN HI MR"],
    ],
  },
  {
    slug: "agriculture", name: "Agriculture", code: "AGR",
    blurb: "Helpers for farmers and agri shops.",
    caps: ["Shares crop care tips", "Reminds about watering and spraying", "Tracks farm costs", "Answers product questions"],
    chat: [["When should I water wheat?", "I'd share a simple watering plan for your crop stage and soil."], ["Track my seed cost", "I'd record the cost and show your total spend this season."]],
    agents: [
      ["cropcare", "CropCare", "Simple crop tips in your language.", "free", "EN HI MR", "n"],
      ["farmfriend", "FarmFriend", "Reminders for watering and spraying.", "starter", "EN HI TE"],
      ["soilsense", "SoilSense", "Keeps farm costs and yields in one place.", "starter", "EN HI"],
    ],
  },
  {
    slug: "automotive", name: "Automotive", code: "AUT",
    blurb: "Helpers for showrooms and garages.",
    caps: ["Books service appointments", "Answers car and bike questions", "Sends service reminders", "Shares repair status"],
    chat: [["Book a service for Saturday", "I'd offer Saturday slots and confirm one for your vehicle."], ["Is my car ready?", "I'd check the job card and tell you the status and pickup time."]],
    agents: [
      ["autoace", "AutoAce", "Showroom helper for test drives and enquiries.", "pro", "EN HI"],
      ["garageguru", "GarageGuru", "Service bookings and repair updates.", "starter", "EN HI"],
      ["drivepilot", "DrivePilot", "Friendly service reminders for owners.", "free", "EN HI"],
    ],
  },
  {
    slug: "beauty", name: "Beauty", code: "BTY",
    blurb: "Helpers for salons, spas and beauty stores.",
    caps: ["Books appointments", "Shares services and prices", "Sends visit reminders", "Suggests suitable services"],
    chat: [["Book a haircut tomorrow", "I'd show free slots for tomorrow and confirm your stylist."], ["How much is a facial?", "I'd share your facial options with prices and time needed."]],
    agents: [
      ["glowguide", "GlowGuide", "Appointment desk for salons and spas.", "starter", "EN HI", "t"],
      ["salonsage", "SalonSage", "Service menu and price answers.", "free", "EN HI"],
      ["blushbot", "BlushBot", "Product helper for beauty stores.", "starter", "EN"],
    ],
  },
  {
    slug: "fitness", name: "Fitness", code: "FIT",
    blurb: "Helpers for gyms, trainers and studios.",
    caps: ["Shares class timings", "Answers membership questions", "Reminds members to renew", "Books trial sessions"],
    chat: [["What classes are on today?", "I'd list today's classes with timings and free spots."], ["How much is membership?", "I'd share your membership plans and what each one includes."]],
    agents: [
      ["fitflare", "FitFlare", "Front desk for gyms and studios.", "pro", "EN HI"],
      ["pacepal", "PacePal", "Class timings and trial bookings.", "starter", "EN HI"],
      ["yogayuki", "YogaYuki", "Calm helper for yoga studios.", "free", "EN HI", "n"],
    ],
  },
  {
    slug: "customer-support", name: "Customer Support", code: "SUP",
    blurb: "Helpers that answer customers day and night.",
    caps: ["Answers common questions", "Creates support requests", "Shares request status", "Hands over to a person when needed"],
    chat: [["My product is not working", "I'd ask two quick questions, try the usual fixes and raise a request if needed."], ["What is the status of my request?", "I'd look up your request and share the latest update."]],
    agents: [
      ["helphalo", "HelpHalo", "Always-on answers for your customers.", "pro", "EN HI ES", "fs"],
      ["tickettom", "TicketTom", "Keeps every support request moving.", "starter", "EN HI"],
      ["careline", "CareLine", "Kind first response when things go wrong.", "starter", "EN HI BN"],
    ],
  },
  {
    slug: "productivity", name: "Productivity", code: "PRD",
    blurb: "Helpers for tasks, notes and planning.",
    caps: ["Keeps a simple to-do list", "Sends reminders", "Sums up long notes", "Plans your day"],
    chat: [["What should I do first today?", "I'd sort your tasks by what is urgent and suggest the first three."], ["Summarise these notes", "I'd turn the notes into five short points and a to-do list."]],
    agents: [
      ["tasktide", "TaskTide", "A to-do list that reminds you kindly.", "free", "EN HI", "t"],
      ["focusfinch", "FocusFinch", "Helps you finish one thing at a time.", "starter", "EN"],
      ["planpeak", "PlanPeak", "Weekly planner for small teams.", "pro", "EN HI"],
    ],
  },
  {
    slug: "software-development", name: "Software Development", code: "DEV",
    blurb: "Helpers for developers and tech teams.",
    caps: ["Explains code in simple words", "Suggests fixes for errors", "Writes test ideas", "Drafts release notes"],
    chat: [["Explain this error", "I'd read the error, explain what it means and suggest the likely fix."], ["Write release notes", "I'd turn the list of changes into short, friendly release notes."]],
    agents: [
      ["codecub", "CodeCub", "Explains code in plain words.", "starter", "EN"],
      ["bugbuster", "BugBuster", "Finds the likely cause of an error.", "pro", "EN", "t"],
      ["devdock", "DevDock", "Release notes and task summaries.", "starter", "EN"],
    ],
  },
  {
    slug: "data-analytics", name: "Data Analytics", code: "DAT",
    blurb: "Helpers that turn numbers into clear answers.",
    caps: ["Answers questions about your numbers", "Makes simple charts", "Spots sudden changes", "Writes short reports"],
    chat: [["Which product sold most?", "I'd rank products by sales for the period and show the top five."], ["Why did sales drop?", "I'd compare with last month and point to the items or days that changed most."]],
    agents: [
      ["chartchamp", "ChartChamp", "Clear charts from your numbers.", "pro", "EN HI"],
      ["insightivy", "InsightIvy", "Plain-word answers about your data.", "premium", "EN", "f"],
      ["datadune", "DataDune", "Keeps reports tidy and up to date.", "starter", "EN"],
    ],
  },
  {
    slug: "personal-assistant", name: "Personal Assistant", code: "PA",
    blurb: "Everyday helpers for reminders and errands.",
    caps: ["Sets reminders", "Keeps notes and lists", "Plans your day", "Drafts messages"],
    chat: [["Remind me to call mum at 6", "I'd set a reminder for 6 pm today and nudge you on time."], ["Make a shopping list", "I'd start a list and add items as you say them."]],
    agents: [
      ["daymate", "DayMate", "Reminders and a simple plan for your day.", "free", "EN HI", "tn"],
      ["notenook", "NoteNook", "Notes and lists you can find again.", "free", "EN HI"],
      ["errandelf", "ErrandElf", "Courteous helper for everyday errands.", "starter", "EN HI FR"],
    ],
  },
];

export type Category = {
  slug: string;
  name: string;
  code: string;
  blurb: string;
  capabilities: string[];
  starters: { question: string; answer: string }[];
};

export type Agent = {
  id: string;
  /** Public Agent ID shown on the profile, e.g. SV-EDU-001 */
  agentId: string;
  name: string;
  intro: string;
  plan: Plan;
  languages: string[];
  categorySlug: string;
  categoryName: string;
  avatar: string;
  featured: boolean;
  trending: boolean;
  topSelling: boolean;
  isNew: boolean;
};

export const categories: Category[] = seeds.map((s) => ({
  slug: s.slug,
  name: s.name,
  code: s.code,
  blurb: s.blurb,
  capabilities: [...s.caps],
  starters: s.chat.map(([question, answer]) => ({ question, answer })),
}));

export const agents: Agent[] = seeds.flatMap((s) =>
  s.agents.map(([id, name, intro, plan, langs, flags], i) => {
    const has = (f: Flag) => (flags ?? "").includes(f);
    return {
      id,
      agentId: `SV-${s.code}-${String(i + 1).padStart(3, "0")}`,
      name,
      intro,
      plan,
      languages: langs.split(" "),
      categorySlug: s.slug,
      categoryName: s.name,
      avatar: avatarUrl(id),
      featured: has("f"),
      trending: has("t"),
      topSelling: has("s"),
      isNew: has("n"),
    };
  }),
);

export const SAMPLE_CREATOR = {
  name: "Software Vala Studio",
  note: "Sample creator",
  website: "https://myagent.softwarevala.net/",
};

export function getAgent(id: string): Agent | undefined {
  return agents.find((a) => a.id === id);
}

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function agentsIn(slug: string): Agent[] {
  return agents.filter((a) => a.categorySlug === slug);
}

/** Software Vala's strongest Domain Pods, in the order they lead the homepage. */
export const heroPods: { title: string; line: string; agentId: string; categorySlug?: string; query?: string }[] = [
  { title: "Education", line: "Helpers for schools, coaching and students.", agentId: "edumate", categorySlug: "education" },
  { title: "Hotel", line: "A friendly front desk that never sleeps.", agentId: "stayhost", categorySlug: "hotel" },
  { title: "Healthcare", line: "Calm appointment help for clinics.", agentId: "meddesk", categorySlug: "healthcare" },
  { title: "POS & Retail", line: "Faster billing for busy shops.", agentId: "billease", categorySlug: "pos-retail" },
  { title: "Real Estate", line: "Answer buyers and book site visits.", agentId: "propkey", categorySlug: "real-estate" },
  { title: "Inventory", line: "Always know what is on the shelf.", agentId: "stocknest", categorySlug: "inventory" },
  { title: "Sales", line: "Never miss a follow-up again.", agentId: "nova", categorySlug: "sales" },
  { title: "Marketing", line: "Campaign ideas that bring people in.", agentId: "brandbeam", categorySlug: "marketing" },
  { title: "SEO", line: "Get found on Google, explained simply.", agentId: "rankpilot", query: "SEO" },
];

export const discoveryRows: { key: string; title: string; pick: (a: Agent) => boolean }[] = [
  { key: "featured", title: "Featured", pick: (a) => a.featured },
  { key: "trending", title: "Trending This Week", pick: (a) => a.trending },
  { key: "top", title: "Top Selling", pick: (a) => a.topSelling },
  { key: "new", title: "New Arrivals", pick: (a) => a.isNew },
  { key: "free", title: "Free AI Agents", pick: (a) => a.plan === "free" },
  { key: "premium", title: "Premium Agents", pick: (a) => a.plan === "premium" },
];
