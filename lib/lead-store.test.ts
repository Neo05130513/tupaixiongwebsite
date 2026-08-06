import { describe, expect, it } from "vitest";
import { parseLeadLog } from "@/lib/lead-store";

const lead = {
  type: "store",
  contactName: "张先生",
  phone: "13800138000",
  city: "郑州",
  district: "金水区",
  businessName: "合作门店",
  resourceScale: "单个门店",
  experience: "维修门店3年",
  notes: "希望了解合作方式",
  consent: true,
  website: "",
};

describe("lead event log", () => {
  it("reads legacy records and assigns a stable id", () => {
    const line = JSON.stringify({
      submittedAt: "2026-07-29T10:00:00.000Z",
      ip: "127.0.0.1",
      lead,
    });
    const first = parseLeadLog(line);
    const second = parseLeadLog(line);

    expect(first).toHaveLength(1);
    expect(first[0].id).toBe(second[0].id);
    expect(first[0].status).toBe("new");
  });

  it("applies status and note update events", () => {
    const created = JSON.stringify({
      schemaVersion: 2,
      event: "lead.created",
      id: "TPX-TEST",
      submittedAt: "2026-07-29T10:00:00.000Z",
      updatedAt: "2026-07-29T10:00:00.000Z",
      ip: "127.0.0.1",
      status: "new",
      adminNote: "",
      lead,
    });
    const updated = JSON.stringify({
      schemaVersion: 2,
      event: "lead.updated",
      id: "TPX-TEST",
      updatedAt: "2026-07-30T10:00:00.000Z",
      status: "qualified",
      adminNote: "已沟通，继续推进",
    });

    const [record] = parseLeadLog(created + "\n" + updated);
    expect(record.status).toBe("qualified");
    expect(record.adminNote).toBe("已沟通，继续推进");
  });
});
