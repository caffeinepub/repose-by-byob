import {
  CalendarDays,
  ChevronDown,
  Crown,
  Facebook,
  GlassWater,
  Headphones,
  Instagram,
  Mail,
  MapPin,
  Music2,
  Phone,
  Sparkles,
  Users,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SiFacebook, SiInstagram } from "react-icons/si";
import { useClubInfo, useEvents } from "./hooks/useQueries";

// ── Types ──────────────────────────────────────────────────────────────────
interface EventItem {
  id: bigint;
  title: string;
  date: bigint;
  description: string;
  imageUrl?: string;
}

// ── Fallback data ──────────────────────────────────────────────────────────
const FALLBACK_EVENTS: EventItem[] = [
  {
    id: BigInt(1),
    title: "Saturday Night Luxe",
    date: BigInt(Date.now() + 7 * 24 * 60 * 60 * 1000),
    description:
      "An exclusive evening of handcrafted cocktails and curated beats. Dress code: smart casual. Limited seats available.",
    imageUrl: "/assets/generated/gallery-2.dim_800x600.jpg",
  },
  {
    id: BigInt(2),
    title: "DJ Nyx — Live Set",
    date: BigInt(Date.now() + 14 * 24 * 60 * 60 * 1000),
    description:
      "Experience an electrifying live set by DJ Nyx — a night of progressive house and deep groove under the stars.",
    imageUrl: "/assets/generated/gallery-2.dim_800x600.jpg",
  },
  {
    id: BigInt(3),
    title: "VIP Lounge Launch Night",
    date: BigInt(Date.now() + 21 * 24 * 60 * 60 * 1000),
    description:
      "Be among the first to experience our reimagined VIP lounge. Complimentary welcome drinks for all guests.",
    imageUrl: "/assets/generated/gallery-3.dim_800x600.jpg",
  },
];

const GALLERY_IMAGES = [
  {
    src: "/assets/generated/gallery-1.dim_800x600.jpg",
    alt: "Cocktail bar at REPOSE",
    label: "Curated Cocktails",
  },
  {
    src: "/assets/generated/gallery-2.dim_800x600.jpg",
    alt: "DJ night at REPOSE",
    label: "Live DJ Nights",
  },
  {
    src: "/assets/generated/gallery-3.dim_800x600.jpg",
    alt: "VIP lounge at REPOSE",
    label: "VIP Lounge",
  },
  {
    src: "/assets/generated/gallery-4.dim_800x600.jpg",
    alt: "Premium cocktail",
    label: "Premium Spirits",
  },
];

const AMENITIES = [
  {
    icon: GlassWater,
    label: "Premium Cocktails",
    desc: "Handcrafted drinks by expert mixologists",
  },
  {
    icon: Music2,
    label: "Live DJ Nights",
    desc: "World-class DJs every weekend",
  },
  {
    icon: Crown,
    label: "VIP Lounge",
    desc: "Exclusive booths with personalised service",
  },
  {
    icon: Users,
    label: "Private Bookings",
    desc: "Host your events in style",
  },
  {
    icon: Headphones,
    label: "Curated Music",
    desc: "Immersive soundscapes all night long",
  },
  {
    icon: CalendarDays,
    label: "Exclusive Events",
    desc: "Members-first experiences year-round",
  },
];

// ── useScrollReveal hook ───────────────────────────────────────────────────
function useScrollReveal() {
  useEffect(() => {
    const targets =
      document.querySelectorAll<HTMLElement>(".fade-up, .fade-in");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    for (const el of targets) {
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);
}

// ── Format date from bigint (milliseconds) ────────────────────────────────
function formatEventDate(dateBigint: bigint): string {
  const ms = Number(dateBigint);
  const date = new Date(ms);
  return date.toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// ── NavBar ─────────────────────────────────────────────────────────────────
function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#about", label: "About", ocid: "nav.about.link" },
    { href: "#amenities", label: "Amenities", ocid: "nav.amenities.link" },
    { href: "#events", label: "Events", ocid: "nav.events.link" },
    { href: "#gallery", label: "Gallery", ocid: "nav.gallery.link" },
    { href: "#contact", label: "Contact", ocid: "nav.contact.link" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 nav-base transition-all duration-300 ${
        scrolled ? "nav-scrolled" : ""
      }`}
      style={{ height: "var(--nav-height)" }}
    >
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          className="flex items-center gap-3 focus-visible:outline-none"
        >
          <img
            src="/assets/generated/logo-transparent.dim_400x200.png"
            alt="REPOSE by BYOB"
            className="h-10 w-auto object-contain"
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-ocid={link.ocid}
              className="text-xs tracking-widest uppercase text-foreground/70 hover:text-gold transition-colors duration-200 font-sans"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="btn-gold text-xs"
            data-ocid="nav.contact.link"
          >
            Reserve
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden p-2 text-foreground/70 hover:text-gold transition-colors"
          aria-label="Toggle menu"
        >
          <div className="w-6 flex flex-col gap-1.5">
            <span
              className={`h-px bg-current transition-all duration-300 ${
                menuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`h-px bg-current transition-opacity duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-px bg-current transition-all duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background/98 border-t border-border py-6 px-6 flex flex-col gap-4">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-ocid={link.ocid}
              onClick={() => setMenuOpen(false)}
              className="text-sm tracking-widest uppercase text-foreground/70 hover:text-gold transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

// ── Hero Section ───────────────────────────────────────────────────────────
function HeroSection({ tagline }: { tagline: string }) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/assets/generated/hero-bg.dim_1920x1080.jpg')",
        }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 hero-overlay" />

      {/* Decorative lines */}
      <div
        className="absolute left-0 top-0 bottom-0 w-px opacity-20"
        style={{
          background:
            "linear-gradient(to bottom, transparent, oklch(0.72 0.14 75), transparent)",
        }}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-px opacity-20"
        style={{
          background:
            "linear-gradient(to bottom, transparent, oklch(0.72 0.14 75), transparent)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl">
        <p className="hero-subtitle fade-in stagger-1 mb-6 tracking-[0.4em]">
          BYOB · REWARI · BAWAL
        </p>

        <h1 className="hero-title fade-in stagger-2">REPOSE</h1>

        <div className="section-divider my-8 fade-in stagger-3" />

        <p className="text-foreground/80 text-lg tracking-wide max-w-xl fade-in stagger-4 font-sans italic">
          {tagline}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mt-12 fade-in stagger-5">
          <a
            href="#contact"
            className="btn-gold"
            data-ocid="hero.primary_button"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Reserve a Table
          </a>
          <a
            href="#about"
            className="btn-outline-gold"
            data-ocid="hero.secondary_button"
          >
            Explore
            <ChevronDown className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-[10px] tracking-[0.3em] uppercase text-foreground/60 font-sans">
          Scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-transparent via-gold to-transparent animate-float" />
      </div>
    </section>
  );
}

// ── About Section ──────────────────────────────────────────────────────────
function AboutSection({ about }: { about: string }) {
  return (
    <section id="about" className="py-28 px-6 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Text */}
        <div>
          <p className="gold-text text-xs tracking-[0.35em] uppercase mb-4 fade-up">
            Our Story
          </p>
          <h2 className="section-heading text-4xl lg:text-5xl text-ivory mb-6 fade-up stagger-1">
            A Sanctuary <br />
            <span className="gold-text">After Dark</span>
          </h2>
          <div className="section-divider mb-8 fade-up stagger-2" />
          <p className="text-foreground/75 leading-relaxed text-base fade-up stagger-3 font-sans">
            {about}
          </p>
          <blockquote className="mt-8 pl-6 border-l-2 border-gold/50 fade-up stagger-4">
            <p className="text-xl italic font-serif text-ivory/90 leading-snug">
              "An experience beyond ordinary."
            </p>
          </blockquote>
        </div>

        {/* Mood image with frame effect */}
        <div className="relative fade-up stagger-2">
          <div className="relative aspect-[4/5] overflow-hidden">
            <img
              src="/assets/generated/gallery-3.dim_800x600.jpg"
              alt="VIP lounge atmosphere"
              className="w-full h-full object-cover"
            />
            {/* Gold frame corner accents */}
            <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-gold/70" />
            <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-gold/70" />
            <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-gold/70" />
            <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-gold/70" />
          </div>
          {/* Floating stat card */}
          <div className="absolute -bottom-6 -left-6 bg-card border border-gold/30 p-5 hidden md:block">
            <p className="text-3xl font-serif text-gold font-light">2024</p>
            <p className="text-xs tracking-widest uppercase text-foreground/60 font-sans mt-1">
              Est. Year
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Amenities Section ──────────────────────────────────────────────────────
function AmenitiesSection() {
  return (
    <section
      id="amenities"
      className="py-28 px-6"
      style={{ background: "oklch(0.10 0.007 60)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="gold-text text-xs tracking-[0.35em] uppercase mb-4 fade-up">
            Offerings
          </p>
          <h2 className="section-heading text-4xl lg:text-5xl text-ivory fade-up stagger-1">
            What We Offer
          </h2>
          <div className="section-divider mx-auto mt-6 fade-up stagger-2" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {AMENITIES.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className={`amenity-card p-8 fade-up stagger-${Math.min(i + 1, 6)}`}
              >
                <div
                  className="w-12 h-12 flex items-center justify-center mb-5"
                  style={{
                    background: "oklch(var(--gold) / 0.12)",
                    border: "1px solid oklch(var(--gold) / 0.25)",
                  }}
                >
                  <Icon
                    className="w-5 h-5"
                    style={{ color: "oklch(var(--gold))" }}
                  />
                </div>
                <h3 className="text-ivory text-base font-serif mb-2">
                  {item.label}
                </h3>
                <p className="text-foreground/55 text-sm leading-relaxed font-sans">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── Event Card ─────────────────────────────────────────────────────────────
function EventCard({
  event,
  index,
}: {
  event: EventItem;
  index: number;
}) {
  return (
    <article
      className={`event-card overflow-hidden fade-up stagger-${Math.min(
        index + 1,
        6,
      )}`}
      data-ocid={`events.item.${index + 1}`}
    >
      {event.imageUrl && (
        <div className="relative h-48 overflow-hidden">
          <img
            src={event.imageUrl}
            alt={event.title}
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
        </div>
      )}
      <div className="p-6">
        <p className="gold-text text-xs tracking-widest uppercase mb-2 font-sans">
          {formatEventDate(event.date)}
        </p>
        <h3 className="text-ivory font-serif text-xl mb-3">{event.title}</h3>
        <p className="text-foreground/60 text-sm leading-relaxed font-sans">
          {event.description}
        </p>
        <div className="mt-5 pt-5 border-t border-border/50">
          <button
            type="button"
            className="btn-outline-gold text-[11px] py-2 px-5"
          >
            Learn More
          </button>
        </div>
      </div>
    </article>
  );
}

// ── Events Section ─────────────────────────────────────────────────────────
function EventsSection() {
  const { data: eventsData, isLoading } = useEvents();
  const events =
    eventsData && eventsData.length > 0 ? eventsData : FALLBACK_EVENTS;
  const displayEvents = events.slice(0, 6);

  return (
    <section id="events" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="gold-text text-xs tracking-[0.35em] uppercase mb-4 fade-up">
            Upcoming
          </p>
          <h2 className="section-heading text-4xl lg:text-5xl text-ivory fade-up stagger-1">
            Events
          </h2>
          <div className="section-divider mx-auto mt-6 fade-up stagger-2" />
        </div>

        {/* Loading skeleton */}
        {isLoading && (
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            data-ocid="events.loading_state"
          >
            {[1, 2, 3].map((i) => (
              <div key={i} className="event-card overflow-hidden">
                <div className="h-48 skeleton-shimmer" />
                <div className="p-6 space-y-3">
                  <div className="h-3 w-32 skeleton-shimmer rounded" />
                  <div className="h-5 w-48 skeleton-shimmer rounded" />
                  <div className="h-3 w-full skeleton-shimmer rounded" />
                  <div className="h-3 w-3/4 skeleton-shimmer rounded" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Events grid */}
        {!isLoading && (
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            data-ocid="events.list"
          >
            {displayEvents.map((event, i) => (
              <EventCard key={String(event.id)} event={event} index={i} />
            ))}
          </div>
        )}

        {/* Empty state (shouldn't happen with fallbacks, but just in case) */}
        {!isLoading && displayEvents.length === 0 && (
          <div className="text-center py-24" data-ocid="events.empty_state">
            <CalendarDays
              className="w-12 h-12 mx-auto mb-4 opacity-30"
              style={{ color: "oklch(var(--gold))" }}
            />
            <p className="text-foreground/50 font-sans">
              No upcoming events at this time. Check back soon.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

// ── Gallery Section ────────────────────────────────────────────────────────
function GallerySection() {
  return (
    <section
      id="gallery"
      className="py-28 px-6"
      style={{ background: "oklch(0.10 0.007 60)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="gold-text text-xs tracking-[0.35em] uppercase mb-4 fade-up">
            Atmosphere
          </p>
          <h2 className="section-heading text-4xl lg:text-5xl text-ivory fade-up stagger-1">
            The Vibe
          </h2>
          <div className="section-divider mx-auto mt-6 fade-up stagger-2" />
        </div>

        {/* Mosaic grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-2 gap-3 h-[500px] md:h-[600px]">
          {/* Large left image */}
          <div
            className="gallery-item col-span-2 row-span-2 relative overflow-hidden cursor-pointer fade-in stagger-1"
            data-ocid="gallery.item.1"
          >
            <img
              src={GALLERY_IMAGES[0].src}
              alt={GALLERY_IMAGES[0].alt}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="overlay absolute inset-0 flex items-end bg-gradient-to-t from-background/90 via-background/30 to-transparent p-6">
              <p className="gold-text text-sm tracking-widest uppercase font-sans">
                {GALLERY_IMAGES[0].label}
              </p>
            </div>
          </div>

          {/* Top right */}
          <div
            className="gallery-item col-span-1 row-span-1 relative overflow-hidden cursor-pointer fade-in stagger-2"
            data-ocid="gallery.item.2"
          >
            <img
              src={GALLERY_IMAGES[1].src}
              alt={GALLERY_IMAGES[1].alt}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="overlay absolute inset-0 flex items-end bg-gradient-to-t from-background/90 via-background/30 to-transparent p-4">
              <p className="gold-text text-xs tracking-widest uppercase font-sans">
                {GALLERY_IMAGES[1].label}
              </p>
            </div>
          </div>

          {/* Top far right */}
          <div
            className="gallery-item col-span-1 row-span-1 relative overflow-hidden cursor-pointer fade-in stagger-3"
            data-ocid="gallery.item.3"
          >
            <img
              src={GALLERY_IMAGES[2].src}
              alt={GALLERY_IMAGES[2].alt}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="overlay absolute inset-0 flex items-end bg-gradient-to-t from-background/90 via-background/30 to-transparent p-4">
              <p className="gold-text text-xs tracking-widest uppercase font-sans">
                {GALLERY_IMAGES[2].label}
              </p>
            </div>
          </div>

          {/* Bottom right span 2 */}
          <div
            className="gallery-item col-span-2 row-span-1 relative overflow-hidden cursor-pointer fade-in stagger-4"
            data-ocid="gallery.item.4"
          >
            <img
              src={GALLERY_IMAGES[3].src}
              alt={GALLERY_IMAGES[3].alt}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="overlay absolute inset-0 flex items-end bg-gradient-to-t from-background/90 via-background/30 to-transparent p-4">
              <p className="gold-text text-xs tracking-widest uppercase font-sans">
                {GALLERY_IMAGES[3].label}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Visit Section ──────────────────────────────────────────────────────────
function VisitSection({
  phone,
  email,
  address,
}: {
  phone: string;
  email: string;
  address: string;
}) {
  return (
    <section id="visit" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="gold-text text-xs tracking-[0.35em] uppercase mb-4 fade-up">
            Join Us
          </p>
          <h2 className="section-heading text-4xl lg:text-5xl text-ivory fade-up stagger-1">
            Join the Experience
          </h2>
          <div className="section-divider mx-auto mt-6 fade-up stagger-2" />
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Walk-in card */}
          <div
            className="p-8 border border-border/60 fade-up stagger-2"
            style={{
              background:
                "linear-gradient(145deg, oklch(0.12 0.01 65), oklch(0.09 0.006 55))",
            }}
          >
            <div
              className="w-12 h-12 flex items-center justify-center mb-6"
              style={{
                background: "oklch(var(--gold) / 0.12)",
                border: "1px solid oklch(var(--gold) / 0.25)",
              }}
            >
              <Users
                className="w-5 h-5"
                style={{ color: "oklch(var(--gold))" }}
              />
            </div>
            <h3 className="text-ivory font-serif text-2xl mb-3">Walk-In</h3>
            <p className="text-foreground/60 text-sm leading-relaxed mb-6 font-sans">
              Open to all guests. Simply show up and experience the finest night
              out in Rewari and Bawal. Smart casual dress code required.
            </p>
            <ul className="space-y-2 text-sm font-sans">
              {[
                "Open 8 PM – 2 AM",
                "Fri, Sat & Sun",
                "Smart casual dress code",
                "Entry subject to availability",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-foreground/70"
                >
                  <span
                    className="w-1 h-1 rounded-full"
                    style={{ background: "oklch(var(--gold))" }}
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Membership card */}
          <div className="membership-card-premium p-8 fade-up stagger-3">
            <div
              className="w-12 h-12 flex items-center justify-center mb-6"
              style={{
                background: "oklch(var(--gold) / 0.2)",
                border: "1px solid oklch(var(--gold) / 0.5)",
              }}
            >
              <Crown
                className="w-5 h-5"
                style={{ color: "oklch(var(--gold))" }}
              />
            </div>
            <div className="flex items-center gap-3 mb-3">
              <h3 className="text-ivory font-serif text-2xl">Membership</h3>
              <span
                className="text-[10px] px-2 py-0.5 tracking-widest uppercase font-sans"
                style={{
                  background: "oklch(var(--gold) / 0.2)",
                  color: "oklch(var(--gold))",
                  border: "1px solid oklch(var(--gold) / 0.4)",
                }}
              >
                Exclusive
              </span>
            </div>
            <p className="text-foreground/60 text-sm leading-relaxed mb-6 font-sans">
              Become a REPOSE member for priority entry, reserved seating, and
              exclusive perks curated for the most discerning guests.
            </p>
            <ul className="space-y-2 text-sm mb-6 font-sans">
              {[
                "Priority entry every night",
                "Reserved VIP seating",
                "Complimentary welcome drinks",
                "Access to members-only events",
                "Dedicated concierge service",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-foreground/70"
                >
                  <span
                    className="w-1 h-1 rounded-full"
                    style={{ background: "oklch(var(--gold))" }}
                  />
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="btn-gold inline-flex w-full justify-center"
            >
              Enquire About Membership
            </a>
          </div>
        </div>

        {/* Contact info strip */}
        <div className="mt-16 pt-12 border-t border-border/40 fade-up stagger-4">
          <div className="flex flex-col md:flex-row items-center justify-center gap-10 text-sm font-sans">
            <a
              href={`tel:${phone}`}
              className="flex items-center gap-3 text-foreground/60 hover:text-gold transition-colors"
            >
              <Phone
                className="w-4 h-4"
                style={{ color: "oklch(var(--gold))" }}
              />
              {phone}
            </a>
            <a
              href={`mailto:${email}`}
              className="flex items-center gap-3 text-foreground/60 hover:text-gold transition-colors"
            >
              <Mail
                className="w-4 h-4"
                style={{ color: "oklch(var(--gold))" }}
              />
              {email}
            </a>
            <div className="flex items-center gap-3 text-foreground/60">
              <MapPin
                className="w-4 h-4 shrink-0"
                style={{ color: "oklch(var(--gold))" }}
              />
              {address}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Contact Section ────────────────────────────────────────────────────────
function ContactSection({
  phone,
  email,
  address,
}: {
  phone: string;
  email: string;
  address: string;
}) {
  return (
    <section
      id="contact"
      className="py-28 px-6"
      style={{ background: "oklch(0.10 0.007 60)" }}
    >
      <div className="max-w-3xl mx-auto text-center">
        <p className="gold-text text-xs tracking-[0.35em] uppercase mb-4 fade-up">
          Get In Touch
        </p>
        <h2 className="section-heading text-4xl lg:text-5xl text-ivory mb-6 fade-up stagger-1">
          Find Us
        </h2>
        <div className="section-divider mx-auto mb-10 fade-up stagger-2" />

        {/* Contact details */}
        <div className="space-y-6 mb-12 fade-up stagger-3">
          <div className="flex items-center justify-center gap-4">
            <div
              className="w-10 h-10 flex items-center justify-center shrink-0"
              style={{
                background: "oklch(var(--gold) / 0.12)",
                border: "1px solid oklch(var(--gold) / 0.25)",
              }}
            >
              <MapPin
                className="w-4 h-4"
                style={{ color: "oklch(var(--gold))" }}
              />
            </div>
            <p className="text-foreground/70 font-sans">{address}</p>
          </div>

          <div className="flex items-center justify-center gap-4">
            <div
              className="w-10 h-10 flex items-center justify-center shrink-0"
              style={{
                background: "oklch(var(--gold) / 0.12)",
                border: "1px solid oklch(var(--gold) / 0.25)",
              }}
            >
              <Phone
                className="w-4 h-4"
                style={{ color: "oklch(var(--gold))" }}
              />
            </div>
            <a
              href={`tel:${phone}`}
              className="text-foreground/70 hover:text-gold transition-colors font-sans"
            >
              {phone}
            </a>
          </div>

          <div className="flex items-center justify-center gap-4">
            <div
              className="w-10 h-10 flex items-center justify-center shrink-0"
              style={{
                background: "oklch(var(--gold) / 0.12)",
                border: "1px solid oklch(var(--gold) / 0.25)",
              }}
            >
              <Mail
                className="w-4 h-4"
                style={{ color: "oklch(var(--gold))" }}
              />
            </div>
            <a
              href={`mailto:${email}`}
              className="text-foreground/70 hover:text-gold transition-colors font-sans"
            >
              {email}
            </a>
          </div>
        </div>

        {/* Social icons */}
        <div className="flex items-center justify-center gap-5 mb-12 fade-up stagger-4">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 flex items-center justify-center border border-border/60 hover:border-gold/50 hover:bg-gold/10 transition-all"
            aria-label="Instagram"
          >
            <SiInstagram
              className="w-4 h-4"
              style={{ color: "oklch(var(--gold))" }}
            />
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 flex items-center justify-center border border-border/60 hover:border-gold/50 hover:bg-gold/10 transition-all"
            aria-label="Facebook"
          >
            <SiFacebook
              className="w-4 h-4"
              style={{ color: "oklch(var(--gold))" }}
            />
          </a>
        </div>

        {/* CTA */}
        <div className="fade-up stagger-5">
          <a
            href={`mailto:${email}`}
            className="btn-gold"
            data-ocid="contact.button"
          >
            <Mail className="w-3.5 h-3.5" />
            Send an Enquiry
          </a>
        </div>

        {/* Hours */}
        <div className="mt-16 pt-10 border-t border-border/40 fade-up stagger-6">
          <p className="gold-text text-xs tracking-[0.3em] uppercase mb-6 font-sans">
            Opening Hours
          </p>
          <div className="grid grid-cols-2 gap-3 max-w-xs mx-auto text-sm font-sans">
            {[
              { day: "Monday – Thursday", time: "Closed" },
              { day: "Friday", time: "8 PM – 2 AM" },
              { day: "Saturday", time: "8 PM – 3 AM" },
              { day: "Sunday", time: "7 PM – 1 AM" },
            ].map((item) => (
              <div key={item.day} className="contents">
                <p className="text-foreground/50 text-right">{item.day}</p>
                <p
                  className="font-medium"
                  style={{
                    color:
                      item.time === "Closed"
                        ? "oklch(var(--muted-foreground))"
                        : "oklch(var(--gold))",
                  }}
                >
                  {item.time}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Footer ─────────────────────────────────────────────────────────────────
function Footer({ tagline }: { tagline: string }) {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  const links = [
    { href: "#about", label: "About" },
    { href: "#amenities", label: "Amenities" },
    { href: "#events", label: "Events" },
    { href: "#gallery", label: "Gallery" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <footer
      className="border-t py-16 px-6"
      style={{
        background: "oklch(0.06 0.004 50)",
        borderColor: "oklch(var(--gold) / 0.15)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <img
              src="/assets/generated/logo-transparent.dim_400x200.png"
              alt="REPOSE by BYOB"
              className="h-10 w-auto object-contain mb-4"
            />
            <p className="text-foreground/50 text-sm leading-relaxed font-sans max-w-xs">
              {tagline}
            </p>
          </div>

          {/* Quick nav */}
          <div>
            <p className="gold-text text-[10px] tracking-[0.35em] uppercase mb-5 font-sans">
              Quick Links
            </p>
            <nav className="flex flex-col gap-3">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-foreground/50 hover:text-gold text-sm transition-colors font-sans"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Location */}
          <div>
            <p className="gold-text text-[10px] tracking-[0.35em] uppercase mb-5 font-sans">
              Location
            </p>
            <div className="space-y-2 text-sm text-foreground/50 font-sans">
              <p>Rewari / Bawal</p>
              <p>Haryana, India</p>
              <p className="mt-4">Open Fri–Sun | 8 PM onwards</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          className="w-full h-px mb-8"
          style={{
            background:
              "linear-gradient(90deg, transparent, oklch(var(--gold) / 0.2), transparent)",
          }}
        />

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-foreground/35 font-sans">
          <p>© {year} REPOSE by BYOB. All rights reserved.</p>
          <p>
            Built with <span style={{ color: "oklch(var(--gold))" }}>♥</span>{" "}
            using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                hostname,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold/70 transition-colors underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ── App Root ───────────────────────────────────────────────────────────────
export default function App() {
  const { data: clubInfo } = useClubInfo();

  const tagline = clubInfo?.tagline ?? "Where the night comes alive";
  const about =
    clubInfo?.about ??
    "REPOSE by BYOB is Rewari and Bawal's premier lounge and nightclub experience. We bring together curated music, handcrafted cocktails, and an atmosphere of pure sophistication. Whether you're here for a casual evening or a night to remember, REPOSE is your sanctuary.";
  const phone = clubInfo?.phone ?? "+91 98765 43210";
  const email = clubInfo?.email ?? "hello@reposebybyob.com";
  const address = clubInfo?.address ?? "Rewari / Bawal, Haryana, India";

  useScrollReveal();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <NavBar />
      <main>
        <HeroSection tagline={tagline} />
        <AboutSection about={about} />
        <AmenitiesSection />
        <EventsSection />
        <GallerySection />
        <VisitSection phone={phone} email={email} address={address} />
        <ContactSection phone={phone} email={email} address={address} />
      </main>
      <Footer tagline={tagline} />
    </div>
  );
}
