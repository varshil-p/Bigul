import { motion, AnimatePresence, useScroll, useTransform, useSpring, useMotionValueEvent, useMotionValue } from "motion/react";
import { ChevronDown, CheckCircle2, Zap, Terminal, Database, FlaskConical, Target, Activity, Code2, History, Users, Globe, Cpu, Briefcase, Layers, GraduationCap, Share2 } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import DocPage from "./DocPage";
import { LoginDropdown } from "./components/LoginDropdown";

// --- Components ---

const Navbar = ({ onReadDocs, onHome, viewingDocs }: { onReadDocs: () => void; onHome: () => void; viewingDocs: boolean }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-center bg-bg-secondary/80 backdrop-blur-md border-b border-border-dark shadow-sm">
      <div className="max-w-7xl w-full mx-auto px-4 flex items-center justify-between">
        <button onClick={onHome} className="flex items-center hover:opacity-90 transition-opacity cursor-pointer text-left">
          <span className="text-xl font-bold text-text-primary tracking-widest uppercase">Bigul <span className="text-groww">Pi</span></span>
        </button>
        <div className="flex items-center gap-6">
          <button 
            onClick={onHome} 
            className={`text-sm font-bold tracking-wide uppercase transition-colors cursor-pointer ${!viewingDocs ? "text-groww border-b-2 border-groww" : "text-text-secondary hover:text-text-primary"}`}
          >
            Home
          </button>
          <button 
            onClick={onReadDocs} 
            className={`text-sm font-bold tracking-wide uppercase transition-colors cursor-pointer ${viewingDocs ? "text-groww border-b-2 border-groww" : "text-text-secondary hover:text-text-primary"}`}
          >
            APIs & Docs
          </button>
        </div>
      </div>
    </nav>
  );
};

const Hero = ({ onReadDocs }: { onReadDocs: () => void }) => {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-28 pb-20 px-4 overflow-hidden">
      {/* Content Overlay */}
      <div className="relative z-30 text-center max-w-5xl mx-auto flex flex-col items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          <div className="inline-block px-4 py-1.5 bg-groww/10 text-groww text-xs font-bold tracking-[3px] rounded-full uppercase border border-groww/20 mb-4">
            Next-Gen Architecture
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tight text-text-primary">
            Bigul <span className="text-groww">Pi</span>
          </h1>
          <p className="text-lg tracking-[5px] text-text-secondary uppercase mb-2">
            Institutional-Grade Trading APIs
          </p>
          <p className="text-2xl font-bold text-text-primary max-w-2xl mx-auto leading-relaxed">
            High-Speed Trading Starts Here
          </p>
        </motion.div>

        <motion.div
          className="flex flex-wrap justify-center gap-4 mt-8 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {[
            { label: "Read Documentation", onClick: onReadDocs, isDropdown: false },
            { label: "Resources", onClick: () => window.open("https://bigul.co/video-based-learning/video-based-learning-category/bigul-app", "_blank", "noopener,noreferrer"), isDropdown: false },
            { label: "Support", onClick: () => window.open("https://bigul.co/customer-support", "_blank", "noopener,noreferrer"), isDropdown: false },
            { label: "Partner API", isDropdown: true, partnerOnly: true },
            { label: "Get Started", isDropdown: true, partnerOnly: false },
          ].map((btn, i) => (
            btn.isDropdown ? (
              <LoginDropdown
                key={i}
                label={btn.label}
                partnerOnly={btn.partnerOnly}
                className="px-8 py-3 rounded-full font-bold text-sm tracking-wide bg-bg-secondary border border-border-dark text-text-primary transition-all duration-300 hover:bg-blue-600 hover:text-white hover:border-blue-600 hover:shadow-lg hover:shadow-blue-500/25 cursor-pointer"
              />
            ) : (
              <motion.button
                key={i}
                onClick={btn.onClick}
                whileHover={{ scale: 1.04, translateY: -2 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-3 rounded-full font-bold text-sm tracking-wide bg-bg-secondary border border-border-dark text-text-primary transition-all duration-300 hover:bg-blue-600 hover:text-white hover:border-blue-600 hover:shadow-lg hover:shadow-blue-500/25 cursor-pointer"
              >
                {btn.label}
              </motion.button>
            )
          ))}
        </motion.div>
      </div>

      {/* Laptop illustration matching the design */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="relative z-20 w-full px-4 flex justify-center mt-16 max-w-5xl"
      >
        <div className="w-full h-[320px] sm:h-[450px] bg-bg-secondary border-[4px] border-border-dark rounded-3xl shadow-2xl flex flex-col overflow-hidden">
          {/* Mock Title bar of laptop screen with dots */}
          <div className="h-8 bg-bg-tertiary border-b border-border-dark px-4 flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
            <span className="text-[10px] text-text-secondary font-mono ml-4 select-none">bigul_pi_demo.sh</span>
          </div>
          {/* Laptop media preview body */}
          <div className="flex-1 bg-[#050E14] flex flex-col items-center justify-center p-8 relative group/video">
            {/* Visual ambient pulse inside video */}
            <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-groww/[0.05] via-transparent to-transparent pointer-events-none" />
            
            {/* Symmetrical technical grid alignment for high-fidelity look */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,210,158,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(0,210,158,0.015)_1px,transparent_1px)] bg-[size:16px_16px] opacity-40 pointer-events-none" />

            {/* Main Video Overlay Display */}
            <div className="relative z-10 flex flex-col items-center gap-4 transition-all duration-300">
              <div className="w-16 h-16 rounded-full bg-[#10212F] border border-groww/30 flex items-center justify-center text-groww shadow-lg shadow-groww/10 hover:scale-105 active:scale-95 transition-all cursor-pointer relative">
                <div className="absolute inset-[-4px] rounded-full border border-groww/10 animate-ping opacity-60" />
                {/* Visual representative Play Triangle representation */}
                <svg className="w-6 h-6 fill-current ml-1" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="text-center">
                <h4 className="text-lg font-bold text-text-primary uppercase tracking-[0.2em]">Video</h4>
                <p className="text-xs text-text-secondary mt-1">Platform Walkthrough & Live Demo</p>
              </div>
            </div>

            {/* Video Player HUD Controls */}
            <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-col gap-2 bg-bg-secondary/75 backdrop-blur-md p-3 rounded-2xl border border-border-dark/60">
              {/* Seekbar progress layout */}
              <div className="relative w-full h-1 bg-border-dark/60 rounded-full overflow-hidden cursor-pointer">
                <div className="absolute left-0 top-0 h-full w-[35%] bg-groww rounded-full" />
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono text-text-secondary select-none">
                <div className="flex items-center gap-4">
                  <button className="hover:text-groww transition-colors">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                  </button>
                  <span>0:42 / 3:15</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-1.5 py-0.5 rounded border border-border-dark text-[9px] font-bold text-groww">1080p HD</span>
                  <button className="hover:text-groww transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </button>
                  <button className="hover:text-groww transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

const APICategoryTabs = ({ onReadDocs }: { onReadDocs: () => void }) => {
  const [activeTab, setActiveTab] = useState(0);
  
  const tabs = [
    {
      id: "tick",
      label: "Tick-by-Tick Feed",
      desc: "Access accurate OHLC data for indicator mapping, pattern detection, and reliable trade execution.",
      code: `# Tick-by-Tick Feed Subscription
bigul.subscribe_feed(
    symbols=["NIFTY", "RELIANCE"],
    mode="TICK_BY_TICK"
)`,
    },
    {
      id: "depth",
      label: "Market Depth",
      desc: "Get multi-level market depth data for enhanced demand-supply visibility and faster execution decisions.",
      code: `# Multi-level Market Depth
depth = bigul.get_market_depth(
    symbol="TCS",
    levels=10
)`,
    },
    {
      id: "options",
      label: "Options Chain with Greeks",
      desc: "Track Delta, Gamma, Theta, and Vega in real time to analyse market movements and optimise options strategies.",
      code: `# Stream Strategy Greeks
greeks = bigul.stream_options(
    underlying="NIFTY",
    include_greeks=True
)`,
    }
  ];

  return (
    <section id="features" className="py-24 flex flex-col items-center scroll-mt-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center space-y-4 mb-16 px-4"
      >
        <div className="inline-block px-4 py-1.5 bg-groww/10 text-groww text-xs font-bold tracking-[3px] rounded-full uppercase border border-groww/20">API Features</div>
        <h2 className="text-3xl sm:text-5xl font-black text-text-primary">Real-Time Market Intelligence</h2>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-[1080px] w-full px-4 flex flex-col md:flex-row gap-8"
      >
        <div className="md:w-1/3 flex flex-col gap-4">
          {tabs.map((tab, i) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(i)}
              className={`text-left p-6 rounded-3xl border transition-all duration-300 ${
                activeTab === i 
                  ? "border-groww bg-bg-secondary shadow-xl shadow-groww/10 text-text-primary" 
                  : "border-border-dark bg-bg-secondary/40 text-text-secondary opacity-70 hover:opacity-100"
              }`}
            >
              <h3 className="font-bold text-lg mb-2">{tab.label}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{tab.desc}</p>
            </button>
          ))}
          
          <div className="mt-4 flex gap-4">
            <LoginDropdown
              label="Get Started"
              containerClassName="flex-1 text-center"
              className="w-full py-4 bg-groww text-bg-primary rounded-2xl font-bold text-sm hover:bg-groww-dark active:scale-95 transition-all"
            />
            <button onClick={onReadDocs} className="flex-1 py-4 border border-border-dark rounded-2xl font-bold text-sm hover:bg-bg-tertiary active:scale-95 transition-all text-text-primary cursor-pointer">
              Documentation
            </button>
          </div>
        </div>
        
        <div className="md:w-2/3">
          <div className="h-full bg-slate-950 rounded-3xl border border-slate-900 p-8 relative overflow-hidden font-mono text-sm leading-relaxed text-[#46d5a7] shadow-xl">
             <div className="flex items-center gap-2 text-slate-500 mb-6 uppercase tracking-widest text-[10px] font-bold">
               <Terminal size={12} />
               <span>{tabs[activeTab].label} Integration</span>
             </div>
             <AnimatePresence mode="wait">
               <motion.pre
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="overflow-auto max-h-[400px]"
               >
                 <code>{tabs[activeTab].code}</code>
               </motion.pre>
             </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

const WhyBigulPi = () => {
  const cards = [
    {
      tag: "FAST",
      title: "Low-Latency Execution",
      desc: "Ultra-low latency order execution built for automated trading systems.",
      icon: <Zap size={22} className="text-cyan-400" />,
      colors: "bg-cyan-950/40 border border-cyan-900/30"
    },
    {
      tag: "TEST",
      title: "UAT Trading Environment",
      desc: "Test and validate trading strategies in UAT before deploying to live markets.",
      icon: <FlaskConical size={22} className="text-purple-400" />,
      colors: "bg-purple-950/40 border border-purple-900/30"
    },
    {
      tag: "OPTIONS",
      title: "Real-Time Options Greeks",
      desc: "Realtime Delta, Gamma, Theta, and Vega streams for options strategies.",
      icon: <Target size={22} className="text-blue-400" />,
      colors: "bg-blue-505/40 border border-blue-900/30"
    },
    {
      tag: "DATA",
      title: "Market Data APIs (Free)",
      desc: "Realtime WebSocket streams, historical candles, and snapshot market data.",
      icon: <Activity size={22} className="text-groww" />,
      colors: "bg-emerald-950/40 border border-emerald-900/30"
    },
    {
      tag: "DATA",
      title: "Expired Options Data",
      desc: "Access complete historical expired options contracts for advanced backtesting and research.",
      icon: <History size={22} className="text-cyan-400" />,
      colors: "bg-cyan-950/40 border border-cyan-900/30"
    },
    {
      tag: "DEVELOPER",
      title: "Python SDK + REST APIs",
      desc: "Build trading systems and automation using Python SDK and REST APIs.",
      icon: <Code2 size={22} className="text-slate-400" />,
      colors: "bg-slate-900/40 border border-slate-800/30"
    }
  ];

  return (
    <section className="py-24 flex flex-col items-center gap-16 bg-transparent">
      <div className="max-w-7xl w-full px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="group relative bg-bg-secondary border border-border-dark rounded-3xl p-8 flex flex-col gap-6 hover:border-groww/30 hover:shadow-2xl hover:shadow-groww/[0.02] transition-all duration-300"
          >
            <div className="flex items-center justify-between">
              {/* Card Illustration Box */}
              <div className={`w-16 h-12 rounded-xl flex items-center justify-center relative overflow-hidden ${card.colors}`}>
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.2] to-transparent opacity-80" />
                {card.icon}
                <div className="absolute top-1.5 left-1.5 w-1 h-1 bg-black/5 rounded-full" />
                <div className="absolute bottom-1.5 right-1.5 w-1 h-1 bg-black/5 rounded-full" />
              </div>
              
              {/* Tag */}
              <span className="px-3 py-1 rounded-full border border-border-dark bg-bg-tertiary text-[10px] font-bold tracking-widest text-text-secondary uppercase">
                {card.tag}
              </span>
            </div>

            <div className="space-y-3">
              <h3 className="text-xl font-bold text-text-primary tracking-tight">
                {card.title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {card.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const PartnerEcosystem = () => {
  const partners = [
    { name: "Independent Financial Advisors & Analysts", icon: <Users size={16} /> },
    { name: "Fintech Startups & Trading Platforms", icon: <Globe size={16} /> },
    { name: "Algo Strategy Providers & Vendors", icon: <Cpu size={16} /> },
    { name: "Portfolio Managers & Wealth Advisory", icon: <Briefcase size={16} /> },
    { name: "Mutual Fund Distributors & Builders", icon: <Layers size={16} /> },
    { name: "Traders, Investors & Students", icon: <GraduationCap size={16} /> },
    { name: "Financial Influencers & Creators", icon: <Share2 size={16} /> }
  ];

  const comparison = [
    { benefit: "Zero onboarding overhead", bigul: "Yes", other: "Limited" },
    { benefit: "SEBI algo registration support", bigul: "Full pipeline", other: "Self-managed" },
    { benefit: "Exchange-approved distribution", bigul: "Supported", other: "Not Available" },
    { benefit: "White-label infrastructure", bigul: "Yes", other: "Limited" },
    { benefit: "Multi-client portfolio APIs", bigul: "Native", other: "Partial" },
    { benefit: "Recommendation signal APIs", bigul: "Included", other: "Not Available" },
    { benefit: "Instant SSO onboarding", bigul: "Built-In", other: "Manual" },
    { benefit: "Vendor dashboard & monitoring", bigul: "Advanced", other: "Basic" },
    { benefit: "Multi-user vendor access", bigul: "Native", other: "Limited" },
  ];

  return (
    <section className="py-24 bg-bg-tertiary/20 border-y border-border-dark relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-groww/[0.02] blur-[120px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center gap-20">
        <div className="text-center space-y-4 max-w-4xl px-4">
          <div className="inline-block px-4 py-1.5 bg-groww/10 text-groww text-xs font-bold tracking-[3px] rounded-full uppercase border border-groww/20">Partners</div>
          <h2 className="text-4xl md:text-6xl font-black text-text-primary tracking-tight">Built for Every Partner Type</h2>
          <p className="text-xl text-text-secondary leading-relaxed max-w-3xl mx-auto">A compliance-first, infrastructure-driven platform designed for the modular economy.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full">
          {/* Who can partner - Left side */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <h3 className="text-2xl font-black text-text-primary px-2">Who Can Partner with Bigul Pi?</h3>
            <div className="grid grid-cols-1 gap-3">
              {partners.map((p, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-4 bg-bg-secondary border border-border-dark p-4 rounded-2xl hover:bg-bg-tertiary transition-all cursor-default group"
                >
                  <div className="w-9 h-9 rounded-xl bg-groww/10 flex items-center justify-center text-groww group-hover:scale-105 transition-transform">
                    {p.icon}
                  </div>
                  <span className="font-semibold text-text-primary">{p.name}</span>
                </motion.div>
              ))}
            </div>
            
            <div className="mt-4 p-8 rounded-3xl bg-gradient-to-br from-groww/5 via-bg-secondary/40 to-bg-secondary/65 border border-border-dark relative overflow-hidden group">
               <div className="relative z-10">
                 <h4 className="text-xl font-bold text-text-primary mb-2">Ready to scale?</h4>
                 <p className="text-sm text-text-secondary mb-6">Join 500+ partners building the future of Indian fintech.</p>
                 <LoginDropdown
                   label="Apply for Partnership"
                   partnerOnly={true}
                   icon={<Zap size={14} />}
                   className="px-6 py-3 bg-groww text-bg-primary rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg hover:bg-groww-dark"
                 />
               </div>
               <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Globe size={120} />
               </div>
            </div>
          </div>

          {/* Comparison Table - Right side */}
          <div className="lg:col-span-7 bg-bg-secondary border border-border-dark rounded-3xl overflow-hidden shadow-2xl">
            <div className="p-8 border-b border-border-dark bg-bg-tertiary/20">
              <h3 className="text-2xl font-black text-text-primary">Why Partners Choose Bigul Pi</h3>
              <p className="text-sm text-text-secondary mt-1">Comparing the infrastructure gap.</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="bg-bg-tertiary/30 text-[10px] font-black tracking-widest uppercase text-text-secondary/80">
                    <th className="py-4 px-8">Feature</th>
                    <th className="py-4 px-6 text-groww">Bigul Pi</th>
                    <th className="py-4 px-6">Generic</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-dark">
                  {comparison.map((c, i) => (
                    <tr key={i} className="hover:bg-bg-tertiary/20 transition-colors group">
                      <td className="py-4 px-8 text-text-primary font-semibold group-hover:text-text-primary transition-colors">{c.benefit}</td>
                      <td className="py-4 px-6 text-groww font-bold">{c.bigul}</td>
                      <td className="py-4 px-6 text-text-secondary/50 font-medium">{c.other}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-6 bg-groww/5 text-center">
               <p className="text-xs text-groww font-bold tracking-tight">Voted #1 API Infrastructure for Wealth Management in 2024</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SEBICompliance = () => {
  const complianceFeatures = [
    { title: "Exchange-approved Algo ID tagging", desc: "Native support for tagging all orders with valid Broker-Exchange Algo IDs." },
    { title: "Static IP whitelisting & 2FA security", desc: "Restricted entry points for automated systems with multi-factor authentication." },
    { title: "Built-in Kill Switch infrastructure", desc: "Emergency manual and programmatic liquidation triggers across all active bots." },
    { title: "Automatic OPS threshold enforcement", desc: "Real-time monitoring of Order-per-Second limits to avoid exchange penalties." },
    { title: "5-year audit-ready log retention", desc: "Institutional-grade retention for all order logs, session data, and strategy states." },
    { title: "Mandatory mock simulation workflows", desc: "Strict UAT-to-Live migration pipelines to ensure strategy stability before production." },
    { title: "Exchange submission & validation support", desc: "Documentation and expert guidance for filing strategy approvals with NSE/BSE." }
  ];

  return (
    <section className="py-24 relative bg-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center">
        <div className="text-center space-y-4 max-w-4xl mb-20 relative z-10 px-4">
          <div className="inline-block px-4 py-1.5 bg-groww/10 text-groww text-xs font-bold tracking-[3px] rounded-full uppercase border border-groww/20">
             Regulatory Compliance
          </div>
          <h2 className="text-4xl md:text-6xl font-black tracking-tight text-text-primary">
            SEBI Algo Compliance Infrastructure
          </h2>
          <p className="text-xl md:text-2xl font-bold text-text-secondary">
            Built for the 2026 Regulatory Framework
          </p>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto leading-relaxed">
            Bigul Pi is designed to support the upcoming SEBI algo trading compliance framework with built-in regulatory infrastructure, ensuring your strategies remain exchange-ready.
          </p>
        </div>

        <div className="max-w-7xl w-full px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {complianceFeatures.map((f, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="bg-bg-secondary border border-border-dark p-6 rounded-3xl hover:border-groww/30 hover:shadow-2xl hover:shadow-groww/[0.02] transition-all group hover:-translate-y-1 flex flex-col gap-4"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                    i < 5 
                      ? "bg-groww/10 text-groww" 
                      : "bg-bg-tertiary text-text-secondary border border-border-dark/60"
                  }`}>
                    <CheckCircle2 size={16} />
                  </div>
                  <h3 className="text-lg font-bold text-text-primary group-hover:text-groww transition-colors leading-tight">{f.title}</h3>
                </div>
                <p className="text-text-secondary leading-relaxed text-sm">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const PerformanceCard = ({ 
  label, 
  value, 
  subtext, 
  glow = false, 
  className = "" 
}: { 
  label: string; 
  value: string; 
  subtext: string; 
  glow?: boolean; 
  className?: string; 
}) => (
  <motion.div 
    initial={{ opacity: 0, y: 15 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className={`p-6 rounded-3xl border bg-bg-secondary flex flex-col items-center justify-center text-center transition-all duration-300 w-full sm:w-[220px] h-[135px] ${
      glow 
        ? "border-cyan-500/30 bg-gradient-to-b from-cyan-950/20 to-bg-secondary" 
        : "border-border-dark hover:border-groww/30 hover:shadow-2xl hover:shadow-groww/[0.02]"
    } ${className}`}
  >
    <div className="text-text-secondary text-[12px] font-semibold tracking-wider mb-2">{label}</div>
    <div className="text-3xl font-black mb-1 text-text-primary tracking-tight">{value}</div>
    <div className="text-[10px] text-text-secondary/60 uppercase tracking-widest font-black leading-tight">{subtext}</div>
  </motion.div>
);

const Performance = () => {
  return (
    <section className="py-24 flex flex-col items-center gap-12 bg-transparent relative">
      <div className="text-center space-y-4 relative z-10 px-4">
        <div className="inline-block px-4 py-1.5 bg-groww/10 text-groww text-xs font-bold tracking-[3px] rounded-full uppercase border border-groww/20">
          Performance Metric
        </div>
        <h2 className="text-4xl md:text-6xl font-black tracking-tight text-text-primary">
          Unmatched Execution Speed
        </h2>
        <p className="text-xl text-text-secondary max-w-2xl mx-auto">
          Ultra-low latency pipelines and continuous data feeds built for enterprise algorithms.
        </p>
      </div>

      {/* The Specific Frame requested by the user: Big '65 ms' header, gradient bar, and 4 horizontal cards */}
      <div className="w-full max-w-[1020px] px-4 flex flex-col items-center select-none bg-bg-secondary border border-border-dark rounded-3xl p-10 shadow-2xl mt-6 relative overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute top-0 right-[-10%] w-[30vh] h-[30vh] rounded-full bg-groww/[0.03] blur-[100px]" />
        
        {/* Giant Speed Latency Title */}
        <div className="text-center relative z-10 mb-4 flex flex-col items-center">
          <motion.span 
            initial={{ scale: 0.95 }}
            animate={{ scale: [0.98, 1.02, 0.98] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="text-[80px] sm:text-[110px] font-black leading-none text-text-primary tracking-tighter select-none font-sans"
          >
            65 ms
          </motion.span>
          <span className="text-xs uppercase tracking-[0.3em] font-bold text-text-secondary/60 mt-2">Peak Processing Threshold</span>
        </div>

        {/* Straight Horizontal Blue-Teal Gradient Line as requested by the user */}
        <div className="w-full h-[3px] bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 rounded-full mb-10 shadow-[0_1.5px_12px_rgba(59,130,246,0.25)]" />

        {/* Centered Desktop Horizontal Alignment & Mobile Responsive Grid */}
        <div className="w-full flex flex-col md:flex-row justify-center items-center gap-6 relative z-10 px-2">
          <PerformanceCard label="Orders" value="250" subtext="Requests / Min" glow={true} />
          <PerformanceCard label="Market Depth" value="Unlimited" subtext="Updates / Second" />
          <PerformanceCard label="Feed Latency" value="14 ms" subtext="Average Execution" />
          <PerformanceCard label="Throughput" value="10k" subtext="Orders / Second" />
        </div>
      </div>

      {/* Scalability Callout */}
      <div className="pt-16 text-center max-w-5xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h3 className="text-4xl md:text-6xl font-black text-text-primary tracking-tighter uppercase leading-tight">
            Fast. Stable. <span className="text-groww">Built for Scale.</span>
          </h3>
          <p className="text-lg md:text-xl text-text-secondary leading-relaxed max-w-3xl mx-auto">
            Institutional-grade infrastructure specialized for high-frequency algorithmic trade execution across global endpoints.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const comparison = [
    { feature: "API Access Fee", bigul: "Free", other: "Free (limited) / Paid plans" },
    { feature: "Live Market Data", bigul: "Included Free", other: "Paid add-on" },
    { feature: "Historical Data", bigul: "Included Free", other: "Paid plan required" },
    { feature: "Mutual Funds API", bigul: "Included Free", other: "Not Available" },
    { feature: "Recommendation API", bigul: "Included Free", other: "Not Available" },
    { feature: "Sandbox Environment", bigul: "Full Sandbox Free", other: "Limited or Unavailable" },
    { feature: "AI Developer Support", bigul: "24/7 Connect GPT", other: "Community Forums Only" },
    { feature: "SEBI Algo Registration Support", bigul: "Full Support Pipeline", other: "Self-managed" },
    { feature: "Kill Switch Support", bigul: "Built-In", other: "Exchange-level only" },
    { feature: "5-Year Audit Logs", bigul: "Included", other: "Partial Support" },
    { feature: "Exchange Algo ID Tagging", bigul: "Automatic", other: "Manual Setup" },
    { feature: "SSO with Broker Credentials", bigul: "Instant Access", other: "Separate Dev Account Required" },
    { feature: "Multi-User Vendor Access", bigul: "Native Support", other: "Not Available" },
  ];

  return (
    <section id="pricing" className="py-24 scroll-mt-20 flex justify-center bg-transparent">
      <div className="max-w-7xl w-full px-4 flex flex-col gap-12">
        <div className="text-center space-y-4 px-4">
          <div className="inline-block px-4 py-1.5 bg-groww/10 text-groww text-xs font-bold tracking-[3px] rounded-full uppercase border border-groww/20">Pricing</div>
          <h2 className="text-4xl md:text-5xl font-black text-text-primary tracking-tight">Professional Trading APIs at Zero Cost</h2>
          <p className="text-xl text-text-secondary">No Hidden Fees. No Platform Charges.</p>
        </div>

        <div className="bg-bg-secondary rounded-3xl p-6 md:p-12 border border-border-dark shadow-2xl transition-all overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-text-secondary/70 text-[10px] font-black tracking-widest uppercase">
                  <th className="pb-8 pr-4">Features</th>
                  <th className="pb-8 px-4 text-groww">Bigul Pi</th>
                  <th className="pb-8 pl-4">Other API Providers</th>
                </tr>
              </thead>
              <tbody className="text-sm font-semibold text-text-primary">
                {comparison.map((c, i) => (
                  <tr key={i} className="border-t border-border-dark hover:bg-bg-tertiary/20 transition-colors">
                    <td className="py-5 pr-4 text-text-primary font-bold">{c.feature}</td>
                    <td className="py-5 px-4 text-groww font-black">{c.bigul}</td>
                    <td className="py-5 pl-4 text-text-secondary/60 font-medium">{c.other}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 mt-4">
           <LoginDropdown
             label="Get Started for Free"
             className="px-12 py-5 bg-groww text-bg-primary rounded-2xl font-bold text-lg shadow-xl shadow-groww/10 hover:bg-groww-dark"
           />
           <p className="text-text-secondary text-sm">Everything you need to build, scale, and automate trading.</p>
        </div>
      </div>
    </section>
  );
};

const GPTBanner = () => {
  return (
    <section className="py-16 px-4 flex justify-center">
      <div className="max-w-7xl w-full relative rounded-3xl overflow-hidden bg-gradient-to-br from-groww/25 via-bg-secondary/90 to-bg-tertiary/30 border border-groww/20 p-12 md:p-20 flex flex-col items-center text-center gap-8 shadow-2xl">
        {/* Animated background particles */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-64 h-64 bg-groww/5 rounded-full blur-[80px]"
              animate={{
                x: [Math.random() * 400, Math.random() * 400],
                y: [Math.random() * 200, Math.random() * 200],
              }}
              transition={{ duration: 15 + i * 2, repeat: Infinity, repeatType: "reverse" }}
            />
          ))}
        </div>

        <div className="relative z-10 space-y-4">
          <div className="inline-block px-4 py-1.5 bg-groww/15 text-groww text-xs font-bold tracking-[2px] rounded-full uppercase border border-groww/20">AI Assistant</div>
          <h2 className="text-4xl md:text-6xl font-black text-text-primary tracking-tight">Get Instant Trading & API Support</h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto font-medium">
            Find answers faster with AI-powered developer assistance, API guidance, and troubleshooting through Bigul Connect GPT.
          </p>
        </div>

        <LoginDropdown
          label="Connect GPT"
          icon={<Terminal size={20} />}
          className="relative z-10 px-10 py-5 bg-groww text-bg-primary rounded-2xl font-bold text-lg shadow-xl shadow-groww/25 hover:bg-groww-dark"
        />
      </div>
    </section>
  );
};

const FAQ = () => {
  const questions = [
    { q: "How do I access Bigul Connect?", a: "Login using your registered Bigul credentials or create a new account to get started." },
    { q: "What is Bigul Pi?", a: "Bigul Pi is Bigul’s developer and trading infrastructure platform designed for APIs, real-time data, and algo systems." },
    { q: "What APIs are available?", a: "Trading & Order APIs, Reports & Portfolio APIs, WebSocket APIs, Advanced Order APIs, Mutual Fund APIs, and Recommendation APIs." },
    { q: "How do I start using the APIs?", a: "Create an app, generate API credentials, and begin integration using the developer documentation." },
    { q: "Does Bigul Pi support WebSockets?", a: "Yes. Real-time WebSocket streams are available for market data, orders, trades, and positions." },
    { q: "Does Bigul Pi support SEBI algo compliance?", a: "Yes. The platform supports Algo ID tagging, audit logging, kill switch workflows, and exchange-ready compliance infrastructure." }
  ];

  return (
    <section className="py-24 flex flex-col items-center gap-16 bg-transparent">
      <div className="text-center space-y-4 px-4">
        <div className="inline-block px-4 py-1.5 bg-groww/10 text-groww text-xs font-bold tracking-[3px] rounded-full uppercase border border-groww/20">FAQs</div>
        <h2 className="text-4xl sm:text-5xl font-black text-text-primary tracking-tight">Frequently Asked Questions</h2>
        <p className="text-text-secondary max-w-xl mx-auto">Discover everything you need to know about Bigul Pi APIs and trading infrastructure.</p>
      </div>
      
      <div className="max-w-4xl w-full px-4 space-y-3">
        {questions.map((faq, i) => (
          <details key={i} className="group overflow-hidden border border-border-dark bg-bg-secondary rounded-3xl hover:border-groww/20 transition-all">
            <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-bg-tertiary/20 transition-colors list-none font-bold text-lg text-text-primary">
              {faq.q}
              <ChevronDown className="group-open:rotate-180 transition-transform text-text-secondary/50" size={20} />
            </summary>
            <div className="px-6 pb-6 text-text-secondary bg-bg-tertiary/5 text-sm md:text-base leading-relaxed border-t border-border-dark/5 pt-4">
              {faq.a}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="pt-20 pb-10 border-t border-border-dark bg-bg-tertiary/20 flex justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-[1020px] w-full px-4 space-y-16"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-6">
            <span className="text-xl font-bold text-text-primary tracking-widest uppercase">Bigul <span className="text-groww">Pi</span></span>
            <p className="text-sm text-text-secondary leading-relaxed font-semibold">
              Institutional-Grade Trading Infrastructure.<br />
              Built for serious traders and developers.
            </p>
          </div>
          
          <div className="flex justify-between gap-8 sm:gap-20 md:col-span-2 md:justify-end">
            <div className="min-w-[120px]">
              <h4 className="font-bold text-text-primary mb-4 text-xs tracking-widest uppercase">Products</h4>
              <ul className="space-y-3 text-sm text-text-secondary font-medium">
                <li><a href="#" className="hover:text-groww transition-colors">Trading APIs</a></li>
                <li><a href="#" className="hover:text-groww transition-colors">Market Data</a></li>
                <li><a href="#" className="hover:text-groww transition-colors">Algo Systems</a></li>
                <li><a href="#" className="hover:text-groww transition-colors">Compliance</a></li>
              </ul>
            </div>
            <div className="min-w-[120px]">
              <h4 className="font-bold text-text-primary mb-4 text-xs tracking-widest uppercase">Company</h4>
              <ul className="space-y-3 text-sm text-text-secondary font-medium">
                <li><a href="#" className="hover:text-groww transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-groww transition-colors">Pricing</a></li>
                <li><a href="https://bigul.co/video-based-learning/video-based-learning-category/bigul-app" target="_blank" rel="noopener noreferrer" className="hover:text-groww transition-colors">Resources</a></li>
                <li><a href="https://bigul.co/customer-support" target="_blank" rel="noopener noreferrer" className="hover:text-groww transition-colors">Help Support</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="pt-10 border-t border-border-dark flex flex-col md:flex-row justify-between items-center gap-6 text-sm">
          <p className="text-text-secondary/60 font-semibold">© 2016-2026 Bigul Pi. All rights reserved.</p>
          <div className="flex flex-wrap gap-6 text-text-secondary/70 font-semibold">
            <a href="#" className="hover:text-text-primary transition-colors">NSE</a>
            <a href="#" className="hover:text-text-primary transition-colors">BSE</a>
            <a href="#" className="hover:text-text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </motion.div>
    </footer>
  );
};

const BackgroundAnimation = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    const numLines = 18;
    let time = 0;

    const render = () => {
      time += 0.8;
      ctx.clearRect(0, 0, width, height);

      const fov = 400; // Field of view for 3D depth projection
      const centerY = height * 0.55; // Slightly lower midpoint for beautiful parallax positioning

      // Draw the flow lines of the current
      for (let l = 0; l < numLines; l++) {
        const lineZ = -150 + (l * (800 / numLines)); // Evenly distributes depth from foreground to background
        const scaleFactor = fov / (fov + lineZ);
        
        ctx.beginPath();
        ctx.lineWidth = Math.max(0.5, 2.2 * scaleFactor);
        
        const opacity = Math.max(0.015, Math.min(0.35, 0.25 * scaleFactor));
        // Transition from deep vibrant neon blue to cosmic electric cyan-blue
        const mixRatio = l / numLines;
        const r = Math.round(10 * (1 - mixRatio) + 0 * mixRatio);
        const g = Math.round(80 * (1 - mixRatio) + 170 * mixRatio);
        const b = Math.round(230 * (1 - mixRatio) + 255 * mixRatio);
        
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${opacity})`;

        const segmentCount = 60;
        for (let s = 0; s <= segmentCount; s++) {
          const relativeX = (s / segmentCount) * 1.6 - 0.8; // Range from -0.8 to 0.8
          const x3d = relativeX * width * 1.5; // Wide 3D spacing
          
          // Current waves formula containing high/medium/low-frequency superposition
          const wave1 = Math.sin(relativeX * 3.5 + time * 0.015 + lineZ * 0.005) * 140;
          const wave2 = Math.cos(relativeX * 1.5 - time * 0.01 + lineZ * 0.01) * 80;
          const wave3 = Math.sin(relativeX * 6.0 + time * 0.03 + l * 0.3) * 30;
          const y3d = (wave1 + wave2 + wave3) * 0.85;

          // Projection calculation
          const screenX = width / 2 + x3d * scaleFactor;
          const screenY = centerY + y3d * scaleFactor;

          if (s === 0) {
            ctx.moveTo(screenX, screenY);
          } else {
            ctx.lineTo(screenX, screenY);
          }
        }
        
        ctx.stroke();
      }

      // floating cyber points drifting in depth scale
      const particleCount = 40;
      for (let p = 0; p < particleCount; p++) {
        const speedMultiplier = 0.4 + (p % 4) * 0.15;
        const pXProgress = ((time * 0.12 * speedMultiplier + p * 15) % 100) / 100;
        const x3d = (pXProgress * 2 - 1) * width * 1.3;
        
        const lineZ = (p * 19) % 650 - 150;
        const scaleFactor = fov / (fov + lineZ);
        
        const waveY = Math.sin(x3d * 0.002 + time * 0.01 + lineZ * 0.004) * 120 + 
                      Math.cos(x3d * 0.001 - time * 0.005 + p) * 60;
                      
        const screenX = width / 2 + x3d * scaleFactor;
        const screenY = centerY + waveY * scaleFactor;
        
        if (screenX >= 0 && screenX <= width && screenY >= 0 && screenY <= height) {
          const r = 1.0 * scaleFactor + 0.4;
          const opacity = Math.max(0.01, Math.min(0.4, 0.3 * scaleFactor));
          ctx.beginPath();
          ctx.arc(screenX, screenY, r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(0, 190, 255, ${opacity})`;
          ctx.fill();
        }
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-bg-primary">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
      
      {/* Soft elegant subtle gradient accents to give dimension */}
      <div className="absolute top-0 right-[-10%] w-[45%] h-[45%] rounded-full bg-cyan-500/[0.04] blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#00D19E]/[0.03] blur-[140px]" />
      
      <svg className="absolute inset-0 w-full h-full stroke-white/[0.012]" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        {/* Vertical Grid Lines */}
        {[...Array(8)].map((_, i) => (
          <line 
            key={`v-${i}`} 
            x1={`${(i + 1) * (100 / 9)}%`} 
            y1="0" 
            x2={`${(i + 1) * (100 / 9)}%`} 
            y2="100%" 
            strokeWidth="0.8" 
          />
        ))}
        {/* Horizontal Grid Lines */}
        {[...Array(12)].map((_, i) => (
          <line 
            key={`h-${i}`} 
            x1="0" 
            y1={`${(i + 1) * (100 / 13)}%`} 
            x2="100%" 
            y2={`${(i + 1) * (100 / 13)}%`} 
            strokeWidth="0.8" 
          />
        ))}
      </svg>
    </div>
  );
};

export default function App() {
  const [viewingDocs, setViewingDocs] = useState(false);

  const handleReadDocs = () => {
    setViewingDocs(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleHome = () => {
    setViewingDocs(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden selection:bg-groww/30 bg-bg-primary">
      <BackgroundAnimation />
      <Navbar onReadDocs={handleReadDocs} onHome={handleHome} viewingDocs={viewingDocs} />
      
      {viewingDocs ? (
        <div className="relative z-10 pt-16">
          <DocPage onBack={handleHome} />
        </div>
      ) : (
        <main className="relative z-10">
          <Hero onReadDocs={handleReadDocs} />
          <APICategoryTabs onReadDocs={handleReadDocs} />
          <Performance />
          <WhyBigulPi />
          <PartnerEcosystem />
          <SEBICompliance />
          <Pricing />
          <GPTBanner />
          <FAQ />
        </main>
      )}
      <Footer />
    </div>
  );
}
