import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { getSession } from "@/lib/auth";
import { requireAdmin, canEditStay } from "@/lib/permissions";
import { qualityChecklistSchema } from "@/lib/validations/quality";
import { calculateStayQualityScore } from "@/lib/qualityScore";
import { z } from "zod";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { id: stayId } = await params;

    const stay = await prisma.stay.findUnique({
      where: { id: stayId },
      include: { qualityChecklist: true }
    });

    if (!stay) {
      return NextResponse.json({ message: "Stay not found" }, { status: 404 });
    }

    // Verify authorized: Admin or Host owner
    if (session.role !== "ADMIN" && stay.hostId !== session.id) {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    return NextResponse.json({
      stayName: stay.name,
      qualityScore: stay.qualityScore,
      qualityChecklist: stay.qualityChecklist || {
        hasWifi: false,
        hasPowerBackup: false,
        hasCleanLinen: false,
        hasFirstAid: false,
        isNoiseFree: false,
        hasSecureLock: false,
      }
    });
  } catch (error) {
    return NextResponse.json({ message: "Error occurred" }, { status: 500 });
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await requireAdmin();
    const { id: stayId } = await params;
    const body = await req.json();
    const validatedData = qualityChecklistSchema.parse(body);

    const stay = await prisma.stay.findUnique({
      where: { id: stayId }
    });

    if (!stay) {
      return NextResponse.json({ message: "Stay not found" }, { status: 404 });
    }

    // Upsert the QualityChecklist
    await prisma.qualityChecklist.upsert({
      where: { stayId },
      update: {
        hasWifi: validatedData.hasWifi,
        hasPowerBackup: validatedData.hasPowerBackup,
        hasCleanLinen: validatedData.hasCleanLinen,
        hasFirstAid: validatedData.hasFirstAid,
        isNoiseFree: validatedData.isNoiseFree,
        hasSecureLock: validatedData.hasSecureLock,
        updatedById: session.id,
      },
      create: {
        stayId,
        hasWifi: validatedData.hasWifi,
        hasPowerBackup: validatedData.hasPowerBackup,
        hasCleanLinen: validatedData.hasCleanLinen,
        hasFirstAid: validatedData.hasFirstAid,
        isNoiseFree: validatedData.isNoiseFree,
        hasSecureLock: validatedData.hasSecureLock,
        updatedById: session.id,
      }
    });

    // Recalculate stay quality score
    const scoreResult = await calculateStayQualityScore(stayId);

    return NextResponse.json({
      success: true,
      qualityScore: scoreResult.score,
      qualityTier: scoreResult.tier,
      checklist: validatedData
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: "Validation failed", errors: error.flatten().fieldErrors }, { status: 400 });
    }
    console.error("PATCH Stay Quality Checklist Error:", error);
    return NextResponse.json({ message: "Forbidden or error occurred" }, { status: 403 });
  }
}
