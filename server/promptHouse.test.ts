import { describe, it, expect } from "vitest";
import { allServices } from "../client/src/data/serviceCatalog";
import { leaders } from "../client/src/data/brand";
import { pricing, invoiceEnquiry } from "../client/src/data/pricing";
import { publicPaymentRecipients } from "../build-support/paymentRecipients";

describe("focused AI agent offer", () => {
  it("lists exactly the four proposed agents and prices", () => {
    expect(allServices.map(agent => agent.id)).toEqual([
      "support-agent",
      "sales-agent",
      "accounting-agent",
      "supply-chain-agent",
    ]);
    expect(pricing.map(item => item.price)).toEqual([
      "$49 / month",
      "$99 / month",
      "$79 / month",
      "$500–$800 / month",
    ]);
    expect(
      allServices.every(
        agent =>
          agent.priceStatus.toLowerCase().includes("proposed") &&
          agent.capabilities.length >= 4 &&
          agent.targetFit.length > 20
      )
    ).toBe(true);
  });

  it("keeps early-access enquiries draft-based and explicit", () => {
    const url = new URL(invoiceEnquiry("Supply Chain Management Agent"));
    expect(url.protocol).toBe("mailto:");
    expect(url.searchParams.get("subject")).toBe(
      "Supply Chain Management Agent"
    );
    expect(url.searchParams.get("body")).toContain("proposed price");
    expect(url.searchParams.get("body")).toContain("enabled features");
  });

  it("contains only the five current leadership roles", () => {
    expect(leaders).toEqual([
      { name: "Jannatul Nawim", role: "Chairman", initials: "JN" },
      { name: "S M Mohidul Islam", role: "MD & CEO", initials: "SM" },
      {
        name: "Md Asaduzzaman Khan",
        role: "Director and Company Secretary",
        initials: "AK",
      },
      { name: "Abdul Kader Khan", role: "Director", initials: "AK" },
      { name: "Umme Mazrin Nabiha", role: "Director", initials: "UN" },
    ]);
  });
});

describe("public payment configuration", () => {
  it("retains allowed recipients and excludes card numbers, local banks and extra keys", () => {
    const result = publicPaymentRecipients(
      JSON.stringify({
        mfs: [{ name: "bKash", numbers: ["TEST-WALLET"], pin: "DO-NOT-SHIP" }],
        cards: [{ number: "DO-NOT-SHIP" }],
        banks: [{ account: "DO-NOT-SHIP" }],
        usd: {
          holder: "Test",
          bank: "JP Morgan Chase NA",
          account: "TEST-ACCOUNT",
          routing: "TEST-ROUTING",
          address: "Test",
          password: "DO-NOT-SHIP",
        },
      })
    );
    expect(result).not.toContain("DO-NOT-SHIP");
    const parsed = JSON.parse(result);
    expect(parsed.mfs).toHaveLength(1);
    expect(parsed.usd.bank).toBe("JP Morgan Chase NA");
    expect(parsed.cards).toEqual([]);
    expect(parsed.banks).toEqual([]);
  });

  it("rejects other USD banks and malformed input", () => {
    expect(JSON.parse(publicPaymentRecipients("{bad"))).toEqual({});
    expect(
      JSON.parse(publicPaymentRecipients('{"usd":{"bank":"Other Bank"}}')).usd
    ).toBeNull();
    expect(JSON.parse(publicPaymentRecipients("null"))).toEqual({
      mfs: [],
      cards: [],
      banks: [],
      usd: null,
    });
  });
});
