import { NextResponse, type NextRequest } from "next/server";
import { deleteCurrentSession } from "@/auth/session";

export async function GET(request: NextRequest) {
  await deleteCurrentSession();

  return NextResponse.redirect(new URL("/login", request.url));
}
