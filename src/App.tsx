import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { Download, Music, Users, Search, Radio, Headphones, MessageCircle, Heart, ArrowRight, Sparkles, Star, ExternalLink } from 'lucide-react';

const GithubIcon = ({ className = 'w-5 h-5' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
);

const GITHUB_URL = 'https://github.com/dis70rt/bluppi';
const RELEASE_URL = 'https://github.com/dis70rt/bluppi/releases';

/* ─── Phone Mockup ────────────────────────────────────────────── */
const PhoneMock = ({ src, className = '' }: { src: string; className?: string }) => (
  <div className={`relative ${className}`}>
    {/* Outer phone body — pure black, no borders */}
    <div className="relative bg-[#000] rounded-[2.8rem] p-[10px] shadow-2xl shadow-black/60">
      {/* Notch / Dynamic Island */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[90px] h-[24px] bg-[#000] rounded-b-2xl z-20" />
      {/* Screen */}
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
      className="group relative bg-surface/80 backdrop-blur-xl border border-divider/60 rounded-2xl p-8 hover:border-primary/40 transition-all duration-500 cursor-default overflow-hidden"
    >
      {/* Hover glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative z-10">
        <div className="w-12 h-12 rounded-xl bg-surfaceRaised border border-divider flex items-center justify-center text-primary mb-5 group-hover:scale-110 group-hover:border-primary/40 transition-all duration-300">
          {icon}
        </div>
        <h3 className="text-xl font-semibold text-textPrimary mb-2">{title}</h3>
        <p className="text-textSecondary text-[15px] leading-relaxed">{desc}</p>
      </div>
    </motion.div>
  );
};

/* ─── Main App ────────────────────────────────────────────────── */
export default function App() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="min-h-screen bg-bg text-textPrimary overflow-x-hidden">

      {/* ── Ambient Background ── */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-15%] w-[60vw] h-[60vw] bg-primary/[0.07] rounded-full blur-[150px]" style={{ animation: 'float-slow 12s ease-in-out infinite' }} />
        <div className="absolute top-[30%] right-[-20%] w-[50vw] h-[50vw] bg-accent/[0.06] rounded-full blur-[150px]" style={{ animation: 'float-slow 15s ease-in-out infinite', animationDelay: '3s' }} />
        <div className="absolute bottom-[-10%] left-[30%] w-[40vw] h-[40vw] bg-primarySoft/[0.04] rounded-full blur-[120px]" style={{ animation: 'float-slow 10s ease-in-out infinite', animationDelay: '6s' }} />
        {/* Noise overlay */}
        <div className="absolute inset-0 opacity-[0.015]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")', animation: 'grain 8s steps(10) infinite' }} />
      </div>

      {/* ── Navigation ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-bg/60 backdrop-blur-2xl border-b border-divider/40">
        <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20 group-hover:shadow-primary/40 transition-shadow">
              <Music className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">Bluppi</span>
          </a>

          <div className="hidden md:flex items-center gap-8 text-[14px] font-medium text-textSecondary">
            <a href="#features" className="hover:text-textPrimary transition-colors duration-200">Features</a>
            <a href="#screens" className="hover:text-textPrimary transition-colors duration-200">Screenshots</a>
            <a href="#open-source" className="hover:text-textPrimary transition-colors duration-200">Open Source</a>
          </div>

          <div className="flex items-center gap-3">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="hidden sm:flex items-center gap-2 text-sm font-medium text-textSecondary hover:text-textPrimary transition-colors border border-divider hover:border-primary/40 rounded-xl px-4 py-2.5">
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <a href={RELEASE_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-primary hover:bg-primarySoft text-white font-semibold px-5 py-2.5 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-primary/25 active:scale-95 text-sm">
              <Download className="w-4 h-4" />
              <span>Download APK</span>
            </a>
          </div>
        </div>
      </nav>

      <main className="relative z-10">

        {/* ══════════════════════ HERO ══════════════════════ */}
        <section ref={heroRef} className="relative pt-32 lg:pt-40 pb-20 min-h-screen flex items-center">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

            {/* Left: Copy */}
            <motion.div style={{ y: heroY, opacity: heroOpacity }}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-8"
              >
                {/* Badge */}
                <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-md">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                  </span>
                  <span className="text-sm font-semibold text-primary tracking-wide">v1.0.0-alpha · Free & Open Source</span>
                </div>

                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight">
                  Listen Together.
                  <br />
                  <span className="text-gradient">Vibe Together.</span>
                </h1>

                <p className="text-lg sm:text-xl text-textSecondary leading-relaxed max-w-xl">
                  Start rooms, sync music in real time, and feel every moment together. 
                  No delays. No dropouts. Just pure connection — powered by gRPC streaming.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <a href={RELEASE_URL} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-center gap-3 bg-gradient-to-r from-primary to-primarySoft hover:from-primarySoft hover:to-primary text-white font-bold px-8 py-4 rounded-2xl transition-all duration-300 hover:shadow-2xl hover:shadow-primary/30 active:scale-[0.98] text-lg">
                    <Download className="w-5 h-5" />
                    Download APK
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 bg-surface hover:bg-surfaceRaised border border-divider hover:border-primary/30 text-textPrimary font-semibold px-8 py-4 rounded-2xl transition-all duration-300 text-lg">
                    <GithubIcon className="w-5 h-5" />
                    View Source
                  </a>
                </div>

                {/* Social proof */}
                <div className="flex items-center gap-5 pt-4 text-textSecondary text-sm">
                  <div className="flex items-center gap-1 text-primary">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-primary" />)}
                  </div>
                  <span>Built with Flutter · MIT Licensed</span>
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
              <div className="absolute w-[350px] h-[350px] bg-primary/20 rounded-full blur-[100px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ animation: 'pulse-glow 4s ease-in-out infinite' }} />
              <div className="absolute w-[250px] h-[250px] bg-accent/15 rounded-full blur-[80px] top-[30%] right-[15%]" style={{ animation: 'pulse-glow 5s ease-in-out infinite', animationDelay: '2s' }} />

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
        </section>

        {/* ── Marquee strip ── */}
        <div className="relative py-4 bg-surface/60 border-y border-divider/40 overflow-hidden">
          <div className="flex whitespace-nowrap" style={{ animation: 'marquee 30s linear infinite' }}>
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center gap-8 px-8 text-textMuted text-sm font-medium tracking-widest uppercase shrink-0">
                <span className="flex items-center gap-2"><Radio className="w-4 h-4 text-primary" /> Real-time sync</span>
                <span>·</span>
                <span className="flex items-center gap-2"><Users className="w-4 h-4 text-accent" /> Live rooms</span>
                <span>·</span>
                <span className="flex items-center gap-2"><MessageCircle className="w-4 h-4 text-primary" /> Live chat</span>
                <span>·</span>
                <span className="flex items-center gap-2"><Headphones className="w-4 h-4 text-accent" /> Background playback</span>
                <span>·</span>
                <span className="flex items-center gap-2"><Search className="w-4 h-4 text-primary" /> Full-text search</span>
                <span>·</span>
                <span className="flex items-center gap-2"><Heart className="w-4 h-4 text-accent" /> Follow system</span>
                <span>·</span>
              </div>
            ))}
          </div>
        </div>

        {/* ══════════════════════ FEATURES ══════════════════════ */}
        <section id="features" className="py-32 relative">
          <div className="max-w-7xl mx-auto px-6">
            <AnimSection className="text-center max-w-3xl mx-auto mb-20">
              <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-4">Carefully crafted</p>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
                Everything you need to <span className="text-gradient">listen together</span>
              </h2>
              <p className="text-textSecondary text-lg leading-relaxed">
                Bluppi isn't just another music app. It's a synchronized experience that turns listening into a shared moment.
              </p>
            </AnimSection>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              <FeatureCard delay={0} icon={<Radio className="w-5 h-5" />} title="Synchronized Playback" desc="Real-time synced audio via gRPC streaming. Everyone in the room hears the same beat at the same time." />
              <FeatureCard delay={0.08} icon={<Users className="w-5 h-5" />} title="Live Rooms" desc="Create or join rooms with a code. Invite friends, manage the queue, and host your own listening party." />
              <FeatureCard delay={0.16} icon={<MessageCircle className="w-5 h-5" />} title="Live Chat" desc="Talk about the music while it plays. Room chat flows in real time alongside synchronized playback." />
              <FeatureCard delay={0.24} icon={<Search className="w-5 h-5" />} title="Solr-Powered Search" desc="Full-text track search backed by Solr with cursor-paginated infinite scroll. Find anything, instantly." />
              <FeatureCard delay={0.32} icon={<Sparkles className="w-5 h-5" />} title="Weekly Discovery" desc="Personalized weekly discovery feeds and suggested friends to expand your musical circle." />
              <FeatureCard delay={0.40} icon={<Headphones className="w-5 h-5" />} title="Floating Player" desc="Swipe-to-minimize player that snaps to edges. Queue management and background playback built in." />
            </div>
          </div>
        </section>

        {/* ══════════════════════ SHOWCASE ══════════════════════ */}
        <section id="screens" className="py-32 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            {/* Feature row 1: Home Feed */}
            <AnimSection className="grid lg:grid-cols-2 gap-16 items-center mb-40">
              <div className="order-2 lg:order-1">
                <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-4">Personalized for you</p>
                <h3 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight">Your home feed, <br/>your vibe</h3>
                <p className="text-textSecondary text-lg leading-relaxed mb-6">
                  Weekly discovery, recently played, active friends — everything curated into a clean feed that knows what matters to you.
                </p>
                <div className="flex flex-wrap gap-3">
                  {['Weekly Discovery', 'Recently Played', 'Suggest Friends', 'Activity Feed'].map(tag => (
                    <span key={tag} className="px-4 py-2 rounded-full bg-surfaceRaised border border-divider text-sm text-textSecondary font-medium">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="order-1 lg:order-2 flex justify-center">
                <div style={{ animation: 'float 7s ease-in-out infinite' }}>
                  <PhoneMock src="/Screenshots/flutter_12.png" className="w-[280px]" />
                </div>
              </div>
            </AnimSection>

            {/* Feature row 2: Rooms */}
            <AnimSection className="grid lg:grid-cols-2 gap-16 items-center mb-40">
              <div className="flex justify-center">
                <div style={{ animation: 'float-slow 8s ease-in-out infinite' }}>
                  <PhoneMock src="/Screenshots/flutter_14.png" className="w-[280px]" />
                </div>
              </div>
              <div>
                <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-4">The core experience</p>
                <h3 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight">Rooms that bring <br/>people together</h3>
                <p className="text-textSecondary text-lg leading-relaxed mb-6">
                  Create a Bluppi Session with one tap. Share the code. Everyone joins, the music syncs, and the live chat flows. Zero friction.
                </p>
                <div className="flex flex-wrap gap-3">
                  {['Room Codes', 'Invite Friends', 'Live Chat', 'Synced Queue'].map(tag => (
                    <span key={tag} className="px-4 py-2 rounded-full bg-surfaceRaised border border-divider text-sm text-textSecondary font-medium">{tag}</span>
                  ))}
                </div>
              </div>
            </AnimSection>

            {/* Feature row 3: Profiles */}
            <AnimSection className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="order-2 lg:order-1">
                <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-4">Express yourself</p>
                <h3 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight">Profiles that tell <br/>your story</h3>
                <p className="text-textSecondary text-lg leading-relaxed mb-6">
                  Genre tags, top tracks, followers, and a bio. Your Bluppi profile is your musical identity — and others can discover you through it.
                </p>
                <div className="flex flex-wrap gap-3">
                  {['Top Tracks', 'Genre Tags', 'Follow System', '257 Followers'].map(tag => (
                    <span key={tag} className="px-4 py-2 rounded-full bg-surfaceRaised border border-divider text-sm text-textSecondary font-medium">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="order-1 lg:order-2 flex justify-center">
                <div style={{ animation: 'float 9s ease-in-out infinite' }}>
                  <PhoneMock src="/Screenshots/flutter_13.png" className="w-[280px]" />
                </div>
              </div>
            </AnimSection>
          </div>
        </section>

        {/* ── Screenshot Gallery ── */}
        <section className="py-20 relative">
          <div className="max-w-7xl mx-auto px-6 mb-12">
            <AnimSection>
              <h2 className="text-3xl font-bold mb-2">More screens</h2>
              <p className="text-textSecondary">Scroll through the app experience.</p>
            </AnimSection>
          </div>
          <div className="flex gap-5 px-6 overflow-x-auto pb-8 hide-scrollbar">
            {[
              '/Screenshots/flutter_5.png',
              '/Screenshots/flutter_33.png',
              '/Screenshots/flutter_21.png',
              '/Screenshots/flutter_29.png',
              '/Screenshots/flutter_34.png',
              '/Screenshots/flutter_15.png',
              '/Screenshots/flutter_25.png',
              '/Screenshots/flutter_10.png',
            ].map((src, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="shrink-0">
                <PhoneMock src={src} className="w-[220px] md:w-[260px]" />
              </motion.div>
            ))}
          </div>
        </section>

        {/* ══════════════════════ TECH STACK ══════════════════════ */}
        <section className="py-32 relative">
          <div className="max-w-5xl mx-auto px-6">
            <AnimSection className="text-center mb-16">
              <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-4">Under the hood</p>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                Built different
              </h2>
            </AnimSection>

            <AnimSection delay={0.1}>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
                  <div key={i} className={`flex items-center justify-between p-5 rounded-xl border transition-colors duration-300 ${item.accent ? 'bg-surface border-primary/20 hover:border-primary/50' : 'bg-surface/60 border-divider/40 hover:border-divider'}`}>
                    <span className="text-textMuted text-sm font-medium">{item.label}</span>
                    <span className={`font-semibold text-sm ${item.accent ? 'text-primary' : 'text-textPrimary'}`}>{item.value}</span>
                  </div>
                ))}
              </div>
            </AnimSection>
          </div>
        </section>

        {/* ══════════════════════ OPEN SOURCE CTA ══════════════════════ */}
        <section id="open-source" className="py-32 relative">
          <div className="max-w-4xl mx-auto px-6">
            <AnimSection>
              <div className="relative bg-surface/80 backdrop-blur-2xl border border-divider/60 rounded-3xl p-12 md:p-20 text-center overflow-hidden">
                {/* Glow accents */}
                <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/10 blur-[120px] rounded-full pointer-events-none" />

                <div className="relative z-10">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-surfaceRaised border border-divider mb-8">
                    <GithubIcon className="w-8 h-8 text-textPrimary" />
                  </div>

                  <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                    100% Open Source
                  </h2>
                  <p className="text-textSecondary text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10">
                    Bluppi is fully open source under the MIT license. Read the code, fork it, contribute, or build your own version. 
                    No hidden tracking. No paywalls. Just music and code.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-center gap-3 bg-textPrimary hover:bg-white text-bg font-bold px-8 py-4 rounded-2xl transition-all duration-300 text-lg active:scale-[0.98]">
                      <GithubIcon className="w-5 h-5" />
                      Star on GitHub
                      <ExternalLink className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                    </a>
                    <a href={RELEASE_URL} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 bg-gradient-to-r from-primary to-accent text-white font-bold px-8 py-4 rounded-2xl transition-all duration-300 hover:shadow-2xl hover:shadow-primary/30 active:scale-[0.98] text-lg">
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
      <footer className="border-t border-divider/40 bg-surface/40 relative z-10">
        <div className="max-w-7xl mx-auto px-6 py-14">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Music className="w-4 h-4 text-white" />
              </div>
              <div>
                <span className="text-lg font-bold">Bluppi</span>
                <p className="text-textMuted text-xs">Listen together. Vibe together.</p>
              </div>
            </div>

            <div className="flex items-center gap-6 text-sm text-textSecondary">
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors flex items-center gap-1.5">
                <GithubIcon className="w-4 h-4" /> GitHub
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
