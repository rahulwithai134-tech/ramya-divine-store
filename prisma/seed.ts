import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const products = Array.from({ length: 30 }).map((_, idx) => ({
  name: `Divine Piece ${idx + 1}`,
  description: 'Modern spiritual jewellery crafted for everyday elegance and mindful expression.',
  price: 1499 + idx * 75,
  image: `https://images.unsplash.com/photo-${1500000000000 + idx}?auto=format&fit=crop&w=800&q=80`,
  category: idx % 2 === 0 ? 'Bracelets' : 'Necklaces'
}));

async function main() {
  for (const product of products) {
    await prisma.product.upsert({
      where: { id: `seed-${product.name.replace(/\s+/g, '-').toLowerCase()}` },
      update: {},
      create: {
        id: `seed-${product.name.replace(/\s+/g, '-').toLowerCase()}`,
        ...product
      }
    });
  }
}

main().finally(async () => {
  await prisma.$disconnect();
});
