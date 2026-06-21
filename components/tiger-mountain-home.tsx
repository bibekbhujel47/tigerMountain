"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#welcome", label: "The Lodge" },
  { href: "#experiences", label: "Experiences" },
  { href: "#regenerative", label: "Regenerative Tourism" },
  { href: "#contact", label: "Contact" },
];

const MEMBERSHIPS = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/travelife-gold-logo-Dj6dxKYWBJF2M7OVMcZISfnOCjFWEk.png",
    alt: "Travelife Gold Certified",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/the-long-run-YMbGPN5x6nGdle0v0pubAheea7SHRn.png",
    alt: "The Long Run – 4C",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/earthchangers-IU687HtyCq2S5epoq2nrfDsaxbNtXp.png",
    alt: "Earth Changers",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/regenerative-hotel-rFrSTcUN5PS3vrqvY3ju8jfpXculJ1.png",
    alt: "Regenerative Travel Member Hotel",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/pfap-site-logo-xvL2ZNcmrwfdajXc3JMq7qWIUHiLtj.png",
    alt: "Pack for a Purpose",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/glasgow-tiger-GtEvVICbasDe4NikzPktG5HA0V8a2F.png",
    alt: "Glasgow Declaration on Climate Action in Tourism",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/kiwano-media-io1VXUgP1rmPM7un5irnlpUiEjbXCn.png",
    alt: "Kiwano",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/tomo-new-zLAsddt0yr8msMnPjk7TLCSNCQMkXs.png",
    alt: "TOMO",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/rare-NefxFuglKMiiIkrPY7wCaTxqD1S7av.png",
    alt: "RARE",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/secret_retreats_logo-black-EwuFuDcNFi1D7bxqvPKvsXDVC2GtBi.png",
    alt: "Secret Retreats",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/long-run-new-logo-OfDeiUMAwnMsnttu6knQmBmxOyGRKP.png",
    alt: "The Long Run",
  },
];

const WHITE_LOGO = "/tiger-mountain-logo-white.svg";

export default function TigerMountainHome() {
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // gentle reveals
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    const els = containerRef.current?.querySelectorAll(".reveal") ?? [];
    els.forEach((el, i) => {
      (el as HTMLElement).style.transitionDelay = `${(i % 3) * 80}ms`;
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <div ref={containerRef}>
      <header className={`site${solid ? " solid" : ""}`}>
        <div className="wrap bar">
          <a href="#top" aria-label="Tiger Mountain Pokhara Lodge">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="logo"
              src={WHITE_LOGO || "/placeholder.svg"}
              alt="Tiger Mountain Pokhara Lodge"
            />
          </a>
          <nav className="links">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
            <a href="#" className="btn-book">
              Book Now
            </a>
          </nav>
          <button
            className="burger"
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <div className={`mobile-menu${menuOpen ? " open" : ""}`}>
        <div className="absolute top-4 right-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="text-white hover:text-white/80 hover:bg-white/10"
          >
            <X className="h-6 w-6" />
          </Button>
        </div>
        {NAV_LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="text-white/90 transition-colors duration-200 hover:text-[var(--gold)]"
            onClick={() => setMenuOpen(false)}
          >
            {l.label}
          </a>
        ))}
        <a href="#" className="btn-book" onClick={() => setMenuOpen(false)}>
          Book Now
        </a>
      </div>

      {/* HERO */}
      <section
        className="hero"
        id="top"
        role="img"
        aria-label="Machapuchare and the Annapurna range reflected in the lodge infinity pool"
      >
        <div className="hero-grad" />
        <div className="wrap hero-inner">
          <h1>
            Wake to the <em>Himalaya</em>
          </h1>
          <p className="lead">
            A boutique lodge on the ridge above Pokhara — pioneering
            regenerative tourism in the middle hills of Nepal.
          </p>
          <div className="cta-row">
            <a href="#" className="btn btn-solid">
              Check Availability
            </a>
            <a href="#welcome" className="btn btn-ghost">
              Explore the Lodge
            </a>
          </div>
        </div>
      </section>

      {/* WELCOME */}
      <section className="pad" id="welcome">
        <div className="wrap split">
          <div className="reveal">
            <span className="eyebrow">Welcome</span>
            <h2 className="welcome-h2">
              A perfect haven, the
              <br />
              <em>essence of tranquillity</em>
            </h2>
            <p className="lede">
              Perched a thousand feet above the Pokhara Valley with a
              spectacular Himalayan backdrop, Tiger Mountain Pokhara Lodge is a
              place to breathe.
            </p>
            <p className="lede" style={{ marginTop: 14 }}>
              Ideal for guests before or after a trek — or for those who simply
              wish to take day walks through local communities, watch birds,
              enjoy gentle exercise, or rest in a typical Nepalese rural
              setting.
            </p>
          </div>
          <div className="relative w-full max-w-[400px] aspect-[9/16] sm:h-[700px] overflow-hidden rounded-2xl mx-auto shadow-2xl bg-black">
            <video
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
              aria-label="Descriptive alternative text for screen readers"
            >
              <source src="/frontpageVideo.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>

      {/* THE LODGE */}
      <section className="pad bg-cream2" id="lodge">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">The Lodge</span>
            <h2>
              Cottages arranged like a <em>Nepali village</em>
            </h2>
            <p className="lede">
              Located on a ridge half an hour outside Pokhara, the lodge is an
              ideal base to relax in a rural mountain setting, away from the
              bustle of Nepal&apos;s cities. A central lodge, bar and dining
              room sit at its heart, while comfortable rooms are arranged in
              clusters of stone cottages that echo a traditional Nepali village.
            </p>
          </div>

          <div className="cards3">
            {/* CARD 1: Stone Cottages */}
            <div className="card reveal overflow-hidden rounded-xl shadow-md bg-white">
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src="/houseImage.jpg"
                  alt="Traditional stone cottage interior at Tiger Mountain Pokhara Lodge"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <span className="lbl absolute bottom-3 left-3 bg-black/40 text-white backdrop-blur-sm text-xs px-2 py-1 rounded">
                  Photo &middot; cottage interior
                </span>
              </div>
              <div className="ct p-6">
                <h3>Stone Cottages</h3>
                <p>
                  Comfortable rooms in clusters of traditional stone cottages,
                  each opening to the gardens and the hills beyond.
                </p>
              </div>
            </div>

            {/* CARD 2: Bar & Dining */}
            <div className="card reveal overflow-hidden rounded-xl shadow-md bg-white">
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src="/diningImage.jpg"
                  alt="Warm bar and dining area rendering local meals"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <span className="lbl absolute bottom-3 left-3 bg-black/40 text-white backdrop-blur-sm text-xs px-2 py-1 rounded">
                  Photo &middot; bar &amp; dining
                </span>
              </div>
              <div className="ct p-6">
                <h3>Bar &amp; Dining</h3>
                <p>
                  A central lodge with a warm bar and dining room, serving
                  thoughtful meals rooted in local produce.
                </p>
              </div>
            </div>

            {/* CARD 3: Gardens & Views */}
            <div className="card reveal overflow-hidden rounded-xl shadow-md bg-white">
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src="/nightView.jpg"
                  alt="Atmospheric night view of Tiger Mountain Pokhara Lodge during the monsoon"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <span className="lbl absolute bottom-3 left-3 bg-black/40 text-white backdrop-blur-sm text-xs px-2 py-1 rounded">
                  Photo &middot; monsoon night view
                </span>
              </div>
              <div className="ct p-6">
                <h3>Monsoon Nightfall</h3>
                <p>
                  Night falls differently during the monsoon season. As twilight
                  deepens, the ridge wraps itself in dramatic mist, fireflies
                  illuminate the terraced gardens, and the rhythmic mountain
                  rain creates a deeply serene, otherworldly escape.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pad" id="experiences">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">Days at Tiger Mountain</span>
            <h2>
              Slow mornings, <em>quiet adventures</em>
            </h2>
            <p className="lede">
              There is as much or as little to do as you wish — from guided
              walks to simply watching the light move across the mountains.
            </p>
          </div>

          <div className="cards4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Experience 1: Guided Walks */}
            <div className="card reveal overflow-hidden rounded-xl shadow-md bg-white">
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src="/guide.jpg"
                  alt="Guided day walk in the hills"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <span className="lbl absolute bottom-3 left-3 bg-black/40 text-white backdrop-blur-sm text-xs px-2 py-1 rounded">
                  Photo &middot; walking
                </span>
              </div>
              <div className="ct p-5">
                <h3 className="h3-sm">Guided Day Walks</h3>
                <p className="text-sm text-gray-600">
                  Explore surrounding villages and terraced hills with our
                  naturalist guides.
                </p>
              </div>
            </div>

            {/* Experience 2: Birdwatching */}
            <div className="card reveal overflow-hidden rounded-xl shadow-md bg-white">
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src="/bird.jpg"
                  alt="Birdwatching in the lodge grounds"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <span className="lbl absolute bottom-3 left-3 bg-black/40 text-white backdrop-blur-sm text-xs px-2 py-1 rounded">
                  Photo &middot; birdlife
                </span>
              </div>
              <div className="ct p-5">
                <h3 className="h3-sm">Birdwatching</h3>
                <p className="text-sm text-gray-600">
                  Scores of species pass through the grounds — checklist in hand
                  at dawn.
                </p>
              </div>
            </div>

            {/* Experience 3: Sunrise */}
            <div className="card reveal overflow-hidden rounded-xl shadow-md bg-white">
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src="/sunrise.jpg"
                  alt="Sunrise on Machapuchare"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <span className="lbl absolute bottom-3 left-3 bg-black/40 text-white backdrop-blur-sm text-xs px-2 py-1 rounded">
                  Photo &middot; sunrise
                </span>
              </div>
              <div className="ct p-5">
                <h3 className="h3-sm">Sunrise on the Peaks</h3>
                <p className="text-sm text-gray-600">
                  Watch first light touch Machapuchare from the ridge.
                </p>
              </div>
            </div>

            {/* Experience 4: Gentle Rest */}
            <div className="card reveal overflow-hidden rounded-xl shadow-md bg-white">
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src="/mountainRest.jpg"
                  alt="Relaxing by the pool"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <span className="lbl absolute bottom-3 left-3 bg-black/40 text-white backdrop-blur-sm text-xs px-2 py-1 rounded">
                  Photo &middot; relaxation
                </span>
              </div>
              <div className="ct p-5">
                <h3 className="h3-sm">Gentle Rest</h3>
                <p className="text-sm text-gray-600">
                  The pool, the gardens, and unhurried time to do very little.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REGENERATIVE */}
      <section className="pad dark" id="regenerative">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">Tourism with a conscience</span>
            <h2>
              Pioneers of regenerative tourism in <em>Nepal&apos;s hills</em>
            </h2>
            <p className="lede">
              We don&apos;t simply minimise our impact — we work to leave the
              environment and our community better than we found them. And
              because sustainability should be proven rather than promised, our
              claims are independently verified.
            </p>
          </div>
          <div className="chips reveal">
            <div className="chip">
              <b>Travelife Gold</b> &middot; 2017 &amp; 2019
            </div>
            <div className="chip">
              Independently verified by <b>Yardstick&nbsp;UK</b>
            </div>
            <div className="chip">
              Member, <b>Pack for a Purpose</b>
            </div>
          </div>
          <div className="cta-row reveal">
            <a href="#" className="btn btn-solid">
              Read our regenerative story
            </a>
          </div>
        </div>
      </section>

      {/* MEMBERSHIPS */}
      <section
        className="pad members"
        style={{ padding: "clamp(54px,7vw,90px) 0" }}
      >
        <div className="wrap">
          <span className="eyebrow reveal">Proud to belong to</span>
          <div className="mlist reveal">
            {MEMBERSHIPS.map((m) => (
              <span className="mtile" key={m.alt}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.src || "/placeholder.svg"} alt={m.alt} />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* GIFT */}
      <section
        className="pad gift"
        style={{ padding: "clamp(48px,6vw,78px) 0" }}
      >
        <div className="wrap inner">
          <div className="gift-img reveal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/gift-certificates-b4WFlX5sjujboTcW1irCwt79ZIcvkP.jpeg"
              alt="Secret Retreats gift certificates"
            />
          </div>
          <div className="gift-copy reveal">
            <span className="eyebrow" style={{ color: "var(--gold)" }}>
              A thoughtful gift
            </span>
            <h2 style={{ marginTop: 14 }}>
              The gift of <em>a stay</em>
            </h2>
            <p>
              A few days on the ridge make an unforgettable present. Secret
              Retreats gift certificates can be redeemed at Tiger Mountain and
              across a collection of the region&apos;s finest retreats.
            </p>
            <a href="#" className="btn btn-solid" style={{ marginTop: 24 }}>
              Gift a stay
            </a>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="pad final" id="contact">
        <div className="veil" />
        <div className="wrap inner">
          <h2 className="reveal">
            Come and experience <em>the ridge</em>
          </h2>
          <p className="reveal">
            A transformational journey through a rich sense of place, high above
            the Pokhara valley.
          </p>
          <div className="reveal">
            <a href="#" className="btn btn-solid">
              Check Availability
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site">
        <div className="wrap">
          <div className="foot">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="logo"
                src={WHITE_LOGO || "/placeholder.svg"}
                alt="Tiger Mountain Pokhara Lodge"
              />
              <p className="ftag">
                Pioneering regenerative tourism in the middle hills of Nepal
                since 1998.
              </p>
            </div>
            <div className="fcol">
              <h4>Explore</h4>
              <a href="#welcome">The Lodge</a>
              <a href="#lodge">Accommodation</a>
              <a href="#experiences">Experiences</a>
              <a href="#regenerative">Regenerative Tourism</a>
            </div>
            <div className="fcol">
              <h4>Information</h4>
              <a href="#">General Information</a>
              <a href="#">Activities</a>
              <a href="#">Climate &amp; Seasons</a>
              <a href="#contact">Contact</a>
            </div>
            <div className="fcol">
              <h4>Connect</h4>
              <a href="#">Facebook</a>
              <a href="#">Instagram</a>
              <a href="#">Tripadvisor</a>
              <a href="#">info@tigermountainlodge.com</a>
            </div>
          </div>
          <div className="fbottom">
            <span>
              © {year ?? ""} Tiger Mountain Pokhara Lodge. All rights reserved.
            </span>
            <span>Homepage concept &middot; built for review</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
