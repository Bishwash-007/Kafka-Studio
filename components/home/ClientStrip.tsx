import Image from "next/image";
import { getClients } from "@/lib/data/public";
import { mediaUrl } from "@/lib/media";
import { Marquee } from "@/components/motion/Marquee";

export async function ClientStrip() {
  const clients = (await getClients()).filter((c) => c.showLogo);
  if (!clients.length) return null;
  return (
    <section className="relative z-10 py-20" aria-label="Clients">
      <div className="container-x mb-8 flex items-center justify-between">
        <p className="eyebrow">Trusted by teams who ship</p>
      </div>
      <Marquee duration={40} className="[mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        {clients.map((c) => {
          const logo = mediaUrl(c.logoKey);
          return (
            <span key={c.id} className="flex h-16 items-center px-10 opacity-70 transition-opacity hover:opacity-100">
              {logo ? (
                <Image src={logo} alt={c.name} width={160} height={48} className="h-10 w-auto object-contain dark:invert" />
              ) : (
                <span className="font-display text-3xl font-bold tracking-[-0.04em]">{c.name}</span>
              )}
            </span>
          );
        })}
      </Marquee>
    </section>
  );
}
