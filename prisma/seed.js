import "dotenv/config";
import pkg from "@prisma/client";
const { PrismaClient } = pkg;
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Iniciando seed...");

  await prisma.movie.createMany({
    data: [
      {
        title: "The Pianist",
        description: "Sobrevivência e música",
        duration: 150,
        genre: "Drama",
        rating: 8.62,
        available: true,
      },
      {
        title: "Memories of Murder",
        description: "Suspense policial coreano",
        duration: 131,
        genre: "Suspense",
        rating: 8.6,
        available: true,
      },
      {
        title: "Tokyo Story",
        description: "Drama familiar delicado",
        duration: 136,
        genre: "Drama",
        rating: 8.58,
        available: true,
      },
      {
        title: "Rashomon",
        description: "Perspectivas conflitantes",
        duration: 88,
        genre: "Drama",
        rating: 8.56,
        available: true,
      },
      {
        title: "Once Upon a Time in America",
        description: "Saga da máfia",
        duration: 229,
        genre: "Drama",
        rating: 8.54,
        available: true,
      },
      {
        title: "The Bicycle Thieves",
        description: "Neorrealismo italiano",
        duration: 89,
        genre: "Drama",
        rating: 8.52,
        available: true,
      },
      {
        title: "Vertigo",
        description: "Suspense psicológico Hitchcockiano",
        duration: 128,
        genre: "Suspense",
        rating: 8.5,
        available: true,
      },
      {
        title: "Dersu Uzala",
        description: "Amizade na natureza",
        duration: 141,
        genre: "Aventura",
        rating: 8.48,
        available: true,
      },
      {
        title: "12 Years a Slave",
        description: "Drama histórico intenso",
        duration: 134,
        genre: "Drama",
        rating: 8.46,
        available: true,
      },
      {
        title: "Cinema Paradiso II",
        description: "Continuação nostálgica",
        duration: 145,
        genre: "Drama",
        rating: 8.44,
        available: true,
      },
      {
        title: "The Seventh Seal",
        description: "Reflexão sobre a morte",
        duration: 96,
        genre: "Drama",
        rating: 8.42,
        available: true,
      },
      {
        title: "The Great Beauty",
        description: "Estética e existência",
        duration: 141,
        genre: "Drama",
        rating: 8.4,
        available: true,
      },
      {
        title: "Pan’s Labyrinth",
        description: "Fantasia sombria",
        duration: 118,
        genre: "Fantasia",
        rating: 8.38,
        available: true,
      },
      {
        title: "The Hunt",
        description: "Drama psicológico intenso",
        duration: 115,
        genre: "Drama",
        rating: 8.36,
        available: true,
      },
      {
        title: "No Country for Old Men",
        description: "Crime e tensão",
        duration: 122,
        genre: "Suspense",
        rating: 8.34,
        available: true,
      },
      {
        title: "Crouching Tiger, Hidden Dragon",
        description: "Ação poética",
        duration: 120,
        genre: "Ação",
        rating: 8.32,
        available: true,
      },
      {
        title: "Amélie",
        description: "Romance encantador",
        duration: 122,
        genre: "Romance",
        rating: 8.3,
        available: true,
      },
      {
        title: "Life Is Beautiful",
        description: "Humor e tragédia",
        duration: 116,
        genre: "Drama",
        rating: 8.28,
        available: true,
      },
      {
        title: "A Separation",
        description: "Drama familiar iraniano",
        duration: 123,
        genre: "Drama",
        rating: 8.26,
        available: true,
      },
      {
        title: "The Third Man",
        description: "Noir clássico",
        duration: 104,
        genre: "Suspense",
        rating: 8.24,
        available: true,
      },
      {
        title: "Your Name",
        description: "Anime romântico",
        duration: 106,
        genre: "Animação",
        rating: 8.22,
        available: true,
      },
      {
        title: "The Lives of Others",
        description: "Vigilância e moralidade",
        duration: 137,
        genre: "Drama",
        rating: 8.2,
        available: true,
      },
      {
        title: "Panorama de um Sonho",
        description: "Drama contemplativo",
        duration: 140,
        genre: "Drama",
        rating: 8.18,
        available: true,
      },
      {
        title: "Blue Velvet",
        description: "Mistério perturbador",
        duration: 120,
        genre: "Suspense",
        rating: 8.16,
        available: true,
      },
      {
        title: "The Sound of Music",
        description: "Clássico musical",
        duration: 174,
        genre: "Musical",
        rating: 8.14,
        available: true,
      },
      {
        title: "The Handmaiden",
        description: "Thriller erótico",
        duration: 144,
        genre: "Suspense",
        rating: 8.12,
        available: true,
      },
      {
        title: "La Dolce Vita",
        description: "Reflexão sobre a sociedade",
        duration: 174,
        genre: "Drama",
        rating: 8.1,
        available: true,
      },
      {
        title: "The Apartment",
        description: "Comédia dramática clássica",
        duration: 125,
        genre: "Comédia",
        rating: 8.08,
        available: true,
      },
      {
        title: "A Clockwork Orange",
        description: "Distopia chocante",
        duration: 136,
        genre: "Drama",
        rating: 8.06,
        available: true,
      },
      {
        title: "The Great Dictator",
        description: "Sátira histórica",
        duration: 125,
        genre: "Comédia",
        rating: 8.04,
        available: true,
      },
      {
        title: "La La Land",
        description: "Musical moderno",
        duration: 128,
        genre: "Musical",
        rating: 8.02,
        available: true,
      },
      {
        title: "The Intouchables",
        description: "Amizade inspiradora",
        duration: 112,
        genre: "Drama",
        rating: 8.0,
        available: true,
      },
    ],
  });

  console.log("✅ Seed concluído!");
}

main()
  .catch((e) => {
    console.error("❌ Erro no seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
