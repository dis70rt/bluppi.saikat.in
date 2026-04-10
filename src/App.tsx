import { useRef, useState, useEffect } from 'react';
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Download, Music, Users, Search, Radio, Headphones, MessageCircle, Heart, ArrowRight, Sparkles, Star, ExternalLink, ChevronDown, Zap, Shield, Play } from 'lucide-react';

const GithubIcon = ({ className = 'w-5 h-5' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
);

const GITHUB_URL = 'https://github.com/dis70rt/bluppi';
const RELEASE_URL = 'https://github.com/dis70rt/bluppi/releases';

/* ─── Phone Mockup ────────────────────────────────────────────── */
const PhoneMock = ({ src, className = '' }: { src: string; className?: string }) => (
  <div className={`relative ${className}`}>
    <div className="relative bg-[#000] rounded-[2.8rem] p-[10px] shadow-2xl shadow-black/60">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[90px] h-[24px] bg-[#000] rounded-b-2xl z-20" />
      <div className="rounded-[2.2rem] overflow-hidden bg-bg">
        <img src={src} alt="Bluppi app screen" className="w-full h-full object-cover block" loading="lazy" />
      </div>
    </div>
  </div>
);

/* ─── Animated Section Wrapper ────────────────────────────────── */
const AnimSection = ({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/* ─── Feature Card ────────────────────────────────────────────── */
const FeatureCard = ({ icon, title, desc, delay = 0 }: { icon: React.ReactNode; title: string; desc: string; delay?: number }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className="group relative bg-surface border border-divider/50 rounded-2xl p-8 hover:border-primary/40 transition-all duration-500 cursor-default overflow-hidden"
    >
      <div className="absolute inset-0 bg-primary/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative z-10">
        <div className="w-12 h-12 rounded-xl bg-surfaceRaised border border-divider flex items-center justify-center text-primary mb-5 group-hover:scale-110 group-hover:border-primary/40 transition-all duration-300">
          {icon}
        </div>
        <h3 className="text-lg font-semibold text-textPrimary mb-2">{title}</h3>
        <p className="text-textSecondary text-[14px] leading-relaxed">{desc}</p>
      </div>
    </motion.div>
  );
};

/* ─── Counter Animation ────────────────────────────────────── */
const AnimatedNumber = ({ target, suffix = '' }: { target: string; suffix?: string }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  const num = parseInt(target.replace(/\D/g, ''));

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = Math.ceil(num / 40);
    const timer = setInterval(() => {
      start += step;
      if (start >= num) {
        setVal(num);
        clearInterval(timer);
      } else {
        setVal(start);
      }
    }, 30);
    return () => clearInterval(timer);
  }, [inView, num]);

  return <span ref={ref}>{val}{suffix}</span>;
};

/* ─── Main App ────────────────────────────────────────────────── */
export default function App() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Gallery selection state
  const galleryScreens = [
    { src: '/Screenshots/flutter_5.png', label: 'Onboarding' },
    { src: '/Screenshots/flutter_25.png', label: 'Home' },
    { src: '/Screenshots/flutter_12.png', label: 'Discover' },
    { src: '/Screenshots/flutter_29.png', label: 'Search' },
    { src: '/Screenshots/flutter_13.png', label: 'Profile' },
    { src: '/Screenshots/flutter_31.png', label: 'Live Room' },
    { src: '/Screenshots/flutter_17.png', label: 'Create Room' },
    { src: '/Screenshots/flutter_34.png', label: 'Queue' },
    { src: '/Screenshots/flutter_19.png', label: 'Diagnostics' },
  ];
  const [activeScreen, setActiveScreen] = useState(0);

  // Auto-rotate gallery
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveScreen(p => (p + 1) % galleryScreens.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [galleryScreens.length]);

  return (
    <div className="min-h-screen bg-bg text-textPrimary overflow-x-hidden">

      {/* ── Ambient Background ── */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-15%] w-[60vw] h-[60vw] bg-primary/[0.06] rounded-full blur-[150px]" style={{ animation: 'float-slow 12s ease-in-out infinite' }} />
        <div className="absolute top-[30%] right-[-20%] w-[50vw] h-[50vw] bg-accent/[0.05] rounded-full blur-[150px]" style={{ animation: 'float-slow 15s ease-in-out infinite', animationDelay: '3s' }} />
        <div className="absolute bottom-[-10%] left-[30%] w-[40vw] h-[40vw] bg-primarySoft/[0.03] rounded-full blur-[120px]" style={{ animation: 'float-slow 10s ease-in-out infinite', animationDelay: '6s' }} />
        {/* Noise overlay */}
        <div className="absolute inset-0 opacity-[0.012]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")', animation: 'grain 8s steps(10) infinite' }} />
      </div>

      {/* ── Navigation ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-bg/70 backdrop-blur-2xl border-b border-divider/30">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Music className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight">Bluppi</span>
          </a>

          <div className="hidden md:flex items-center gap-8 text-[13px] font-medium text-textSecondary">
            <a href="#features" className="hover:text-textPrimary transition-colors">Features</a>
            <a href="#screens" className="hover:text-textPrimary transition-colors">Preview</a>
            <a href="#open-source" className="hover:text-textPrimary transition-colors">Open Source</a>
          </div>

          <div className="flex items-center gap-3">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="hidden sm:flex items-center gap-2 text-[13px] font-medium text-textSecondary hover:text-textPrimary transition-colors border border-divider/60 hover:border-primary/40 rounded-lg px-3.5 py-2">
              <GithubIcon className="w-4 h-4" />
              <span>Source</span>
            </a>
            <a href={RELEASE_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-primary hover:bg-primarySoft text-white font-semibold px-4 py-2 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-primary/20 active:scale-95 text-[13px]">
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </a>
          </div>
        </div>
      </nav>

      <main className="relative z-10">

        {/* ══════════════════════ HERO ══════════════════════ */}
        <section ref={heroRef} className="relative pt-28 lg:pt-36 pb-20 min-h-screen flex items-center">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

            {/* Left: Copy */}
            <motion.div style={{ y: heroY, opacity: heroOpacity }}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-7"
              >
                {/* Badge */}
                <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                  </span>
                  <span className="text-sm font-semibold text-primary tracking-wide">v1.0.0-alpha · Open Source</span>
                </div>

                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight">
                  Listen Together.
                  <br />
                  <span className="text-primary">Vibe Together.</span>
                </h1>

                <p className="text-lg text-textSecondary leading-relaxed max-w-lg">
                  Create rooms, sync music in real time, and chat live with friends. No delays. No dropouts. Just pure connection.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <a href={RELEASE_URL} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-center gap-3 bg-primary hover:bg-primarySoft text-white font-bold px-7 py-3.5 rounded-xl transition-all duration-200 hover:shadow-xl hover:shadow-primary/25 active:scale-[0.98] text-[15px]">
                    <Download className="w-5 h-5" />
                    Download APK
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 bg-surface hover:bg-surfaceRaised border border-divider hover:border-primary/30 text-textPrimary font-semibold px-7 py-3.5 rounded-xl transition-all duration-200 text-[15px]">
                    <GithubIcon className="w-5 h-5" />
                    View Source
                  </a>
                </div>

                {/* Trust signals */}
                <div className="flex items-center gap-6 pt-2 text-textMuted text-sm">
                  <div className="flex items-center gap-1 text-primary">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-primary" />)}
                  </div>
                  <span className="flex items-center gap-1.5"><Shield className="w-3.5 h-3.5" /> MIT Licensed</span>
                  <span className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5" /> gRPC Powered</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Right: Phone mockups */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative hidden lg:flex justify-center items-center h-[700px]"
            >
              {/* Glow behind phones */}
              <div className="absolute w-[350px] h-[350px] bg-primary/15 rounded-full blur-[100px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ animation: 'pulse-glow 4s ease-in-out infinite' }} />
              <div className="absolute w-[250px] h-[250px] bg-accent/10 rounded-full blur-[80px] top-[30%] right-[15%]" style={{ animation: 'pulse-glow 5s ease-in-out infinite', animationDelay: '2s' }} />

              {/* Back phone */}
              <div className="absolute -left-2 top-16" style={{ animation: 'float-slow 8s ease-in-out infinite', animationDelay: '1s' }}>
                <PhoneMock src="/Screenshots/flutter_12.png" className="w-[240px] opacity-60 blur-[1px] -rotate-6" />
              </div>

              {/* Front phone */}
              <div className="relative z-10" style={{ animation: 'float 6s ease-in-out infinite' }}>
                <PhoneMock src="/Screenshots/flutter_5.png" className="w-[290px]" />
              </div>

              {/* Side phone */}
              <div className="absolute -right-4 top-24" style={{ animation: 'float-slow 9s ease-in-out infinite', animationDelay: '3s' }}>
                <PhoneMock src="/Screenshots/flutter_25.png" className="w-[230px] opacity-50 blur-[1px] rotate-6" />
              </div>
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-textMuted"
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </section>

        {/* ── Stats Strip ── */}
        <div className="relative py-8 border-y border-divider/30 bg-surface/50">
          <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '12', suffix: 'ms', label: 'Avg Latency', icon: <Zap className="w-4 h-4" /> },
              { value: '3', suffix: '', label: 'gRPC Streams', icon: <Radio className="w-4 h-4" /> },
              { value: '100', suffix: '%', label: 'Open Source', icon: <GithubIcon className="w-4 h-4" /> },
              { value: '42', suffix: 'MB', label: 'App Size', icon: <Download className="w-4 h-4" /> },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="text-primary">{stat.icon}</span>
                  <span className="text-3xl font-extrabold text-textPrimary tabular-nums">
                    <AnimatedNumber target={stat.value} suffix={stat.suffix} />
                  </span>
                </div>
                <p className="text-textMuted text-xs font-medium tracking-wider uppercase">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── Marquee strip ── */}
        <div className="relative py-3 bg-bg border-b border-divider/20 overflow-hidden">
          <div className="flex whitespace-nowrap" style={{ animation: 'marquee 30s linear infinite' }}>
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center gap-8 px-8 text-textMuted text-xs font-medium tracking-widest uppercase shrink-0">
                <span className="flex items-center gap-2"><Radio className="w-3.5 h-3.5 text-primary" /> Real-time sync</span>
                <span className="text-divider">·</span>
                <span className="flex items-center gap-2"><Users className="w-3.5 h-3.5 text-accent" /> Live rooms</span>
                <span className="text-divider">·</span>
                <span className="flex items-center gap-2"><MessageCircle className="w-3.5 h-3.5 text-primary" /> Live chat</span>
                <span className="text-divider">·</span>
                <span className="flex items-center gap-2"><Headphones className="w-3.5 h-3.5 text-accent" /> Background playback</span>
                <span className="text-divider">·</span>
                <span className="flex items-center gap-2"><Search className="w-3.5 h-3.5 text-primary" /> Full-text search</span>
                <span className="text-divider">·</span>
                <span className="flex items-center gap-2"><Heart className="w-3.5 h-3.5 text-accent" /> Follow system</span>
                <span className="text-divider">·</span>
              </div>
            ))}
          </div>
        </div>

        {/* ══════════════════════ FEATURES ══════════════════════ */}
        <section id="features" className="py-28 relative">
          <div className="max-w-7xl mx-auto px-6">
            <AnimSection className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-primary font-semibold text-xs tracking-[0.2em] uppercase mb-4">Carefully crafted</p>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-5">
                Everything you need to <span className="text-primary">listen together</span>
              </h2>
              <p className="text-textSecondary leading-relaxed">
                Bluppi isn't just another music app. It's a synchronized experience that turns listening into a shared moment — powered by real-time gRPC streaming.
              </p>
            </AnimSection>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <FeatureCard delay={0} icon={<Radio className="w-5 h-5" />} title="Synchronized Playback" desc="Real-time synced audio via gRPC streaming. Everyone in the room hears the same beat at the exact same millisecond." />
              <FeatureCard delay={0.06} icon={<Users className="w-5 h-5" />} title="Live Rooms" desc="Create or join rooms with a code. Invite friends, manage the queue, and host your own listening party — zero friction." />
              <FeatureCard delay={0.12} icon={<MessageCircle className="w-5 h-5" />} title="Live Chat" desc="Talk about the music while it plays. Room chat flows in real time alongside synchronized playback." />
              <FeatureCard delay={0.18} icon={<Search className="w-5 h-5" />} title="Solr-Powered Search" desc="Full-text track search backed by Apache Solr with cursor-paginated infinite scroll. Find anything, instantly." />
              <FeatureCard delay={0.24} icon={<Sparkles className="w-5 h-5" />} title="Weekly Discovery" desc="Personalized weekly feeds and suggested friends. Your musical circle grows organically." />
              <FeatureCard delay={0.30} icon={<Headphones className="w-5 h-5" />} title="Floating Player" desc="Swipe-to-minimize player that snaps to edges. Queue management and background playback built right in." />
            </div>
          </div>
        </section>

        {/* ══════════════════════ SHOWCASE ══════════════════════ */}
        <section id="screens" className="py-28 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            {/* Feature row 1: Home Feed */}
            <AnimSection className="grid lg:grid-cols-2 gap-16 items-center mb-36">
              <div className="order-2 lg:order-1">
                <p className="text-primary font-semibold text-xs tracking-[0.2em] uppercase mb-4">Personalized for you</p>
                <h3 className="text-3xl md:text-4xl font-bold mb-5 tracking-tight">Your home feed,<br/>your vibe</h3>
                <p className="text-textSecondary leading-relaxed mb-6">
                  Weekly discovery picks, recently played tracks, active friends listening now — everything curated into a clean feed that knows what matters to you.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Weekly Discovery', 'Recently Played', 'Suggest Friends', 'Activity Feed'].map(tag => (
                    <span key={tag} className="px-3 py-1.5 rounded-lg bg-surfaceRaised border border-divider text-xs text-textSecondary font-medium">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="order-1 lg:order-2 flex justify-center">
                <div style={{ animation: 'float 7s ease-in-out infinite' }}>
                  <PhoneMock src="/Screenshots/flutter_12.png" className="w-[270px]" />
                </div>
              </div>
            </AnimSection>

            {/* Feature row 2: Rooms */}
            <AnimSection className="grid lg:grid-cols-2 gap-16 items-center mb-36">
              <div className="flex justify-center">
                <div style={{ animation: 'float-slow 8s ease-in-out infinite' }}>
                  <PhoneMock src="/Screenshots/flutter_31.png" className="w-[270px]" />
                </div>
              </div>
              <div>
                <p className="text-accent font-semibold text-xs tracking-[0.2em] uppercase mb-4">The core experience</p>
                <h3 className="text-3xl md:text-4xl font-bold mb-5 tracking-tight">Rooms that bring<br/>people together</h3>
                <p className="text-textSecondary leading-relaxed mb-6">
                  Create a Bluppi Session with one tap. Share the room code. Everyone joins, the music syncs, and the live chat flows. It's that simple.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Room Codes', 'Invite Friends', 'Live Chat', 'Synced Queue'].map(tag => (
                    <span key={tag} className="px-3 py-1.5 rounded-lg bg-surfaceRaised border border-divider text-xs text-textSecondary font-medium">{tag}</span>
                  ))}
                </div>
              </div>
            </AnimSection>

            {/* Feature row 3: Profiles */}
            <AnimSection className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="order-2 lg:order-1">
                <p className="text-primary font-semibold text-xs tracking-[0.2em] uppercase mb-4">Express yourself</p>
                <h3 className="text-3xl md:text-4xl font-bold mb-5 tracking-tight">Profiles that tell<br/>your story</h3>
                <p className="text-textSecondary leading-relaxed mb-6">
                  Genre tags, top tracks, follower counts, and a bio. Your Bluppi profile is your musical identity — others discover you through what you listen to.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Top Tracks', 'Genre Tags', 'Follow System', 'Music Identity'].map(tag => (
                    <span key={tag} className="px-3 py-1.5 rounded-lg bg-surfaceRaised border border-divider text-xs text-textSecondary font-medium">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="order-1 lg:order-2 flex justify-center">
                <div style={{ animation: 'float 9s ease-in-out infinite' }}>
                  <PhoneMock src="/Screenshots/flutter_13.png" className="w-[270px]" />
                </div>
              </div>
            </AnimSection>
          </div>
        </section>

        {/* ══════════════════════ GALLERY ══════════════════════ */}
        <section className="py-28 relative bg-surface/30">
          <div className="max-w-7xl mx-auto px-6">
            <AnimSection className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-accent font-semibold text-xs tracking-[0.2em] uppercase mb-4">Full experience</p>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-5">
                See it in action
              </h2>
              <p className="text-textSecondary leading-relaxed">
                From onboarding to rooms to profiles — every screen is crafted to feel intuitive and beautiful.
              </p>
            </AnimSection>

            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
              {/* Tab list on the left */}
              <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible hide-scrollbar w-full lg:w-auto shrink-0">
                {galleryScreens.map((screen, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveScreen(i)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-300 whitespace-nowrap shrink-0 ${
                      activeScreen === i
                        ? 'bg-primary/10 border border-primary/30 text-primary'
                        : 'border border-transparent text-textMuted hover:text-textSecondary hover:bg-surface'
                    }`}
                  >
                    <Play className={`w-3.5 h-3.5 transition-all duration-300 ${activeScreen === i ? 'text-primary scale-110' : ''}`} />
                    <span className="text-sm font-medium">{screen.label}</span>
                  </button>
                ))}
              </div>

              {/* Phone display */}
              <div className="flex-1 flex justify-center">
                <div className="relative">
                  {/* Subtle glow */}
                  <div className="absolute w-[300px] h-[300px] bg-primary/10 rounded-full blur-[100px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeScreen}
                      initial={{ opacity: 0, y: 20, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -20, scale: 0.97 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <PhoneMock src={galleryScreens[activeScreen].src} className="w-[280px] md:w-[300px]" />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Progress dots */}
            <div className="flex justify-center gap-1.5 mt-10">
              {galleryScreens.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveScreen(i)}
                  className={`rounded-full transition-all duration-300 ${
                    activeScreen === i
                      ? 'w-8 h-2 bg-primary'
                      : 'w-2 h-2 bg-divider hover:bg-textMuted'
                  }`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════ HOW IT WORKS ══════════════════════ */}
        <section className="py-28 relative">
          <div className="max-w-4xl mx-auto px-6">
            <AnimSection className="text-center mb-16">
              <p className="text-primary font-semibold text-xs tracking-[0.2em] uppercase mb-4">Simple as 1-2-3</p>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                Start listening in seconds
              </h2>
            </AnimSection>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { step: '01', title: 'Download', desc: 'Grab the APK from GitHub Releases. No Play Store required — just install and go.', icon: <Download className="w-5 h-5" /> },
                { step: '02', title: 'Create a Room', desc: 'Sign in with Google, create a session, and share the room code with your friends.', icon: <Users className="w-5 h-5" /> },
                { step: '03', title: 'Vibe Together', desc: 'Everyone joins, music syncs instantly, and live chat flows. Pure connection.', icon: <Music className="w-5 h-5" /> },
              ].map((item, i) => (
                <AnimSection key={i} delay={i * 0.1}>
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-surface border border-divider mb-5 text-primary">
                      {item.icon}
                    </div>
                    <p className="text-primary font-mono text-xs tracking-widest mb-2">{item.step}</p>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-textSecondary text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </AnimSection>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════ TECH STACK ══════════════════════ */}
        <section className="py-28 relative">
          <div className="max-w-5xl mx-auto px-6">
            <AnimSection className="text-center mb-14">
              <p className="text-accent font-semibold text-xs tracking-[0.2em] uppercase mb-4">Under the hood</p>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                Built different
              </h2>
            </AnimSection>

            <AnimSection delay={0.1}>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {[
                  { label: 'Framework', value: 'Flutter + Dart', accent: false },
                  { label: 'State', value: 'Riverpod 3.2', accent: false },
                  { label: 'Networking', value: 'gRPC + Protobuf', accent: true },
                  { label: 'Backend', value: 'Go Microservices', accent: true },
                  { label: 'Audio', value: 'just_audio', accent: false },
                  { label: 'Search', value: 'Apache Solr', accent: false },
                  { label: 'Auth', value: 'Firebase + Google', accent: false },
                  { label: 'Transport', value: 'HTTP/2 Streaming', accent: true },
                  { label: 'License', value: 'MIT — Free Forever', accent: false },
                ].map((item, i) => (
                  <div key={i} className={`flex items-center justify-between p-4 rounded-xl border transition-colors duration-300 ${item.accent ? 'bg-surface border-primary/20 hover:border-primary/40' : 'bg-surface/60 border-divider/40 hover:border-divider'}`}>
                    <span className="text-textMuted text-sm font-medium">{item.label}</span>
                    <span className={`font-semibold text-sm ${item.accent ? 'text-primary' : 'text-textPrimary'}`}>{item.value}</span>
                  </div>
                ))}
              </div>
            </AnimSection>
          </div>
        </section>

        {/* ══════════════════════ OPEN SOURCE CTA ══════════════════════ */}
        <section id="open-source" className="py-28 relative">
          <div className="max-w-4xl mx-auto px-6">
            <AnimSection>
              <div className="relative bg-surface border border-divider/50 rounded-3xl p-12 md:p-16 text-center overflow-hidden">
                {/* Glow accents */}
                <div className="absolute top-0 right-0 w-72 h-72 bg-primary/[0.07] blur-[100px] rounded-full pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/[0.06] blur-[100px] rounded-full pointer-events-none" />

                <div className="relative z-10">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-surfaceRaised border border-divider mb-6">
                    <GithubIcon className="w-7 h-7 text-textPrimary" />
                  </div>

                  <h2 className="text-3xl md:text-5xl font-bold mb-5 tracking-tight">
                    100% Open Source
                  </h2>
                  <p className="text-textSecondary text-lg leading-relaxed max-w-xl mx-auto mb-8">
                    Read the code, fork it, contribute, or build your own.
                    No hidden tracking. No paywalls. Just music and code.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-center gap-3 bg-textPrimary hover:bg-white text-bg font-bold px-7 py-3.5 rounded-xl transition-all duration-200 active:scale-[0.98]">
                      <GithubIcon className="w-5 h-5" />
                      Star on GitHub
                      <ExternalLink className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
                    </a>
                    <a href={RELEASE_URL} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 bg-primary hover:bg-primarySoft text-white font-bold px-7 py-3.5 rounded-xl transition-all duration-200 hover:shadow-xl hover:shadow-primary/25 active:scale-[0.98]">
                      <Download className="w-5 h-5" />
                      Download Latest APK
                    </a>
                  </div>
                </div>
              </div>
            </AnimSection>
          </div>
        </section>

      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-divider/30 bg-surface/30 relative z-10">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Music className="w-4 h-4 text-white" />
              </div>
              <div>
                <span className="font-bold">Bluppi</span>
                <p className="text-textMuted text-xs">Listen together. Vibe together.</p>
              </div>
            </div>

            <div className="flex items-center gap-5 text-sm text-textSecondary">
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors flex items-center gap-1.5">
                <GithubIcon className="w-3.5 h-3.5" /> GitHub
              </a>
              <a href={RELEASE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Releases</a>
              <a href="https://github.com/dis70rt/bluppi-backend" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Backend</a>
              <a href="https://github.com/dis70rt" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">@dis70rt</a>
            </div>

            <p className="text-textMuted text-xs">
              MIT License · Built with ❤️
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
