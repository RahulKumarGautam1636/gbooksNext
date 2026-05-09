"use client";

import React, { useState, useEffect, useRef } from "react";

// --- ICONS (SVG) ---
const Icons = {
  Server: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 17.25v6.375a2.25 2.25 0 01-2.25 2.25H4.5a2.25 2.25 0 01-2.25-2.25v-6.375m19.5 0A2.25 2.25 0 0019.5 15h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 17.159a2.25 2.25 0 01-1.07-1.916V17.25m19.5 0h-15M5.25 4.5h13.5c.621 0 1.129.504 1.09 1.124a17.902 17.902 0 00-2.34 13.556H6.5a17.902 17.902 0 00-2.34-13.556c-.039-.62.469-1.124 1.09-1.124z" /></svg>,
  Chip: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 002.25-2.25V6.75a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 6.75v10.5a2.25 2.25 0 002.25 2.25z" /></svg>,
  Cloud: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" /></svg>,
  Lock: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>,
  Code: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" /></svg>,
  Database: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" /></svg>
};

// ----------------------------------------------------------------------
// INTERACTIVE CIRCUIT BOARD ANIMATION
// ----------------------------------------------------------------------
const CircuitBoard = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = canvas.width = canvas.clientWidth;
    let height = canvas.height = canvas.clientHeight;

    // Grid configuration
    const gridSize = 40;
    const nodes: {x: number, y: number}[] = [];
    const particles: {x: number, y: number, tx: number, ty: number, progress: number, speed: number}[] = [];

    // Create random nodes on the grid
    for(let i=0; i<20; i++) {
        const x = Math.floor(Math.random() * (width / gridSize)) * gridSize;
        const y = Math.floor(Math.random() * (height / gridSize)) * gridSize;
        nodes.push({x, y});
    }

    // Spawn a particle moving between nodes
    const spawnParticle = () => {
        if(nodes.length < 2) return;
        const startNode = nodes[Math.floor(Math.random() * nodes.length)];
        let endNode = nodes[Math.floor(Math.random() * nodes.length)];
        while(startNode === endNode) {
            endNode = nodes[Math.floor(Math.random() * nodes.length)];
        }
        particles.push({
            x: startNode.x,
            y: startNode.y,
            tx: endNode.x,
            ty: endNode.y,
            progress: 0,
            speed: 0.02 + Math.random() * 0.03
        });
    };

    // Animation Loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw Grid Points (Background)
      ctx.fillStyle = "rgba(56, 189, 248, 0.1)";
      for(let x=0; x<width; x+=gridSize) {
          for(let y=0; y<height; y+=gridSize) {
              ctx.beginPath();
              ctx.arc(x, y, 1, 0, Math.PI*2);
              ctx.fill();
          }
      }

      // Draw Connection Lines (Static Architecture)
      ctx.strokeStyle = "rgba(56, 189, 248, 0.1)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      nodes.forEach((node, i) => {
          if(i < nodes.length - 1) {
              // Draw rectilinear lines (Circuit style)
              ctx.moveTo(node.x, node.y);
              ctx.lineTo(nodes[i+1].x, node.y);
              ctx.lineTo(nodes[i+1].x, nodes[i+1].y);
          }
          // Draw Node
          ctx.fillStyle = "rgba(56, 189, 248, 0.5)";
          ctx.beginPath();
          ctx.arc(node.x, node.y, 3, 0, Math.PI*2);
          ctx.fill();
      });
      ctx.stroke();

      // Update & Draw Particles (Data Flow)
      for(let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.progress += p.speed;
          
          if(p.progress >= 1) {
              particles.splice(i, 1);
              continue;
          }

          // Calculate rectilinear position
          let cx, cy;
          if(p.progress < 0.5) {
              // Move X first
              cx = p.x + (p.tx - p.x) * (p.progress * 2);
              cy = p.y;
          } else {
              // Then Move Y
              cx = p.tx;
              cy = p.y + (p.ty - p.y) * ((p.progress - 0.5) * 2);
          }

          // Draw Particle Head
          ctx.shadowBlur = 10;
          ctx.shadowColor = "#38bdf8";
          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(cx, cy, 2, 0, Math.PI*2);
          ctx.fill();
          ctx.shadowBlur = 0;
      }

      // Randomly spawn new particles
      if(Math.random() > 0.95) spawnParticle();

      requestAnimationFrame(animate);
    };

    const animId = requestAnimationFrame(animate);
    const handleResize = () => {
      width = canvas.width = canvas.clientWidth;
      height = canvas.height = canvas.clientHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full" />;
};

// ----------------------------------------------------------------------
// 1. HERO SECTION
// ----------------------------------------------------------------------
const SIHero = () => {
  return (
    <section className="relative pt-32 pb-24 px-6 lg:px-24 bg-white overflow-hidden min-h-[95vh] flex items-center">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div 
          className="absolute inset-0 opacity-[0.4]" 
          style={{ 
            backgroundImage: `linear-gradient(#e0f2fe 1px, transparent 1px), linear-gradient(to right, #e0f2fe 1px, transparent 1px)`, 
            backgroundSize: '40px 40px' 
          }}
        />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-slate-100 rounded-full blur-3xl -z-10 translate-x-1/4 -translate-y-1/4" />
      </div>

      <div className="container mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* Left: Text */}
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-slate-100 border border-slate-200 shadow-sm">
             <span className="flex h-2 w-2 rounded-full bg-sky-500 animate-pulse"></span>
             <span className="text-xs font-bold text-slate-700 uppercase tracking-widest">Global System Integrator</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 mb-6 leading-tight">
            Orchestrate <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-700 to-sky-600">Digital Scale.</span>
          </h1>
          
          <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-lg">
            Build unified, scalable ecosystems with Gbooks. Deliver large-scale implementations, legacy modernization, and enterprise architecture.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 rounded-lg bg-slate-900 text-white font-bold text-lg shadow-lg hover:bg-slate-800 transition-all">
              Apply as SI Partner
            </button>
            <button className="px-8 py-4 rounded-lg bg-white text-slate-700 font-bold text-lg border border-slate-300 hover:bg-slate-50 transition-all">
              Explore API Docs
            </button>
          </div>
        </div>

        {/* Right: Circuit Board Animation Container */}
        <div 
          className="relative h-[500px] w-full flex items-center justify-center"
        >
          <div className="w-full h-full bg-slate-950 rounded-[2rem] shadow-2xl overflow-hidden relative border border-slate-800">
             
             {/* The Circuit Canvas */}
             <div className="absolute inset-0 z-0">
                <CircuitBoard />
             </div>

             {/* Center Card (Server Stack) */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex gap-4">
                <div className="w-16 h-24 bg-slate-800 border border-slate-700 rounded-lg shadow-2xl flex flex-col justify-between p-2">
                    <div className="w-full h-1 bg-sky-500 shadow-[0_0_10px_#0ea5e9]"></div>
                    <div className="flex gap-1 justify-center"><div className="w-1 h-1 bg-slate-600 rounded-full"/><div className="w-1 h-1 bg-slate-600 rounded-full"/></div>
                </div>
                <div className="w-16 h-24 bg-slate-800 border border-slate-700 rounded-lg shadow-2xl flex flex-col justify-between p-2 mt-4">
                    <div className="w-full h-1 bg-green-500 shadow-[0_0_10px_#22c55e]"></div>
                    <div className="flex gap-1 justify-center"><div className="w-1 h-1 bg-slate-600 rounded-full"/><div className="w-1 h-1 bg-slate-600 rounded-full"/></div>
                </div>
             </div>

             {/* Floating Labels */}
             <div 
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-10 right-10 bg-slate-800/90 backdrop-blur p-2 rounded border border-slate-700 text-[10px] text-sky-400 font-mono"
             >
                API: Connected
             </div>

             <div 
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute bottom-10 left-10 bg-slate-800/90 backdrop-blur p-2 rounded border border-slate-700 text-[10px] text-green-400 font-mono"
             >
                Data Flow: Optimized
             </div>

             {/* Overlay Gradient */}
             <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent pointer-events-none"></div>
          </div>
          
          {/* Outer Glow */}
          <div className="absolute -inset-4 bg-sky-600/10 rounded-[2rem] blur-3xl -z-10"></div>
        </div>

      </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// 2. TECHNICAL CAPABILITIES
// ----------------------------------------------------------------------
const TechCapabilities = () => {
  const capabilities = [
    { title: "Enterprise Architecture", desc: "Design robust, scalable systems that align IT infrastructure with business goals.", icon: <Icons.Server />, color: "slate" },
    { title: "Custom API Integration", desc: "Connect Gbooks with legacy ERPs, CRMs, and proprietary tools via REST/GraphQL.", icon: <Icons.Code />, color: "sky" },
    { title: "Cloud Migration", desc: "Securely move on-premise data to the Gbooks cloud with zero downtime.", icon: <Icons.Cloud />, color: "blue" },
    { title: "Security Governance", desc: "Implement RBAC, SSO, and compliance protocols (GDPR/HIPAA) for large orgs.", icon: <Icons.Lock />, color: "indigo" },
    { title: "Data Warehousing", desc: "Centralize data streams into a unified lake for advanced BI and analytics.", icon: <Icons.Database />, color: "violet" },
    { title: "Legacy Modernization", desc: "Upgrade outdated tech stacks to modern, microservices-based architectures.", icon: <Icons.Chip />, color: "cyan" },
  ];

  return (
    <section className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-6 lg:px-24">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">Technical Capabilities</h2>
          <p className="text-lg text-slate-600">Empower your team to tackle complex challenges with our enterprise-grade toolkit.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {capabilities.map((cap, i) => (
            <div 
              key={i}
              className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-sky-200 transition-all duration-300 group"
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 bg-${cap.color}-50 text-${cap.color}-600 group-hover:scale-110 transition-transform`}>
                {cap.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{cap.title}</h3>
              <p className="text-slate-600 leading-relaxed text-sm">{cap.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// 3. INTEGRATION PROCESS (Timeline)
// ----------------------------------------------------------------------
const IntegrationProcess = () => {
  const steps = [
    { id: "01", title: "Discovery & Audit", desc: "Analyze client infrastructure and identify integration points." },
    { id: "02", title: "Solution Architecture", desc: "Design the data flow, API endpoints, and security layer." },
    { id: "03", title: "Implementation", desc: "Develop custom connectors and configure the Gbooks environment." },
    { id: "04", title: "UAT & Deployment", desc: "Rigorous testing followed by a phased roll-out to production." },
  ];

  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(to right, #fff 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
      
      <div className="container mx-auto px-6 lg:px-24 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-3xl font-bold uppercase tracking-widest text-sky-400">Implementation Lifecycle</h2>
        </div>

        <div className="grid md:grid-cols-4 gap-8 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-slate-700 -z-10" />

          {steps.map((step, i) => (
            <div 
              key={i}
              className="relative"
            >
              <div className="w-24 h-24 bg-slate-800 border-4 border-slate-900 rounded-full flex items-center justify-center text-2xl font-bold text-sky-400 mb-6 mx-auto shadow-xl z-10 relative">
                {step.id}
              </div>
              <div className="text-center">
                <h4 className="text-xl font-bold text-white mb-2">{step.title}</h4>
                <p className="text-slate-400 text-sm">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// 4. CTA FOOTER
// ----------------------------------------------------------------------
const SystemIntegratorCTA = () => {
  return (
    <section className="py-20 px-4 md:px-12 bg-slate-50">
      <div className="relative rounded-[2rem] bg-slate-950 overflow-hidden text-center py-24 px-6 shadow-2xl shadow-slate-900/40">
        
        {/* Grid Background */}
        <div className="absolute inset-0 opacity-20 pointer-events-none" 
             style={{ backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px)`, backgroundSize: '40px 40px' }} 
        />
        
        {/* Glows */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-sky-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-slate-600/20 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to architect the future?
          </h2>
          <p className="text-slate-300 text-lg mb-10">
            Join the Gbooks System Integrator network and deliver enterprise-grade transformation.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <button className="px-10 py-4 rounded-lg bg-sky-500 text-white font-bold text-lg hover:bg-sky-600 transition-colors shadow-xl shadow-sky-500/20">
               Register as Partner
             </button>
             <button className="px-10 py-4 rounded-lg border border-slate-500 text-white font-bold text-lg hover:bg-slate-800 transition-colors">
               Contact Enterprise Sales
             </button>
          </div>
        </div>

      </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// MAIN EXPORT
// ----------------------------------------------------------------------
export default function SystemIntegratorPage() {
  return (
    <main className="bg-white min-h-screen font-sans">
      <SIHero />
      <TechCapabilities />
      <IntegrationProcess />
      <SystemIntegratorCTA />
    </main>
  );
}