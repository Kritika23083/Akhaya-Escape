import prisma from "@/lib/db";
import { ClientBookingRequest } from "./ClientBookingRequest";

export default async function BookingRequestPage({ searchParams }: { searchParams: Promise<{ destination?: string }> }) {
  const resolvedParams = await searchParams;
  
  const dbStays = await prisma.stay.findMany({
    where: { status: "ACTIVE" },
    select: { slug: true, name: true, location: true },
    orderBy: { name: "asc" }
  });

  const formattedStays = dbStays.map((stay) => ({
    value: stay.slug,
    label: `${stay.name} (${stay.location})`
  }));

  return <ClientBookingRequest stays={formattedStays} defaultDestination={resolvedParams.destination} />;
}
