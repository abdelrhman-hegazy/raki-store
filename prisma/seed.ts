import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
const db = new PrismaClient();

async function main() {
  const email = (process.env.ADMIN_EMAIL ?? "admin@raki.local").toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!password) throw new Error("ADMIN_PASSWORD must be set before seeding");
  await db.user.upsert({
    where: { email },
    update: { role: "ADMIN" },
    create: { name: "Raki Admin", email, passwordHash: await bcrypt.hash(password, 10), role: "ADMIN" },
  });

  // Demo data only: this wipes products, orders and favorites. Never run it on a live store.
  await db.favorite.deleteMany();
  await db.orderItem.deleteMany();
  await db.order.deleteMany();
  await db.product.deleteMany();

  await db.product.create({ data: {
    slug: "layl-al-oud", nameAr: "ليل العود", nameEn: "Layl Al Oud",
    descAr: "عود دافئ مع ورد وعنبر، يناسب السهرات.", descEn: "Warm oud with rose and amber, made for evenings.",
    category: "niche", gender: "unisex", family: "oud", rating: 4.8, longevity: 5, sillage: 4, images: [],
    profile: { sweet: 2, fresh: 1, woody: 5, floral: 2, warm: 5, strength: 5, formal: 4, night: 5 },
    notes: { create: [
      { type: "top", nameAr: "زعفران", nameEn: "Saffron" }, { type: "heart", nameAr: "ورد", nameEn: "Rose" },
      { type: "base", nameAr: "عود", nameEn: "Oud" }, { type: "base", nameAr: "عنبر", nameEn: "Amber" } ] },
    variants: { create: [
      { sizeMl: 50, concentration: "EDP", price: 85000, stock: 20 },
      { sizeMl: 100, concentration: "EDP", price: 140000, stock: 12 } ] },
  } });
  await db.product.create({ data: {
    slug: "wardat-raki", nameAr: "وردة راقي", nameEn: "Wardat Raki",
    descAr: "ورد طائفي ناعم مع مسك أبيض.", descEn: "Soft Taif rose over white musk.",
    category: "women", gender: "women", family: "floral", rating: 4.5, longevity: 4, sillage: 3, images: [],
    profile: { sweet: 3, fresh: 3, woody: 1, floral: 5, warm: 2, strength: 3, formal: 3, night: 2 },
    notes: { create: [
      { type: "top", nameAr: "برغموت", nameEn: "Bergamot" }, { type: "heart", nameAr: "ورد طائفي", nameEn: "Taif rose" },
      { type: "base", nameAr: "مسك", nameEn: "Musk" } ] },
    variants: { create: [{ sizeMl: 50, concentration: "EDP", price: 72000, oldPrice: 90000, stock: 15 }] },
  } });
  await db.product.create({ data: {
    slug: "raki-noir", nameAr: "نوار راقي", nameEn: "Raki Noir",
    descAr: "خشبي أنيق مع برغموت منعش.", descEn: "Elegant woods with fresh bergamot.",
    category: "men", gender: "men", family: "woody", rating: 4.2, longevity: 4, sillage: 4, images: [],
    profile: { sweet: 1, fresh: 3, woody: 5, floral: 0, warm: 3, strength: 4, formal: 4, night: 3 },
    notes: { create: [
      { type: "top", nameAr: "برغموت", nameEn: "Bergamot" }, { type: "heart", nameAr: "لافندر", nameEn: "Lavender" },
      { type: "base", nameAr: "أرز", nameEn: "Cedar" } ] },
    variants: { create: [{ sizeMl: 100, concentration: "EDP", price: 95000, stock: 10 }] },
  } });

  await db.referencePerfume.deleteMany();
  await db.referencePerfume.createMany({ data: [
    { name: "Aventus", brand: "Creed", notesEn: "Pineapple, birch, musk", notesAr: "أناناس، بتولا، مسك", profile: { sweet: 2, fresh: 4, woody: 3, floral: 1, warm: 2, strength: 4, formal: 4, night: 2 } },
    { name: "Black Opium", brand: "YSL", notesEn: "Coffee, vanilla, white flowers", notesAr: "قهوة، فانيليا، أزهار بيضاء", profile: { sweet: 5, fresh: 1, woody: 1, floral: 3, warm: 4, strength: 4, formal: 2, night: 5 } },
    { name: "Acqua di Gio", brand: "Armani", notesEn: "Marine notes, citrus, cedar", notesAr: "نوتات بحرية، حمضيات، أرز", profile: { sweet: 1, fresh: 5, woody: 2, floral: 1, warm: 1, strength: 3, formal: 3, night: 1 } },
    { name: "Santal 33", brand: "Le Labo", notesEn: "Sandalwood, cedar, leather", notesAr: "صندل، أرز، جلد", profile: { sweet: 1, fresh: 1, woody: 5, floral: 1, warm: 3, strength: 3, formal: 3, night: 3 } },
    { name: "Good Girl", brand: "Carolina Herrera", notesEn: "Tuberose, cocoa, tonka", notesAr: "مسكية، كاكاو، تونكا", profile: { sweet: 4, fresh: 1, woody: 1, floral: 4, warm: 4, strength: 4, formal: 2, night: 5 } },
    { name: "Light Blue", brand: "Dolce & Gabbana", notesEn: "Lemon, apple, cedar", notesAr: "ليمون، تفاح، أرز", profile: { sweet: 2, fresh: 5, woody: 1, floral: 2, warm: 1, strength: 2, formal: 2, night: 1 } },
  ] });
}
main().finally(() => db.$disconnect());
