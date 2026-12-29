import { describe, expect, it } from "vitest";

import { agents } from "@/data/catalog";
import { currencyForVisitor, formatPrice, priceFor } from "@/lib/pricing";
import { agentNameProblem, linkProblem } from "@/lib/rules";

describe("pricing", () => {
  it("shows rupees to visitors in India and dollars to everyone else", () => {
    expect(currencyForVisitor("Asia/Kolkata", "en-US")).toBe("INR");
    expect(currencyForVisitor("Europe/Paris", "hi-IN")).toBe("INR");
    expect(currencyForVisitor("America/New_York", "en-US")).toBe("USD");
    expect(currencyForVisitor(undefined, undefined)).toBe("USD");
  });

  it("offers a monthly and a yearly price in both currencies", () => {
    expect(priceFor("pro", "monthly", "INR")).toBe(999);
    expect(priceFor("pro", "yearly", "INR")).toBe(9990);
    expect(priceFor("pro", "monthly", "USD")).toBe(12);
    expect(formatPrice(priceFor("free", "yearly", "USD"), "USD")).toBe("Free");
    expect(formatPrice(1999, "INR")).toBe("₹1,999");
  });
});

describe("creator links", () => {
  it("accepts empty or full web addresses and rejects anything else", () => {
    expect(linkProblem("Website", "")).toBeNull();
    expect(linkProblem("Website", "https://example.com/shop")).toBeNull();
    expect(linkProblem("Social link", "instagram")).not.toBeNull();
    expect(linkProblem("Social link", "https://nodot")).not.toBeNull();
  });
});

describe("agent names", () => {
  it("never allows an agent called Aria", () => {
    expect(agentNameProblem("Aria")).not.toBeNull();
    expect(agentNameProblem(" ARIA ")).not.toBeNull();
    expect(agentNameProblem("AYRA")).not.toBeNull();
    expect(agentNameProblem("EduMate")).toBeNull();
    expect(agents.some((a) => /^ar?ia|^ayra/i.test(a.name))).toBe(false);
  });

  it("gives every sample agent a unique id, name and avatar", () => {
    expect(new Set(agents.map((a) => a.id)).size).toBe(agents.length);
    expect(new Set(agents.map((a) => a.name)).size).toBe(agents.length);
    expect(new Set(agents.map((a) => a.avatar)).size).toBe(agents.length);
    expect(agents.every((a) => a.avatar.length > 0)).toBe(true);
  });
});
