import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';

const MockPhone = ({ src, className = "", tilt = 0 }: { src: string, className?: string, tilt?: number }) => (
  <motion.div 
    initial={{ y: 20, rotate: tilt - 5, opacity: 0 }}
    whileInView={{ y: 0, rotate: tilt, opacity: 1 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
    className={`relative shrink-0 border-gray-900 bg-gray-900 border-[8px] sm:border-[12px] rounded-[2rem] sm:rounded-[2.5rem] w-[240px] sm:w-[280px] aspect-[1/2.1] shadow-2xl z-10 ${className}`}
  >
    {/* Dynamic Island / Notch */}
    <div className="absolute w-[80px] sm:w-[100px] h-[16px] sm:h-[20px] bg-gray-900 top-0 rounded-b-[1rem] left-1/2 -translate-x-1/2 z-20"></div>
    {/* Buttons */}
    <div className="absolute h-[30px] sm:h-[40px] w-[3px] bg-gray-900 -left-[11px] sm:-left-[15px] top-[70px] rounded-l-lg"></div>
    <div className="absolute h-[30px] sm:h-[40px] w-[3px] bg-gray-900 -left-[11px] sm:-left-[15px] top-[120px] rounded-l-lg"></div>
    <div className="absolute h-[45px] sm:h-[60px] w-[3px] bg-gray-900 -right-[11px] sm:-right-[15px] top-[100px] rounded-r-lg"></div>
    
    <div className="relative rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden w-full h-full bg-white shadow-inner">
      <img src={src} alt="App Screen" className="w-full h-full object-cover" />
    </div>
  </motion.div>
);

const StepCard = ({ num, title, subtitle, rotate }: { num: string, title: string, subtitle: string, rotate: string }) => (
  <motion.div 
    whileHover={{ scale: 1.05, rotate: 0 }}
    initial={{ opacity: 0, y: 50, rotate: -10 }}
    whileInView={{ opacity: 1, y: 0, rotate: parseFloat(rotate) }}
    viewport={{ once: true }}
    transition={{ type: "spring", bounce: 0.5 }}
    className={`bg-white rounded-3xl p-8 shadow-2xl shadow-black/10 flex flex-col items-center text-center w-full max-w-xs mx-auto border-[3px] border-black/5 rotate-${rotate}`}
  >
    <div className="bg-yellow-300 rounded-full w-12 h-12 flex items-center justify-center font-serif font-bold text-xl mb-6 shadow-sm">
      {num}
    </div>
    <h3 className="text-gray-900 font-bold text-2xl font-serif mb-3 leading-tight">{title}</h3>
    <p className="text-gray-600 font-medium">{subtitle}</p>
  </motion.div>
);

const FaqItem = ({ q, a }: { q: string, a: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl mb-4 overflow-hidden shadow-lg border-[3px] border-white/40">
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="w-full px-6 py-5 text-left flex justify-between items-center bg-white"
      >
        <span className="font-bold text-gray-900 font-serif text-lg">{q}</span>
        <div className="bg-yellow-300 p-2 rounded-lg text-yellow-900">
           <ChevronDown className={`w-5 h-5 transition-transform ${isOpen ? "rotate-180" : ""}`} />
        </div>
      </button>
      {isOpen && (
        <div className="px-6 py-5 bg-white/50 text-gray-800 font-medium border-t border-gray-100">
          {a}
        </div>
      )}
    </div>
  );
};

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFA7E6] via-[#FFB39A] to-[#FFCF7A] selection:bg-yellow-300 selection:text-black overflow-x-hidden font-sans">
      
      {/* Decorative Wavy Background SVG Elements */}
      <div className="absolute top-0 left-0 w-full h-[2000px] overflow-hidden pointer-events-none opacity-20 z-0">
         <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" className="w-full h-full fill-current text-white mix-blend-overlay">
           <path d="M0,200 C300,400 700,-100 1000,200 L1000,300 C700,0 300,500 0,300 Z" />
           <path d="M0,600 C400,300 600,1000 1000,700 L1000,800 C600,1100 400,400 0,700 Z" />
         </svg>
      </div>

      {/* Navbar */}
      <nav className="relative z-50 flex items-center justify-between px-6 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-6">
          <span className="text-3xl font-black font-serif tracking-tight text-gray-900">Bluppi</span>
          <div className="hidden md:flex items-center gap-6 text-gray-800 font-bold text-sm bg-white/30 backdrop-blur-md px-6 py-3 rounded-full">
            <a href="#" className="hover:text-black">Features</a>
            <a href="#" className="hover:text-black">How it works</a>
            <a href="#" className="hover:text-black">FAQ</a>
          </div>
        </div>
        <button className="bg-yellow-300 hover:bg-yellow-400 text-gray-900 font-bold px-6 py-3 rounded-full border-2 border-transparent hover:border-gray-900 transition-all shadow-[0_4px_0_0_rgba(0,0,0,0.1)] hover:shadow-none hover:translate-y-1">
          Open Web App
        </button>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10">
        <section className="max-w-7xl mx-auto px-6 pt-12 pb-32 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-gray-900 z-20"
          >
            <h1 className="text-6xl sm:text-7xl lg:text-[5.5rem] font-bold font-serif leading-[1.05] tracking-tight mb-8">
              Experience apps <br/>
              <span className="text-white drop-shadow-md flex items-center gap-4">
                all together 
                <Sparkles className="w-12 h-12 text-yellow-300 animate-pulse" />
              </span>
              with Bluppi
            </h1>
            <p className="text-xl sm:text-2xl font-medium mb-10 max-w-lg text-gray-800/90 leading-relaxed">
              Discover new features through your friends and absolute strangers.
            </p>
            <button className="bg-yellow-300 text-gray-900 font-bold text-xl px-10 py-5 rounded-full border-[3px] border-gray-900 transition-transform hover:-translate-y-2 active:translate-y-0 shadow-[6px_6px_0_0_#111]">
              Get Bluppi for free
            </button>
          </motion.div>

          <div className="relative h-[600px] flex justify-center items-center">
            {/* Playful background blob */}
            <div className="absolute w-[400px] h-[400px] bg-[#FF4D8D]/20 blur-3xl rounded-full" />
            <MockPhone src="/Screenshots/flutter_5.png" tilt={10} className="absolute left-[10%] sm:left-[20%]" />
            <MockPhone src="/Screenshots/flutter_12.png" tilt={-5} className="absolute right-[0%] sm:right-[10%] top-20 z-20" />
          </div>
        </section>

        {/* Highlight Banner */}
        <div className="w-full bg-white py-4 shadow-xl -skew-y-2 relative z-20 overflow-hidden mb-32 flex border-y-[3px] border-gray-900">
           <div className="flex animate-[marquee_20s_linear_infinite] whitespace-nowrap text-3xl font-serif font-bold text-gray-900 gap-12 px-6">
              {[...Array(6)].map((_, i) => (
                <span key={i} className="flex items-center gap-12">
                  <span>Scroll endlessly •</span>
                  <span className="text-[#FF4D8D]">Dark Mode Magic •</span>
                </span>
              ))}
           </div>
        </div>

        {/* Feature Grid with Alternating Alignments */}
        <section className="max-w-6xl mx-auto px-6 py-20 space-y-32">
          {/* Feature 1 */}
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1 text-center md:text-left order-2 md:order-1">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">Explore the tastes of your community</h2>
              <p className="text-xl font-medium text-gray-800 max-w-sm mx-auto md:mx-0">Every minute a Bluppi user explores fresh trends and discovers new favorites.</p>
            </div>
            <div className="flex-1 order-1 md:order-2">
               <MockPhone src="/Screenshots/flutter_21.png" tilt={8} className="mx-auto" />
            </div>
          </div>

          {/* Feature 2 */}
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1">
               <MockPhone src="/Screenshots/flutter_10.png" tilt={-6} className="mx-auto" />
            </div>
            <div className="flex-1 text-center md:text-left bg-white/30 backdrop-blur-lg p-12 rounded-[3rem] border border-white/50 shadow-2xl">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">Customize to your heart's desire</h2>
              <p className="text-xl font-medium text-gray-800">Organize your favorites, tailor the UI, and create a world exactly the way you want.</p>
            </div>
          </div>
        </section>

        {/* 3 Simple Steps */}
        <section className="py-32 max-w-7xl mx-auto px-6 text-center">
          <div className="inline-block bg-white/40 text-gray-900 font-bold px-6 py-2 rounded-full mb-6 italic border border-gray-900 border-dashed">
            It's that easy
          </div>
          <h2 className="text-5xl lg:text-6xl font-serif font-bold text-gray-900 mb-20 max-w-2xl mx-auto leading-tight">
            Expand your digital world in <br/> 3 simple steps
          </h2>

          <div className="grid md:grid-cols-3 gap-8 items-start relative px-4">
             {/* Dashed connecting line for desktop */}
             <div className="hidden md:block absolute top-1/2 left-0 w-full border-t-4 border-dashed border-gray-900 -z-10 opacity-30"></div>
             
             <StepCard num="1" rotate="-3" title="Connect your tools" subtitle="Unlock the full potential of your system library by giving basic access." />
             <StepCard num="2" rotate="2" title="Invite friends" subtitle="Send an invite to your friends with a shared invite link." />
             <StepCard num="3" rotate="-2" title="Expand your world!" subtitle="Sync up and experience the magic of Bluppi all together." />
          </div>
        </section>

        {/* FAQ Section */}
        <section className="max-w-3xl mx-auto px-6 py-32 text-center">
           <div className="inline-block bg-yellow-300 text-gray-900 font-bold px-4 py-1 rounded-full mb-6 font-serif shadow-sm">FAQ</div>
           <h2 className="text-5xl font-serif font-bold text-gray-900 mb-16">Any questions?</h2>

           <div className="text-left space-y-4">
              <FaqItem q="Is the app available on multiple platforms?" a="Yes! Bluppi is built with Flutter, meaning it runs flawlessly on iOS, Android, and the Web." />
              <FaqItem q="Is there a free trial available?" a="Bluppi is completely free to start and experience with your friends." />
              <FaqItem q="How do I invite my friends to Bluppi?" a="Simply hit the invite button on your profile to generate a unique sharing link." />
              <FaqItem q="How can I contact customer support?" a="You can reach out to us within the app settings or via our contact page." />
           </div>
        </section>

        {/* Ultimate CTA Footer */}
        <footer className="text-center pb-32 pt-20 relative overflow-hidden">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-[800px] pointer-events-none">
             <div className="absolute inset-0 bg-[#FFD874]/60 blur-[100px] rounded-full"></div>
           </div>
           
           <h2 className="text-5xl sm:text-[5rem] font-serif font-bold text-gray-900 leading-[1.1] mb-12 relative z-10 px-4">
             Expand your <br/> circle with <br/> Bluppi
           </h2>
           <button className="relative z-10 bg-yellow-300 text-gray-900 font-bold text-2xl px-12 py-6 rounded-full border-[4px] border-gray-900 transition-transform hover:-translate-y-2 active:translate-y-0 shadow-[8px_8px_0_0_#111]">
             Get Bluppi for free
           </button>

           <div className="mt-32 max-w-7xl mx-auto border-t-[3px] border-gray-900/10 pt-8 px-6 flex justify-between items-center text-gray-800 font-medium">
              <div className="flex gap-4">
                <a href="#" className="hover:text-black">Privacy policy</a>
                <a href="#" className="hover:text-black">Terms of use</a>
              </div>
              <div>© 2026 Bluppi All rights reserved</div>
           </div>
        </footer>
      </main>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}

export default App;
