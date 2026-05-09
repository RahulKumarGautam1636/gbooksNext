"use client";

import React, { useState, useEffect, useRef } from "react";

// --- ICONS (SVG) ---
const Icons = {
  Check: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>,
  Chart: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" /></svg>,
  Users: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" /></svg>,
  Badge: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25M16.5 7.5V18a2.25 2.25 0 002.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 002.25 2.25h13.5M6 7.5h3v3H6v-3z" /></svg>,
  GradCap: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.499 5.516 51.55 51.55 0 01-1.92.477M4.26 10.154l5.313 1.657a4.875 4.875 0 004.854 0l5.313-1.657" /></svg>,
  Briefcase: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" /></svg>,
};

// ----------------------------------------------------------------------
// INTERACTIVE NETWORK GRAPH (Custom Canvas)
// ----------------------------------------------------------------------
const NetworkGraph = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = canvas.width = canvas.clientWidth;
    let height = canvas.height = canvas.clientHeight;

    const nodes: { x: number; y: number; vx: number; vy: number; size: number }[] = [];
    const NUM_NODES = 25;

    // Initialize Nodes
    for (let i = 0; i < NUM_NODES; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 2,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Draw Connections
      ctx.lineWidth = 0.5;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            const opacity = 1 - dist / 150;
            ctx.strokeStyle = `rgba(99, 102, 241, ${opacity * 0.5})`; // Indigo lines
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw Nodes
      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;

        // Bounce off walls
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.size, 0, Math.PI * 2);
        ctx.fillStyle = "#6366f1"; // Indigo
        ctx.fill();
        
        // Glow
        ctx.shadowBlur = 10;
        ctx.shadowColor = "#818cf8";
      });
      ctx.shadowBlur = 0;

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
const ConsultingHero = () => {
  return (
    <section className="relative pt-32 pb-24 px-6 lg:px-24 bg-white overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-indigo-50/60 rounded-full blur-3xl -z-10 -translate-x-1/4 -translate-y-1/4" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-50/60 rounded-full blur-3xl -z-10 translate-x-1/4 translate-y-1/4" />
      </div>

      <div className="container mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* Left: Text */}
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-indigo-50 border border-indigo-100 shadow-sm">
             <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-pulse"></span>
             <span className="text-xs font-bold text-indigo-700 uppercase tracking-widest">Consulting Partner Program</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 mb-6 leading-tight">
            Advise. Implement.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">Transform.</span>
          </h1>
          
          <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-lg">
            Empower your clients with Gbooks. As a consulting partner, you provide the strategy and implementation services while we provide the technology.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 rounded-lg bg-indigo-600 text-white font-bold text-lg shadow-lg hover:bg-indigo-700 transition-all">
              Apply Now
            </button>
            <button className="px-8 py-4 rounded-lg bg-white text-slate-700 font-bold text-lg border border-slate-300 hover:bg-slate-50 transition-all">
              View Benefits
            </button>
          </div>
        </div>

        {/* Right: Network Animation Container */}
        <div 
          className="relative h-[500px] w-full flex items-center justify-center"
        >
          <div className="w-full h-full bg-slate-950 rounded-[3rem] shadow-2xl overflow-hidden relative border border-slate-800">
             
             {/* The Network Canvas */}
             <div className="absolute inset-0 z-0">
                <NetworkGraph />
             </div>

             {/* Center Card */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl text-center shadow-2xl">
                <div className="text-4xl mb-2">🤝</div>
                <div className="text-white font-bold text-xl">Trusted Advisor</div>
                <div className="text-indigo-200 text-sm">Connecting Business & Tech</div>
             </div>

             {/* Floating Client Cards */}
             <div 
                className="absolute top-16 left-10 bg-slate-800 p-3 rounded-xl border border-slate-700 shadow-lg"
             >
                <div className="text-xs text-slate-400 uppercase">Client A</div>
                <div className="text-green-400 font-bold text-sm">+25% Efficiency</div>
             </div>

             <div 
                className="absolute bottom-20 right-10 bg-slate-800 p-3 rounded-xl border border-slate-700 shadow-lg"
             >
                <div className="text-xs text-slate-400 uppercase">Client B</div>
                <div className="text-blue-400 font-bold text-sm">Digital Transformation</div>
             </div>

             {/* Overlay Gradient */}
             <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent pointer-events-none"></div>
          </div>
          
          {/* Outer Glow */}
          <div className="absolute -inset-4 bg-indigo-600/20 rounded-[3rem] blur-3xl -z-10"></div>
        </div>

      </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// 2. PARTNER TIERS (Comparison Table Style)
// ----------------------------------------------------------------------
const PartnerTiers = () => {
  const tiers = [
    {
      name: "Authorized",
      desc: "For new partners starting their journey.",
      color: "bg-slate-100 text-slate-600",
      border: "border-slate-200",
      features: [
        { name: "Commission", value: "20%" },
        { name: "Partner Portal", value: true },
        { name: "Sales Training", value: "Basic" },
        { name: "Dedicated Manager", value: false },
        { name: "Co-Marketing Funds", value: false },
      ]
    },
    {
      name: "Gold",
      desc: "For established consultancies with proven sales.",
      color: "bg-amber-100 text-amber-700",
      border: "border-amber-200",
      highlight: true,
      features: [
        { name: "Commission", value: "30%" },
        { name: "Partner Portal", value: true },
        { name: "Sales Training", value: "Advanced" },
        { name: "Dedicated Manager", value: true },
        { name: "Co-Marketing Funds", value: "Limited" },
      ]
    },
    {
      name: "Platinum",
      desc: "For strategic partners driving large-scale change.",
      color: "bg-indigo-100 text-indigo-700",
      border: "border-indigo-200",
      features: [
        { name: "Commission", value: "40%" },
        { name: "Partner Portal", value: true },
        { name: "Sales Training", value: "Certification" },
        { name: "Dedicated Manager", value: "Priority" },
        { name: "Co-Marketing Funds", value: "Full Access" },
      ]
    }
  ];

  return (
    <section className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-6 lg:px-24">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">Partnership Tiers</h2>
          <p className="text-lg text-slate-600">Grow your status and unlock more benefits as you drive more value.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {tiers.map((tier, i) => (
            <div 
              key={i}
              className={`relative bg-white rounded-2xl border ${tier.border} p-8 shadow-sm hover:shadow-xl transition-all duration-300 ${tier.highlight ? 'ring-2 ring-amber-400 scale-105 z-10' : ''}`}
            >
              {tier.highlight && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              
              <div className={`inline-block px-4 py-1.5 rounded-full text-sm font-bold mb-4 ${tier.color}`}>
                {tier.name}
              </div>
              <p className="text-slate-500 mb-8 min-h-[48px]">{tier.desc}</p>
              
              <div className="space-y-4 mb-8">
                {tier.features.map((feat, j) => (
                  <div key={j} className="flex justify-between items-center text-sm border-b border-slate-50 pb-3 last:border-0">
                    <span className="text-slate-600 font-medium">{feat.name}</span>
                    <span className="font-bold text-slate-900">
                      {typeof feat.value === 'boolean' ? (
                        feat.value ? <span className="text-green-500">✔</span> : <span className="text-slate-300">-</span>
                      ) : feat.value}
                    </span>
                  </div>
                ))}
              </div>

              <button className={`w-full py-3 rounded-lg font-bold transition-colors ${tier.highlight ? 'bg-amber-500 hover:bg-amber-600 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'}`}>
                Apply for {tier.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// 3. BENEFITS (Icon Grid)
// ----------------------------------------------------------------------
const Benefits = () => {
  const benefits = [
    { title: "Revenue Share", desc: "Earn recurring revenue on every subscription you sell.", icon: <Icons.Chart /> },
    { title: "Sales Enablement", desc: "Get pitch decks, demo accounts, and competitor battlecards.", icon: <Icons.Briefcase /> },
    { title: "Technical Training", desc: "Deep-dive certification courses for your implementation team.", icon: <Icons.GradCap /> },
    { title: "Dedicated Support", desc: "Priority queue for your client issues and technical blockers.", icon: <Icons.Users /> },
    { title: "Listing on Marketplace", desc: "Get featured on our Partner Directory to receive inbound leads.", icon: <Icons.Badge /> },
    { title: "Early Access", desc: "Beta test new features and influence our product roadmap.", icon: <Icons.Check /> },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 lg:px-24">
        <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Why Consult with Gbooks?</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {benefits.map((b, i) => (
            <div key={i} className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0">
                {b.icon}
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900 mb-2">{b.title}</h4>
                <p className="text-slate-500 leading-relaxed text-sm">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// 4. CTA FOOTER (Standard Grid)
// ----------------------------------------------------------------------
const ConsultingCTA = () => {
  return (
    <section className="py-20 px-4 md:px-12 bg-slate-50">
      <div className="relative rounded-[2rem] bg-indigo-950 overflow-hidden text-center py-24 px-6 shadow-2xl shadow-indigo-900/30">
        
        {/* Grid Background */}
        <div className="absolute inset-0 opacity-20 pointer-events-none" 
             style={{ backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px)`, backgroundSize: '40px 40px' }} 
        />
        
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay pointer-events-none"></div>
        
        {/* Glows */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to expand your practice?
          </h2>
          <p className="text-indigo-200 text-lg mb-10">
            Join a network of elite consultants driving digital transformation globally.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <button className="px-10 py-4 rounded-lg bg-white text-indigo-900 font-bold text-lg hover:bg-indigo-50 transition-colors shadow-xl">
               Apply to Program
             </button>
             <button className="px-10 py-4 rounded-lg border border-indigo-400 text-white font-bold text-lg hover:bg-indigo-900 transition-colors">
               Download Guide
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
export default function ConsultingPartnerPage() {
  return (
    <main className="bg-white min-h-screen font-sans">
      <ConsultingHero />
      <PartnerTiers />
      <Benefits />
      <ConsultingCTA />
    </main>
  );
}