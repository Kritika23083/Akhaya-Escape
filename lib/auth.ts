import { SignJWT, jwtVerify, JWTPayload } from "jose";
import { cookies } from "next/headers";
import { NextRequest } from "next/server";

const getSecretKey = () => {
  const secret = process.env.AUTH_SECRET || process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("AUTH_SECRET environment variable is not set");
  }
  return new TextEncoder().encode(secret);
};

export interface AuthSession extends JWTPayload {
  id: string;
  email: string;
  name: string;
  role: string;
}

export async function signToken(payload: any) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(getSecretKey());
}

export async function verifyToken(token: string): Promise<AuthSession | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    return payload as AuthSession;
  } catch (error) {
    return null;
  }
}

export async function getSession(): Promise<AuthSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_session")?.value || cookieStore.get("admin_session")?.value;
  if (!token) return null;
  return await verifyToken(token);
}

export async function checkAuth(req: NextRequest): Promise<AuthSession | null> {
  const token = req.cookies.get("auth_session")?.value || req.cookies.get("admin_session")?.value;
  if (!token) return null;
  return await verifyToken(token);
}
