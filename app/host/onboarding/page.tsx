import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import prisma from "@/lib/db";
import { ClientOnboarding } from "./ClientOnboarding";

export default async function HostOnboardingPage() {
  const session = await getSession();
  
  if (!session || session.role !== "HOST") {
    redirect("/login");
  }

  const existingProfile = await prisma.hostProfile.findUnique({
    where: { userId: session.id }
  });

  if (existingProfile) {
    redirect("/host");
  }

  // Pass default data from User record if helpful
  const user = await prisma.user.findUnique({
    where: { id: session.id }
  });

  return <ClientOnboarding user={user} />;
}
