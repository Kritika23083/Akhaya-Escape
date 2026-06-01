import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json({ success: true });
  
  response.cookies.delete("auth_session");
  response.cookies.delete("admin_session"); // Clean up old one just in case
  
  return response;
}
