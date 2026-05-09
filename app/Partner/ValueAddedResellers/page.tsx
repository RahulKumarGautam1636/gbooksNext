"use client";

import React, { useState, useEffect, useRef } from "react";

// --- ICONS (SVG) ---
const Icons = {
  Tag: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.593l6.002-4.599a1.591 1.591 0 00.593-2.607l-9.58-9.58A2.25 2.25 0 009.568 3z" /><path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" /></svg>,
  TrendingUp: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" /></svg>,
  ShieldCheck: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" /></svg>,
  Globe: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" /></svg>,
  Box: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" /></svg>,
  Users: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" /></svg>,
};

// ----------------------------------------------------------------------
// INTERACTIVE SOLUTION STACK (Floating Cubes Canvas)
// ----------------------------------------------------------------------
const SolutionStack = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = canvas.width = canvas.clientWidth;
    let height = canvas.height = canvas.clientHeight;

    // Cube Definition
    class Cube {
        x: number; y: number; z: number; size: number; color: string; offset: number;
        constructor(x: number, y: number, z: number, size: number, color: string, offset: number) {
            this.x = x; this.y = y; this.z = z; this.size = size; this.color = color; this.offset = offset;
        }
        
        project(viewWidth: number, viewHeight: number, time: number) {
            // Simple Bobbing Animation
            const animatedY = this.y + Math.sin(time + this.offset) * 20;
            
            // Simple Isometric-like Projection
            const scale = 200 / (200 + this.z);
            const px = viewWidth / 2 + (this.x - viewWidth / 2) * scale;
            const py = viewHeight / 2 + (animatedY - viewHeight / 2) * scale;
            return { x: px, y: py, s: this.size * scale };
        }
    }

    const cubes = [
        new Cube(width * 0.3, height * 0.4, 0, 40, "#14b8a6", 0),   // Teal
        new Cube(width * 0.7, height * 0.4, 0, 40, "#14b8a6", 2),   // Teal
        new Cube(width * 0.5, height * 0.6, 50, 50, "#f59e0b", 1),  // Amber (Center)
        new Cube(width * 0.4, height * 0.7, -20, 30, "#0f766e", 3), // Dark Teal
        new Cube(width * 0.6, height * 0.7, -20, 30, "#0f766e", 4), // Dark Teal
    ];

    let time = 0;

    const drawCube = (x: number, y: number, size: number, color: string) => {
        // Front Face
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(x - size, y - size);
        ctx.lineTo(x + size, y - size);
        ctx.lineTo(x + size, y + size);
        ctx.lineTo(x - size, y + size);
        ctx.closePath();
        ctx.fill();
        
        // Top Face (Lighter)
        ctx.fillStyle = "rgba(255,255,255,0.3)";
        ctx.beginPath();
        ctx.moveTo(x - size, y - size);
        ctx.lineTo(x, y - size * 1.5);
        ctx.lineTo(x + size, y - size);
        ctx.lineTo(x + size, y - size);
        ctx.closePath();
        ctx.fill();

        // Side Face (Darker)
        ctx.fillStyle = "rgba(0,0,0,0.1)";
        ctx.beginPath();
        ctx.moveTo(x + size, y - size);
        ctx.lineTo(x + size + size * 0.5, y - size * 0.5);
        ctx.lineTo(x + size + size * 0.5, y + size * 1.5);
        ctx.lineTo(x + size, y + size);
        ctx.closePath();
        ctx.fill();
    };

    const animate = () => {
        ctx.clearRect(0, 0, width, height);
        time += 0.02;

        // Draw connecting lines first
        ctx.strokeStyle = "rgba(20, 184, 166, 0.3)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        const center = cubes[2].project(width, height, time); // Amber cube
        cubes.forEach((cube, i) => {
            if (i === 2) return;
            const p = cube.project(width, height, time);
            ctx.moveTo(center.x, center.y);
            ctx.lineTo(p.x, p.y);
        });
        ctx.stroke();

        // Draw Cubes
        cubes.forEach(cube => {
            const p = cube.project(width, height, time);
            drawCube(p.x, p.y, p.s, cube.color);
        });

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
const VARHero = () => {
  return (
    <section className="relative pt-32 pb-24 px-6 lg:px-24 bg-white overflow-hidden min-h-[95vh] flex items-center">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div 
          className="absolute inset-0 opacity-[0.4]" 
          style={{ 
            backgroundImage: `linear-gradient(#ccfbf1 1px, transparent 1px), linear-gradient(to right, #ccfbf1 1px, transparent 1px)`, 
            backgroundSize: '40px 40px' 
          }}
        />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-teal-50 rounded-full blur-3xl -z-10 translate-x-1/4 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-amber-50 rounded-full blur-3xl -z-10 -translate-x-1/4 translate-y-1/4" />
      </div>

      <div className="container mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* Left: Text */}
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-teal-50 border border-teal-100 shadow-sm">
             <span className="flex h-2 w-2 rounded-full bg-teal-500 animate-pulse"></span>
             <span className="text-xs font-bold text-teal-700 uppercase tracking-widest">Value Added Reseller</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 mb-6 leading-tight">
            Turn Software into <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-amber-500">Solutions.</span>
          </h1>
          
          <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-lg">
            Combine Gbooks' powerful suite with your local expertise, support, and consulting services. Build a recurring revenue stream that you own.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 rounded-lg bg-teal-600 text-white font-bold text-lg shadow-lg hover:bg-teal-700 transition-all">
              Apply as Reseller
            </button>
            <button className="px-8 py-4 rounded-lg bg-white text-slate-700 font-bold text-lg border border-slate-300 hover:bg-slate-50 transition-all">
              Calculate Profit
            </button>
          </div>
        </div>

        {/* Right: Solution Stack Animation */}
        <div 
          className="relative h-[500px] w-full flex items-center justify-center"
        >
          <div className="w-full h-full bg-slate-950 rounded-[2rem] shadow-2xl overflow-hidden relative border border-slate-800">
             
             {/* The 3D Canvas */}
             <div className="absolute inset-0 z-0">
                <SolutionStack />
             </div>

             {/* Floating Badge */}
             <div 
                className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl text-center shadow-xl min-w-[200px]"
             >
                <div className="text-amber-400 font-bold text-lg">Bundle & Save</div>
                <div className="text-slate-300 text-xs">Gbooks + Your Services</div>
             </div>

             {/* Overlay Gradient */}
             <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent pointer-events-none"></div>
          </div>
          
          {/* Outer Glow */}
          <div className="absolute -inset-4 bg-teal-600/10 rounded-[2rem] blur-3xl -z-10"></div>
        </div>

      </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// 2. RESELLER BENEFITS
// ----------------------------------------------------------------------
const ResellerBenefits = () => {
  const benefits = [
    { title: "Recurring Revenue", desc: "Earn consistent margins on license renewals and upgrades.", icon: <Icons.TrendingUp />, color: "teal" },
    { title: "Territory Protection", desc: "Exclusive rights to sell Gbooks in your designated region.", icon: <Icons.ShieldCheck />, color: "emerald" },
    { title: "White Labeling", desc: "Option to brand the client portal with your agency's logo.", icon: <Icons.Tag />, color: "amber" },
    { title: "Training Certification", desc: "Get your team certified to provide implementation support.", icon: <Icons.Globe />, color: "blue" },
    { title: "Lead Distribution", desc: "We route local inquiries directly to our certified partners.", icon: <Icons.Users />, color: "indigo" },
    { title: "Marketing Kit", desc: "Access co-branded decks, email templates, and case studies.", icon: <Icons.Box />, color: "rose" },
  ];

  return (
    <section className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-6 lg:px-24">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">Why Resell Gbooks?</h2>
          <p className="text-lg text-slate-600">More than just software sales. Build a sustainable business with high margins and sticky customers.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((ben, i) => (
            <div 
              key={i}
              className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-teal-200 transition-all duration-300 group"
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 bg-${ben.color}-50 text-${ben.color}-600 group-hover:scale-110 transition-transform`}>
                {ben.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{ben.title}</h3>
              <p className="text-slate-600 leading-relaxed text-sm">{ben.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// 3. INTERACTIVE PROFIT CALCULATOR
// ----------------------------------------------------------------------
const ProfitCalculator = () => {
  const [licenses, setLicenses] = useState(20);
  const [serviceFee, setServiceFee] = useState(1000);
  
  // Assumptions
  const licenseCost = 500; // Cost to customer
  const partnerDiscount = 0.30; // 30% margin
  
  const softwareProfit = Math.round(licenses * licenseCost * partnerDiscount);
  const serviceProfit = licenses * serviceFee;
  const totalAnnual = (softwareProfit * 12) + serviceProfit; // Assuming service fee is one-time per client for simplicity, or simplify math

  // Let's assume: 
  // Software = Monthly Recurring
  // Services = One-time Implementation per client
  
  return (
    <section className="py-24 px-6 lg:px-24 bg-white overflow-hidden">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Inputs */}
          <div>
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Calculate Your Profit</h2>
            <p className="text-lg text-slate-500 mb-10">
              See the potential of combining recurring software margins with your implementation services.
            </p>
            
            <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-200 space-y-8">
              
              {/* Slider 1 */}
              <div>
                <div className="flex justify-between mb-4">
                   <label className="font-bold text-slate-700">Clients / Licenses</label>
                   <span className="text-teal-600 font-bold bg-teal-50 px-3 py-1 rounded-lg">{licenses}</span>
                </div>
                <input 
                  type="range" min="1" max="100" value={licenses} 
                  onChange={(e) => setLicenses(parseInt(e.target.value))}
                  className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
                />
              </div>

              {/* Slider 2 */}
              <div>
                <div className="flex justify-between mb-4">
                   <label className="font-bold text-slate-700">Your Service Fee (Per Client)</label>
                   <span className="text-amber-600 font-bold bg-amber-50 px-3 py-1 rounded-lg">${serviceFee}</span>
                </div>
                <input 
                  type="range" min="0" max="5000" step="100" value={serviceFee} 
                  onChange={(e) => setServiceFee(parseInt(e.target.value))}
                  className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
                <p className="text-xs text-slate-400 mt-2">Implementation, training, or data migration fee charged by you.</p>
              </div>

            </div>
          </div>

          {/* Right: Output Card */}
          <div className="relative h-[450px] flex items-center justify-center">
             {/* Back Blob */}
             <div className="absolute w-[500px] h-[500px] bg-gradient-to-tr from-teal-200/40 to-amber-200/40 rounded-full blur-3xl -z-10"></div>
             
             {/* Card */}
             <div 
               className="bg-white border-2 border-white/50 backdrop-blur-xl rounded-[3rem] p-10 shadow-2xl w-full max-w-md text-center relative z-10"
             >
                 <div className="space-y-6">
                    <div>
                        <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Monthly Recurring Profit</p>
                        <p className="text-3xl font-extrabold text-teal-600">${softwareProfit.toLocaleString()}</p>
                        <p className="text-xs text-slate-400">from software margins (30%)</p>
                    </div>
                    
                    <div className="w-full h-px bg-slate-100"></div>

                    <div>
                        <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">One-Time Service Revenue</p>
                        <p className="text-3xl font-extrabold text-amber-500">${serviceProfit.toLocaleString()}</p>
                        <p className="text-xs text-slate-400">from your implementation fees</p>
                    </div>

                    <div className="bg-slate-900 rounded-2xl p-4 mt-4">
                        <p className="text-slate-400 text-xs uppercase mb-1">Total Year 1 Potential</p>
                        <div 
                           key={totalAnnual}
                           className="text-4xl font-black text-white"
                        >
                           ${totalAnnual.toLocaleString()}
                        </div>
                    </div>
                 </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// 4. CTA FOOTER
// ----------------------------------------------------------------------
const ResellerCTA = () => {
  return (
    <section className="py-20 px-4 md:px-12 bg-slate-50">
      <div className="relative rounded-[2rem] bg-teal-950 overflow-hidden text-center py-24 px-6 shadow-2xl shadow-teal-900/40">
        
        {/* Grid Background */}
        <div className="absolute inset-0 opacity-20 pointer-events-none" 
             style={{ backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px)`, backgroundSize: '40px 40px' }} 
        />
        
        {/* Glows */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-teal-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-amber-600/20 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Start your reseller journey.
          </h2>
          <p className="text-teal-100 text-lg mb-10">
            Apply today and get your reseller kit, demo account, and sales training material instantly.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <button className="px-10 py-4 rounded-lg bg-white text-teal-900 font-bold text-lg hover:bg-teal-50 transition-colors shadow-xl">
               Apply Now
             </button>
             <button className="px-10 py-4 rounded-lg border border-teal-400 text-white font-bold text-lg hover:bg-teal-900 transition-colors">
               Contact Channel Manager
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
export default function ResellerPage() {
  return (
    <main className="bg-white min-h-screen font-sans">
      <VARHero />
      <ResellerBenefits />
      <ProfitCalculator />
      <ResellerCTA />
    </main>
  );
}