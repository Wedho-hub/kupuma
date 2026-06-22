import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { updateEnquiryStatus } from "@/lib/enquiries";
import { ADMIN_COOKIE, getSessionValue } from "@/lib/auth";

const VALID_STATUSES = ["new", "contacted", "resolved"];

export async function PATCH(
  request: NextRequest,
  context: RouteContext<"/api/enquiries/[id]">
) {
  const cookieStore = await cookies();
  const session = cookieStore.get(ADMIN_COOKIE);

  if (!session || session.value !== getSessionValue()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const body = await request.json().catch(() => null);

  if (!body || !VALID_STATUSES.includes(body.status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  const updated = await updateEnquiryStatus(id, body.status);
  if (!updated) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ enquiry: updated });
}
