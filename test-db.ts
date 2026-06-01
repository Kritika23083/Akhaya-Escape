// @ts-nocheck
import { PrismaClient } from '@prisma/client'
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3'
import Database from 'better-sqlite3'

async function main() {
  const sqlite = new Database('dev.db')
  const adapter = new PrismaBetterSqlite3(sqlite)
  const prisma = new PrismaClient({ adapter })
  const stays = await prisma.stay.findMany()
  console.log("Success! Found stays:", stays.length)
}
main().catch(console.error)
