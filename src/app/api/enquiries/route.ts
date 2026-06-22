import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { addEnquiry, getEnquiries } from "@/lib/enquiries";
import { enquirySchema } from "@/lib/validation";
import { ADMIN_COOKIE, getSessionValue } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = enquirySchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid submission", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const enquiry = await addEnquiry(parsed.data);
  return NextResponse.json({ enquiry }, { status: 201 });
}

export async function GET() {
  const cookieStore = await cookies();
  const session = cookieStore.get(ADMIN_COOKIE);

  if (!session || session.value !== getSessionValue()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const enquiries = await getEnquiries();
  return NextResponse.json({ enquiries });
}
