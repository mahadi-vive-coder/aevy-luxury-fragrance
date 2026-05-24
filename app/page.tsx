"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import heroImage from "@/public/images/hero_cinematic.png";
import blackSilkImage from "@/public/images/black silk.png";
import glassShadowImage from "@/public/images/glass_shadow.png";
import { ArrowRight, Menu, X } from "lucide-react";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";

export default function AevyPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const heroContentRef = useRef<HTMLDivElement>(null);
  const heroVisualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial loading sequence
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1400);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
      
      const scrollY = window.scrollY;
      if (heroContentRef.current) {
        heroContentRef.current.style.transform = `translateY(${scrollY * 0.12}px)`;
        heroContentRef.current.style.opacity = Math.max(1 - scrollY / 900, 0).toString();
      }
      if (heroVisualRef.current) {
        heroVisualRef.current.style.transform = `translateY(${scrollY * 0.06}px) scale(${1 + scrollY * 0.00015})`;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });

    document.querySelectorAll(".fade-in").forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, [isLoading]); // Re-attach when loading finishes and DOM is stable

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduceMotion) {
      const parallaxEls = document.querySelectorAll(".parallax");
      let ticking = false;

      const update = () => {
        const y = window.scrollY;
        parallaxEls.forEach((el, i) => {
          const speed = 0.018 + i * 0.004;
          (el as HTMLElement).style.transform = `translate3d(0, ${y * speed}px, 0)`;
        });
        ticking = false;
      };

      const handleParallaxScroll = () => {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      };

      window.addEventListener("scroll", handleParallaxScroll, { passive: true });
      update();
      return () => window.removeEventListener("scroll", handleParallaxScroll);
    }
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [mobileMenuOpen]);

  return (
    <>
      <div className={`loading grain ${!isLoading ? "done" : ""}`}>
        <div className="relative z-10 text-center px-6">
          <div className="text-[clamp(3rem,8vw,5.5rem)] tracking-[0.4em] md:tracking-[0.6em] font-light italic serif">AEVY</div>
          <div className="mt-4 text-[10px] tracking-[0.4em] uppercase opacity-60 font-light">Fragrance House</div>
          <div className="mx-auto mt-8 loader-ring"></div>
        </div>
      </div>

      <header
        id="siteHeader"
        className={`fixed top-6 left-1/2 z-50 w-[calc(100%-2rem)] md:w-[calc(100%-3rem)] max-w-5xl -translate-x-1/2 rounded-full border border-white/[0.05] backdrop-blur-xl transition-all duration-700 ${
          isScrolled
            ? "bg-black/75 shadow-[0_0_40px_rgba(0,0,0,0.35)]"
            : "bg-black/35"
        }`}
      >
        <div className="px-6 md:px-8">
          <div className="flex h-[4.2rem] items-center justify-between">
      
            <div className="hidden md:block text-[10px] tracking-[0.4em] uppercase opacity-50 font-light">
              Fragrance House
            </div>
      
            <a
              href="#top"
              className="absolute left-1/2 -translate-x-1/2 group flex items-center"
            >
              <span className="text-[1.45rem] tracking-[0.55em] font-light italic serif text-[#f5f2ed] transition-opacity duration-500 group-hover:opacity-70">
                AEVY
              </span>
            </a>
      
            <nav className="hidden md:flex items-center gap-10 text-[10px] uppercase tracking-[0.32em] text-[#b8b0a4]/70">
              <a
                href="#about"
                className="hover:text-[#f5f2ed] transition-colors duration-500"
              >
                About
              </a>
      
              <a
                href="#atmosphere"
                className="hover:text-[#f5f2ed] transition-colors duration-500"
              >
                Atmosphere
              </a> 
      
              <a
                href="#journal"
                className="hover:text-[#f5f2ed] transition-colors duration-500"
              >
                Journal
              </a>
            </nav>
      
            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open Menu"
              className="md:hidden flex h-10 w-10 items-center justify-center rounded-full border border-white/5"
            >
              <div className="flex flex-col gap-[5px]">
                <span className="block h-[1px] w-[16px] bg-[#f5f2ed]/80"></span>
                <span className="block h-[1px] w-[16px] bg-[#f5f2ed]/80"></span>
              </div>
            </button>
          </div>
        </div>
      </header>

<div
  id="mobileMenu"
  className={`fixed inset-0 z-[60] flex flex-col bg-black/95 backdrop-blur-2xl transition-all duration-700 ${
  mobileMenuOpen
    ? "opacity-100 pointer-events-auto translate-y-0"
    : "opacity-0 pointer-events-none -translate-y-full"
}`}
>
  <div className="flex items-center justify-between px-8 pt-10">
    <div className="text-2xl tracking-[0.6em] font-light italic serif text-[#f5f2ed]">
      AEVY
    </div>

    <button
      onClick={() => setMobileMenuOpen(false)}
      aria-label="Close Menu"
      className="flex h-12 w-12 items-center justify-center rounded-full border border-white/5 hover:bg-white/[0.04] transition-colors duration-500"
    >
      <span className="text-2xl font-light text-[#f5f2ed]/70">
        &times;
      </span>
    </button>
  </div>

  <div className="flex flex-1 flex-col items-center justify-center gap-10">
    <a
      href="#about"
      onClick={() => setMobileMenuOpen(false)}
      className="mobile-link serif text-[2.2rem] tracking-[-0.03em] text-[#f5f2ed]/90 font-light"
    >
      About
    </a>

    <a
      href="#atmosphere"
      onClick={() => setMobileMenuOpen(false)}
      className="mobile-link serif text-[2.2rem] tracking-[-0.03em] text-[#f5f2ed]/90 font-light"
    >
      Atmosphere
    </a>

    <a
      href="#journal"
      onClick={() => setMobileMenuOpen(false)}
      className="mobile-link serif text-[2.2rem] tracking-[-0.03em] text-[#f5f2ed]/90 font-light"
    >
      Journal
    </a>

    <a
      href="#waitlist"
      onClick={() => setMobileMenuOpen(false)}
      className="mobile-link serif text-[2.2rem] tracking-[-0.03em] text-[#f5f2ed]/90 font-light"
    >
      Waitlist
    </a>
  </div>
</div>

      <main id="top" className="pt-16 md:pt-20">
        <section className="relative min-h-[92svh] overflow-hidden">
          <div className="absolute inset-0 grain"></div>
          <div className="absolute inset-0 hero-mask pointer-events-none z-10"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_32%)] z-10"></div>
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[600px] opacity-20 filter blur-[80px] bg-[#f5f2ed] rounded-full mix-blend-overlay z-10"></div>
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] opacity-10 filter blur-[100px] bg-[#5A5A40] rounded-full z-10"></div>
          <div className="absolute inset-0 opacity-90 pointer-events-none" ref={heroVisualRef}>
            <Image
              src={heroImage}
              alt="Cinematic abstract luxury background"
              fill
              className="hero-image object-cover img-fx parallax scale-[1.06]"
              style={{ objectPosition: "center 40%" }}
              priority
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="relative mx-auto flex min-h-[100svh] items-center justify-center px-5 pb-16 pt-32 md:px-8 md:pb-20 md:pt-28 z-20" ref={heroContentRef}>
            <div className="hero-content w-full flex flex-col items-center">
              <div className="max-w-4xl text-center flex flex-col items-center">
                <div className="fade-in text-[11px] tracking-[0.8em] uppercase opacity-40 mb-6 font-medium italic serif">
                  AEVY / First Chapter
                </div>
                <h1 className="fade-in reveal-delay-1 text-[clamp(3.5rem,8vw,6.5rem)] leading-[0.9] tracking-[-0.03em] font-light mb-8 serif">
                  Atmosphere <br />
                  <span className="italic opacity-80">and Memory.</span>
                </h1>
                <p className="fade-in reveal-delay-2 text-[13px] leading-relaxed opacity-50 tracking-wide font-light max-w-sm mx-auto mb-12">
                  A quiet study in emotional restraint, the weight of shadow, and the architecture of modern scent.
                </p>
                <div className="fade-in show reveal-delay-3 relative z-30 mt-6">
                  <a
                    href="#about"
                    className="group cursor-pointer flex flex-col items-center"
                  >
                    <div className="w-[1px] h-12 bg-[#f5f2ed]/40 mb-4 transition-all group-hover:h-16 group-hover:bg-[#f5f2ed]"></div>
                    <span className="text-[10px] tracking-[0.5em] uppercase font-medium group-hover:opacity-100 opacity-70 transition-opacity">Enter the Atmosphere</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-3 text-[#b8b0a4] z-20">
            <div className="text-[0.62rem] uppercase tracking-[0.38em]">Scroll</div>
            <div className="h-14 w-[1px] bg-gradient-to-b from-white/0 via-white/40 to-white/0"></div>
          </div>
        </section>

        <section id="about" className="relative border-t border-white/[0.03]">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-32">
            <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-start lg:gap-16">
              <div className="fade-in">
                <div className="text-[10px] uppercase tracking-[0.4em] opacity-60">Brand manifesto</div>
              </div>
              <div>
                <h2 className="fade-in reveal-delay-1 max-w-5xl text-[clamp(2.4rem,5vw,4.8rem)] leading-[1.05] tracking-[-0.03em] text-[#f5f2ed] font-light serif">
                  We believe in the power of restraint, and the elegance of what remains unsaid.
                </h2>
                <p className="fade-in reveal-delay-2 mt-10 max-w-[38rem] text-[13px] md:text-[14px] leading-relaxed tracking-wide opacity-50 font-light">
                  AEVY exists in the interval between memory and material. It is a study in silence, where softness feels architectural and detail becomes emotional. We are drawn to texture, to the weight of shadow, to the calm of objects that do not ask for attention. Every impression is considered. Every note is held with intention. The result is presence without insistence.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="atmosphere" className="relative border-t border-white/[0.03]">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-32">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <div className="max-w-2xl">
                <div className="text-[10px] uppercase tracking-[0.4em] opacity-60">Atmosphere Concept</div>
                <h2 className="fade-in reveal-delay-1 mt-5 text-[clamp(2rem,4vw,3.6rem)] leading-[1.05] tracking-[-0.03em] font-light serif">
                  Editorial spaces,<br className="hidden md:block" /> not product displays.
                </h2>
              </div>
              <p className="fade-in reveal-delay-2 text-[13px] leading-relaxed tracking-wide opacity-50 font-light max-w-[24rem]">
                Each expression is an imagined scene: an emotional texture rendered through light, surface, and temperature rather than literal ingredients.
              </p>
            </div>

            <div className="mt-24 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <article className="group relative overflow-hidden rounded-[1.5rem] border border-white/[0.05] min-h-[32rem] md:min-h-[42rem]">
                <Image
                  src={blackSilkImage}
                  alt="Shadow and softness"
                  fill
                  className="absolute inset-0 object-cover transition-transform duration-[2200ms] group-hover:scale-[1.03]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10"></div>
                <div className="relative flex h-full flex-col justify-end p-8 md:p-12 z-10">
                  <div className="text-[0.65rem] uppercase tracking-[0.3em] text-[#b0a595]">
                    Atmosphere / 01
                  </div>
                  <h3 className="mt-5 max-w-xl text-[clamp(2.4rem,4.5vw,4.5rem)] leading-[0.95] tracking-[-0.03em] text-[#f5efe8]">
                    Shadow, softness, and still air.
                  </h3>
                  <p className="mt-6 max-w-[24rem] text-[0.9rem] md:text-base leading-[1.7] text-[#bfb5a6]">
                    A cinematic study of darkness, reflection, texture, and restrained emotional presence along the surface.
                  </p>
                </div>
              </article>

              <div className="grid gap-6">
                <article className="group relative overflow-hidden rounded-[1.5rem] border border-white/[0.05] min-h-[16rem] md:min-h-[20rem]">
                  <Image
                    src={glassShadowImage}
                    alt="Reflections and glass"
                    fill
                    className="absolute inset-0 object-cover transition-transform duration-[2200ms] group-hover:scale-[1.04]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 mix-blend-multiply"></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="relative flex h-full flex-col justify-end p-8 z-10">
                    <div className="text-[0.65rem] uppercase tracking-[0.3em] text-[#b0a595]">
                      Texture / 02
                    </div>
                    <h3 className="mt-4 md:text-left text-3xl leading-[1.05] tracking-[-0.03em]">
                      Reflections after dusk.
                    </h3>
                  </div>
                </article>

                <article className="group relative overflow-hidden rounded-[1.5rem] border border-white/[0.05] min-h-[16rem] md:min-h-[20rem] bg-[#0b0b0b]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.03),transparent_62%)]"></div>
                  <div className="relative flex h-full flex-col justify-between p-8 z-10">
                    <div className="text-[0.65rem] uppercase tracking-[0.3em] text-[#b0a595]">
                      Editorial / 03
                    </div>
                    <p className="max-w-[20rem] text-[0.95rem] md:text-base leading-[1.8] text-[#bfb5a6]">
                      Built slowly through atmosphere, restraint, silence, and emotional texture.
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden border-t border-white/[0.04]">
          <div className="absolute inset-0 opacity-80">
            <Image
              src={blackSilkImage}
              alt="Cinematic luxury visual"
              fill
              className="object-cover img-fx"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/80"></div>
          <div className="relative mx-auto max-w-7xl px-5 py-32 md:px-8 md:py-48 z-10">
            <div className="max-w-[32rem]">
              <div className="text-[10px] uppercase tracking-[0.4em] opacity-60">Immersive visual</div>
              <h2 className="fade-in reveal-delay-1 mt-5 text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] tracking-[-0.03em] font-light serif text-[#f5f2ed]">
                Shadow, reflection, and a slow arrival.
              </h2>
              <p className="fade-in reveal-delay-2 mt-8 text-[13px] leading-relaxed tracking-wide opacity-50 font-light">
                This is not an image of a product. It is a cinematic surface for anticipation: dark texture against glass, a delicate metallic trace, and the feeling of a presence approaching with calm composure.
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-white/[0.03] py-16 md:py-32 relative">
          <div className="mx-auto max-w-7xl px-5 md:px-8 relative z-10">
            <div className="grid gap-10 md:grid-cols-[1fr_0.9fr] md:items-center">
              <div className="fade-in">
                <div className="text-[10px] uppercase tracking-[0.4em] opacity-60">Philosophy</div>
                <blockquote className="mt-6 text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] tracking-[-0.03em] text-[#f5f2ed] font-light serif">
                  “Timelessness is not loud. It arrives with calm and stays with depth.”
                </blockquote>
              </div>
              <div className="fade-in reveal-delay-2 max-w-[28rem] md:ml-auto">
                <p className="text-[13px] leading-relaxed tracking-wide opacity-50 font-light">
                  AEVY is shaped by restraint: fewer gestures, greater meaning. The work is guided by emotional clarity rather than excess, by elegance that does not dilute itself through volume. We are interested in the residue of feeling, in the way a scent can hold a memory long after the room has changed.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="journal" className="border-t border-white/[0.03] py-20 md:py-32 relative">
          <div className="mx-auto max-w-7xl px-5 md:px-8 relative z-10">
            <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-end">
              <div>
                <div className="text-[10px] uppercase tracking-[0.4em] opacity-60">Current focus</div>
                <h2 className="fade-in reveal-delay-1 mt-5 text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.05] tracking-[-0.03em] font-light serif">
                  The first atmosphere <br className="hidden md:block" /> is forming.
                </h2>
              </div>
              <p className="fade-in reveal-delay-2 max-w-[32rem] text-[13px] leading-relaxed tracking-wide opacity-50 font-light">
                We are refining the final details in private, shaping a debut that will be introduced only when every element feels inevitable. Nothing is rushed. Nothing is overexposed.
              </p>
            </div>

            <div className="mt-20 grid gap-5 md:grid-cols-3">
              <div className="fade-in reveal-delay-1 soft-card rounded-[1.2rem] p-8 md:p-10">
                <div className="text-[9px] uppercase tracking-[0.2em] opacity-40">Development</div>
                <h3 className="mt-5 serif text-3xl leading-[1.15] opacity-80">The discipline of softness</h3>
                <p className="mt-4 text-[12px] leading-relaxed opacity-50 font-light">
                  On how a trace can feel intimate without becoming obvious, and why restraint deepens emotional impact.
                </p>
              </div>
              <div className="fade-in reveal-delay-2 soft-card rounded-[1.2rem] p-8 md:p-10">
                <div className="text-[9px] uppercase tracking-[0.2em] opacity-40">Material</div>
                <h3 className="mt-5 serif text-3xl leading-[1.15] opacity-80">Texture as identity</h3>
                <p className="mt-4 text-[12px] leading-relaxed opacity-50 font-light">
                  A study of surface, shadow, and the quiet authority of elements that do not bend to trends.
                </p>
              </div>
              <div className="fade-in reveal-delay-3 soft-card rounded-[1.2rem] p-8 md:p-10">
                <div className="text-[9px] uppercase tracking-[0.2em] opacity-40">Memory</div>
                <h3 className="mt-5 serif text-3xl leading-[1.15] opacity-80">Stillness in the room</h3>
                <p className="mt-4 text-[12px] leading-relaxed opacity-50 font-light">
                  Reflections on atmosphere, the afterlife of a scent, and the timeless elegance of a slow reveal.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="waitlist" className="relative overflow-hidden border-t border-white/[0.03]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.03),transparent_42%)] pointer-events-none"></div>
          <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-40 relative z-10">
            <div className="grid gap-16 md:grid-cols-[1fr_1fr] lg:gap-24 items-center">
              <div>
                <div className="text-[10px] uppercase tracking-[0.4em] opacity-60">Invitation</div>
                <h2 className="fade-in reveal-delay-1 mt-5 text-[clamp(2.4rem,4.5vw,4.5rem)] leading-[1.05] tracking-[-0.03em] font-light serif">
                  Step into the <br /> Atmosphere.
                </h2>
                <p className="fade-in reveal-delay-2 mt-8 max-w-[28rem] text-[13px] leading-relaxed tracking-wide opacity-50 font-light">
                  Receive private access when AEVY reveals its first chapter. We share only considered thoughts, launch details, and restrained updates.
                </p>
              </div>
              
              <div className="fade-in reveal-delay-3 soft-card rounded-[1.5rem] p-6 md:p-10 relative z-10 w-full max-w-md mx-auto md:mr-0">
                <form className="grid gap-6" onSubmit={(e) => e.preventDefault()}>
                  <label className="grid gap-3">
                    <span className="text-[9px] uppercase tracking-[0.2em] opacity-50">First Name (Optional)</span>
                    <input
                      type="text"
                      placeholder="Your name"
                      className="w-full rounded-[0.8rem] border border-white/5 bg-black/10 px-5 py-4 text-[13px] text-[#f5f2ed] outline-none placeholder:opacity-30 focus:border-white/10 transition-colors"
                    />
                  </label>
                  <label className="grid gap-3">
                    <span className="text-[9px] uppercase tracking-[0.2em] opacity-50">Email Address</span>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      required
                      className="w-full rounded-[0.8rem] border border-white/5 bg-black/10 px-5 py-4 text-[13px] text-[#f5f2ed] outline-none placeholder:opacity-30 focus:border-white/10 transition-colors"
                    />
                  </label>
                  <button
                    type="submit"
                    className="btn mt-4 inline-flex w-full items-center justify-center gap-3 rounded-full border border-white/[0.05] bg-white/[0.02] hover:bg-white/[0.05] px-6 py-4 text-[10px] uppercase tracking-[0.3em] font-medium transition-all"
                  >
                    Enter The First Chapter
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <p className="text-[10px] leading-relaxed opacity-40 font-light text-center mt-2">
                    By submitting, you agree to receive editorial updates from AEVY. No noise. No excess.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden border-t border-white/[0.04]">
          <div className="absolute inset-0 opacity-80 backdrop-grayscale">
            <Image
              src={glassShadowImage}
              alt="Final atmosphere"
              fill
              className="object-cover img-fx"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute inset-0 bg-black/60 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#070707] via-transparent to-transparent opacity-80"></div>
          <div className="relative mx-auto max-w-7xl px-5 py-32 md:px-8 md:py-48 text-center z-10">
            <div className="mx-auto max-w-[40rem]">
              <div className="text-[10px] uppercase tracking-[0.4em] opacity-60">Silence</div>
              <h2 className="fade-in reveal-delay-1 mt-6 text-[clamp(3.5rem,7vw,7.5rem)] leading-[0.9] tracking-[-0.04em] font-light serif text-[#f5f2ed]">
                AEVY is arriving.
              </h2>
              <p className="fade-in reveal-delay-2 mx-auto mt-8 max-w-[30rem] text-[13px] leading-relaxed tracking-wide opacity-50 font-light">
                A quiet statement, prepared with care. The first reveal will come when the atmosphere is entirely complete.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.03] bg-black/20 backdrop-blur-sm relative z-10">
        <div className="mx-auto max-w-7xl px-5 py-10 md:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between text-[11px] opacity-60">
            <div className="flex items-center gap-8">
              <a href="https://www.instagram.com/aevy.fragrance" className="link-underline tracking-widest uppercase">Instagram</a>
              <a href="https://www.facebook.com/aevy.fragrance" className="link-underline tracking-widest uppercase">Facebook</a>
            </div>
            <div className="flex items-center gap-4 tracking-[0.2em] font-light">
              <span className="italic font-medium serif">AEVY — </span> <span className="uppercase tracking-widest text-[9px] opacity-50">An Editorial Fragrance Universe</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
