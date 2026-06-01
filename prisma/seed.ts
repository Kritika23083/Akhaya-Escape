import prisma from '../lib/db'
import { stays } from '../data/stays'

async function main() {
  console.log('Start seeding stays...')

  for (const stay of stays) {
    const existingStay = await prisma.stay.findUnique({
      where: { slug: stay.slug }
    })

    if (!existingStay) {
      await prisma.stay.create({
        data: {
          slug: stay.slug,
          name: stay.name,
          location: stay.location,
          city: stay.city,
          state: stay.state,
          vibe: stay.vibe,
          vibeLine: stay.vibeLine,
          pricePerNight: stay.pricePerNight,
          rating: stay.rating,
          reviews: stay.reviews,
          isVerified: stay.isVerified,
          description: stay.description,
          propertyType: stay.propertyType,
          cancellationPolicy: stay.cancellationPolicy,
          
          images: JSON.stringify(stay.images),
          tags: JSON.stringify(stay.tags),
          moods: JSON.stringify(stay.moods),
          amenities: JSON.stringify(stay.amenities),
          bestFor: JSON.stringify(stay.bestFor),
          distanceHighlights: JSON.stringify(stay.distanceHighlights),
          houseRules: JSON.stringify(stay.houseRules),
          addOns: JSON.stringify(stay.addOns),
          vibeScore: JSON.stringify(stay.vibeScore),

          status: "ACTIVE"
        }
      })
      console.log(`Created stay: ${stay.name}`)
    } else {
      await prisma.stay.update({
        where: { slug: stay.slug },
        data: {
          name: stay.name,
          location: stay.location,
          city: stay.city,
          state: stay.state,
          vibe: stay.vibe,
          vibeLine: stay.vibeLine,
          pricePerNight: stay.pricePerNight,
          rating: stay.rating,
          reviews: stay.reviews,
          isVerified: stay.isVerified,
          description: stay.description,
          propertyType: stay.propertyType,
          cancellationPolicy: stay.cancellationPolicy,
          images: JSON.stringify(stay.images),
          tags: JSON.stringify(stay.tags),
          moods: JSON.stringify(stay.moods),
          amenities: JSON.stringify(stay.amenities),
          bestFor: JSON.stringify(stay.bestFor),
          distanceHighlights: JSON.stringify(stay.distanceHighlights),
          houseRules: JSON.stringify(stay.houseRules),
          addOns: JSON.stringify(stay.addOns),
          vibeScore: JSON.stringify(stay.vibeScore),
        }
      })
      console.log(`Updated stay: ${stay.name}`)
    }
  }

  console.log('Start seeding host subscription plans...')
  const plans = [
    {
      name: "Basic",
      price: 0,
      stayLimit: 2,
      commissionRate: 0.15,
      features: JSON.stringify(["Basic Stay Listing", "Standard Email Support", "15% booking commission"]),
      isActive: true,
    },
    {
      name: "Curated Pro",
      price: 1500,
      stayLimit: 5,
      commissionRate: 0.12,
      features: JSON.stringify(["Prioritized Support", "Collection Placement Eligibility", "12% booking commission"]),
      isActive: true,
    },
    {
      name: "Signature Exclusive",
      price: 4900,
      stayLimit: 20,
      commissionRate: 0.08,
      features: JSON.stringify(["Dedicated Operations Manager", "Homepage Boost (1/mo)", "8% booking commission", "Concierge Partner Program access"]),
      isActive: true,
    }
  ]

  for (const plan of plans) {
    const existingPlan = await prisma.hostSubscriptionPlan.findFirst({
      where: { name: plan.name }
    })
    if (!existingPlan) {
      await prisma.hostSubscriptionPlan.create({
        data: plan
      })
      console.log(`Created subscription plan: ${plan.name}`)
    } else {
      await prisma.hostSubscriptionPlan.update({
        where: { id: existingPlan.id },
        data: plan
      })
      console.log(`Updated subscription plan: ${plan.name}`)
    }
  }

  console.log('Seeding finished.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
