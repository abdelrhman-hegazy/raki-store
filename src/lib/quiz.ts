import { AXES, Axis, Profile } from "./recommend";

type Option = { ar: string; en: string; set: Partial<Record<Axis, number>> };
export type Question = { id: string; ar: string; en: string; options: Option[] };

export const questions: Question[] = [
  { id: "occasion", ar: "هتستخدم العطر في إيه غالبًا؟", en: "Where will you wear it most?", options: [
    { ar: "يوميًا", en: "Everyday", set: { formal: 2 } },
    { ar: "الشغل", en: "Work", set: { formal: 4, strength: 2 } },
    { ar: "خروجات وسهرات", en: "Nights out", set: { formal: 2, night: 5 } },
    { ar: "مناسبات خاصة", en: "Special occasions", set: { formal: 5, night: 4 } } ] },
  { id: "season", ar: "أكتر موسم هتلبسه فيه؟", en: "Which season is it for?", options: [
    { ar: "الصيف", en: "Summer", set: { fresh: 5, warm: 1 } },
    { ar: "الشتاء", en: "Winter", set: { fresh: 1, warm: 5 } },
    { ar: "طول السنة", en: "All year", set: { fresh: 3, warm: 3 } } ] },
  { id: "sweet", ar: "بتحب الحلاوة في العطر؟", en: "How sweet do you like it?", options: [
    { ar: "مش بحبها", en: "Not sweet", set: { sweet: 0 } },
    { ar: "متوسطة", en: "Medium", set: { sweet: 2.5 } },
    { ar: "حلو جدًا", en: "Very sweet", set: { sweet: 5 } } ] },
  { id: "family", ar: "أنهي ريحة بتشدك أكتر؟", en: "Which smell draws you in?", options: [
    { ar: "حمضيات وفواكه", en: "Citrus and fruit", set: { fresh: 5, sweet: 3 } },
    { ar: "ورد وزهور", en: "Roses and flowers", set: { floral: 5 } },
    { ar: "خشب وعود", en: "Wood and oud", set: { woody: 5, warm: 4 } },
    { ar: "فانيليا وعنبر", en: "Vanilla and amber", set: { sweet: 5, warm: 5 } } ] },
  { id: "strength", ar: "عايز العطر قوته إيه؟", en: "How strong should it be?", options: [
    { ar: "خفيف وهادي", en: "Light", set: { strength: 1 } },
    { ar: "متوسط", en: "Moderate", set: { strength: 3 } },
    { ar: "قوي وثابت", en: "Strong", set: { strength: 5 } } ] },
  { id: "style", ar: "أنهي وصف أقرب لشخصيتك؟", en: "Which describes you best?", options: [
    { ar: "هادئ", en: "Calm", set: { fresh: 4, strength: 2 } },
    { ar: "أنيق", en: "Elegant", set: { formal: 5, floral: 3 } },
    { ar: "جريء", en: "Bold", set: { strength: 5, night: 4 } },
    { ar: "مرح", en: "Playful", set: { sweet: 4, fresh: 3 } } ] },
  { id: "time", ar: "نهار ولا ليل؟", en: "Day or night?", options: [
    { ar: "نهار", en: "Day", set: { night: 0 } },
    { ar: "ليل", en: "Night", set: { night: 5 } },
    { ar: "الاثنين", en: "Both", set: { night: 2.5 } } ] },
  { id: "oud", ar: "رأيك في العود؟", en: "How do you feel about oud?", options: [
    { ar: "بعشقه", en: "Love it", set: { woody: 5, warm: 4 } },
    { ar: "عادي", en: "It's fine", set: { woody: 2.5 } },
    { ar: "مش بحبه", en: "Not for me", set: { woody: 0 } } ] },
  { id: "floral", ar: "رأيك في الروائح الزهرية؟", en: "How do you feel about florals?", options: [
    { ar: "بحبها", en: "Love them", set: { floral: 5 } },
    { ar: "عادي", en: "It's fine", set: { floral: 2.5 } },
    { ar: "مش بحبها", en: "Not for me", set: { floral: 0 } } ] },
  { id: "reach", ar: "عايز مين يلاحظ العطر؟", en: "Who should notice it?", options: [
    { ar: "اللي قريب مني بس", en: "Only people close to me", set: { strength: 1 } },
    { ar: "اللي معايا في الأوضة", en: "Everyone in the room", set: { strength: 3.5 } },
    { ar: "الكل يسأل عليه", en: "Everyone, from a distance", set: { strength: 5 } } ] },
];

// answers: { questionId: optionIndex }. Each axis = average of the values answers set for it; untouched axes stay neutral (2.5).
export function buildProfile(answers: Record<string, number>): Profile {
  const sums: Record<string, number[]> = {};
  for (const q of questions) {
    const opt = q.options[answers[q.id]];
    if (!opt) continue;
    for (const [axis, v] of Object.entries(opt.set)) (sums[axis] ??= []).push(v as number);
  }
  const profile = {} as Profile;
  for (const a of AXES) {
    const list = sums[a];
    profile[a] = list ? list.reduce((x, y) => x + y, 0) / list.length : 2.5;
  }
  return profile;
}
