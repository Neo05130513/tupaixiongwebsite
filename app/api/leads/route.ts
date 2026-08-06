import { NextRequest, NextResponse } from "next/server";
import { leadSchema, leadTypeLabels, type LeadInput } from "@/lib/leads";
import { saveLead } from "@/lib/lead-store";

export const runtime = "nodejs";

type RateLimitRecord = {
  count: number;
  resetAt: number;
};

const globalForRateLimit = globalThis as typeof globalThis & {
  tupaixiongLeadRateLimits?: Map<string, RateLimitRecord>;
};

const rateLimits =
  globalForRateLimit.tupaixiongLeadRateLimits ||
  new Map<string, RateLimitRecord>();
globalForRateLimit.tupaixiongLeadRateLimits = rateLimits;

function getClientIp(request: NextRequest) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

function checkRateLimit(ip: string) {
  const now = Date.now();
  const record = rateLimits.get(ip);

  if (!record || record.resetAt < now) {
    rateLimits.set(ip, { count: 1, resetAt: now + 10 * 60 * 1000 });
    return true;
  }

  if (record.count >= 5) {
    return false;
  }

  record.count += 1;
  return true;
}

function formatLeadText(lead: LeadInput, submittedAt: string) {
  return [
    "途派熊官网收到新的合作申请",
    "合作类型：" + leadTypeLabels[lead.type],
    "联系人：" + lead.contactName,
    "手机号：" + lead.phone,
    "所在地区：" + lead.city + (lead.district ? " " + lead.district : ""),
    "公司/门店：" + (lead.businessName || "未填写"),
    "资源规模：" + lead.resourceScale,
    "经验/资源：" + (lead.experience || "未填写"),
    "补充说明：" + (lead.notes || "未填写"),
    "提交时间：" + submittedAt,
  ].join("\n");
}

async function deliverToWebhook(lead: LeadInput, submittedAt: string) {
  const webhookUrl = process.env.LEAD_WEBHOOK_URL;
  if (!webhookUrl) {
    return false;
  }

  const format = process.env.LEAD_WEBHOOK_FORMAT || "generic";
  const text = formatLeadText(lead, submittedAt);
  const body =
    format === "wecom"
      ? { msgtype: "text", text: { content: text } }
      : { event: "new_lead", submittedAt, lead };

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(process.env.LEAD_WEBHOOK_SECRET
        ? { Authorization: "Bearer " + process.env.LEAD_WEBHOOK_SECRET }
        : {}),
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error("合作线索通知服务返回异常");
  }

  return true;
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { message: "提交过于频繁，请稍后再试。" },
      { status: 429 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { message: "提交内容格式不正确。" },
      { status: 400 },
    );
  }

  const result = leadSchema.safeParse(payload);
  if (!result.success) {
    return NextResponse.json(
      {
        message: result.error.issues[0]?.message || "请检查填写内容。",
        issues: result.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const lead = result.data;
  if (lead.website) {
    return NextResponse.json({
      message: "申请已提交，我们将在审核后与你联系。",
    });
  }

  const submittedAt = new Date().toISOString();

  try {
    await saveLead(lead, submittedAt, ip);

    try {
      await deliverToWebhook(lead, submittedAt);
    } catch (error) {
      console.error("Lead saved, but webhook delivery failed", error);
    }

    return NextResponse.json({
      message: "途派熊合作团队将在审核后与你联系。",
    });
  } catch (error) {
    console.error("Lead storage failed", error);
    return NextResponse.json(
      { message: "合作申请接收服务尚未配置，请稍后再试。" },
      { status: 503 },
    );
  }
}
