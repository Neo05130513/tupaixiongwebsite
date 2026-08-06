import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE_NAME, verifyAdminSessionToken } from "@/lib/admin-auth";
import { listLeads } from "@/lib/lead-store";
import { leadStatusValues, leadTypeValues, type LeadStatus } from "@/lib/leads";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  if (!verifyAdminSessionToken(request.cookies.get(ADMIN_COOKIE_NAME)?.value)) {
    return NextResponse.json({ message: "请先登录。" }, { status: 401 });
  }

  try {
    const allRecords = await listLeads();
    const params = request.nextUrl.searchParams;
    const query = params.get("q")?.trim().toLowerCase() || "";
    const requestedType = params.get("type");
    const requestedStatus = params.get("status");
    const type = leadTypeValues.includes(
      requestedType as (typeof leadTypeValues)[number],
    )
      ? requestedType
      : null;
    const status = leadStatusValues.includes(requestedStatus as LeadStatus)
      ? requestedStatus
      : null;

    const records = allRecords.filter((record) => {
      if (type && record.lead.type !== type) return false;
      if (status && record.status !== status) return false;
      if (!query) return true;

      return [
        record.id,
        record.lead.contactName,
        record.lead.phone,
        record.lead.city,
        record.lead.district,
        record.lead.businessName,
        record.lead.resourceScale,
        record.lead.experience,
        record.lead.notes,
        record.adminNote,
      ].some((value) => value.toLowerCase().includes(query));
    });

    const statusCounts = Object.fromEntries(
      leadStatusValues.map((value) => [
        value,
        allRecords.filter((record) => record.status === value).length,
      ]),
    );

    return NextResponse.json({
      records,
      total: allRecords.length,
      matched: records.length,
      statusCounts,
    });
  } catch (error) {
    console.error("Failed to read leads", error);
    return NextResponse.json(
      { message: "合作申请存储尚未配置或暂时不可用。" },
      { status: 503 },
    );
  }
}
