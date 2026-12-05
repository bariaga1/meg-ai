import Image from "next/image";
import { SpartanSticker } from "@/components/site/SpartanSticker";
import { SITE_ABOUT_CARDS } from "@/lib/siteContent";
import { RevealWords } from "@/components/site/RevealWords";

/** Life outside work. */
const FACTS = ["Sosa's dad", "Car tinkerer", "Speaks 3 languages"];

export function About() {
  return (
    <section id="about" className="site-section scroll-mt-16">
      <div className="reveal site-wrap">
        <div className="grid items-center gap-14 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] md:gap-16">
          <div className="md:order-2">
            <div className="section-head">
              <p className="section-kicker">About me</p>
              <h2 className="mt-5">
                <RevealWords text="I've always been curious how things work." />
              </h2>
            </div>
            <p className="prose-body mt-6 max-w-[36rem] text-[1.0625rem]">
              It&apos;s how I found myself gravitating toward tech. The most
              interesting problems often don&apos;t show up on a requirements
              sheet. They come up once you see how a team actually works.
            </p>
            <p className="prose-body mt-4 max-w-[36rem]">
              When I&apos;m not working, I&apos;m usually out with Sosa, my
              goldendoodle, or under my car. It&apos;s German, so there&apos;s
              always something. I speak English, Tigrinya and Amharic.
            </p>
            <ul className="fact-list mt-6 flex flex-wrap gap-2" aria-label="Off the clock">
              {FACTS.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
              <li className="relative">
                <SpartanSticker />
              </li>
            </ul>
          </div>

          <div className="about-photo md:order-1">
            <figure className="polaroid">
              <span className="tape" aria-hidden />
              <Image
                src="/images/sosa.jpg"
                width={900}
                height={1200}
                sizes="(min-width: 640px) 256px, 240px"
                alt="Sosa, a curly goldendoodle in a harness, sitting on the beach and looking back over one shoulder"
                className="block h-auto w-full"
              />
              <figcaption className="polaroid__caption">Sosa, my best buddy</figcaption>
            </figure>
          </div>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {SITE_ABOUT_CARDS.map((card) => (
            <div key={card.label} className="card lift p-6">
              <h3 className="text-[15px] font-bold text-[var(--accent)]">{card.label}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--ink-soft)]">
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
