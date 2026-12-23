import { z } from "zod";
import { familyProfile, parseNotes } from "./product";

const img = z.string().regex(/^(https?:\/\/|\/)/);
export const productSchema = z.object({
  nameAr: z.string().min(2), nameEn: z.string().min(2),
  descAr: z.string().default(""), descEn: z.string().default(""),
  category: z.enum(["niche", "men", "women"]),
  family: z.enum(["oud", "floral", "woody", "fresh", "amber"]),
  rating: z.number().min(0).max(5),
  longevity: z.number().int().min(1).max(5), sillage: z.number().int().min(1).max(5),
  active: z.boolean(),
  images: z.array(img).max(8),
  deliveryAr: z.string().default(""), deliveryEn: z.string().default(""),
  returnsAr: z.string().default(""), returnsEn: z.string().default(""),
  notes: z.object({ top: z.string(), heart: z.string(), base: z.string() }),
  variants: z.array(z.object({
    id: z.string().optional(),
    sizeMl: z.number().int().min(1),
    concentration: z.enum(["EDT", "EDP", "Parfum", "Oil"]),
    price: z.number().int().min(1),
    oldPrice: z.number().int().min(1).nullable(),
    stock: z.number().int().min(0),
  })).min(1),
});
export type ProductInput = z.infer<typeof productSchema>;

export const productData = (d: ProductInput) => ({
  nameAr: d.nameAr, nameEn: d.nameEn, descAr: d.descAr, descEn: d.descEn,
  category: d.category, family: d.family,
  gender: d.category === "men" ? "men" : d.category === "women" ? "women" : "unisex",
  rating: d.rating, longevity: d.longevity, sillage: d.sillage, active: d.active, images: d.images,
  deliveryAr: d.deliveryAr || null, deliveryEn: d.deliveryEn || null,
  returnsAr: d.returnsAr || null, returnsEn: d.returnsEn || null,
});
export const notesFrom = (n: ProductInput["notes"]) => [
  ...parseNotes("top", n.top), ...parseNotes("heart", n.heart), ...parseNotes("base", n.base),
];
export const defaultProfile = (family: string) => familyProfile[family] ?? familyProfile.oud;
