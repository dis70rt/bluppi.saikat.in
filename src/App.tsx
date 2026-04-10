import { motion, useScroll, useTransform } from 'framer-motion';
import { Download, Smartphone, Heart, Zap, Shield, Play } from 'lucide-react';

const screenshots = [
  '/Screenshots/flutter_10.png',
  '/Screenshots/flutter_12.png',
  '/Screenshots/flutter_13.png',
  '/Screenshots/flutter_14.png',
  '/Screenshots/flutter_21.png',
  '/Screenshots/flutter_25.png',
  '/Screenshots/flutter_33.png',
];

function App() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div className="min-h-screen bg-background text-textPrimary overflow-hidden">
      {/* Abstract Background Blobs */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-primary/20 rounded-full blur-[120px] animate-blob mix-blend-screen" />
        <div className="absolute top-[20%] right-[-10%] w-[35vw] h-[35vw] bg-accent/20 rounded-full blur-[100px] animate-blob mix-blend-screen" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-[-20%] left-[20%] w-[50vw] h-[50vw] bg-primarySoft/10 rounded-full blur-[150px] animate-blob mix-blend-screen" style={{ animationDelay: '4s' }} />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b-0 border-divider/0">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20">
              <Smartphone className="w-5 h-5 text-background" />
            </div>
            <span className="text-2xl font-bold tracking-tight">Bluppi</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#features" className="text-textSecondary hover:text-textPrimary transition-colors">Features</a>
            <a href="#gallery" className="text-textSecondary hover:text-textPrimary transition-colors">Gallery</a>
            <a href="#about" className="text-textSecondary hover:text-textPrimary transition-colors">About</a>
          </div>

          <button className="bg-primary hover:bg-primarySoft text-background font-semibold px-6 py-2.5 rounded-xl transition-all hover:scale-105 active:scale-95 flex items-center gap-2 shadow-lg shadow-primary/25">
            <Download className="w-4 h-4" />
            <span>Get App</span>
          </button>
        </div>
      </nav>

      <main className="relative z-10 pt-32 lg:pt-40">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary w-fit backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-sm font-semibold tracking-wide uppercase">Available Now</span>
            </div>
            
            <h1 className="text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
              A Better Way to <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primarySoft to-accent text-glow">Connect</span>
            </h1>
            
            <p className="text-lg lg:text-xl text-textSecondary leading-relaxed max-w-xl">
              Experience the ultimate platform designed with unmatched dark-mode aesthetics, fluid performance, and an interface that puts you first.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="bg-textPrimary text-background hover:bg-white font-bold px-8 py-4 rounded-xl transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2 text-lg">
                <Download className="w-5 h-5" />
                Download App
              </button>
              <button className="glass hover:bg-surface/60 font-semibold px-8 py-4 rounded-xl transition-all flex items-center justify-center gap-2 text-lg text-textPrimary border border-divider">
                <Play className="w-5 h-5" />
                View Demo
              </button>
            </div>
            
            <div className="pt-8 flex items-center gap-4 text-textSecondary text-sm font-medium">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-surfaceRaised" />
                ))}
              </div>
              <p>Trusted by <strong className="text-textPrimary">10,000+</strong> users</p>
            </div>
          </motion.div>

          <motion.div 
             style={{ y, opacity }}
            className="hidden lg:flex relative justify-center items-center perspective-[1000px] h-[800px]"
          >
            <div className="absolute w-[300px] h-[600px] rounded-[3rem] bg-gradient-to-tr from-primary/30 to-accent/30 blur-2xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            <motion.img 
              initial={{ rotateY: 20, rotateX: 10, scale: 0.8, opacity: 0 }}
              animate={{ rotateY: -10, rotateX: 5, scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
              src="/Screenshots/flutter_5.png" 
              alt="App UI Hero" 
              className="relative z-10 w-[320px] rounded-[2.5rem] shadow-2xl border-[6px] border-surfaceRaised/50 translate-y-[-50px]"
            />
             <motion.img 
              initial={{ rotateY: 10, rotateX: 5, x: -50, scale: 0.8, opacity: 0 }}
              animate={{ rotateY: -15, rotateX: 10, x: -140, y: 100, scale: 0.9, opacity: 0.8 }}
              transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
              src="/Screenshots/flutter_12.png" 
              alt="App UI Secondary" 
              className="absolute z-0 w-[280px] rounded-[2.5rem] shadow-2xl border-[4px] border-surfaceRaised/50 blur-[2px]"
            />
          </motion.div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-32 relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Built for Performance. <br/> <span className="text-accent">Designed for You.</span></h2>
              <p className="text-textSecondary text-lg">Every pixel and interaction is carefully crafted to provide the best possible experience on your device.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: <Zap className="w-6 h-6" />, title: "Lightning Fast", desc: "Optimized network requests and local caching make every interaction instant." },
                { icon: <Shield className="w-6 h-6" />, title: "Secure by Default", desc: "End-to-encryption mapping securely protects your activities and conversations." },
                { icon: <Heart className="w-6 h-6" />, title: "Beautiful Interface", desc: "A carefully tailored dark mode with neon accents ensures eye comfort." },
              ].map((f, i) => (
                <div key={i} className="glass-card rounded-[2rem] p-8 hover:-translate-y-2 transition-transform duration-300 group cursor-default">
                  <div className="w-14 h-14 rounded-2xl bg-surfaceRaised border border-divider flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:bg-primary/20 transition-all">
                    {f.icon}
                  </div>
                  <h3 className="text-2xl font-semibold mb-3">{f.title}</h3>
                  <p className="text-textSecondary leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery / Carousel */}
        <section id="gallery" className="py-20 overflow-hidden relative">
          <div className="max-w-7xl mx-auto px-6 mb-12 flex justify-between items-end">
            <div>
              <h2 className="text-4xl font-bold mb-4">Glimpse Inside</h2>
              <p className="text-textSecondary text-lg max-w-xl">Take a tour of our beautifully designed application interface.</p>
            </div>
          </div>

          <div className="flex gap-6 px-6 overflow-x-auto pb-12 snap-x snap-mandatory hide-scrollbar style={{ scrollbarWidth: 'none' }}">
            {screenshots.map((src, i) => (
              <img 
                key={i}
                src={src} 
                alt={`App Screen ${i}`}
                className="w-[280px] md:w-[320px] rounded-[2rem] snap-center shadow-xl border border-divider/50 hover:border-primary/50 transition-colors"
                style={{ flexShrink: 0 }}
              />
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 relative">
          <div className="max-w-4xl mx-auto px-6">
            <div className="glass-card rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] rounded-full" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 blur-[100px] rounded-full" />
              
              <h2 className="relative z-10 text-4xl md:text-6xl font-bold mb-6">Ready to Experience <br/> the Difference?</h2>
              <p className="relative z-10 text-textSecondary text-xl mb-10 max-w-2xl mx-auto">Join thousands of users who have already upgraded their digital experience. Download Bluppi today.</p>
              
              <button className="relative z-10 bg-gradient-to-r from-primary to-accent hover:from-primarySoft hover:to-primary text-white font-bold px-10 py-5 rounded-2xl transition-all hover:scale-105 active:scale-95 shadow-xl shadow-primary/30 text-lg mx-auto block">
                Download Now for Free
              </button>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-divider bg-surface relative z-10">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Smartphone className="w-4 h-4 text-background" />
            </div>
            <span className="text-xl font-bold">Bluppi</span>
          </div>
          
          <div className="flex gap-6 text-sm text-textSecondary">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Contact</a>
          </div>

          <p className="text-sm text-textDisabled">© 2026 Bluppi. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
