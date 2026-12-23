import { social } from "@/lib/site";

const p = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

const defs = [
  { name: "Instagram", href: social.instagram, icon: <svg {...p}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg> },
  { name: "Facebook", href: social.facebook, icon: <svg {...p}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg> },
  { name: "TikTok", href: social.tiktok, icon: <svg {...p}><path d="M16 3v10.5a4.5 4.5 0 1 1-4.5-4.5" /><path d="M16 3c.3 2.6 2 4.4 5 4.6" /></svg> },
  { name: "WhatsApp", href: social.whatsapp ? `https://wa.me/${social.whatsapp.replace(/\D/g, "")}` : "", icon: <svg {...p}><path d="M3 21l1.6-4.6A8.5 8.5 0 1 1 8 19.4L3 21z" /><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8c-.8-.4-1.6-1.2-2-2l.8-1-1-2z" /></svg> },
];

export default function SocialLinks({ label }: { label?: string }) {
  const items = defs.filter((d) => /^https?:\/\//.test(d.href));
  if (items.length === 0) return null;
  return (
    <div className="social" role="group" aria-label={label}>
      {items.map((d) => (
        <a key={d.name} href={d.href} target="_blank" rel="noopener noreferrer" aria-label={d.name} title={d.name}>{d.icon}</a>
      ))}
    </div>
  );
}
