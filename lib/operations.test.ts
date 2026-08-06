import { describe, expect, it } from "vitest";
import {
  createOperationEvents,
  operationCities,
  operationMetrics
} from "@/lib/operations";

describe("operations data", () => {
  it("creates a large non-repeating event pool", () => {
    const events = createOperationEvents(1200);
    const ids = new Set(events.map((event) => event.id));

    expect(events).toHaveLength(1200);
    expect(ids.size).toBe(1200);
    expect(new Set(events.map((event) => event.city)).size).toBeGreaterThan(15);
    expect(new Set(events.map((event) => event.type)).size).toBe(7);
  });

  it("keeps Zhengzhou as the unique national hub", () => {
    const hubs = operationCities.filter(
      (city) => "hub" in city && city.hub === true
    );

    expect(hubs).toHaveLength(1);
    expect(hubs[0].name).toBe("郑州");
  });

  it("does not include excluded hero metrics", () => {
    const labels = operationMetrics.map((metric) => metric.label);

    expect(labels).not.toContain("当前在租");
    expect(labels).not.toContain("日均订单");
    expect(labels).toEqual([
      "今日订单",
      "完成核销",
      "完成交付",
      "今日归还",
      "维修完工",
      "新车上线",
      "完成调拨"
    ]);
  });
});
