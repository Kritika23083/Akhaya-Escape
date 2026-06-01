import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const result = await prisma.stay.updateMany({
    data: {
      approvalStatus: 'APPROVED'
    }
  });
  console.log(`Updated ${result.count} stays to APPROVED.`);
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
