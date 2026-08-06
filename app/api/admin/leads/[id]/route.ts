import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  isSameOrigin,
  verifyAdminSessionToken,
} from "@/lib/admin-auth";
import { updateLead } from "@/lib/lead-store";
import { adminLeadUpdateSchema } from "@/lib/leads";

export const runtime = "nodejs";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: NextRequest, context: RouteContext) {
  if (!verifyAdminSessionToken(request.cookies.get(ADMIN_COOKIE_NAME)?.value)) {
    return NextResponse.json({ message: "请先登录。" }, { status: 401 });
  }

  if (!isSameOrigin(request)) {
    return NextResponse.json({ message: "请求来源无效。" }, { status: 403 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { message: "更新内容格式不正确。" },
      { status: 400 },
    );
  }

  const result = adminLeadUpdateSchema.safeParse(payload);
  if (!result.success) {
    return NextResponse.json(
      { message: result.error.issues[0]?.message || "请检查更新内容。" },
      { status: 400 },
    );
  }

  try {
    const { id } = await context.params;
    const record = await updateLead(id, result.data);
    if (!record) {
      return NextResponse.json(
        { message: "申请记录不存在。" },
        { status: 404 },
      );
    }
    return NextResponse.json({ record, message: "跟进信息已保存。" });
  } catch (error) {
    console.error("Failed to update lead", error);
    return NextResponse.json(
      { message: "保存失败，请稍后再试。" },
      { status: 503 },
    );
  }
}
