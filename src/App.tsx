// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Network, BrainCircuit, Activity, ChevronRight, ChevronLeft, Terminal, Cpu, Database, Fingerprint, Eye, Lock, ChevronDown } from 'lucide-react';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const Section: React.FC<{ children: React.ReactNode, id: string, className?: string, nextSection?: string }> = ({ children, id, className = "", nextSection }) => (
  <section id={id} className={`min-h-screen w-full flex flex-col justify-center relative py-24 ${className}`}>
    {children}
    {nextSection && (
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer z-50 animate-bounce" onClick={() => document.getElementById(nextSection)?.scrollIntoView({ behavior: 'smooth' })}>
        <div className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
          <ChevronDown className="w-5 h-5 text-white/50" />
        </div>
      </div>
    )}
  </section>
);

const Badge: React.FC<{ text: string }> = ({ text }) => (
  <motion.div
    variants={fadeUpVariant}
    className="inline-flex items-center px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-mono font-medium tracking-wider mb-6 text-white/80"
  >
    <div className="w-1.5 h-1.5 rounded-full bg-white mr-2" />
    {text}
  </motion.div>
);

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-background/80 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="text-xl font-heading font-bold tracking-tight flex items-center gap-2">
          <Activity className="w-6 h-6" />
          <span>Genesis<span className="text-white/40">Protocol</span></span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-white/60">
          <a href="#hero" className="hover:text-white transition-colors">VISION</a>
          <a href="#mirofish" className="hover:text-white transition-colors">ARCHITECTURE</a>
          <a href="#engine" className="hover:text-white transition-colors">ENGINE</a>
          <a href="#demo" className="hover:text-white transition-colors">SIMULATION</a>
        </div>
        <a href="#demo" className="px-6 py-2 rounded-lg bg-white text-black font-semibold text-sm hover:bg-white/90 transition-all">
          INITIALIZE
        </a>
      </div>
    </nav>
  );
};

export default function App() {
  const [activeStep, setActiveStep] = useState(1);
  const totalSteps = 16;
  const walkthroughSteps = [
    { title: "The Reality Seed", desc: "Gathering initial conflict intelligence." },
    { title: "System Initialization", desc: "Uploading unstructured reality seeds and setting simulation parameters." },
    { title: "Map Construction", desc: "Ontology generation from unstructured data." },
    { title: "GraphRAG Build", desc: "Extracting relational entities to form temporal memory." },
    { title: "Ontology Evolution", desc: "Scaling up memory graph edges during parsing." },
    { title: "Agent Instantiation", desc: "Simulating distinct behaviors and institutional constraints." },
    { title: "Engine Parameters", desc: "Setting real-time simulation rates and behavioral constraints." },
    { title: "Round Scheduling", desc: "Configuring temporal abstraction for simulation rounds." },
    { title: "Parallel Simulation", desc: "Executing dynamic scenario evolution with temporal memory updates." },
    { title: "Information Plaza", desc: "Agents interacting publicly according to their constrained intents." },
    { title: "Report Generation", desc: "LLM systems dynamically evaluating and formalizing scenario outcomes." },
    { title: "Macro Synthesis", desc: "Gathering individual agent trajectories to determine systemic consequences." },
    { title: "Deep Interaction", desc: "Interviewing the synthesized macro-report." },
    { title: "Persona Interrogation", desc: "Discussing motives directly with an instantiated simulated agent." },
    { title: "Broadcast Q&A", desc: "Interrogating multiple agents simultaneously." },
    { title: "Strategic Analysis", desc: "Comparing macro-trajectories with localized viewpoints post-simulation." }
  ];

  const handleStepChange = (newStep: number) => {
    setActiveStep(newStep);

    // Scroll Image Carousel
    const carouselOpts: ScrollIntoViewOptions = { behavior: 'smooth', block: 'nearest', inline: 'center' };
    document.getElementById('gallery-carousel')?.children[newStep - 1]?.scrollIntoView(carouselOpts);

    // Scroll Captions List safely
    const container = document.getElementById('gallery-captions-container');
    const item = document.getElementById(`gallery-caption-${newStep}`);
    if (container && item) {
      const containerRect = container.getBoundingClientRect();
      const itemRect = item.getBoundingClientRect();
      const scrollTop = container.scrollTop + (itemRect.top - containerRect.top) - (containerRect.height / 2) + (itemRect.height / 2);
      container.scrollTo({ top: scrollTop, behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-background text-primary min-h-screen relative font-body selection:bg-white/20 selection:text-white">
      {/* Global Background Grid */}
      <div className="fixed inset-0 bg-dot-pattern opacity-30 z-0 pointer-events-none" />

      <Navbar />

      <main className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Viewport 1: Hero Section */}
        <Section id="hero" className="pt-32" nextSection="mirofish">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white opacity-[0.03] rounded-full blur-[120px] pointer-events-none" />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-4xl"
          >
            <div className="flex flex-wrap gap-3 mb-4">
              <Badge text="# COMPLEX SYSTEMS" />
              <Badge text="# MULTI-AGENT SWARM" />
            </div>
            <motion.h1
              variants={fadeUpVariant}
              className="text-6xl md:text-8xl font-bold leading-[1.1] mb-8 font-heading"
            >
              The Computational <br /> Boundaries of <span className="text-white/40">Emergence</span>
            </motion.h1>
            <motion.p
              variants={fadeUpVariant}
              className="text-xl md:text-2xl text-secondary max-w-2xl mb-16 font-light leading-relaxed"
            >
              From Projecting Reality to Generative Micro-Societies. An exploration into rewriting the fundamental laws of synthetic interaction.
            </motion.p>

            {/* Citation Card */}
            <motion.div
              variants={fadeUpVariant}
              className="glass-card p-6 md:p-8 max-w-3xl border-white/10 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -mr-10 -mt-10" />
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-lg flex-shrink-0">
                  <Fingerprint className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-lg mb-3">
                    Paper: Generative Agents: Interactive Simulacra of Human Behavior <span className="text-secondary">(Park et al., Stanford & Google, 2023)</span>
                  </h3>
                  <p className="font-mono text-sm leading-relaxed text-secondary italic">
                    "Believable proxies of human behavior can empower interactive applications... In this paper, we introduce generative agents—computational software agents that simulate believable human behavior... In an evaluation, these generative agents produce believable individual and emergent social behaviors... By fusing large language models with computational, interactive agents, this work introduces architectural and interaction patterns for enabling believable simulations of human behavior."
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Animated Particles SVG placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute top-1/2 right-0 -translate-y-1/2 w-1/3 hidden lg:block opacity-60"
          >
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full animate-spin-slow" style={{ animationDuration: '40s' }}>
              <path fill="rgba(255,255,255,0.05)" d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-45.8C87.4,-32.5,90,-16.3,89.5,-0.3C89,15.7,85.4,31.4,76.5,43.3C67.6,55.2,53.4,63.3,39.4,70.5C25.4,77.7,11.6,84,-2.4,88.1C-16.4,92.2,-30.7,94.1,-43.3,88.7C-55.9,83.3,-66.8,70.6,-74.6,56.7C-82.4,42.8,-87.1,27.7,-88.4,12.7C-89.7,-2.3,-87.6,-17.2,-80.7,-29.4C-73.8,-41.6,-62.1,-51.1,-49,-58.5C-35.9,-65.9,-21.4,-71.2,-6.1,-63.9C9.2,-56.6,24.4,-36.7,30.6,-83.6L44.7,-76.4Z" transform="translate(100 100) scale(1.1)" />
              <path fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="4 4" d="M100 100 circle 80" />
              <path fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" d="M100 20 L100 180 M20 100 L180 100 M43 43 L157 157 M43 157 L157 43" />
            </svg>
          </motion.div>
        </Section>

        {/* Viewport 2: MiroFish Concept */}
        <Section id="mirofish" nextSection="gallery">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
          >
            <motion.div variants={fadeUpVariant} className="text-center mb-24">
              <h2 className="text-5xl md:text-6xl font-bold font-heading mb-6 tracking-tight">Cognitive Topology in MiroFish</h2>
              <p className="text-xl text-secondary max-w-2xl mx-auto">Providing the structural infrastructure that lets you harness multi-agent emergent behavior while maintaining determinism.</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: <Database className="w-8 h-8 text-white mb-6" />, title: "Seed Injection", desc: "High-dimensional vectorization of real-world news and policies. The base reality definition." },
                { icon: <BrainCircuit className="w-8 h-8 text-white mb-6" />, title: "Dual-Layer Memory", desc: "Long-term vector DB baselines mixed with short-term sliding context windows for dynamic preference constraints." },
                { icon: <Network className="w-8 h-8 text-white mb-6" />, title: "Topological Broadcasting", desc: "Social-distance based message passing simulating information cascades and localized echo chambers." }
              ].map((item, i) => (
                <motion.div key={i} variants={fadeUpVariant} className="glass-card p-10 hover:bg-white/[0.08] transition-colors border-white/5 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent shrink-0 pointer-events-none" />
                  {item.icon}
                  <h3 className="text-2xl font-bold font-heading mb-4 text-white group-hover:text-white transition-colors">{item.title}</h3>
                  <p className="text-secondary leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </Section>

        {/* Viewport 3: MiroFish Gallery Walkthrough */}
        <Section id="gallery" className="py-32 !max-w-none w-full !px-0 flex flex-col items-center" nextSection="pivot">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant} className="w-full max-w-screen-2xl mx-auto px-6">
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-12 flex justify-between items-end border-b border-white/10 pb-8 px-6">
              <span>Evolution Walkthrough: <br /><span className="text-white/50">US-Iran Nuclear Scenario</span></span>
              <span className="font-mono text-xl text-secondary hidden md:block">{activeStep} / {totalSteps}</span>
            </h2>

            <div className="glass-card overflow-hidden flex flex-col md:flex-row h-auto md:h-[700px] border-white/10 p-1 mx-6">
              {/* Image Carousel */}
              <div className="w-full md:w-3/4 bg-black h-80 md:h-full relative overflow-x-auto overflow-y-hidden whitespace-nowrap flex items-center group rounded-xl pt-4 pb-4 px-4 snap-x snap-mandatory scroll-smooth" id="gallery-carousel">
                {walkthroughSteps.map((_, idx) => (
                  <div key={idx} className="h-full shrink-0 flex items-center justify-center mr-8 snap-center">
                    <img
                      src={`/Images/MiroFish${idx + 1}.png`}
                      className={`max-h-full w-auto object-contain transition-all duration-500 ${activeStep === idx + 1 ? 'opacity-100 scale-100 shadow-[0_0_30px_rgba(255,255,255,0.1)]' : 'opacity-40 scale-95 blur-[2px] cursor-pointer hover:opacity-80'}`}
                      alt={`Walkthrough step ${idx + 1}`}
                      onClick={() => handleStepChange(idx + 1)}
                    />
                  </div>
                ))}
              </div>

              {/* Terminal Steps Panel */}
              <div className="w-full md:w-1/4 p-6 flex flex-col justify-between bg-[#0A0A0A] border-l border-white/5">
                <div id="gallery-captions-container" className="overflow-y-auto pr-2 scroll-smooth relative" style={{ maxHeight: 'calc(100% - 80px)' }}>
                  <div className="flex gap-2 mb-6 border-b border-white/10 pb-4 sticky top-0 bg-[#0A0A0A] z-10 pt-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>

                  <div className="space-y-4">
                    {walkthroughSteps.map((step, idx) => (
                      <div
                        id={`gallery-caption-${idx + 1}`}
                        key={idx}
                        className={`font-mono transition-all duration-300 cursor-pointer ${activeStep === idx + 1 ? 'opacity-100 pl-4 border-l-2 border-white text-white' : 'opacity-30 hover:opacity-60 pl-4 border-l-2 border-transparent'}`}
                        onClick={() => handleStepChange(idx + 1)}
                      >
                        <div className="text-[10px] mb-1 text-white/50 uppercase tracking-wider">{`Sequence ${idx + 1}`}</div>
                        <div className="font-bold text-xs tracking-tight leading-snug">{`> ${step.title}`}</div>
                        <AnimatePresence>
                          {activeStep === idx + 1 && (
                            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="text-xs text-secondary mt-2 overflow-hidden leading-relaxed">
                              {step.desc}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4 mt-6 pt-4 border-t border-white/10 bg-[#0A0A0A]">
                  <button onClick={() => {
                    const next = activeStep > 1 ? activeStep - 1 : totalSteps;
                    handleStepChange(next);
                  }} className="p-3 bg-white/5 hover:bg-white/10 rounded-lg transition-colors border border-white/10 flex-shrink-0">
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button onClick={() => {
                    const next = activeStep < totalSteps ? activeStep + 1 : 1;
                    handleStepChange(next);
                  }} className="p-3 bg-white/5 hover:bg-white/10 rounded-lg transition-colors border border-white/10 flex-1 flex justify-center items-center gap-2 font-mono text-xs font-bold tracking-widest text-white/90">
                    CONTINUE <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </Section>

      </main>

      {/* Viewport 4: The Pivot */}
      <section id="pivot" className="h-screen w-full bg-black flex flex-col justify-center items-center text-center px-6 relative z-10 transition-colors duration-1000">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-200px" }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <h3 className="text-2xl md:text-3xl font-body font-light text-secondary mb-6 tracking-wide">
            If MiroFish predicts the reality we live in...
          </h3>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]">
            What if we redesign the fundamental laws of reality itself?
          </h2>
        </motion.div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer z-50 animate-bounce" onClick={() => document.getElementById('engine')?.scrollIntoView({ behavior: 'smooth' })}>
          <div className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
            <ChevronDown className="w-5 h-5 text-white/50" />
          </div>
        </div>
      </section>

      <main className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Viewport 5: Ideal World - Neuro-Symbolic Engine */}
        <Section id="engine" nextSection="arbitration">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
            <Badge text="# HARD CONSTRAINTS" />
            <h2 className="text-5xl md:text-6xl font-bold font-heading mb-16">The Neuro-Symbolic Engine</h2>

            <p className="text-xl text-secondary max-w-3xl mb-16 leading-relaxed">
              LLMs handle cognitive reasoning (the "Soul"), while hardcoded deterministic physics manage math, mortality, and resource limits (the "Body"). The bridge between them forms emergent truth.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Column: Neuro/LLM JSON */}
              <motion.div variants={fadeUpVariant} className="terminal-window bg-black shadow-[0_0_40px_rgba(255,255,255,0.03)] border-white/10">
                <div className="terminal-header bg-[#111]">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-white/20" />
                    <div className="w-3 h-3 rounded-full bg-white/20" />
                    <div className="w-3 h-3 rounded-full bg-white/20" />
                  </div>
                  <div className="mx-auto text-xs font-mono text-secondary">neuro_core.json</div>
                </div>
                <div className="p-8">
                  <pre className="text-[#A3B8CC] font-mono text-sm leading-8 whitespace-pre-wrap overflow-x-auto">
                    <span className="text-[#E67E22]">{"{"}</span>{"\n"}
                    {"  "}<span className="text-[#89CA78]">"agent_id"</span>: <span className="text-[#D2A8FF]">"c-492"</span>,{"\n"}
                    {"  "}<span className="text-[#89CA78]">"state"</span>: <span className="text-[#E67E22]">{"{"}</span>{"\n"}
                    {"    "}<span className="text-[#89CA78]">"health"</span>: <span className="text-[#D19A66]">12</span>,{"\n"}
                    {"    "}<span className="text-[#89CA78]">"wallet"</span>: <span className="text-[#D19A66]">0.5</span>{"\n"}
                    {"  "}<span className="text-[#E67E22]">{"}"}</span>,{"\n"}
                    {"  "}<span className="text-[#89CA78]">"intent_str"</span>: <span className="text-[#E5C07B]">"I am starving. I cannot afford sustenance. I must survive."</span>,{"\n"}
                    {"  "}<span className="text-[#89CA78]">"actionCode"</span>: <span className="text-[#E06C75]">"STEAL"</span>,{"\n"}
                    {"  "}<span className="text-[#89CA78]">"target"</span>: <span className="text-[#D2A8FF]">"asset_vault_9"</span>{"\n"}
                    <span className="text-[#E67E22]">{"}"}</span>
                  </pre>
                </div>
              </motion.div>

              {/* Right Column: Symbolic/Physics C++ */}
              <motion.div variants={fadeUpVariant} className="terminal-window bg-black shadow-[0_0_40px_rgba(255,255,255,0.03)] border-white/10">
                <div className="terminal-header bg-[#111]">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-white/20" />
                    <div className="w-3 h-3 rounded-full bg-white/20" />
                    <div className="w-3 h-3 rounded-full bg-white/20" />
                  </div>
                  <div className="mx-auto text-xs font-mono text-secondary">physics_engine.ts</div>
                </div>
                <div className="p-8">
                  <pre className="text-[#A3B8CC] font-mono text-sm leading-8 whitespace-pre-wrap overflow-x-auto">
                    <span className="text-[#C678DD]">function</span> <span className="text-[#61AFEF]">resolveAction</span>(agent: Agent, action: Action) {"{"}{"\n"}
                    {"  "}<span className="text-[#5C6370] italic">// Strict execution layer bypassing cognitive intent</span>{"\n"}
                    {"  "}<span className="text-[#C678DD]">if</span> (action.type === <span className="text-[#98C379]">'STEAL'</span>) {"{"}{"\n"}
                    {"    "}<span className="text-[#C678DD]">const</span> success = <span className="text-[#E5C07B]">Math</span>.random() {">"} <span className="text-[#D19A66]">0.8</span>;{"\n"}
                    {"    "}<span className="text-[#C678DD]">if</span> (!success) {"{"}{"\n"}
                    {"      "}agent.health -= <span className="text-[#D19A66]">2</span>;{"\n"}
                    {"      "}agent.cortisol += <span className="text-[#D19A66]">10</span>;{"\n"}
                    {"      "}<span className="text-[#5C6370] italic">// RAG Intervention Triggered for next prompt pass</span>{"\n"}
                    {"      "}<span className="text-[#61AFEF]">dispatchPhysicsEvent</span>(agent.id, <span className="text-[#98C379]">'ARREST_TRAUMA'</span>);{"\n"}
                    {"    "}{"}"} <span className="text-[#C678DD]">else</span> {"{"}{"\n"}
                    {"      "}<span className="text-[#C678DD]">const</span> loot = <span className="text-[#E5C07B]">Math</span>.min(vault.reserves, <span className="text-[#D19A66]">50</span>);{"\n"}
                    {"      "}agent.wallet += loot;{"\n"}
                    {"      "}<span className="text-[#61AFEF]">clampDelta</span>(agent.wallet, <span className="text-[#D19A66]">0</span>, MAX_WALLET);{"\n"}
                    {"    "}{"}"}{"\n"}
                    {"  "}{"}"}{"\n"}
                    {"}"}
                  </pre>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </Section>

        {/* Viewport 6: Map-Reduce Arbitration */}
        <Section id="arbitration" nextSection="reflection">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="text-center">
            <h2 className="text-5xl md:text-6xl font-bold font-heading mb-16">HMAS Map-Reduce Arbitration</h2>

            <div className="glass-card relative border-white/10 p-12 overflow-hidden flex flex-col items-center justify-center min-h-[500px]">
              {/* Abstract visualization - replacing the tree with a sleek layout */}
              <div className="w-full max-w-4xl flex flex-col items-center gap-12 relative z-10">
                {/* Map Level */}
                <div className="flex flex-wrap justify-center gap-2 max-w-2xl px-8">
                  {Array.from({ length: 150 }).map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-1.5 h-1.5 bg-white/40 rounded-full"
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: Math.random() * 0.5 + 0.2, scale: 1 }}
                      transition={{ duration: 1, delay: i * 0.005 }}
                    />
                  ))}
                </div>

                {/* Connecting Lines (Simulated purely via layout) */}
                <div className="w-full flex justify-center py-4">
                  <div className="h-16 w-[1px] bg-gradient-to-b from-white/20 to-transparent relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-90 h-[1px] w-96 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                  </div>
                </div>

                {/* Reduce Level */}
                <div className="flex justify-center gap-16">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-10 h-10 rounded-full border border-white/20 bg-white/5 backdrop-blur shadow-[0_0_15px_rgba(255,255,255,0.05)] flex items-center justify-center"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 1 + (i * 0.1) }}
                    >
                      <div className="w-3 h-3 bg-white/50 rounded-full" />
                    </motion.div>
                  ))}
                </div>

                <div className="w-full flex justify-center py-4">
                  <div className="h-16 w-[1px] bg-gradient-to-b from-transparent via-white/40 to-white relative" />
                </div>

                {/* Merge Level */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1, delay: 1.8 }}
                  className="relative"
                >
                  <div className="absolute inset-0 bg-white/20 blur-2xl rounded-full" />
                  <div className="w-24 h-24 rounded-full border-2 border-white/40 bg-white/10 backdrop-blur shadow-[0_0_30px_rgba(255,255,255,0.1)] flex items-center justify-center relative z-10">
                    <div className="w-8 h-8 bg-white rounded-full shadow-[0_0_20px_#fff]" />
                  </div>
                </motion.div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 text-left max-w-5xl mx-auto">
              <div>
                <h4 className="font-heading font-bold text-xl mb-3 border-l-2 border-white pl-4">Map Phase</h4>
                <p className="text-secondary pl-4 border-l-2 border-transparent">150 agents concurrently generate intents without global context bottlenecking.</p>
              </div>
              <div>
                <h4 className="font-heading font-bold text-xl mb-3 border-l-2 border-white pl-4">Reduce Phase</h4>
                <p className="text-secondary pl-4 border-l-2 border-transparent">Grouped by occupation/topology. Smaller models resolve local conflicts.</p>
              </div>
              <div>
                <h4 className="font-heading font-bold text-xl mb-3 border-l-2 border-white pl-4">Merge Phase</h4>
                <p className="text-secondary pl-4 border-l-2 border-transparent">Central Agent evaluates local summaries against the "Virtual Law" to generate macro state.</p>
              </div>
            </div>
          </motion.div>
        </Section>

        {/* Viewport 7: Two-Pass Reflection */}
        <Section id="reflection" nextSection="demo">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
            <h2 className="text-5xl md:text-6xl font-bold font-heading mb-16 text-center">Cognitive Dissonance & Emergence</h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-white/10 rounded-2xl overflow-hidden glass-card">
              {/* Panel 1 */}
              <motion.div variants={fadeUpVariant} className="bg-background/95 p-12 flex flex-col justify-center border-r border-white/5">
                <Badge text="PASS 1 : SUBJECTIVE REALITY" />
                <Lock className="w-12 h-12 text-white/40 mb-8" />
                <p className="font-heading text-3xl font-light mb-8 leading-tight">
                  "I traded well today. My store was busy. The system feels fair and highly efficient."
                </p>
                <div className="text-secondary font-mono text-sm border-l border-white/20 pl-4 py-2 opacity-80">
                  // Localized perception.<br />
                  // No macro-awareness.
                </div>
              </motion.div>

              {/* Panel 2 */}
              <motion.div variants={fadeUpVariant} className="bg-[#0f0f0f] p-12 flex flex-col justify-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                <Badge text="PASS 2 : POST-BRIEFING" />
                <Eye className="w-12 h-12 text-white/90 mb-8" />
                <p className="font-heading text-3xl font-bold text-white mb-8 leading-tight drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
                  "The Gini coefficient is reaching critical mass. My personal wealth is built on collective mass starvation."
                </p>
                <div className="text-white/60 font-mono text-sm border-l-2 border-white pl-4 py-2">
                  // Macro-truth injected via Central Agent.<br />
                  // Class consciousness awakening triggered.
                </div>
              </motion.div>
            </div>
          </motion.div>
        </Section>

        {/* Viewport 8: Demo Launchpad */}
        <Section id="demo" className="text-center pb-32">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="flex flex-col items-center justify-center">

            <motion.div variants={fadeUpVariant} className="w-full max-w-3xl mb-16 terminal-window bg-black shadow-[0_0_80px_rgba(255,255,255,0.05)] border-white/10">
              <div className="terminal-header items-center px-4 py-3 bg-[#111]">
                <div className="flex gap-2 w-16">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="flex-1 text-center text-xs font-mono text-white/50">genesis_protocol_launch.sh</div>
                <div className="w-16" />
              </div>
              <div className="p-8 text-left font-mono text-sm leading-8 bg-[#050505] min-h-[250px] relative overflow-hidden text-secondary">
                <div className="text-green-500 mb-2">System Initialized. Verifying structural integrity... [OK]</div>
                <div className="mb-2">Loading core parameters...</div>
                <div className="text-white/40 mb-4 animate-pulse">Establishing neuro-symbolic bridge...</div>

                <div className="flex items-center text-white mt-12 bg-white/5 py-2 px-4 inline-block rounded font-bold border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)]">
                  <span className="text-[#84ff66] mr-2">user@idealworld:~$</span> Initialize Genesis Protocol<span className="w-2 h-4 bg-white/80 animate-ping ml-1" style={{ animationDuration: '1s' }} />
                </div>
              </div>
            </motion.div>

            <motion.button
              variants={fadeUpVariant}
              whileHover={{ scale: 1.05, boxShadow: "0 0 50px rgba(255,255,255,0.15)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-black font-heading font-bold text-2xl tracking-widest px-12 py-6 rounded-2xl flex items-center gap-4 group transition-all"
            >
              <Cpu className="w-8 h-8 group-hover:animate-pulse" />
              START LIVE SIMULATION
            </motion.button>

            <motion.p variants={fadeUpVariant} className="mt-8 font-mono text-secondary tracking-widest text-sm uppercase">
              Brainstorming → Virtual Constitution → Simulation → Q&A
            </motion.p>
          </motion.div>
        </Section>

      </main>

      {/* Footer minimal */}
      <footer className="w-full border-t border-white/5 py-12 relative z-10 bg-[#020202]">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-xs font-mono text-white/40">
          <div>© 2026 GENESIS PROTOCOL. SWARM INTELLIGENCE DEMO.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">RESEARCH PAPER</a>
            <a href="#" className="hover:text-white transition-colors">GITHUB</a>
            <a href="#" className="hover:text-white transition-colors">SYSTEM ARCHITECTURE</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
