import { describe, expect, it } from "vitest";
import { leadSchema } from "@/lib/leads";

const validLead = {
  type: "store",
  contactName: "张先生",
  phone: "13800138000",
  city: "郑州",
  district: "金水区",
  businessName: "途派熊合作门店",
  resourceScale: "单个门店",
  experience: "经营维修门店3年",
  notes: "",
  consent: true,
  website: ""
};

describe("lead schema", () => {
  it("accepts a complete cooperation lead", () => {
    const result = leadSchema.safeParse(validLead);
    expect(result.success).toBe(true);
  });

  it("rejects invalid mobile numbers", () => {
    const result = leadSchema.safeParse({
      ...validLead,
      phone: "12345"
    });
    expect(result.success).toBe(false);
  });

  it("rejects a submission without consent", () => {
    const result = leadSchema.safeParse({
      ...validLead,
      consent: false
    });
    expect(result.success).toBe(false);
  });
});
