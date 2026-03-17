import { useEffect, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, MapPin, Compass, Send, Map } from 'lucide-react';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const mainRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const section2Ref = useRef<HTMLDivElement>(null);
  const section3Ref = useRef<HTMLDivElement>(null);
  const section4Ref = useRef<HTMLDivElement>(null);
  const section5Ref = useRef<HTMLDivElement>(null);
  const section6Ref = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  // Hero entrance animation (auto-play on load)
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
      
      // Left card entrance
      tl.fromTo('.hero-left-card', 
        { x: '-60vw', opacity: 1 }, 
        { x: 0, duration: 1.1 }, 
        0
      );
      
      // Right frame entrance
      tl.fromTo('.hero-right-frame', 
        { x: '60vw', opacity: 1 }, 
        { x: 0, duration: 1.1 }, 
        0
      );
      
      // Headline words
      tl.fromTo('.hero-headline-word', 
        { y: 24, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.03 }, 
        0.3
      );
      
      // Subheadline and CTA
      tl.fromTo('.hero-subtext', 
        { y: 16, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.06 }, 
        0.5
      );
      
      // Caption and rule
      tl.fromTo('.hero-caption', 
        { x: -12, opacity: 0 }, 
        { x: 0, opacity: 1, duration: 0.5 }, 
        0.7
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Scroll-driven animations for all sections
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Hero section - EXIT only (entrance handled on load)
      ScrollTrigger.create({
        trigger: heroRef.current,
        start: 'top top',
        end: '+=130%',
        pin: true,
        scrub: 0.5,
        onLeaveBack: () => {
          gsap.set('.hero-left-card, .hero-right-frame, .hero-headline-word, .hero-subtext, .hero-caption', {
            opacity: 1, x: 0, y: 0
          });
        },
        onUpdate: (self) => {
          const progress = self.progress;
          if (progress > 0.7) {
            const exitProgress = (progress - 0.7) / 0.3;
            gsap.set('.hero-left-card', { x: -55 * exitProgress + 'vw', opacity: 1 - exitProgress * 0.75 });
            gsap.set('.hero-right-frame', { x: 55 * exitProgress + 'vw', opacity: 1 - exitProgress * 0.75 });
            gsap.set('.hero-caption', { y: 10 * exitProgress + 'vh', opacity: 1 - exitProgress });
          }
        }
      });

      // Section 2: "Designed for the field"
      const section2Tl = gsap.timeline({
        scrollTrigger: {
          trigger: section2Ref.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.5,
        }
      });

      section2Tl.fromTo('.s2-card', 
        { y: '-40vh', opacity: 0 }, 
        { y: 0, opacity: 1, ease: 'none' }, 
        0
      );
      section2Tl.fromTo('.s2-headline', 
        { y: 18, opacity: 0 }, 
        { y: 0, opacity: 1, ease: 'none' }, 
        0.06
      );
      section2Tl.fromTo('.s2-body', 
        { y: 14, opacity: 0 }, 
        { y: 0, opacity: 1, ease: 'none' }, 
        0.1
      );
      section2Tl.fromTo('.s2-caption', 
        { x: '-10vw', opacity: 0 }, 
        { x: 0, opacity: 1, ease: 'none' }, 
        0.08
      );

      section2Tl.to('.s2-card', { y: '-30vh', opacity: 0, ease: 'power2.in' }, 0.7);
      section2Tl.to('.s2-caption', { y: '10vh', opacity: 0, ease: 'power2.in' }, 0.7);

      // Section 3: "Every contour counts"
      const section3Tl = gsap.timeline({
        scrollTrigger: {
          trigger: section3Ref.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.5,
        }
      });

      section3Tl.fromTo('.s3-card', 
        { y: '60vh', opacity: 0 }, 
        { y: 0, opacity: 1, ease: 'none' }, 
        0
      );
      section3Tl.fromTo('.s3-headline', 
        { y: 18, opacity: 0 }, 
        { y: 0, opacity: 1, ease: 'none' }, 
        0.08
      );
      section3Tl.fromTo('.s3-body', 
        { y: 14, opacity: 0 }, 
        { y: 0, opacity: 1, ease: 'none' }, 
        0.12
      );
      section3Tl.fromTo('.s3-caption', 
        { x: '10vw', opacity: 0 }, 
        { x: 0, opacity: 1, ease: 'none' }, 
        0.1
      );

      section3Tl.to('.s3-card', { y: '40vh', opacity: 0, ease: 'power2.in' }, 0.7);
      section3Tl.to('.s3-caption', { y: '-8vh', opacity: 0, ease: 'power2.in' }, 0.7);

      // Section 4: "Clarity under pressure"
      const section4Tl = gsap.timeline({
        scrollTrigger: {
          trigger: section4Ref.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.5,
        }
      });

      section4Tl.fromTo('.s4-card', 
        { x: '-60vw', opacity: 0 }, 
        { x: 0, opacity: 1, ease: 'none' }, 
        0
      );
      section4Tl.fromTo('.s4-headline', 
        { y: 18, opacity: 0 }, 
        { y: 0, opacity: 1, ease: 'none' }, 
        0.08
      );
      section4Tl.fromTo('.s4-body', 
        { y: 14, opacity: 0 }, 
        { y: 0, opacity: 1, ease: 'none' }, 
        0.12
      );
      section4Tl.fromTo('.s4-caption', 
        { x: '10vw', opacity: 0 }, 
        { x: 0, opacity: 1, ease: 'none' }, 
        0.1
      );

      section4Tl.to('.s4-card', { x: '-40vw', opacity: 0, ease: 'power2.in' }, 0.7);
      section4Tl.to('.s4-caption', { y: '-8vh', opacity: 0, ease: 'power2.in' }, 0.7);

      // Section 5: "From parkland to wilderness"
      const section5Tl = gsap.timeline({
        scrollTrigger: {
          trigger: section5Ref.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.5,
        }
      });

      section5Tl.fromTo('.s5-card', 
        { x: '60vw', opacity: 0 }, 
        { x: 0, opacity: 1, ease: 'none' }, 
        0
      );
      section5Tl.fromTo('.s5-headline', 
        { y: 18, opacity: 0 }, 
        { y: 0, opacity: 1, ease: 'none' }, 
        0.08
      );
      section5Tl.fromTo('.s5-body', 
        { y: 14, opacity: 0 }, 
        { y: 0, opacity: 1, ease: 'none' }, 
        0.12
      );
      section5Tl.fromTo('.s5-caption', 
        { x: '-10vw', opacity: 0 }, 
        { x: 0, opacity: 1, ease: 'none' }, 
        0.1
      );

      section5Tl.to('.s5-card', { x: '40vw', opacity: 0, ease: 'power2.in' }, 0.7);
      section5Tl.to('.s5-caption', { y: '-8vh', opacity: 0, ease: 'power2.in' }, 0.7);

      // Section 6: "Built with organisers"
      const section6Tl = gsap.timeline({
        scrollTrigger: {
          trigger: section6Ref.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.5,
        }
      });

      section6Tl.fromTo('.s6-card', 
        { y: '-40vh', opacity: 0 }, 
        { y: 0, opacity: 1, ease: 'none' }, 
        0
      );
      section6Tl.fromTo('.s6-headline', 
        { y: 18, opacity: 0 }, 
        { y: 0, opacity: 1, ease: 'none' }, 
        0.08
      );
      section6Tl.fromTo('.s6-body', 
        { y: 14, opacity: 0 }, 
        { y: 0, opacity: 1, ease: 'none' }, 
        0.12
      );
      section6Tl.fromTo('.s6-caption', 
        { x: '10vw', opacity: 0 }, 
        { x: 0, opacity: 1, ease: 'none' }, 
        0.1
      );

      section6Tl.to('.s6-card', { y: '-30vh', opacity: 0, ease: 'power2.in' }, 0.7);
      section6Tl.to('.s6-caption', { y: '10vh', opacity: 0, ease: 'power2.in' }, 0.7);

      // Contact section (flowing, not pinned)
      gsap.fromTo('.contact-headline', 
        { y: 18, opacity: 0 }, 
        { 
          y: 0, 
          opacity: 1, 
          scrollTrigger: {
            trigger: contactRef.current,
            start: 'top 80%',
            end: 'top 50%',
            scrub: 0.5,
          }
        }
      );

      gsap.fromTo('.contact-card-left', 
        { x: '-8vw', opacity: 0 }, 
        { 
          x: 0, 
          opacity: 1, 
          scrollTrigger: {
            trigger: contactRef.current,
            start: 'top 70%',
            end: 'top 40%',
            scrub: 0.5,
          }
        }
      );

      gsap.fromTo('.contact-card-right', 
        { x: '8vw', opacity: 0 }, 
        { 
          x: 0, 
          opacity: 1, 
          scrollTrigger: {
            trigger: contactRef.current,
            start: 'top 70%',
            end: 'top 40%',
            scrub: 0.5,
          }
        }
      );

      // Global snap for pinned sections
      const pinned = ScrollTrigger.getAll().filter(st => st.vars.pin).sort((a, b) => a.start - b.start);
      const maxScroll = ScrollTrigger.maxScroll(window);
      
      if (maxScroll && pinned.length > 0) {
        const pinnedRanges = pinned.map(st => ({
          start: st.start / maxScroll,
          end: (st.end ?? st.start) / maxScroll,
          center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
        }));

        ScrollTrigger.create({
          snap: {
            snapTo: (value) => {
              const inPinned = pinnedRanges.some(r => value >= r.start - 0.02 && value <= r.end + 0.02);
              if (!inPinned) return value;
              
              const target = pinnedRanges.reduce((closest, r) =>
                Math.abs(r.center - value) < Math.abs(closest - value) ? r.center : closest,
              pinnedRanges[0]?.center ?? 0);
              
              return target;
            },
            duration: { min: 0.15, max: 0.35 },
            delay: 0,
            ease: 'power2.out',
          }
        });
      }
    }, mainRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const states = [
    'New South Wales', 'Victoria', 'Queensland', 'Western Australia', 
    'South Australia', 'Tasmania', 'Australian Capital Territory', 'Northern Territory'
  ];

  return (
    <div ref={mainRef} className="relative">
      {/* Grain overlay */}
      <div className="grain-overlay" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-[100] px-[6vw] py-6 flex justify-between items-center">
        <div className="font-heading font-bold text-cream text-xl tracking-tight">
          ARE Mapping
        </div>
        <div className="hidden md:flex gap-8">
          <button onClick={() => scrollToSection(section2Ref)} className="text-cream/80 hover:text-gold transition-colors text-sm font-medium">
            Services
          </button>
          <button onClick={() => scrollToSection(section3Ref)} className="text-cream/80 hover:text-gold transition-colors text-sm font-medium">
            Process
          </button>
          <button onClick={() => scrollToSection(contactRef)} className="text-cream/80 hover:text-gold transition-colors text-sm font-medium">
            Contact
          </button>
        </div>
      </nav>

      {/* Section 1: Hero */}
      <section ref={heroRef} className="section-pinned z-10" style={{ backgroundColor: '#1B3A2F' }}>
        <img src="/hero_australian_forest.jpg" alt="Australian eucalyptus forest orienteering map terrain" className="bg-image" />
        <div className="vignette" />
        
        {/* Left white card */}
        <div className="hero-left-card absolute left-[6vw] top-[18vh] w-[44vw] h-[64vh] white-card shadow-card flex flex-col justify-center">
          <h1 className="font-heading font-extrabold text-forest text-[clamp(32px,4vw,56px)] leading-[0.95] tracking-[-0.02em] mb-6">
            <span className="hero-headline-word inline-block">Maps</span>{' '}
            <span className="hero-headline-word inline-block">that</span>{' '}
            <span className="hero-headline-word inline-block">move</span>{' '}
            <span className="hero-headline-word inline-block">people.</span>
          </h1>
          <p className="hero-subtext text-sage-dark text-[clamp(14px,1.2vw,18px)] leading-relaxed mb-8 max-w-[90%]">
            Professional orienteering map making and cartography services across Australia. Specialising in Australian bush terrain, rogaine mapping, school orienteering programs, and adventure racing course design.
          </p>
          <button 
            onClick={() => scrollToSection(section2Ref)}
            className="hero-subtext btn-hover bg-gold text-forest font-semibold px-6 py-3 rounded-md w-fit text-sm"
          >
            Explore our mapping services
          </button>
        </div>

        {/* Right framed media */}
        <div className="hero-right-frame absolute left-[56vw] top-[18vh] w-[38vw] h-[64vh] border border-cream/20 rounded-[10px] overflow-hidden">
          <img src="/orienteer_australian.jpg" alt="Orienteering athlete reading map in Australian terrain" className="w-full h-full object-cover" />
        </div>

        {/* Bottom-left caption */}
        <div className="hero-caption absolute left-[6vw] bottom-[8vh]">
          <div className="gold-rule w-[72px] mb-3" />
          <p className="caption-label text-cream mb-1">AUSTRALIA-WIDE ORIENTEERING MAPS • ROGAINE • ADVENTURE RACING</p>
          <p className="micro-line text-cream/70">Serving all states: NSW, VIC, QLD, WA, SA, TAS, ACT, NT</p>
        </div>
      </section>

      {/* Section 2: "Designed for the field" */}
      <section ref={section2Ref} className="section-pinned z-20" style={{ backgroundColor: '#1B3A2F' }}>
        <img src="/trail_runner_aus.jpg" alt="Trail running in Australian bush terrain" className="bg-image" />
        <div className="vignette" />

        {/* Top-center white card */}
        <div className="s2-card absolute left-1/2 top-[10vh] -translate-x-1/2 w-[min(520px,46vw)] white-card shadow-card">
          <h2 className="s2-headline font-heading font-extrabold text-forest text-[clamp(28px,3vw,48px)] leading-[1] tracking-[-0.01em] mb-4">
            Designed for Australian conditions.
          </h2>
          <p className="s2-body text-sage-dark text-[clamp(14px,1.1vw,16px)] leading-relaxed">
            Waterproof orienteering maps, high-contrast printing, and terrain-tested clarity for Australian events. From Sydney's sandstone to Tasmania's wild terrain, we create maps that perform in harsh sun, rain, and the unique challenges of the Australian bush.
          </p>
        </div>

        {/* Bottom-left caption */}
        <div className="s2-caption absolute left-[6vw] bottom-[8vh]">
          <div className="gold-rule w-[72px] mb-3" />
          <p className="caption-label text-cream mb-1">ORIENTEERING MAP PRINTING & DIGITAL</p>
          <p className="micro-line text-cream/70">Field-tested across all Australian states.</p>
        </div>
      </section>

      {/* Section 3: "Every contour counts" */}
      <section ref={section3Ref} className="section-pinned z-30" style={{ backgroundColor: '#1B3A2F' }}>
        <img src="/mountains_aus.jpg" alt="Australian mountain orienteering terrain" className="bg-image" />
        <div className="vignette" />

        {/* Bottom-center white card */}
        <div className="s3-card absolute left-1/2 bottom-[10vh] -translate-x-1/2 w-[min(560px,52vw)] white-card shadow-card">
          <h2 className="s3-headline font-heading font-extrabold text-forest text-[clamp(28px,3vw,48px)] leading-[1] tracking-[-0.01em] mb-4">
            Every contour counts.
          </h2>
          <p className="s3-body text-sage-dark text-[clamp(14px,1.1vw,16px)] leading-relaxed">
            Professional orienteering cartography that captures the detail Australian terrain demands. Granite boulders, creek lines, spur-gully systems, rock outcrops, and vegetation boundaries—mapped with precision for foot-O, MTB-O, and ski orienteering events.
          </p>
        </div>

        {/* Top-right caption */}
        <div className="s3-caption absolute right-[6vw] top-[10vh] text-right">
          <div className="gold-rule w-[72px] mb-3 ml-auto" />
          <p className="caption-label text-cream mb-1">ISOM & AS COMPLIANT MAPPING</p>
          <p className="micro-line text-cream/70">Orienteering Australia approved standards.</p>
        </div>
      </section>

      {/* Section 4: "Clarity under pressure" */}
      <section ref={section4Ref} className="section-pinned z-40" style={{ backgroundColor: '#1B3A2F' }}>
        <img src="/runner_closeup_aus.jpg" alt="Orienteering navigation on Australian trail" className="bg-image" />
        <div className="vignette" />

        {/* Bottom-left white card */}
        <div className="s4-card absolute left-[6vw] bottom-[10vh] w-[min(520px,46vw)] white-card shadow-card">
          <h2 className="s4-headline font-heading font-extrabold text-forest text-[clamp(28px,3vw,48px)] leading-[1] tracking-[-0.01em] mb-4">
            Clarity under pressure.
          </h2>
          <p className="s4-body text-sage-dark text-[clamp(14px,1.1vw,16px)] leading-relaxed">
            Smart symbol hierarchy, minimum clutter, and legible type—built for high-speed navigation in harsh Australian light. Our orienteering maps are tested with elite Australian athletes and refined for maximum readability at race pace.
          </p>
        </div>

        {/* Top-right caption */}
        <div className="s4-caption absolute right-[6vw] top-[10vh] text-right">
          <div className="gold-rule w-[72px] mb-3 ml-auto" />
          <p className="caption-label text-cream mb-1">RACE-TESTED READABILITY</p>
          <p className="micro-line text-cream/70">From club events to national championships.</p>
        </div>
      </section>

      {/* Section 5: "From parkland to wilderness" */}
      <section ref={section5Ref} className="section-pinned z-50" style={{ backgroundColor: '#1B3A2F' }}>
        <img src="/valley_aus.jpg" alt="Australian outback orienteering terrain" className="bg-image" />
        <div className="vignette" />

        {/* Bottom-right white card */}
        <div className="s5-card absolute right-[6vw] bottom-[10vh] w-[min(520px,46vw)] white-card shadow-card">
          <h2 className="s5-headline font-heading font-extrabold text-forest text-[clamp(28px,3vw,48px)] leading-[1] tracking-[-0.01em] mb-4">
            All Australian terrain. All states.
          </h2>
          <p className="s5-body text-sage-dark text-[clamp(14px,1.1vw,16px)] leading-relaxed">
            Sprint orienteering maps in Melbourne parks and Sydney suburbs. Middle and long distance in Victorian High Country, Queensland rainforest, and Tasmanian wilderness. Rogaine coverage from the Red Centre to the Victorian Alps. We map Australia.
          </p>
        </div>

        {/* Top-left caption */}
        <div className="s5-caption absolute left-[6vw] top-[10vh]">
          <div className="gold-rule w-[72px] mb-3" />
          <p className="caption-label text-cream mb-1">NSW • VIC • QLD • WA • SA • TAS • ACT • NT</p>
          <p className="micro-line text-cream/70">Schools, clubs, state championships & nationals.</p>
        </div>
      </section>

      {/* Section 6: "Built with organisers" */}
      <section ref={section6Ref} className="section-pinned z-[60]" style={{ backgroundColor: '#1B3A2F' }}>
        <img src="/forest_walk_aus.jpg" alt="Australian orienteering event planning" className="bg-image" />
        <div className="vignette" />

        {/* Top-left white card */}
        <div className="s6-card absolute left-[6vw] top-[10vh] w-[min(520px,46vw)] white-card shadow-card">
          <h2 className="s6-headline font-heading font-extrabold text-forest text-[clamp(28px,3vw,48px)] leading-[1] tracking-[-0.01em] mb-4">
            Built with Australian organisers.
          </h2>
          <p className="s6-body text-sage-dark text-[clamp(14px,1.1vw,16px)] leading-relaxed">
            We work with Orienteering Australia, state orienteering associations, local clubs, schools, and event organisers nationwide. Course design consultation, control placement advice, and print-ready map delivery—on time, every time.
          </p>
        </div>

        {/* Bottom-right caption */}
        <div className="s6-caption absolute right-[6vw] bottom-[8vh] text-right">
          <div className="gold-rule w-[72px] mb-3 ml-auto" />
          <p className="caption-label text-cream mb-1">EVENT PLANNING • MAP DELIVERY • SUPPORT</p>
          <p className="micro-line text-cream/70">From first survey to race day, Australia-wide.</p>
        </div>
      </section>

      {/* Section 7: Contact */}
      <section ref={contactRef} className="relative z-[70] min-h-screen section-light py-[10vh] px-[6vw]">
        {/* Headline */}
        <div className="contact-headline mb-12">
          <h2 className="font-heading font-extrabold text-forest text-[clamp(36px,4.5vw,64px)] leading-[0.95] tracking-[-0.02em] mb-3">
            Get your Australian orienteering map quote.
          </h2>
          <p className="text-sage-dark text-lg">Professional cartography services across all Australian states and territories.</p>
        </div>

        {/* States grid */}
        <div className="mb-10">
          <p className="caption-label text-sage-dark mb-4">SERVING ALL AUSTRALIAN STATES & TERRITORIES</p>
          <div className="flex flex-wrap gap-3">
            {states.map((state) => (
              <span key={state} className="px-4 py-2 bg-forest/10 text-forest text-sm rounded-full font-medium">
                {state}
              </span>
            ))}
          </div>
        </div>

        {/* Two cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-[1200px]">
          {/* Contact info card */}
          <div className="contact-card-left white-card shadow-card">
            <div className="flex items-center gap-3 mb-6">
              <Compass className="w-6 h-6 text-gold" />
              <h3 className="font-heading font-bold text-forest text-xl">Contact ARE Mapping</h3>
            </div>
            
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-gold mt-0.5" />
                <div>
                  <p className="caption-label text-sage-dark mb-1">Email</p>
                  <a href="mailto:aremapping@gmail.com" className="text-forest hover:text-gold transition-colors font-medium">
                    aremapping@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold mt-0.5" />
                <div>
                  <p className="caption-label text-sage-dark mb-1">Coverage</p>
                  <p className="text-forest">Australia-wide orienteering map services</p>
                </div>
              </div>

              <div className="pt-4 border-t border-forest/10">
                <p className="caption-label text-sage-dark mb-3">Our Services</p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    'Orienteering Maps',
                    'Rogaine Maps', 
                    'Adventure Racing',
                    'School Programs',
                    'Tourism Maps',
                    'Event Cartography',
                    'Course Design',
                    'Map Printing'
                  ].map((service) => (
                    <div key={service} className="flex items-center gap-2 text-forest text-sm">
                      <Map className="w-3 h-3 text-gold" />
                      {service}
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <p className="text-sage-dark text-sm">
                  <span className="font-medium text-forest">Typical delivery:</span> 2–6 weeks depending on terrain complexity and map area.
                </p>
              </div>
            </div>
          </div>

          {/* Form card */}
          <div className="contact-card-right white-card shadow-card">
            <div className="flex items-center gap-3 mb-6">
              <Send className="w-6 h-6 text-gold" />
              <h3 className="font-heading font-bold text-forest text-xl">Request a quote</h3>
            </div>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="caption-label text-sage-dark mb-2 block">Name</label>
                  <input type="text" className="form-input text-forest" placeholder="Your name" />
                </div>
                <div>
                  <label className="caption-label text-sage-dark mb-2 block">Email</label>
                  <input type="email" className="form-input text-forest" placeholder="your@email.com" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="caption-label text-sage-dark mb-2 block">Service Type</label>
                  <select className="form-input text-forest">
                    <option value="">Select service</option>
                    <option value="orienteering">Orienteering Map</option>
                    <option value="rogaine">Rogaine Map</option>
                    <option value="adventure">Adventure Racing</option>
                    <option value="schools">School Program</option>
                    <option value="tourism">Tourism Map</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="caption-label text-sage-dark mb-2 block">State/Territory</label>
                  <select className="form-input text-forest">
                    <option value="">Select location</option>
                    <option value="nsw">New South Wales</option>
                    <option value="vic">Victoria</option>
                    <option value="qld">Queensland</option>
                    <option value="wa">Western Australia</option>
                    <option value="sa">South Australia</option>
                    <option value="tas">Tasmania</option>
                    <option value="act">Australian Capital Territory</option>
                    <option value="nt">Northern Territory</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="caption-label text-sage-dark mb-2 block">Event Details</label>
                <textarea className="form-input text-forest min-h-[120px] resize-none" placeholder="Tell us about your orienteering event, terrain type, map area size, and any specific requirements..." />
              </div>

              <button type="submit" className="btn-hover w-full bg-gold text-forest font-semibold py-3 rounded-md flex items-center justify-center gap-2">
                <Send className="w-4 h-4" />
                Request your map quote
              </button>
            </form>
          </div>
        </div>

        {/* SEO Keywords Section */}
        <div className="mt-12 pt-8 border-t border-forest/10">
          <p className="caption-label text-sage-dark mb-4">AUSTRALIAN ORIENTEERING MAPPING SERVICES</p>
          <div className="flex flex-wrap gap-2 text-xs text-sage-dark">
            {[
              'orienteering maps Australia',
              'orienteering cartography',
              'rogaine mapping',
              'orienteering map making',
              'Australian orienteering',
              'orienteering course design',
              'adventure racing maps',
              'school orienteering programs',
              'foot orienteering',
              'MTB orienteering',
              'orienteering event maps',
              'orienteering map printing',
              'orienteering NSW',
              'orienteering Victoria',
              'orienteering Queensland',
              'orienteering Tasmania',
              'orienteering WA',
              'orienteering SA',
              'orienteering ACT',
              'orienteering NT',
              'Orienteering Australia',
              'orienteering club maps',
              'orienteering championship maps',
              'bush orienteering',
              'sprint orienteering maps',
              'orienteering terrain mapping'
            ].map((keyword) => (
              <span key={keyword} className="px-2 py-1 bg-forest/5 rounded">
                {keyword}
              </span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-forest/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="font-heading font-bold text-forest text-lg">
            ARE Mapping
          </div>
          <div className="flex gap-6 text-sm text-sage-dark">
            <button onClick={() => scrollToSection(section2Ref)} className="hover:text-gold transition-colors">Services</button>
            <button onClick={() => scrollToSection(section3Ref)} className="hover:text-gold transition-colors">Process</button>
            <button onClick={() => scrollToSection(contactRef)} className="hover:text-gold transition-colors">Contact</button>
          </div>
          <p className="text-sage-dark text-sm">
            © {new Date().getFullYear()} ARE Mapping. Australia-wide orienteering cartography.
          </p>
        </div>
      </section>
    </div>
  );
}

export default App;
