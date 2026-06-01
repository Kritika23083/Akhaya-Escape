import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireAdmin } from "@/lib/permissions";
import { subscriptionPlanSchema } from "@/lib/validations/subscriptionPlan";
import { z } from "zod";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
    const { id } = await params;
    const body = await req.json();
    
    // Partial validation or full validation:
    // For simplicity, we parse with partial or standard zod. Let's make the schema partial for patch:
    const validatedData = subscriptionPlanSchema.partial().parse(body);

    const dataToUpdate: any = {};
    if (validatedData.name !== undefined) dataToUpdate.name = validatedData.name;
    if (validatedData.price !== undefined) dataToUpdate.price = validatedData.price;
    if (validatedData.stayLimit !== undefined) dataToUpdate.stayLimit = validatedData.stayLimit;
    if (validatedData.commissionRate !== undefined) dataToUpdate.commissionRate = validatedData.commissionRate;
    if (validatedData.features !== undefined) dataToUpdate.features = JSON.stringify(validatedData.features);
    if (validatedData.isActive !== undefined) dataToUpdate.isActive = validatedData.isActive;

    const updated = await prisma.hostSubscriptionPlan.update({
      where: { id },
      data: dataToUpdate
    });

    return NextResponse.json(updated);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: "Validation failed", errors: error.flatten().fieldErrors }, { status: 400 });
    }
    return NextResponse.json({ message: "Forbidden or error occurred" }, { status: 403 });
  }
}
