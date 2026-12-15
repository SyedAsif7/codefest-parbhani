import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useReducedMotion, useInView, animate } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Train,
  MapPin,
  Ticket,
  Menu,
  X,
  ArrowRight,
  ArrowDown,
  Users,
  Layers,
  Clock,
  Sparkles,
  Check,
  ChevronDown,
  Globe,
  Cpu,
  Award,
  Camera,
  Lightbulb,
  Rocket,
  Phone,
  Mail,
  MessageCircle,
  Instagram,
  ExternalLink,
} from 'lucide-react';
import { EVENT_CONFIG } from './config/eventConfig';
import { SectionHeader } from './components/SectionHeader';
import {
  HeroTrainIllustration,
  TrainWindowGraphic,
  NightStationSkyline,
} from './components/RailwayArtwork';
import { TicketKiosk } from './components/TicketKiosk';

const NAV_LINKS = [
  { id: 'station', label: 'Station' },
  { id: 'platforms', label: 'Platforms' },
  { id: 'ticket-kiosk', label: 'Ticket Kiosk' },
  { id: 'speakers', label: 'Speakers' },
  { id: 'timetable', label: 'Timetable' },
  { id: 'partners', label: 'Partners' },
  { id: 'crew', label: 'Crew' },
  { id: 'faq', label: 'FAQ' },
];

const AnimatedCounter: React.FC<{ target: number; suffix?: string }> = ({ target, suffix = '' }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const shouldReduceMotion = useReducedMotion();
  const [val, setVal] = useState(shouldReduceMotion ? target : 0);

  useEffect(() => {
    if (!inView || shouldReduceMotion) {
      setVal(target);
      return;
    }
    const controls = animate(0, target, {
      duration: 1.2,
      ease: 'easeOut',
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, target, shouldReduceMotion]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
};

export function App() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const trainX = useTransform(scrollYProgress, [0, 1], ['0%', '92%']);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('station');
  const [stamps, setStamps] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [mapModalOpen, setMapModalOpen] = useState(false);
  const [istTime, setIstTime] = useState('');

  // Filters & Accordions
  const [timetableFilter, setTimetableFilter] = useState<string>('All');
  const [zoneFilter, setZoneFilter] = useState<string>('All');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Newsletter state
  const [email, setEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'submitting' | 'error' | 'success'>('idle');

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  // Live IST Clock
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const formatted = now.toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      });
      setIstTime(`${formatted} IST`);
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  // Scrollspy
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveNav(NAV_LINKS[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleStamp = (id: string, label: string) => {
    if (stamps.includes(id)) {
      showToast(`Already stamped: ${label}`);
      return;
    }
    if (stamps.length >= 4) {
      showToast('Railway Pass is already 4/4 complete! 🎉');
      return;
    }
    const next = [...stamps, id];
    setStamps(next);
    showToast(`Stamped "${label}" (${next.length}/4)`);
    if (next.length === 4 && !shouldReduceMotion) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.85 },
      });
    }
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Please enter a valid email address.');
      return;
    }
    if (!EVENT_CONFIG.brand.newsletterEndpoint) {
      setNewsletterStatus('error');
      showToast('Newsletter endpoint not configured yet. Join our WhatsApp or KonfHub for instant alerts.');
      return;
    }
    setNewsletterStatus('submitting');
    try {
      const res = await fetch(EVENT_CONFIG.brand.newsletterEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setNewsletterStatus('success');
        setEmail('');
        showToast('Subscribed! You will be alerted when tickets drop.');
      } else {
        setNewsletterStatus('error');
        showToast('Subscription failed. Please try again later.');
      }
    } catch {
      setNewsletterStatus('error');
      showToast('Network error. Please try again later.');
    }
  };

  const filteredTimetable =
    timetableFilter === 'All'
      ? EVENT_CONFIG.timetable
      : EVENT_CONFIG.timetable.filter((r) => r.category === timetableFilter);

  const filteredZones =
    zoneFilter === 'All'
      ? EVENT_CONFIG.zones
      : EVENT_CONFIG.zones.filter((z) => z.category === zoneFilter);

  return (
    <div className="min-h-screen bg-white text-[#0B192C]">
      {/* 1. STICKY NAV + SCROLL-LINKED TRAIN LINE */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#E2E8F0]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <a href="#station" className="flex shrink-0 items-center whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-[#FF5A1F] rounded-lg">
            <img
              src="/codefest-logo.png"
              alt="CODEFEST"
              className="h-8 sm:h-9 w-auto object-contain"
            />
          </a>

          <nav className="hidden lg:flex items-center gap-6" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative whitespace-nowrap py-1 text-sm font-medium transition-colors ${
                  activeNav === link.id ? 'text-[#0B192C] font-semibold' : 'text-slate-600 hover:text-[#0B192C]'
                }`}
              >
                {link.label}
                {activeNav === link.id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#FF5A1F]"
                  />
                )}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <a
              href={EVENT_CONFIG.brand.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex whitespace-nowrap items-center gap-2 rounded-full bg-[#0B192C] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-[#FF5A1F]"
            >
              Book Ticket 🚂
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden rounded-xl border border-slate-200 p-2 text-[#0B192C]"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Dashed railway line with scroll-linked train engine */}
        <div className="relative h-5 w-full bg-[#F4F7FA] border-t border-slate-200/70 overflow-hidden">
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-t-2 border-dashed border-slate-300" />
          <motion.div
            style={shouldReduceMotion ? undefined : { left: trainX }}
            className="absolute top-1/2 -translate-y-1/2 flex items-center"
          >
            <svg width="28" height="14" viewBox="0 0 28 14" fill="none" aria-hidden="true">
              {/* Engine body */}
              <path d="M2 3 H19 L25 7.5 V11 H2 V3 Z" fill="#FF5A1F" />
              {/* Cabin */}
              <rect x="3" y="1" width="7" height="3" rx="1" fill="#0B192C" />
              {/* Windshield */}
              <path d="M18 4 L23 7.5 H18 V4 Z" fill="#E0F2FE" />
              {/* Headlight */}
              <circle cx="25.5" cy="9" r="1.2" fill="#FDE047" />
              {/* Wheels */}
              <circle cx="6.5" cy="11.5" r="2" fill="#0B192C" />
              <circle cx="13.5" cy="11.5" r="2" fill="#0B192C" />
              <circle cx="20.5" cy="11.5" r="2" fill="#0B192C" />
            </svg>
          </motion.div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden overflow-hidden border-t border-slate-200 bg-white px-4 py-4"
            >
              <div className="flex flex-col gap-3">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`rounded-xl px-3 py-2 text-sm font-medium ${
                      activeNav === link.id ? 'bg-[#FF5A1F]/10 text-[#FF5A1F] font-semibold' : 'text-slate-700'
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href={EVENT_CONFIG.brand.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#0B192C] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  Book Ticket 🚂
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* 2. HERO */}
        <section
          id="station"
          className="relative overflow-hidden bg-gradient-to-b from-[#E0F2FE]/60 via-white to-[#FFEDD5]/30 pt-12 pb-16 sm:pt-16 sm:pb-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5A1F]/40 bg-white/90 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#FF5A1F] shadow-sm">
                  Train No. 2026 · Parbhani Junction · Marathwada&apos;s biggest AI festival
                </span>

                {/* Giant CODEFEST lockup + Yellow Station Nameboard */}
                <div className="space-y-3">
                  <img
                    src="/codefest-logo.png"
                    alt="CODEFEST"
                    className="h-14 sm:h-16 w-auto object-contain mix-blend-multiply"
                  />
                  <div className="inline-flex flex-wrap items-center gap-3 rounded-xl border-2 border-[#0B192C] bg-[#FDE047] px-4 py-2 shadow-sm">
                    <span className="font-mono text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#0B192C]">
                      PARBHANI JUNCTION (PBN) | 2026
                    </span>
                    <span className="text-sm font-bold text-[#0B192C]/90">
                      {EVENT_CONFIG.brand.marathiName}
                    </span>
                  </div>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0B192C] leading-[1.06]">
                  From Parbhani Junction,
                  <br />
                  <span className="text-[#FF5A1F]">For What&apos;s Next</span>
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  Check in at Parbhani Tech Junction, print your souvenir express ticket, pick a
                  platform, and ship a real AI project on your own custom domain — all in one
                  unforgettable day.
                </p>

                <div className="flex flex-wrap gap-4 pt-2">
                  <a
                    href={EVENT_CONFIG.brand.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full bg-[#FF5A1F] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-[#FF5A1F]/25 transition hover:bg-[#e54e16]"
                  >
                    Book your ticket
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                  <a
                    href="#timetable"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm sm:text-base font-semibold text-[#0B192C] transition hover:bg-slate-50"
                  >
                    Check platform timetable
                    <ArrowDown className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <HeroTrainIllustration />
              </div>
            </div>
          </div>
        </section>

        {/* 3. INFO STRIP */}
        <section className="border-y border-[#E2E8F0] bg-white py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
              {[
                { icon: Users, value: '300+', label: 'Expected Passengers', color: '#FF5A1F' },
                { icon: Layers, value: '4 Platforms', label: 'Explore to Live Launch', color: '#1A73E8' },
                { icon: Clock, value: '1 Full Day', label: EVENT_CONFIG.schedule.time, color: '#16A34A' },
                { icon: Ticket, value: EVENT_CONFIG.passes.studentExpress.price, label: 'Student Express Pass', color: '#F59E0B' },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center gap-4">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
                    style={{ backgroundColor: `${stat.color}15`, color: stat.color }}
                  >
                    <stat.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-display text-xl sm:text-2xl font-extrabold text-[#0B192C]">
                      {stat.label === 'Expected Passengers' ? (
                        <AnimatedCounter target={300} suffix="+" />
                      ) : stat.label === 'Explore to Live Launch' ? (
                        <>
                          <AnimatedCounter target={4} /> Platforms
                        </>
                      ) : (
                        stat.value
                      )}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-500">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. DEPARTURE BOARD (NAVY) */}
        <section className="bg-[#0B192C] py-12 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-[28px] border border-slate-800 bg-slate-900/90 p-6 sm:p-8 shadow-2xl">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
                <span className="font-mono text-xs uppercase tracking-widest text-[#FF5A1F]">
                  ● LIVE STATION DEPARTURE BOARD
                </span>
                <span className="font-mono text-xs sm:text-sm font-bold text-amber-300">
                  {istTime || '11:00:00 AM IST'}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-5 font-mono">
                {[
                  { label: 'TRAIN NO.', value: '2026' },
                  { label: 'EXPRESS', value: 'CODEFEST AI' },
                  { label: 'ROUTE', value: 'PBN JN ➔ AI' },
                  { label: 'PLATFORM', value: '01 - 04' },
                  { label: 'STATUS', value: 'BOARDING OPEN', highlight: true },
                ].map((cell) => (
                  <div
                    key={cell.label}
                    className="rounded-2xl border border-slate-800 bg-[#0B192C] p-4"
                  >
                    <p className="text-[10px] uppercase tracking-wider text-slate-400">
                      {cell.label}
                    </p>
                    <p
                      className={`mt-1 text-sm sm:text-base font-bold ${
                        cell.highlight ? 'text-[#16A34A]' : 'text-white'
                      }`}
                    >
                      {cell.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. LUGGAGE & PARCEL VAN BELT */}
        <section className="bg-[#F4F7FA] py-10 border-b border-[#E2E8F0] overflow-hidden">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-4 flex items-center justify-between">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
              PARCEL VAN BELT · CLICK ANY TAG TO STAMP YOUR RAILWAY PASS ({stamps.length}/4)
            </p>
          </div>
          <div className="marquee-wrapper overflow-hidden py-2">
            <div className="animate-marquee flex gap-4 px-4">
              {[...EVENT_CONFIG.parcelTags, ...EVENT_CONFIG.parcelTags].map((tag, idx) => {
                const isStamped = stamps.includes(tag.id);
                return (
                  <button
                    key={`${tag.id}-${idx}`}
                    type="button"
                    onClick={() => handleStamp(tag.id, tag.label)}
                    className={`inline-flex shrink-0 items-center gap-2.5 rounded-full border px-5 py-2.5 font-mono text-xs sm:text-sm font-bold transition hover:-translate-y-0.5 ${
                      isStamped
                        ? 'border-[#16A34A] bg-[#16A34A]/10 text-[#16A34A]'
                        : 'border-[#E2E8F0] bg-white text-[#0B192C] shadow-sm hover:border-[#FF5A1F]'
                    }`}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: tag.color }}
                    />
                    {tag.label}
                    {isStamped && <Check className="h-3.5 w-3.5" />}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. THEME & JOURNEY */}
        <section className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6">
                <SectionHeader
                  pill="THE JOURNEY"
                  titleLine1="One ticket, four platforms,"
                  titleLine2="one very full day."
                  description="Students from Parbhani, Nanded, Hingoli, Jalna, and Latur no longer need to board an overnight train to Pune, Mumbai, or Nagpur to learn cutting-edge AI. The express now stops right here."
                />
              </div>
              <div className="lg:col-span-6">
                <TrainWindowGraphic>
                  <div className="rounded-2xl bg-white/95 p-6 shadow-md border border-slate-200">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5A1F]/10 px-3 py-1 font-mono text-xs font-bold text-[#FF5A1F]">
                      <Globe className="h-3.5 w-3.5" /> INCLUDED WITH PASS
                    </span>
                    <h3 className="mt-3 font-display text-xl font-extrabold text-[#0B192C]">
                      {EVENT_CONFIG.claims.freeDomainTitle}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600">
                      Powered by <strong>{EVENT_CONFIG.claims.freeDomainPartner}</strong>.{' '}
                      {EVENT_CONFIG.claims.freeDomainNote}.
                    </p>
                  </div>
                </TrainWindowGraphic>
              </div>
            </div>

            {/* 4 Connected Step Cards */}
            <div className="relative mt-16">
              <div className="hidden lg:block absolute top-1/2 left-8 right-8 -translate-y-1/2 border-t-2 border-dashed border-slate-300 pointer-events-none" />
              <motion.div
                initial={shouldReduceMotion ? false : { x: '0%' }}
                whileInView={shouldReduceMotion ? undefined : { x: '100%' }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1.6, ease: 'easeInOut' }}
                className="hidden lg:flex absolute top-1/2 left-8 right-16 -translate-y-1/2 pointer-events-none"
              >
                <span className="rounded-full bg-white p-1.5 shadow-sm border border-slate-200 text-[#FF5A1F]">
                  <Train className="h-4 w-4" />
                </span>
              </motion.div>
              <div className="relative z-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { step: '01', title: 'Check in at the platform gate', desc: 'Scan your KonfHub pass and collect your souvenir boarding stub.' },
                  { step: '02', title: 'Board your platform', desc: 'Pick PF-01 to PF-04 based on your curiosity and skill level.' },
                  { step: '03', title: 'Collect platform stamps', desc: 'Tap platforms and parcel tags to fill your 4/4 Railway Pass.' },
                  { step: '04', title: 'Reach the destination', desc: 'Deploy your AI project live on your own Namefi custom domain.' },
                ].map((item) => (
                  <div key={item.step} className="card-editorial p-6">
                    <span className="font-mono text-xs font-bold text-[#FF5A1F]">STEP {item.step}</span>
                    <h3 className="mt-2 font-display text-lg font-extrabold text-[#0B192C]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <blockquote className="mt-14 mx-auto max-w-2xl text-center font-display text-xl sm:text-2xl font-bold text-[#0B192C]">
              &ldquo;You don&apos;t need a metro city PIN code to build world-class AI.&rdquo;
            </blockquote>
          </div>
        </section>

        {/* 7. PLATFORMS */}
        <section id="platforms" className="bg-[#F4F7FA] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              pill="4 ACTIVE PLATFORMS"
              titleLine1="Pick your platform,"
              titleLine2="stamp your pass."
              description="Click any platform card to stamp your Railway Pass and explore what you will build."
            />

            <div className="grid gap-6 md:grid-cols-2">
              {EVENT_CONFIG.platforms.map((pf) => {
                const stamped = stamps.includes(pf.id);
                return (
                  <motion.div
                    key={pf.id}
                    whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                    onClick={() => handleStamp(pf.id, `${pf.code}: ${pf.title}`)}
                    className={`card-editorial cursor-pointer p-7 transition-all hover:shadow-xl ${
                      stamped ? 'ring-2 ring-[#16A34A]' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className="rounded-full px-3.5 py-1 font-mono text-xs font-bold text-white"
                        style={{ backgroundColor: pf.color }}
                      >
                        {pf.code}
                      </span>
                      <span className="font-mono text-xs font-semibold text-slate-500">
                        {stamped ? '✓ STAMPED' : 'CLICK TO STAMP'}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-extrabold text-[#0B192C]">
                      {pf.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-500">{pf.subtitle}</p>
                    <ul className="mt-5 space-y-2.5">
                      {pf.topics.map((topic) => (
                        <li key={topic} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <Check className="h-4 w-4 shrink-0 mt-0.5" style={{ color: pf.color }} />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 8. TICKET KIOSK */}
        <section id="ticket-kiosk" className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              pill="SELF CHECK-IN KIOSK"
              titleLine1="Print your souvenir"
              titleLine2="express ticket."
              description="Type your name, choose your platform, and download your personalised Parbhani Junction boarding pass."
            />
            <TicketKiosk onToast={showToast} />
          </div>
        </section>

        {/* 9. COACHES & PASSES */}
        <section className="bg-[#F4F7FA] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              pill="COACHES & PASSES"
              titleLine1="Choose your coach"
              titleLine2="for the AI Express."
              description="Transparent student-friendly passes. Ticket prices will be announced soon on KonfHub."
            />

            <div className="grid gap-8 lg:grid-cols-2">
              {/* Student Express */}
              <div className="card-editorial p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#FF5A1F]/10 px-3 py-1 font-mono text-xs font-bold text-[#FF5A1F]">
                      {EVENT_CONFIG.passes.studentExpress.badge}
                    </span>
                    <span className="font-mono text-xs font-bold text-slate-500">
                      BOARDING PASS 🚂
                    </span>
                  </div>
                  <p className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-[#FF5A1F]">
                    {EVENT_CONFIG.passes.studentExpress.price}
                  </p>
                  <div className="my-5 flex items-center justify-between gap-3 border-y border-dashed border-slate-200 py-3 font-mono text-xs font-bold text-[#0B192C]">
                    <span>PBN JN</span>
                    <span className="flex-1 border-t-2 border-dashed border-slate-300 relative flex justify-center">
                      <span className="-mt-2.5 bg-white px-1.5 text-[#FF5A1F]">🚂</span>
                    </span>
                    <span>AI FUTURE</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-extrabold text-[#0B192C]">
                    {EVENT_CONFIG.passes.studentExpress.name}
                  </h3>
                  <ul className="mt-6 space-y-3">
                    {EVENT_CONFIG.passes.studentExpress.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="h-4 w-4 shrink-0 mt-0.5 text-[#16A34A]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-8 pt-6 border-t border-dashed border-slate-200">
                  <a
                    href={EVENT_CONFIG.brand.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition ${
                      EVENT_CONFIG.passes.studentExpress.soldOut
                        ? 'bg-slate-200 text-slate-500 pointer-events-none'
                        : 'bg-[#FF5A1F] text-white hover:bg-[#e54e16]'
                    }`}
                  >
                    {EVENT_CONFIG.passes.studentExpress.soldOut ? 'Sold out' : 'Book Student Pass →'}
                  </a>
                </div>
              </div>

              {/* VIP & Builder Coach */}
              <div className="rounded-[28px] bg-[#0B192C] p-8 text-white shadow-xl flex flex-col justify-between border border-slate-800">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#FF5A1F] px-3 py-1 font-mono text-xs font-bold text-white">
                      {EVENT_CONFIG.passes.vipBuilder.badge}
                    </span>
                    <span className="font-mono text-xs font-bold text-slate-400">
                      BOARDING PASS 🚂
                    </span>
                  </div>
                  <p className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-[#FF5A1F]">
                    {EVENT_CONFIG.passes.vipBuilder.price}
                  </p>
                  <div className="my-5 flex items-center justify-between gap-3 border-y border-dashed border-slate-700 py-3 font-mono text-xs font-bold text-white">
                    <span>PBN JN</span>
                    <span className="flex-1 border-t-2 border-dashed border-slate-600 relative flex justify-center">
                      <span className="-mt-2.5 bg-[#0B192C] px-1.5 text-[#FF5A1F]">🚂</span>
                    </span>
                    <span>AI FUTURE</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-extrabold text-white">
                    {EVENT_CONFIG.passes.vipBuilder.name}
                  </h3>
                  <ul className="mt-6 space-y-3">
                    {EVENT_CONFIG.passes.vipBuilder.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <Check className="h-4 w-4 shrink-0 mt-0.5 text-[#FF5A1F]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-8 pt-6 border-t border-dashed border-slate-700">
                  <a
                    href={EVENT_CONFIG.brand.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition ${
                      EVENT_CONFIG.passes.vipBuilder.soldOut
                        ? 'bg-slate-700 text-slate-400 pointer-events-none'
                        : 'bg-white text-[#0B192C] hover:bg-slate-100'
                    }`}
                  >
                    {EVENT_CONFIG.passes.vipBuilder.soldOut ? 'Sold out' : 'Book VIP Coach →'}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 10. TIMETABLE */}
        <section id="timetable" className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              pill="STATION TIMETABLE"
              titleLine1="Departure & arrival"
              titleLine2="schedule."
              description={`${EVENT_CONFIG.schedule.date} · ${EVENT_CONFIG.schedule.time}`}
            />

            <div className="mb-8 flex flex-wrap gap-2">
              {['All', 'Keynote', 'Hands-on', 'Break', 'Networking'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setTimetableFilter(cat)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition ${
                    timetableFilter === cat
                      ? 'bg-[#0B192C] text-white'
                      : 'bg-[#F4F7FA] text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              {filteredTimetable.map((row) => (
                <div
                  key={row.time + row.title}
                  className="card-editorial p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start sm:items-center gap-4">
                    <span
                      className="shrink-0 rounded-xl px-3 py-1.5 font-mono text-xs font-bold text-white"
                      style={{ backgroundColor: row.color }}
                    >
                      {row.time}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-extrabold text-[#0B192C]">
                        {row.title}
                      </h3>
                      <p className="text-sm text-slate-600">{row.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="rounded-full bg-[#F4F7FA] px-3 py-1 font-mono text-xs font-bold text-[#0B192C]">
                      {row.platform}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 11. LOCO PILOTS (SPEAKERS) */}
        <section id="speakers" className="bg-[#F4F7FA] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              pill="LOCO PILOTS"
              titleLine1="Meet the builders"
              titleLine2="driving the express."
              description="Speakers and mentors guiding you across all four platforms."
            />

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {EVENT_CONFIG.speakers.map((sp) => (
                <div key={sp.id} className="card-editorial overflow-hidden p-6 text-center">
                  <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#E0F2FE] to-[#FED7AA] border-2 border-[#0B192C]/10">
                    <span className="font-display text-2xl font-extrabold text-[#0B192C]">
                      {sp.revealed ? 'SA' : '?'}
                    </span>
                  </div>
                  <span className="rounded-full bg-[#FF5A1F]/10 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#FF5A1F]">
                    {sp.platform}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-extrabold text-[#0B192C]">
                    {sp.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-500">{sp.role}</p>
                  <p className="mt-2 text-sm text-slate-700">{sp.topic}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={`mailto:${EVENT_CONFIG.brand.email}?subject=Apply%20to%20Speak%20-%20CodeFest%20Parbhani%202026`}
                className="rounded-full bg-[#0B192C] px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Apply to speak
              </a>
              <a
                href={`mailto:${EVENT_CONFIG.brand.email}?subject=Join%20as%20Mentor%20-%20CodeFest%20Parbhani%202026`}
                className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0B192C] hover:bg-slate-50"
              >
                Join as mentor
              </a>
            </div>
          </div>
        </section>

        {/* 12. WHY BOARD & 13. ON THE RAILS BENTO */}
        <section className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              pill="ON THE RAILS"
              titleLine1="Why board the"
              titleLine2="CodeFest AI Express?"
              description="Six hands-on experiences waiting for you at Parbhani Tech Junction."
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { icon: Ticket, title: 'Railway Pass Badge', desc: 'Collect all 4 platform stamps and unlock a celebration surprise.' },
                { icon: Cpu, title: 'Live Indicator Board', desc: 'Real-time station departures and session updates all day.' },
                { icon: Camera, title: 'Junction Selfie Wall', desc: 'Snap memories with your crew at the PBN JN photo zone.' },
                { icon: Lightbulb, title: 'Idea Wall', desc: 'Pin your AI project idea and find teammates on the spot.' },
                { icon: Rocket, title: 'Build for Parbhani', desc: 'Solve local Marathwada challenges with modern AI tools.' },
                { icon: Globe, title: 'Free Domain Activation', desc: 'Claim your 1-Year Free Custom Domain via Namefi at PF-04.' },
              ].map((b) => (
                <div key={b.title} className="card-editorial p-6">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FF5A1F]/10 text-[#FF5A1F]">
                    <b.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-[#0B192C]">{b.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 14. ZONE MAP (NAVY) */}
        <section className="bg-[#0B192C] py-20 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              dark
              pill="STATION ZONE MAP"
              titleLine1="Navigate Parbhani"
              titleLine2="Tech Junction."
              description="Every zone is marked as 'Venue to be announced' until the Parbhani hall is confirmed."
            />

            <div className="mb-6 flex flex-wrap gap-2">
              {['All', 'Stages', 'Build & Stalls', 'Amenities'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setZoneFilter(cat)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition ${
                    zoneFilter === cat
                      ? 'bg-[#FF5A1F] text-white'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="overflow-hidden rounded-[24px] border border-slate-800 bg-slate-900/80">
              <div className="divide-y divide-slate-800">
                {filteredZones.map((z) => (
                  <div
                    key={z.id}
                    className="flex flex-wrap items-center justify-between gap-4 px-6 py-4"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: z.color }}
                      />
                      <span className="font-display font-bold text-white">{z.zone}</span>
                      <span className="rounded-md bg-slate-800 px-2 py-0.5 font-mono text-xs text-slate-300">
                        {z.code}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-amber-300">{z.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 15. PARTNERS */}
        <section id="partners" className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              pill="PARTNERS & SPONSORS"
              titleLine1="Put your brand"
              titleLine2="on a platform."
              description="Support Marathwada's student builders and connect with 300+ aspiring AI developers."
            />

            <div className="mb-8 rounded-[28px] border-2 border-[#FF5A1F]/30 bg-gradient-to-r from-[#FF5A1F]/5 to-[#1A73E8]/5 p-7">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#FF5A1F]">
                FEATURED DOMAIN PARTNER
              </span>
              <h3 className="mt-2 font-display text-2xl font-extrabold text-[#0B192C]">
                Namefi — Free 1-Year Custom Domain Partner
              </h3>
              <p className="mt-2 text-sm text-slate-600 max-w-2xl">
                Empowering every eligible CodeFest Parbhani passenger to launch their AI project on
                a real custom domain during Platform PF-04.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                'Title Express Partner',
                'Platform Sponsor',
                'Station Stall',
                'Community & Swag Partner',
              ].map((tier) => (
                <div key={tier} className="card-editorial p-6">
                  <Award className="h-6 w-6 text-[#FF5A1F]" />
                  <h3 className="mt-3 font-display text-lg font-extrabold text-[#0B192C]">{tier}</h3>
                  <p className="mt-2 text-xs text-slate-500">Open for 2026 partnerships</p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={`mailto:${EVENT_CONFIG.brand.email}?subject=Partnership%20Deck%20Request%20-%20CodeFest%20Parbhani%202026`}
                className="inline-flex items-center gap-2 rounded-full bg-[#FF5A1F] px-6 py-3 text-sm font-semibold text-white hover:bg-[#e54e16]"
              >
                <Mail className="h-4 w-4" /> Request partnership deck
              </a>
              <a
                href={`tel:${EVENT_CONFIG.brand.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0B192C] hover:bg-slate-50"
              >
                <Phone className="h-4 w-4" /> Talk to station master
              </a>
            </div>
          </div>
        </section>

        {/* 16. MEET OUR TEAM / STATION CREW */}
        <section id="crew" className="bg-[#F4F7FA] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              pill="MEET OUR TEAM · STATION CREW"
              titleLine1="The crew keeping"
              titleLine2="the express on time."
              description="Student-led team powering Parbhani Tech Junction."
            />

            <div className="mb-8 card-editorial p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="font-mono text-xs font-bold uppercase text-[#FF5A1F]">
                  STATION MASTER & ORGANISER
                </span>
                <h3 className="mt-1 font-display text-2xl font-extrabold text-[#0B192C]">
                  {EVENT_CONFIG.crew.organiser.name}
                </h3>
                <p className="text-sm text-slate-600">{EVENT_CONFIG.crew.organiser.role}</p>
              </div>
              <span className="rounded-full bg-[#0B192C] px-4 py-2 font-mono text-xs font-bold text-white">
                CodeFest Parbhani Crew
              </span>
            </div>

            <div className="mb-4">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                TEAM LEADS
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-12">
              {EVENT_CONFIG.crew.leads.map((lead, idx) => {
                const badgeColors = ['#1A73E8', '#16A34A', '#FF5A1F', '#F59E0B'];
                const color = badgeColors[idx % badgeColors.length];
                return (
                  <div key={lead.name} className="card-editorial overflow-hidden text-center transition hover:-translate-y-1 hover:shadow-lg flex flex-col justify-between">
                    <div className="px-4 py-2 text-white font-mono text-[10px] font-bold uppercase tracking-wider flex items-center justify-between" style={{ backgroundColor: color }}>
                      <span>CODEFEST 2026</span>
                      <span>TEAM LEAD</span>
                    </div>
                    <div className="p-5">
                      <div className="mx-auto mb-3 h-24 w-24 overflow-hidden rounded-full border-2 bg-slate-100 shadow-sm" style={{ borderColor: color }}>
                        <img
                          src={lead.image}
                          alt={lead.name}
                          className="h-full w-full object-cover object-top"
                          loading="lazy"
                        />
                      </div>
                      <h4 className="font-display text-base font-extrabold text-[#0B192C]">
                        {lead.name}
                      </h4>
                      <span className="mt-2 inline-block rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-700">
                        {lead.role}
                      </span>
                    </div>
                    <div className="border-t border-dashed border-slate-200 px-4 py-2 flex items-center justify-between font-mono text-[10px] text-slate-400">
                      <span>CF26-L0{idx + 1}</span>
                      <span>|||| || ||| ||</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">
                VOLUNTEERS
              </p>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {EVENT_CONFIG.crew.volunteers.map((v, idx) => {
                  const badgeColors = ['#16A34A', '#EF4444', '#1A73E8', '#F59E0B', '#FF5A1F'];
                  const color = badgeColors[idx % badgeColors.length];
                  return (
                    <div
                      key={v.name}
                      className="card-editorial overflow-hidden text-center flex flex-col justify-between transition hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <div className="px-3 py-1.5 text-white font-mono text-[9px] font-bold uppercase tracking-wider flex items-center justify-between" style={{ backgroundColor: color }}>
                        <span>CF26</span>
                        <span>CREW</span>
                      </div>
                      <div className="p-3.5 flex flex-col items-center">
                        <div className="mb-2.5 h-16 w-16 overflow-hidden rounded-full border-2 bg-slate-100 flex items-center justify-center" style={{ borderColor: color }}>
                          {v.image ? (
                            <img
                              src={v.image}
                              alt={v.name}
                              className="h-full w-full object-cover object-top"
                              loading="lazy"
                            />
                          ) : (
                            <span className="font-display text-sm font-extrabold text-slate-400">
                              {v.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                            </span>
                          )}
                        </div>
                        <p className="font-display text-xs font-bold text-[#0B192C] leading-snug">
                          {v.name}
                        </p>
                      </div>
                      <div className="border-t border-dashed border-slate-200 px-3 py-1.5 font-mono text-[9px] text-slate-400 flex justify-between">
                        <span>CF26-{String(idx + 1).padStart(2, '0')}</span>
                        <span>|||| |||</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 17. PASSENGER LOUNGE */}
        <section className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              pill="PASSENGER LOUNGE"
              titleLine1="Connect before"
              titleLine2="you board."
              description="Join the Parbhani tech community for updates, teammate matching, and behind-the-scenes."
            />
            <div className="grid gap-6 md:grid-cols-3">
              <a
                href={EVENT_CONFIG.brand.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="card-editorial p-6 hover:border-[#16A34A] transition"
              >
                <MessageCircle className="h-7 w-7 text-[#16A34A]" />
                <h3 className="mt-4 font-display text-lg font-extrabold text-[#0B192C]">
                  WhatsApp Message
                </h3>
                <p className="mt-1 text-sm text-slate-600">+91 8788740090 · For any queries or support.</p>
              </a>
              <a
                href={EVENT_CONFIG.brand.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="card-editorial p-6 hover:border-[#FF5A1F] transition"
              >
                <Instagram className="h-7 w-7 text-[#FF5A1F]" />
                <h3 className="mt-4 font-display text-lg font-extrabold text-[#0B192C]">
                  Instagram {EVENT_CONFIG.brand.instagramHandle}
                </h3>
                <p className="mt-1 text-sm text-slate-600">Speaker reveals & reels.</p>
              </a>
              <a
                href={EVENT_CONFIG.brand.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="card-editorial p-6 hover:border-[#1A73E8] transition"
              >
                <ExternalLink className="h-7 w-7 text-[#1A73E8]" />
                <h3 className="mt-4 font-display text-lg font-extrabold text-[#0B192C]">
                  KonfHub Portal
                </h3>
                <p className="mt-1 text-sm text-slate-600">Official ticket booking portal.</p>
              </a>
            </div>
          </div>
        </section>

        {/* 18. ENQUIRY COUNTER (FAQ) */}
        <section id="faq" className="bg-[#F4F7FA] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              pill="ENQUIRY COUNTER"
              titleLine1="Got questions?"
              titleLine2="Ask the station desk."
              description="Everything you need to know before boarding Train No. 2026."
            />

            <div className="grid gap-4 md:grid-cols-2">
              {EVENT_CONFIG.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q} className="card-editorial overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 p-5 text-left font-display text-base font-bold text-[#0B192C]"
                      aria-expanded={isOpen}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#FF5A1F] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-5 text-sm text-slate-600 leading-relaxed">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <div className="mt-10">
              <a
                href={`mailto:${EVENT_CONFIG.brand.email}?subject=Enquiry%20-%20CodeFest%20Parbhani%202026`}
                className="inline-flex items-center gap-2 rounded-full bg-[#0B192C] px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Write to us <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        {/* 19. NEWSLETTER CTA (NAVY) */}
        <section className="relative overflow-hidden bg-gradient-to-r from-[#071630] via-[#0B192C] to-[#1E293B] py-20 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">
                Get an alert the moment
                <br />
                tickets drop.
              </h2>
              <p className="mt-4 text-slate-300 text-sm sm:text-base">
                One email when Student Express opens, one when it is nearly gone. Nothing else, ever.
              </p>

              <form
                onSubmit={handleNewsletterSubmit}
                className="mt-7 flex items-center rounded-full bg-white p-1.5 shadow-xl max-w-md"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  aria-label="Email address"
                  className="flex-1 bg-transparent px-4 py-2.5 text-sm text-[#0B192C] placeholder-slate-400 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={newsletterStatus === 'submitting'}
                  className="shrink-0 rounded-full bg-[#FF5A1F] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#e54e16] disabled:opacity-60"
                >
                  {newsletterStatus === 'submitting' ? 'Sending...' : 'Notify me 🚂'}
                </button>
              </form>
            </div>
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 opacity-40">
            <NightStationSkyline />
          </div>
        </section>
      </main>

      {/* 20. FOOTER */}
      <footer className="bg-[#071426] border-t border-slate-800/80 text-slate-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Row 1: Logo | Social Icons | Built with */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 py-8 border-b border-slate-800/80">
            <div className="inline-block rounded-xl bg-white px-3 py-1.5">
              <img
                src="/codefest-logo.png"
                alt="CODEFEST"
                className="h-6 w-auto object-contain"
              />
            </div>

            <div className="flex items-center gap-3">
              <a
                href={EVENT_CONFIG.brand.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 text-slate-300 hover:border-white hover:text-white transition"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={EVENT_CONFIG.brand.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 text-slate-300 hover:border-white hover:text-white transition"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${EVENT_CONFIG.brand.email}`}
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 text-slate-300 hover:border-white hover:text-white transition"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={`tel:${EVENT_CONFIG.brand.phone.replace(/\s+/g, '')}`}
                aria-label="Phone"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 text-slate-300 hover:border-white hover:text-white transition"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>

            <p className="text-sm text-slate-300">
              Built with ❤️ by {EVENT_CONFIG.brand.organisers}
            </p>
          </div>

          {/* Row 2: Venue | Get directions */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-8 border-b border-slate-800/80">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#FF5A1F]">
                VENUE
              </p>
              <p className="mt-1 font-display text-base sm:text-lg font-extrabold text-white">
                {EVENT_CONFIG.brand.stationName} ({EVENT_CONFIG.schedule.venueStatus})
              </p>
              <p className="text-xs sm:text-sm text-slate-400">
                {EVENT_CONFIG.schedule.location} · {EVENT_CONFIG.brand.phone} · {EVENT_CONFIG.brand.email}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setMapModalOpen(true)}
              className="shrink-0 rounded-full border border-slate-700 px-5 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 transition"
            >
              Get directions
            </button>
          </div>

          {/* Row 3: Copyright */}
          <div className="py-6 text-xs text-slate-500 flex flex-wrap items-center justify-between gap-2">
            <span>© 2026 CodeFest Parbhani · Community-run · Code of conduct</span>
            <span>Souvenir railway theme · Not affiliated with IRCTC.</span>
          </div>
        </div>
      </footer>

      {/* FLOATING BOTTOM-CORNER PILLS */}
      <div className="fixed bottom-4 left-4 z-40">
        <button
          type="button"
          onClick={() => setMapModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-[#0B192C] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-xl border border-slate-700 hover:bg-slate-800"
        >
          📍 Station Map
        </button>
      </div>

      <div className="fixed bottom-4 right-4 z-40">
        <a
          href="#platforms"
          className="inline-flex items-center gap-2 rounded-full bg-[#0B192C] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-xl border border-slate-700 hover:bg-slate-800"
        >
          <span className="text-[#FF5A1F]">🎫</span> Railway Pass {stamps.length}/4
        </a>
      </div>

      {/* STATION MAP MODAL */}
      <AnimatePresence>
        {mapModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setMapModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-[28px] bg-white p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-extrabold text-[#0B192C]">
                  Parbhani Tech Junction (PBN JN)
                </h3>
                <button
                  type="button"
                  onClick={() => setMapModalOpen(false)}
                  className="rounded-full p-1.5 text-slate-500 hover:bg-slate-100"
                  aria-label="Close modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <p className="mt-3 text-sm text-slate-600">
                <strong>Location:</strong> {EVENT_CONFIG.schedule.location}
              </p>
              <p className="mt-1 text-sm text-slate-600">
                <strong>Venue:</strong> {EVENT_CONFIG.schedule.venueStatus}
              </p>
              <p className="mt-3 text-xs text-slate-500">
                Registered passengers will receive the exact Google Maps pin via email and WhatsApp
                once the hall is confirmed.
              </p>
              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setMapModalOpen(false)}
                  className="rounded-full bg-[#0B192C] px-5 py-2 text-sm font-semibold text-white"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TOAST NOTIFICATION */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-16 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#0B192C] px-5 py-2.5 text-xs sm:text-sm font-medium text-white shadow-2xl border border-slate-700"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
