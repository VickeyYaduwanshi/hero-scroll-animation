"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Home Component
 * Yeh main landing page hai. Isme premium animations ke liye GSAP ka use kiya gaya hai.
 */
export default function Home() {
  // --- REFERENCES ---
  // Hum "refs" ka use karte hain taaki code mein specific HTML elements se baat kar sakein.
  const mainContainerRef = useRef<HTMLDivElement>(null);
  const heroHeadlineRef = useRef<HTMLHeadingElement>(null);
  const impactStatsRef = useRef<HTMLDivElement>(null);
  const carVisualRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // GSAP ke ScrollTrigger plugin ko register karna padta hai
    gsap.registerPlugin(ScrollTrigger);

    // gsap.context help karta hai animations ko clean karne mein jab component unmount hota hai
    const animationContext = gsap.context(() => {
      const entranceTimeline = gsap.timeline();

      const headlineLetters = heroHeadlineRef.current?.querySelectorAll('.letter');
      const statItems = impactStatsRef.current?.querySelectorAll('.stat-item');

      // 1. Initial Page Load Animation - Headline ke liye
      if (headlineLetters && headlineLetters.length > 0) {
        entranceTimeline.fromTo(
          headlineLetters,
          { opacity: 0, y: 60, rotateX: -90 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 1.2,
            stagger: 0.04,
            ease: 'power4.out',
          }
        );
      }

      // 2. Initial Page Load Animation - Stats ke liye
      if (statItems && statItems.length > 0) {
        entranceTimeline.fromTo(
          statItems,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.1,
            ease: 'power3.out',
          },
          "-=0.7" // Yeh animation pichle wale ke khatam hone se thoda pehle start hoga
        );
      }

      // 3. Scroll se control hone wale animations
      if (carVisualRef.current && mainContainerRef.current) {

        // --- Car Fade-In Animation ---
        // Isse car dheere se dikhna shuru hoti hai jab aap scroll karte ho.
        gsap.to(carVisualRef.current, {
          scrollTrigger: {
            trigger: mainContainerRef.current,
            start: "top top",
            end: "40% top",
            scrub: 1.5, // Scroll position ke saath smoothly follow karta hai
          },
          opacity: 1,
          scale: 1,
          y: "35vh",
          ease: "power2.out"
        });

        // --- Car Movement Animation ---
        // Isse car niche ki taraf jaati hai jaise-jaise aap scroll karte ho.
        gsap.to(carVisualRef.current, {
          scrollTrigger: {
            trigger: mainContainerRef.current,
            start: "30% top",
            end: "bottom top",
            scrub: 2,
          },
          y: "75vh",
          scale: 1.8,
          opacity: 0.8,
          rotationZ: 1,
          ease: "none"
        });

        // --- Stats Parallax/Fade ---
        if (impactStatsRef.current) {
          gsap.to(impactStatsRef.current, {
            scrollTrigger: {
              trigger: mainContainerRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 1.5,
            },
            y: 150,
            opacity: 0,
            ease: "none"
          });
        }

        // --- Headline Parallax/Fade ---
        if (heroHeadlineRef.current) {
          gsap.to(heroHeadlineRef.current, {
            scrollTrigger: {
              trigger: mainContainerRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 1,
            },
            y: 180,
            scale: 0.95,
            opacity: 0,
            ease: "none"
          });
        }
      }

      // --- Scroll Indicator Fade ---
      if (scrollIndicatorRef.current) {
        gsap.to(scrollIndicatorRef.current, {
          scrollTrigger: {
            trigger: mainContainerRef.current,
            start: "10px top",
            scrub: true,
          },
          opacity: 0,
          y: 20
        });
      }

    }, mainContainerRef);

    // Animation ko revert karna cleanup ke liye
  }, []);

  const headlineText = "WELCOME ITZ FIZZ";

  return (
    <main className="relative min-h-[140vh] bg-[#030303] overflow-hidden" ref={mainContainerRef}>

      {/* Background ke visual effects (glowing blobs) */}
      <div className="absolute top-0 left-1/4 w-1/2 h-[500px] bg-purple-600/20 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute top-[20%] right-1/4 w-1/3 h-[400px] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />

      {/* Hero Section ka main container */}
      <section className="relative h-screen w-full flex flex-col items-center justify-center pt-[5vh] z-20 px-4">

        <div className="text-center z-20 w-full max-w-screen-2xl mx-auto perspective-1000 -mt-[15vh]">
          {/* Main Headline (Badi Heading) */}
          <h1
            ref={heroHeadlineRef}
            className="text-[10vw] sm:text-[9vw] md:text-[8vw] lg:text-[7vw] xl:text-[6.5vw] 2xl:text-[100px] font-black text-white uppercase mb-8 md:mb-14 flex justify-center whitespace-nowrap tracking-[0.05em] sm:tracking-[0.1em] lg:tracking-[0.15em] w-full"
            style={{ perspective: '1000px' }}
          >
            {headlineText.split('').map((char, index) => (
              <span
                key={index}
                className={`letter inline-block transform-origin-bottom ${char === ' ' ? 'w-[2.5vw] sm:w-[3vw] lg:w-[4vw]' : ''}`}
                style={{ opacity: 0, transformStyle: 'preserve-3d' }}
              >
                {char}
              </span>
            ))}
          </h1>

          {/* Stats Bar (Numbers aur Details) */}
          <div ref={impactStatsRef} className="flex flex-wrap justify-center items-center gap-6 sm:gap-12 md:gap-20 lg:gap-32 w-full max-w-6xl mx-auto mt-2 px-4">
            {[
              { value: "98%", label: "Satisfaction", color: "from-purple-400 to-indigo-400" },
              { value: "50M+", label: "Interactions", color: "from-blue-400 to-cyan-400" },
              { value: "24/7", label: "Availability", color: "from-emerald-400 to-teal-400" }
            ].map((stat, i) => (
              <div key={i} className="stat-item flex flex-col items-center" style={{ opacity: 0 }}>
                <span className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black bg-clip-text text-transparent bg-gradient-to-tr ${stat.color} drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]`}>
                  {stat.value}
                </span>
                <span className="text-[9px] sm:text-[10px] md:text-xs text-neutral-400 mt-2 md:mt-3 uppercase tracking-[0.4em] font-semibold">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator (Niche chhota animated text) */}
        <div ref={scrollIndicatorRef} className="scroll-indicator absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 opacity-80 pointer-events-none">
          <span className="text-[10px] uppercase tracking-[0.4em] text-neutral-500 font-medium">Scroll to Drive</span>
        </div>

        {/* Car ki main image */}
        <div
          ref={carVisualRef}
          className="absolute top-[35vh] md:top-[40vh] left-1/2 transform -translate-x-1/2 w-[95vw] sm:w-[85vw] md:w-[70vw] lg:w-[55vw] max-w-5xl z-10 pointer-events-none drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)]"
          style={{ opacity: 0, transform: 'scale(0.8) translateY(100px)' }}
        >
          <img
            src="https://www.pngplay.com/wp-content/uploads/13/Rolls-Royce-Wraith-Transparent-Free-PNG.png"
            alt="Rolls Royce"
            className="w-full h-auto object-contain brightness-95 contrast-125"
          />
        </div>
      </section>

      {/* Niche wala secondary information section */}
      <section className="relative h-[5vh] w-full pointer-events-none">
        <div className="sticky top-[75vh] w-full flex flex-col items-center justify-center text-center px-4 z-30">
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-gray-200 to-gray-400 mb-6 uppercase tracking-[0.2em]">
            Elite Precision
          </h2>

          <p className="text-gray-200 max-w-3xl text-sm sm:text-lg md:text-xl font-light leading-relaxed">
            The intersection of luxury and technology. Every scroll is a deliberate move towards a more refined experience.
          </p>
        </div>
      </section>

      {/* Footer ke paas shadow/gradient wala effect */}
      <div className="absolute bottom-0 w-full h-64 bg-gradient-to-t from-[#030303] to-transparent z-10 pointer-events-none" />
    </main>
  );
}
