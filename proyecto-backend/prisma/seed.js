import 'dotenv/config';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import pkg from '../generated/prisma/index.js';
const { PrismaClient } = pkg;

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });
 
async function main() {
  await prisma.videojuego.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      titulo: "Videojuego de ejemplo",
      descripcion: "Creada por la semilla al arrancar",
      desarrolladora: "Estudio Ejemplo",
      plataforma: "PC"
    },
  });
}
 
main().finally(() => prisma.$disconnect());
