import { groundSeeds } from "@/data/ground-agents";
import { avatarUrl } from "@/lib/avatars";
import type { Plan } from "@/lib/pricing";

/**
 * SAMPLE CATALOG — shown with "Sample" tags until the live MyAgent backend is connected.
 * No ratings, download counts or reviews are stored here on purpose.
 */

type Flag = "f" | "t" | "s" | "n" | "u" | "o" | "d"; // featured, trending, top selling, new, upcoming, on demand, best deal
type AgentSeed = [id: string, name: string, intro: string, plan: Plan, langs: string, flags?: string];

type CategorySeed = {
  slug: string;
  name: string;
  code: string;
  blurb: string;
  caps: [string, string, string, string];
  chat: [[string, string], [string, string]];
  agents: AgentSeed[];
};

const seeds: CategorySeed[] = [
  {
    slug: "education-e-learning", name: "Education & E-Learning", code: "EDU",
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
    slug: "hotel-hospitality", name: "Hotel & Hospitality", code: "HTL",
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
    slug: "healthcare-hospital", name: "Healthcare & Hospital", code: "MED",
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
    slug: "e-commerce-retail", name: "E-Commerce & Retail", code: "POS",
    blurb: "Billing and order helpers for shops and online stores.",
    caps: ["Helps make bills quickly", "Answers price and offer questions", "Tracks daily sales totals", "Reminds about low stock"],
    chat: [["How much did we sell today?", "I'd add up today's bills and tell you the total, with the top-selling items."], ["Is there an offer on rice?", "I'd check your current offers and tell the customer the price and any discount."]],
    agents: [
      ["billease", "BillEase", "Quick, simple billing help for busy shops.", "pro", "EN HI", "fs"],
      ["tilltap", "TillTap", "Counter assistant for payments and receipts.", "starter", "EN HI MR"],
      ["shopspark", "ShopSpark", "Tells customers about prices and offers.", "free", "EN HI", "n"],
      ["cartcrew", "CartCrew", "Store helper for product and order questions.", "pro", "EN HI", "ts"],
      ["orderowl", "OrderOwl", "Wise order tracker that keeps buyers updated.", "starter", "EN HI", "n"],
      ["shopsync", "ShopSync", "Keeps your online shop details in step.", "starter", "EN"],
    ],
  },
  {
    slug: "real-estate-property", name: "Real Estate & Property", code: "RE",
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
    slug: "wholesale-distribution", name: "Wholesale & Distribution", code: "INV",
    blurb: "Stock and order helpers for wholesalers and distributors.",
    caps: ["Tells you what is in stock", "Warns before items run out", "Records items coming in and going out", "Suggests what to reorder"],
    chat: [["What is running low?", "I'd list the items below your safe level, with how many days of stock are left."], ["Add 50 boxes received", "I'd record 50 boxes received today and update the stock count."]],
    agents: [
      ["stocknest", "StockNest", "Always knows what is on your shelves.", "pro", "EN HI", "s"],
      ["shelfsense", "ShelfSense", "Scan-and-count helper for store rooms.", "starter", "EN HI TA"],
      ["cratecount", "CrateCount", "Simple in-and-out record for warehouses.", "free", "EN HI"],
    ],
  },
  {
    slug: "crm-sales", name: "CRM & Sales", code: "SAL",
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
    slug: "marketing-advertising", name: "Marketing & Advertising", code: "MKT",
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
    slug: "creator-economy", name: "Creator Economy & Digital Professionals", code: "SOC",
    blurb: "Helpers for creators: posts, replies and comments.",
    caps: ["Writes post captions", "Plans a weekly posting list", "Drafts replies to comments", "Suggests hashtags"],
    chat: [["Write a caption for our new shop", "I'd write three short captions in your style, with matching hashtags."], ["Plan posts for this week", "I'd make a simple 7-day posting list with one idea per day."]],
    agents: [
      ["postpal", "PostPal", "Captions and post ideas in seconds.", "starter", "EN HI", "t"],
      ["trendtide", "TrendTide", "Spots topics your followers care about.", "pro", "EN"],
      ["chatterchip", "ChatterChip", "Drafts polite replies to comments.", "free", "EN HI"],
    ],
  },
  {
    slug: "travel-tourism", name: "Travel & Tourism", code: "TRV",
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
    slug: "finance-accounting", name: "Finance & Accounting", code: "FIN",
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
    slug: "banking-fintech", name: "Banking & FinTech", code: "BNK",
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
    slug: "freelancer-professional", name: "Freelancer & Professional Services", code: "WRT",
    blurb: "Writing helpers for freelancers and professionals.",
    caps: ["Drafts blogs and emails", "Fixes grammar and tone", "Shortens long text", "Suggests titles"],
    chat: [["Write a welcome email", "I'd draft a short, warm welcome email in your brand's voice."], ["Make this shorter", "I'd cut the text to the key points and keep it easy to read."]],
    agents: [
      ["inkwell", "InkWell", "Clean first drafts for any topic.", "starter", "EN HI", "t"],
      ["draftdove", "DraftDove", "Polishes grammar and tone gently.", "free", "EN"],
      ["blogbloom", "BlogBloom", "Blog ideas and outlines every week.", "pro", "EN ES FR"],
    ],
  },
  {
    slug: "media-entertainment", name: "Media & Entertainment", code: "VID",
    blurb: "Helpers for video makers, channels and media teams.",
    caps: ["Writes video scripts", "Suggests titles and descriptions", "Plans an upload calendar", "Drafts replies to viewers"],
    chat: [["Give me a video idea", "I'd suggest three ideas that fit your channel, each with a title."], ["Write a 1-minute script", "I'd write a short script with a hook, three points and a closing line."]],
    agents: [
      ["clipcub", "ClipCub", "Short video ideas and scripts.", "starter", "EN HI", "tn"],
      ["reelray", "ReelRay", "Plans your shoots and upload days.", "pro", "EN HI"],
      ["tubetutor", "TubeTutor", "Titles and descriptions that fit your video.", "free", "EN"],
    ],
  },
  {
    slug: "hr-payroll", name: "HR & Payroll", code: "HR",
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
    slug: "legal-law-firm", name: "Legal & Law Firm", code: "LGL",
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
    slug: "restaurant-food", name: "Restaurant & Food Business", code: "RST",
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
    slug: "logistics-transportation", name: "Logistics & Transportation", code: "LOG",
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
    slug: "manufacturing-industrial", name: "Manufacturing & Industrial", code: "MFG",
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
    slug: "construction-engineering", name: "Construction & Engineering", code: "CON",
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
    slug: "agriculture-farming", name: "Agriculture & Farming", code: "AGR",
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
    slug: "automotive-automobile", name: "Automotive & Automobile", code: "AUT",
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
    slug: "beauty-salon-spa", name: "Beauty, Salon & Spa", code: "BTY",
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
    slug: "fitness-sports", name: "Fitness & Sports", code: "FIT",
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
    slug: "telecom-communication", name: "Telecom & Communication", code: "SUP",
    blurb: "Helpers that answer callers and customers day and night.",
    caps: ["Answers common questions", "Creates support requests", "Shares request status", "Hands over to a person when needed"],
    chat: [["My product is not working", "I'd ask two quick questions, try the usual fixes and raise a request if needed."], ["What is the status of my request?", "I'd look up your request and share the latest update."]],
    agents: [
      ["helphalo", "HelpHalo", "Always-on answers for your customers.", "pro", "EN HI ES", "fs"],
      ["tickettom", "TicketTom", "Keeps every support request moving.", "starter", "EN HI"],
      ["careline", "CareLine", "Kind first response when things go wrong.", "starter", "EN HI BN"],
    ],
  },
  {
    slug: "project-task-management", name: "Project & Task Management", code: "PRD",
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
    slug: "it-software-development", name: "IT & Software Development", code: "DEV",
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
    slug: "business-intelligence-analytics", name: "Business Intelligence & Analytics", code: "DAT",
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
    slug: "domestic-help-household", name: "Domestic Help & Household Services", code: "PA",
    blurb: "Everyday helpers for homes, errands and reminders.",
    caps: ["Sets reminders", "Keeps notes and lists", "Plans your day", "Drafts messages"],
    chat: [["Remind me to call mum at 6", "I'd set a reminder for 6 pm today and nudge you on time."], ["Make a shopping list", "I'd start a list and add items as you say them."]],
    agents: [
      ["daymate", "DayMate", "Reminders and a simple plan for your day.", "free", "EN HI", "tn"],
      ["notenook", "NoteNook", "Notes and lists you can find again.", "free", "EN HI"],
      ["errandelf", "ErrandElf", "Courteous helper for everyday errands.", "starter", "EN HI FR"],
    ],
  },
  {
    slug: "business-erp", name: "Business & ERP", code: "ERP",
    blurb: "Helpers that keep the whole business in one place.",
    caps: ["Shows today's orders, stock and money in one view", "Connects sales, purchase and accounts", "Answers \"where is it?\" questions for staff", "Reminds teams about pending approvals"],
    chat: [["What needs my approval today?", "I'd list today's pending approvals with who asked and how urgent each one is."], ["How is the business doing this week?", "I'd sum up sales, purchases and stock in a few simple lines."]],
    agents: [
      ["bizbridge", "BizBridge", "Joins sales, stock and accounts into one simple view.", "pro", "EN HI", "fo"],
      ["orgorbit", "OrgOrbit", "Keeps teams, roles and approvals in order.", "starter", "EN HI MR", "n"],
      ["flowfolio", "FlowFolio", "Tidy records for every department.", "premium", "EN HI", "u"],
    ],
  },
  {
    slug: "insurance-management", name: "Insurance Management", code: "INS",
    blurb: "Helpers for insurance agents and offices.",
    caps: ["Explains policies in simple words", "Reminds customers before renewal dates", "Collects claim details step by step", "Keeps customer policy lists tidy"],
    chat: [["When is my policy due?", "I'd check the renewal date and tell you how many days are left and the amount."], ["How do I make a claim?", "I'd walk you through the claim steps and list the papers you need."]],
    agents: [
      ["coverkite", "CoverKite", "Explains cover and plans in plain words.", "starter", "EN HI", "nd"],
      ["shieldsure", "ShieldSure", "Renewal reminders so no policy lapses.", "pro", "EN HI GU", "o"],
      ["policypal", "PolicyPal", "Collects claim details step by step.", "pro", "EN HI", "u"],
    ],
  },
  {
    slug: "cybersecurity-it", name: "Cybersecurity & IT Management", code: "CYB",
    blurb: "Helpers that keep computers and accounts safe.",
    caps: ["Reminds staff about password safety", "Lists devices that need updates", "Explains security warnings simply", "Logs IT requests from the team"],
    chat: [["Is this email safe to open?", "I'd point out the warning signs to look for and tell you who in your team to ask."], ["Which computers need updates?", "I'd list the devices with pending updates, most urgent first."]],
    agents: [
      ["lockleaf", "LockLeaf", "Friendly password and login safety helper.", "starter", "EN HI", "n"],
      ["guardgrid", "GuardGrid", "Watches devices and flags what needs attention.", "premium", "EN", "t"],
      ["radarray", "RadarRay", "Explains security alerts in simple words.", "pro", "EN HI", "u"],
    ],
  },
  {
    slug: "pharmacy-medical-store", name: "Pharmacy & Medical Store", code: "PHA",
    blurb: "Counter helpers for chemists and medical stores.",
    caps: ["Checks if a medicine is in stock", "Warns before medicines expire", "Makes bills quickly", "Reminds customers about refills"],
    chat: [["Do you have this medicine?", "I'd check your stock and tell the customer if it is available and the price."], ["What expires this month?", "I'd list the medicines that expire soon so you can clear them first."]],
    agents: [
      ["pillpilot", "PillPilot", "Stock and expiry helper for medical stores.", "pro", "EN HI", "so"],
      ["rxrobin", "RxRobin", "Refill reminders for regular customers.", "starter", "EN HI TA", "d"],
      ["dosedesk", "DoseDesk", "Quick counter billing for chemists.", "starter", "EN HI", "n"],
    ],
  },
  {
    slug: "dental-medical-specialist", name: "Dental & Medical Specialist", code: "DEN",
    blurb: "Front-desk helpers for dentists and specialist clinics.",
    caps: ["Books and reminds about appointments", "Shares treatment care tips", "Answers fee and timing questions", "Follows up after a visit"],
    chat: [["Book a dental check-up", "I'd show the free slots, confirm the one you pick and send a reminder."], ["What should I do after a filling?", "I'd share your clinic's simple after-care steps."]],
    agents: [
      ["brushbee", "BrushBee", "Appointment helper for dental clinics.", "starter", "EN HI", "td"],
      ["toothtally", "ToothTally", "Treatment plans and visit follow-ups.", "pro", "EN HI"],
      ["specspot", "SpecSpot", "Front desk for specialist doctors.", "pro", "EN HI BN", "u"],
    ],
  },
  {
    slug: "veterinary-animal-care", name: "Veterinary & Animal Care", code: "VET",
    blurb: "Helpers for vets, pet clinics and animal shelters.",
    caps: ["Books pet visits", "Reminds about vaccines", "Answers simple pet care questions", "Keeps each pet's record"],
    chat: [["When is my dog's next vaccine?", "I'd check the pet's record and tell you the due date."], ["Book a visit for my cat", "I'd offer the open slots and confirm one with the clinic."]],
    agents: [
      ["pawpilot", "PawPilot", "Books visits and keeps pet records.", "starter", "EN HI", "tn"],
      ["whiskerwise", "WhiskerWise", "Gentle answers to pet care questions.", "free", "EN HI", "d"],
      ["vetvista", "VetVista", "Vaccine and follow-up reminders for vets.", "pro", "EN HI", "o"],
    ],
  },
  {
    slug: "event-wedding-management", name: "Event & Wedding Management", code: "EVT",
    blurb: "Planners for weddings, parties and events.",
    caps: ["Builds a simple event checklist", "Tracks guest replies", "Shares vendor and venue details", "Sends reminders before the big day"],
    chat: [["How many guests have replied?", "I'd count the yes, no and waiting replies and list who to remind."], ["What is left to book?", "I'd show the checklist items still open, in order of date."]],
    agents: [
      ["partypip", "PartyPip", "Checklists and reminders for any party.", "free", "EN HI", "nd"],
      ["vowvista", "VowVista", "Wedding planner that tracks every detail.", "premium", "EN HI GU", "f"],
      ["invitely", "Invitely", "Sends invites and counts guest replies.", "starter", "EN HI", "u"],
    ],
  },
  {
    slug: "government-public-administration", name: "Government & Public Administration", code: "GOV",
    blurb: "Helpers for public offices and citizen services.",
    caps: ["Explains which form is needed", "Shares office timings and steps", "Gives queue and status updates", "Collects citizen requests clearly"],
    chat: [["Which form do I need?", "I'd ask what the work is and tell you the right form and the papers to bring."], ["What is the status of my request?", "I'd look up your request number and tell you the current step."]],
    agents: [
      ["stampsage", "StampSage", "Guides citizens through forms and steps.", "pro", "EN HI", "o"],
      ["civiccue", "CivicCue", "Queue and status updates for public offices.", "starter", "EN HI MR"],
      ["formfinch", "FormFinch", "Helps fill forms without mistakes.", "starter", "EN HI TA TE", "u"],
    ],
  },
  {
    slug: "ngo-non-profit", name: "NGO & Non-Profit", code: "NGO",
    blurb: "Helpers for charities, trusts and volunteers.",
    caps: ["Thanks donors and shares receipts", "Keeps volunteer lists", "Explains your cause simply", "Reminds about drives and events"],
    chat: [["How can I help?", "I'd share the ways to donate or volunteer and the next event date."], ["Send me my donation receipt", "I'd find your donation and send the receipt."]],
    agents: [
      ["givegrove", "GiveGrove", "Thanks donors and shares receipts.", "free", "EN HI", "d"],
      ["sproutshare", "SproutShare", "Tells your cause in simple, warm words.", "starter", "EN HI BN", "n"],
      ["helphamper", "HelpHamper", "Organises volunteers and drives.", "starter", "EN HI"],
    ],
  },
  {
    slug: "energy-utilities", name: "Energy & Utilities", code: "ENR",
    blurb: "Helpers for power, solar and utility providers.",
    caps: ["Answers bill questions", "Records meter readings", "Logs outage complaints", "Shares solar and saving tips"],
    chat: [["Why is my bill high?", "I'd compare this month's units with last month and explain the change simply."], ["Report a power cut", "I'd record your area and time and pass it to the service team."]],
    agents: [
      ["voltvale", "VoltVale", "Bill and outage helper for power providers.", "pro", "EN HI", "o"],
      ["sunspark", "SunSpark", "Solar enquiry and saving guide.", "starter", "EN HI GU", "t"],
      ["metermate", "MeterMate", "Collects and checks meter readings.", "starter", "EN HI", "u"],
    ],
  },
  {
    slug: "fleet-vehicle-management", name: "Fleet & Vehicle Management", code: "FLT",
    blurb: "Helpers for vehicle owners and fleet managers.",
    caps: ["Tracks where each vehicle is assigned", "Reminds about service and papers", "Records fuel fill-ups", "Shares the day's trip list"],
    chat: [["Which vehicles need service?", "I'd list vehicles due for service or paper renewal this month."], ["How much fuel did we use?", "I'd add up this week's fuel entries per vehicle."]],
    agents: [
      ["vanvista", "VanVista", "Knows which vehicle is on which job.", "pro", "EN HI", "s"],
      ["fuelfinch", "FuelFinch", "Simple fuel and mileage record.", "starter", "EN HI", "d"],
      ["routerudder", "RouteRudder", "Daily trip lists for drivers.", "starter", "EN HI TA", "n"],
    ],
  },
  {
    slug: "daycare-childcare", name: "Daycare & Childcare", code: "DAY",
    blurb: "Gentle helpers for daycares and playschools.",
    caps: ["Shares daily updates with parents", "Answers admission questions", "Tracks attendance", "Reminds about fees and events"],
    chat: [["How was my child's day?", "I'd share today's meals, nap and activities noted by the teacher."], ["Do you have a seat for a 3-year-old?", "I'd check the open seats and share timings and fees."]],
    agents: [
      ["cuddlecub", "CuddleCub", "Daily updates for parents, kindly written.", "starter", "EN HI", "tn"],
      ["blockbuddy", "BlockBuddy", "Attendance and activity planner.", "free", "EN HI", "d"],
      ["tinytend", "TinyTend", "Admissions and fee reminders for daycares.", "pro", "EN HI MR", "u"],
    ],
  },
  {
    slug: "security-facility-management", name: "Security & Facility Management", code: "FAC",
    blurb: "Helpers for guards, buildings and cleaning teams.",
    caps: ["Keeps a visitor log", "Plans guard and cleaning duty lists", "Records complaints from residents", "Reminds about equipment checks"],
    chat: [["Who is on night duty?", "I'd show tonight's guard list with posts and timings."], ["Log a visitor", "I'd note the visitor's name, time and who they are meeting."]],
    agents: [
      ["watchward", "WatchWard", "Visitor log and guard duty planner.", "pro", "EN HI", "o"],
      ["camcue", "CamCue", "Keeps camera and equipment checks on time.", "starter", "EN HI"],
      ["tidytorch", "TidyTorch", "Cleaning rounds and complaint tracker.", "starter", "EN HI TE", "d"],
    ],
  },
  {
    slug: "religious-worship-management", name: "Religious & Worship Management", code: "REL",
    blurb: "Respectful helpers for temples, mosques, churches and gurdwaras.",
    caps: ["Shares prayer and event timings", "Takes booking requests for ceremonies", "Records donations with receipts", "Sends festival reminders"],
    chat: [["What are today's timings?", "I'd share today's prayer and visiting timings."], ["Book a ceremony", "I'd note the date you want and pass the request to the office."]],
    agents: [
      ["diyadesk", "DiyaDesk", "Timings and ceremony requests, politely handled.", "free", "EN HI", "nd"],
      ["belltrust", "BellTrust", "Donation records and receipts.", "starter", "EN HI GU"],
      ["sevasaathi", "SevaSaathi", "Volunteer and festival planner.", "starter", "EN HI MR TA", "u"],
    ],
  },
  {
    slug: "funeral-bereavement-services", name: "Funeral, Mortuary & Bereavement Services", code: "FNL",
    blurb: "Calm, caring helpers for families in a hard time.",
    caps: ["Explains the steps gently", "Shares the list of papers needed", "Notes the family's wishes", "Arranges call-backs from your staff"],
    chat: [["What do we need to do first?", "I'd gently explain the first steps and offer a call from your staff."], ["Which papers are needed?", "I'd share the short list of papers so the family is not rushed."]],
    agents: [
      ["lilycare", "LilyCare", "Gentle guide through each step.", "starter", "EN HI"],
      ["candlecalm", "CandleCalm", "Kind answers at any hour.", "free", "EN HI BN"],
      ["wreathwell", "WreathWell", "Keeps arrangements and wishes in order.", "pro", "EN HI", "u"],
    ],
  },
  {
    slug: "water-ice-swimming", name: "Water, Ice & Swimming Services", code: "WTR",
    blurb: "Helpers for water suppliers, ice sellers and pools.",
    caps: ["Takes water jar and ice orders", "Plans delivery rounds", "Shares pool timings and fees", "Reminds about refills and memberships"],
    chat: [["Send two water jars tomorrow", "I'd note the order, confirm the time and add it to tomorrow's round."], ["What are the pool timings?", "I'd share today's batches, fees and free slots."]],
    agents: [
      ["jarjet", "JarJet", "Water jar orders and delivery rounds.", "starter", "EN HI", "sd"],
      ["icenest", "IceNest", "Ice orders for shops and events.", "starter", "EN HI"],
      ["poolpal", "PoolPal", "Pool batches, fees and membership reminders.", "pro", "EN HI", "n"],
    ],
  },
  {
    slug: "rental-equipment-leasing", name: "Rental & Equipment Leasing", code: "RNT",
    blurb: "Helpers for rental shops and equipment hire.",
    caps: ["Shows what is free to rent", "Books dates and takes deposits notes", "Reminds about return dates", "Tracks repairs"],
    chat: [["Is the drill free on Friday?", "I'd check the booking calendar and hold it for you if it is free."], ["What is due back today?", "I'd list today's returns with the customer names."]],
    agents: [
      ["rentrack", "RentRack", "Knows what is rented and what is free.", "pro", "EN HI", "o"],
      ["toolturn", "ToolTurn", "Tool hire bookings and return reminders.", "starter", "EN HI", "d"],
      ["keykeep", "KeyKeep", "Simple date calendar for anything you rent out.", "free", "EN HI GU", "n"],
    ],
  },
  {
    slug: "community-public-welfare", name: "Community & Public Welfare Services", code: "CMW",
    blurb: "Helpers for community centres, camps and welfare groups.",
    caps: ["Shares camp and scheme details", "Registers people for help", "Posts community notices", "Guides people to the right desk"],
    chat: [["When is the next health camp?", "I'd share the date, place and what to bring."], ["How do I register for help?", "I'd ask a few simple questions and note your request for the team."]],
    agents: [
      ["aidanchor", "AidAnchor", "Registers people for camps and help.", "free", "EN HI", "d"],
      ["noticenest", "NoticeNest", "Community notices everyone can understand.", "free", "EN HI MR BN"],
      ["warmward", "WarmWard", "Tracks relief items and who received them.", "starter", "EN HI", "u"],
    ],
  },
  {
    slug: "street-vendor-mobile-commerce", name: "Street Vendor & Mobile Commerce", code: "STV",
    blurb: "Pocket helpers for carts, stalls and mobile shops.",
    caps: ["Adds up the day's sales", "Takes orders on the phone", "Shares today's menu and prices", "Notes payments received"],
    chat: [["How much did I earn today?", "I'd add up today's sales and tell you cash and online totals."], ["Share today's menu", "I'd make a short message with today's items and prices to send to customers."]],
    agents: [
      ["cartchai", "CartChai", "Daily sales helper for carts and stalls.", "free", "EN HI", "tnd"],
      ["fruitfair", "FruitFair", "Today's prices and orders for fruit and veg sellers.", "free", "EN HI TA"],
      ["qrquick", "QRQuick", "Notes every phone payment as it comes.", "starter", "EN HI", "o"],
    ],
  },
];

/** The 48 master categories, in the order the marketplace lists them. */
const ORDER = "business-erp finance-accounting crm-sales e-commerce-retail healthcare-hospital education-e-learning hr-payroll real-estate-property manufacturing-industrial logistics-transportation marketing-advertising banking-fintech restaurant-food hotel-hospitality construction-engineering travel-tourism legal-law-firm insurance-management wholesale-distribution project-task-management it-software-development cybersecurity-it business-intelligence-analytics agriculture-farming automotive-automobile telecom-communication media-entertainment freelancer-professional beauty-salon-spa fitness-sports pharmacy-medical-store dental-medical-specialist veterinary-animal-care event-wedding-management government-public-administration ngo-non-profit energy-utilities fleet-vehicle-management daycare-childcare security-facility-management religious-worship-management domestic-help-household creator-economy funeral-bereavement-services water-ice-swimming rental-equipment-leasing community-public-welfare street-vendor-mobile-commerce".split(" ");
seeds.sort((a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug));

/** Extra homepage flags for earlier agents: o = on demand, d = best deal. */
const EXTRA: Record<string, string> = {
  stayhost: "o", meddesk: "o", billease: "o", propkey: "o", nova: "o", rankpilot: "o", chefcue: "o", helphalo: "o", ledgerlux: "o", hirehive: "o", codecub: "o",
  milo: "d", shopspark: "d", cratecount: "d", coincraft: "d", menumint: "d", cropcare: "d", salonsage: "d", yogayuki: "d", tasktide: "d", daymate: "d", roomrover: "d", leadloop: "d",
};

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
  /** Not released yet: shown as "Coming soon". */
  upcoming: boolean;
  onDemand: boolean;
  bestDeal: boolean;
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
  [
    ...s.agents,
    ...groundSeeds
      .filter((g) => g[2] === s.slug)
      .map(([id, name, , intro, plan, langs]): AgentSeed => [id, name, intro, plan, langs]),
  ].map(([id, name, intro, plan, langs, flags], i) => {
    const has = (f: Flag) => ((flags ?? "") + (EXTRA[id] ?? "")).includes(f);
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
      upcoming: has("u"),
      onDemand: has("o") && !has("u"),
      bestDeal: has("d") && !has("u"),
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
  { title: "Education", line: "Helpers for schools, coaching and students.", agentId: "edumate", categorySlug: "education-e-learning" },
  { title: "Hotel", line: "A friendly front desk that never sleeps.", agentId: "stayhost", categorySlug: "hotel-hospitality" },
  { title: "Healthcare", line: "Calm appointment help for clinics.", agentId: "meddesk", categorySlug: "healthcare-hospital" },
  { title: "POS & Retail", line: "Faster billing for busy shops.", agentId: "billease", categorySlug: "e-commerce-retail" },
  { title: "Real Estate", line: "Answer buyers and book site visits.", agentId: "propkey", categorySlug: "real-estate-property" },
  { title: "Inventory", line: "Always know what is on the shelf.", agentId: "stocknest", categorySlug: "wholesale-distribution" },
  { title: "Sales", line: "Never miss a follow-up again.", agentId: "nova", categorySlug: "crm-sales" },
  { title: "Marketing", line: "Campaign ideas that bring people in.", agentId: "brandbeam", categorySlug: "marketing-advertising" },
  { title: "SEO", line: "Get found on Google, explained simply.", agentId: "rankpilot", query: "SEO" },
];

/** The 7 homepage sections, in the order the marketplace lists them. */
export const discoveryRows: { key: string; title: string; pick: (a: Agent) => boolean }[] = [
  { key: "upcoming", title: "Upcoming", pick: (a) => a.upcoming },
  { key: "on-demand", title: "On Demand", pick: (a) => a.onDemand },
  { key: "top", title: "Top Selling", pick: (a) => a.topSelling },
  { key: "trending", title: "Trending Now", pick: (a) => a.trending },
  { key: "featured", title: "Featured Software", pick: (a) => a.featured },
  { key: "new", title: "New Arrivals", pick: (a) => a.isNew },
  { key: "deals", title: "Best Deals", pick: (a) => a.bestDeal },
];
