import { describe, expect, it } from "vitest";

import { agents, agentsIn, categories, discoveryRows, heroPods, getCategory } from "@/data/catalog";
import { groundSeeds } from "@/data/ground-agents";

const MASTER = [
  "Business & ERP", "Finance & Accounting", "CRM & Sales", "E-Commerce & Retail", "Healthcare & Hospital",
  "Education & E-Learning", "HR & Payroll", "Real Estate & Property", "Manufacturing & Industrial",
  "Logistics & Transportation", "Marketing & Advertising", "Banking & FinTech", "Restaurant & Food Business",
  "Hotel & Hospitality", "Construction & Engineering", "Travel & Tourism", "Legal & Law Firm", "Insurance Management",
  "Wholesale & Distribution", "Project & Task Management", "IT & Software Development", "Cybersecurity & IT Management",
  "Business Intelligence & Analytics", "Agriculture & Farming", "Automotive & Automobile", "Telecom & Communication",
  "Media & Entertainment", "Freelancer & Professional Services", "Beauty, Salon & Spa", "Fitness & Sports",
  "Pharmacy & Medical Store", "Dental & Medical Specialist", "Veterinary & Animal Care", "Event & Wedding Management",
  "Government & Public Administration", "NGO & Non-Profit", "Energy & Utilities", "Fleet & Vehicle Management",
  "Daycare & Childcare", "Security & Facility Management", "Religious & Worship Management",
  "Domestic Help & Household Services", "Creator Economy & Digital Professionals",
  "Funeral, Mortuary & Bereavement Services", "Water, Ice & Swimming Services", "Rental & Equipment Leasing",
  "Community & Public Welfare Services", "Street Vendor & Mobile Commerce",
];

describe("marketplace catalog", () => {
  it("lists the 48 master categories in order", () => {
    expect(categories.map((c) => c.name)).toEqual(MASTER);
    expect(new Set(categories.map((c) => c.slug)).size).toBe(48);
  });

  it("gives every category at least three agents", () => {
    for (const c of categories) expect(agentsIn(c.slug).length, c.name).toBeGreaterThanOrEqual(3);
  });

  it("shows the 7 homepage sections in order, none empty", () => {
    expect(discoveryRows.map((r) => r.title)).toEqual([
      "Upcoming", "On Demand", "Top Selling", "Trending Now", "Featured Software", "New Arrivals", "Best Deals",
    ]);
    for (const r of discoveryRows) expect(agents.filter(r.pick).length, r.title).toBeGreaterThan(0);
  });

  it("never lists an upcoming agent as on demand or a best deal", () => {
    expect(agents.some((a) => a.upcoming && (a.onDemand || a.bestDeal))).toBe(false);
  });

  it("points every banner slide at a real category", () => {
    for (const p of heroPods) if (p.categorySlug) expect(getCategory(p.categorySlug), p.title).toBeDefined();
  });

  it("lists every small-business agent once, in a real category", () => {
    for (const [id, , slug] of groundSeeds) {
      expect(getCategory(slug), id).toBeDefined();
      expect(agents.filter((a) => a.id === id).length, id).toBe(1);
    }
  });

  it("has no double agent: every id, name and agent ID is unique", () => {
    expect(new Set(agents.map((a) => a.id)).size).toBe(agents.length);
    expect(new Set(agents.map((a) => a.name.toLowerCase())).size).toBe(agents.length);
    expect(new Set(agents.map((a) => a.agentId)).size).toBe(agents.length);
  });

  it("gives every agent its own picture", () => {
    const missing = agents.filter((a) => !a.avatar).map((a) => a.id);
    expect(missing).toEqual([]);
    expect(new Set(agents.map((a) => a.avatar)).size).toBe(agents.length);
  });
});
