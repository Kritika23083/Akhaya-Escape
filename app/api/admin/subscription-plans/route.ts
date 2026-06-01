import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireAdmin, requireHost } from "@/lib/permissions";
import { subscriptionPlanSchema } from "@/lib/validations/subscriptionPlan";
import { z } from "zod";

// GET all subscription plans (accessible by Hosts or Admins)
export async function GET() {
  try {
    await requireHost();
    const plans = await prisma.hostSubscriptionPlan.findMany({
      orderBy: { price: "asc" }
    });
    return NextResponse.json(plans);
  } catch (error) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }
}

// POST create subscription plan (Admin only)
export async function POST(req: Request) {
  try {
    await requireAdmin();
    const body = await req.json();
    const validatedData = subscriptionPlanSchema.parse(body);

    const plan = await prisma.hostSubscriptionPlan.create({
      data: {
        name: validatedData.name,
        price: validatedData.price,
        stayLimit: validatedData.stayLimit,
        commissionRate: validatedData.commissionRate,
        features: JSON.stringify(validatedData.features),
        isActive: validatedData.isActive,
      }
    });

    return NextResponse.json(plan, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: "Validation failed", errors: error.flatten().fieldErrors }, { status: 400 });
    }
    return NextResponse.json({ message: "Forbidden or error occurred" }, { status: 403 });
  }
}
