"use client";

import React, { useState, useEffect, useRef } from "react";

// --- ICONS (SVG) ---
const Icons = {
  Link: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" /></svg>,
  Money: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  Megaphone: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H7.5a4.5 4.5 0 110-9h.75c.704 0 1.402-.03 2.09-.09m0 9.18c.253.962.584 1.892.985 2.783.247.55.06 1.21-.463 1.511l-.657.38c-.551.318-1.26.117-1.527-.461a20.845 20.845 0 01-1.44-4.282m3.102.069a18.03 18.03 0 01-.59-4.59c0-1.586.205-3.124.59-4.59m0 9.18a23.848 23.848 0 018.835 2.535M10.34 6.66a23.847 23.847 0 008.835-2.535m0 0A23.74 23.74 0 0018.795 3m.38 1.125a23.91 23.91 0 011.014 5.395m-1.014 8.855c-.118.38-.245.754-.38 1.125m.38-1.125a23.91 23.91 0 001.014-5.395m0-3.46c.495.43.816 1.035.816 1.73 0 .695-.32 1.3-.816 1.73" /></svg>,
  Chart: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605" /></svg>,
  Cookie: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" /></svg>,
  Gift: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H4.5a1.5 1.5 0 01-1.5-1.5v-8.25M16.5 7.5V3.75a2.25 2.25 0 00-2.25-2.25h-4.5A2.25 2.25 0 007.5 3.75V7.5m9 0H3m13.5 0H21m-7.5 0H7.5m6 0v3.75m-6-3.75v3.75m-9-1.5h21" /></svg>
};

// ----------------------------------------------------------------------
// INTERACTIVE VIRAL NETWORK (Canvas)
// ----------------------------------------------------------------------
const ViralNetwork = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = canvas.width = canvas.clientWidth;
    let height = canvas.height = canvas.clientHeight;

    interface Particle {
        x: number;
        y: number;
        radius: number;
        color: string;
        vx: number;
        vy: number;
        parent?: Particle;
        age: number;
    }

    const particles: Particle[] = [];
    const center = { x: width / 2, y: height / 2 };

    // Initial Source Node
    particles.push({
        x: center.x, y: center.y, radius: 8, color: "#e11d48", vx: 0, vy: 0, age: 0
    });

    const spawnChild = (parent: Particle) => {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 1 + 0.5;
        particles.push({
            x: parent.x,
            y: parent.y,
            radius: Math.max(2, parent.radius * 0.7),
            color: "#8b5cf6", // Violet for children
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            parent: parent,
            age: 0
        });
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Randomly spawn from center
      if(Math.random() > 0.98 && particles.length < 50) {
          spawnChild(particles[0]);
      }

      // Draw Connections
      ctx.lineWidth = 1;
      particles.forEach(p => {
          if (p.parent) {
              ctx.strokeStyle = `rgba(139, 92, 246, ${1 - p.age/200})`; // Fade out line
              ctx.beginPath();
              ctx.moveTo(p.parent.x, p.parent.y);
              ctx.lineTo(p.x, p.y);
              ctx.stroke();
          }
      });

      // Draw Particles
      for(let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          
          if (p !== particles[0]) {
              p.x += p.vx;
              p.y += p.vy;
              p.age++;
              
              // Chance to spawn sub-child (viral effect)
              if(p.age === 50 && p.radius > 3 && Math.random() > 0.5) {
                  spawnChild(p);
              }

              // Remove old/out of bound particles
              if(p.age > 200 || p.x < 0 || p.x > width || p.y < 0 || p.y > height) {
                  particles.splice(i, 1);
                  continue;
              }
          }

          ctx.shadowBlur = 10;
          ctx.shadowColor = p.color;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
      }

      requestAnimationFrame(animate);
    };

    const animId = requestAnimationFrame(animate);
    const handleResize = () => {
      width = canvas.width = canvas.clientWidth;
      height = canvas.height = canvas.clientHeight;
      // Recenter root
      if(particles.length > 0) {
          particles[0].x = width/2;
          particles[0].y = height/2;
      }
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
const AffiliateHero = () => {
  return (
    <section className="relative pt-32 pb-24 px-6 lg:px-24 bg-white overflow-hidden min-h-[95vh] flex items-center">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div 
          className="absolute inset-0 opacity-[0.4]" 
          style={{ 
            backgroundImage: `linear-gradient(#fbcfe8 1px, transparent 1px), linear-gradient(to right, #fbcfe8 1px, transparent 1px)`, 
            backgroundSize: '40px 40px' 
          }}
        />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-rose-50 rounded-full blur-3xl -z-10 translate-x-1/4 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-50 rounded-full blur-3xl -z-10 -translate-x-1/4 translate-y-1/4" />
      </div>

      <div className="container mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* Left: Text */}
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-rose-50 border border-rose-100 shadow-sm">
             <span className="flex h-2 w-2 rounded-full bg-rose-500 animate-pulse"></span>
             <span className="text-xs font-bold text-rose-700 uppercase tracking-widest">Affiliate Program</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 mb-6 leading-tight">
            Share the Tools. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-purple-600">Keep the Cash.</span>
          </h1>
          
          <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-lg">
            Earn 30% recurring commission for every customer you refer to Gbooks. No caps, no limits, just growth.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 rounded-lg bg-rose-600 text-white font-bold text-lg shadow-lg hover:bg-rose-700 transition-all">
              Join for Free
            </button>
            <button className="px-8 py-4 rounded-lg bg-white text-slate-700 font-bold text-lg border border-slate-300 hover:bg-slate-50 transition-all">
              Login to Dashboard
            </button>
          </div>
        </div>

        {/* Right: Viral Network Animation */}
        <div 
          className="relative h-[500px] w-full flex items-center justify-center"
        >
          <div className="w-full h-full bg-slate-950 rounded-[2rem] shadow-2xl overflow-hidden relative border border-slate-800">
             
             {/* The Canvas */}
             <div className="absolute inset-0 z-0">
                <ViralNetwork />
             </div>

             {/* Center Card (Main Link) */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl text-center shadow-2xl min-w-[180px]">
                <div className="text-3xl mb-1">🔗</div>
                <div className="text-white font-bold">Your Unique Link</div>
                <div className="text-xs text-rose-300">Spreading across the web</div>
             </div>

             {/* Floating Stats */}
             <div 
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute top-10 right-10 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg"
             >
                +$120.00
             </div>

             <div 
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2.5, repeat: Infinity, delay: 1 }}
                className="absolute bottom-20 left-10 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg"
             >
                +$45.50
             </div>

             {/* Overlay Gradient */}
             <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent pointer-events-none"></div>
          </div>
          
          {/* Outer Glow */}
          <div className="absolute -inset-4 bg-rose-600/10 rounded-[2rem] blur-3xl -z-10"></div>
        </div>

      </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// 2. HOW IT WORKS
// ----------------------------------------------------------------------
const HowItWorks = () => {
  const steps = [
    { num: "01", title: "Join Program", desc: "Sign up in seconds. Get instant access to your unique referral links and marketing assets.", icon: <Icons.Link /> },
    { num: "02", title: "Promote", desc: "Share your link on social media, blogs, or newsletters. Use our pre-made banners.", icon: <Icons.Megaphone /> },
    { num: "03", title: "Get Paid", desc: "Earn 30% recurring commission on every sale. Payouts processed monthly.", icon: <Icons.Money /> },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6 lg:px-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">Simple 3-Step Process</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Start earning passive income in less than 5 minutes.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div 
              key={i}
              className="relative bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group"
            >
              <div className="absolute -top-6 left-8 w-12 h-12 bg-rose-500 text-white rounded-xl flex items-center justify-center font-bold shadow-lg">
                {step.num}
              </div>
              <div className="mt-6 mb-4 text-rose-500">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
              <p className="text-slate-500 leading-relaxed text-sm">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// 3. BENEFITS
// ----------------------------------------------------------------------
const AffiliateBenefits = () => {
  const benefits = [
    { title: "90-Day Cookie", desc: "Get credit for sales even if the user converts 3 months after clicking.", icon: <Icons.Cookie /> },
    { title: "Recurring Income", desc: "Earn commissions for the lifetime of the customer, not just once.", icon: <Icons.Chart /> },
    { title: "Monthly Payouts", desc: "Reliable payments via PayPal or Stripe every single month.", icon: <Icons.Money /> },
    { title: "Marketing Assets", desc: "Access high-converting banners, email swipes, and social posts.", icon: <Icons.Megaphone /> },
    { title: "Real-Time Dashboard", desc: "Track clicks, conversions, and earnings as they happen.", icon: <Icons.Chart /> },
    { title: "Performance Bonuses", desc: "Unlock higher tiers and cash bonuses for high volume referrals.", icon: <Icons.Gift /> },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 lg:px-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">Partner Perks</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((ben, i) => (
            <div key={i} className="flex gap-4 p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-rose-200 transition-colors">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center">
                {ben.icon}
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900 mb-2">{ben.title}</h4>
                <p className="text-slate-500 text-sm">{ben.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// 4. COMMISSION CALCULATOR
// ----------------------------------------------------------------------
const CommissionCalculator = () => {
  const [traffic, setTraffic] = useState(1000);
  const [conversion, setConversion] = useState(2); // %
  
  const avgSale = 500; // Average Gbooks license value
  const commissionRate = 0.30;
  
  const sales = Math.floor(traffic * (conversion / 100));
  const earnings = Math.round(sales * avgSale * commissionRate);

  return (
    <section className="py-24 bg-gradient-to-br from-purple-50 to-rose-50 overflow-hidden">
      <div className="container mx-auto px-6 lg:px-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Controls */}
          <div>
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Estimate Your Earnings</h2>
            <p className="text-lg text-slate-600 mb-10">
              See how much you could earn by promoting Gbooks to your audience.
            </p>
            
            <div className="space-y-8 bg-white p-8 rounded-[2rem] shadow-xl shadow-rose-100/50 border border-white">
              
              {/* Slider 1 */}
              <div>
                <div className="flex justify-between mb-4">
                   <label className="font-bold text-slate-700">Monthly Link Clicks</label>
                   <span className="text-rose-600 font-bold bg-rose-50 px-3 py-1 rounded-lg">{traffic}</span>
                </div>
                <input 
                  type="range" min="100" max="10000" step="100" value={traffic} 
                  onChange={(e) => setTraffic(parseInt(e.target.value))}
                  className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-rose-600"
                />
              </div>

              {/* Slider 2 */}
              <div>
                <div className="flex justify-between mb-4">
                   <label className="font-bold text-slate-700">Conversion Rate</label>
                   <span className="text-purple-600 font-bold bg-purple-50 px-3 py-1 rounded-lg">{conversion}%</span>
                </div>
                <input 
                  type="range" min="1" max="10" step="0.5" value={conversion} 
                  onChange={(e) => setConversion(parseFloat(e.target.value))}
                  className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                />
                <p className="text-xs text-slate-400 mt-2">Average industry rate is ~2-3%</p>
              </div>

            </div>
          </div>

          {/* Right: Earnings Display */}
          <div className="relative">
             {/* Decorative Blobs */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-rose-400 rounded-full blur-[80px] opacity-40"></div>
             <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-400 rounded-full blur-[80px] opacity-40"></div>

             <div 
               className="bg-white/80 backdrop-blur-xl border border-white p-12 rounded-[3rem] shadow-2xl text-center relative z-10"
             >
                 <div className="text-slate-500 font-bold uppercase tracking-widest text-sm mb-4">Monthly Potential</div>
                 <AnimatePresence mode="wait">
                   <div
                     key={earnings}
                     className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-purple-600 mb-6"
                   >
                     ${earnings.toLocaleString()}
                   </div>
                 </AnimatePresence>
                 <p className="text-slate-500 text-sm">
                   Based on an average license value of ${avgSale}. <br/>
                   Your commission is <span className="font-bold text-slate-900">30% Recurring.</span>
                 </p>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// 5. CTA FOOTER
// ----------------------------------------------------------------------
const AffiliateCTA = () => {
  return (
    <section className="py-20 px-4 md:px-12 bg-slate-50">
      <div className="relative rounded-[2rem] bg-slate-950 overflow-hidden text-center py-24 px-6 shadow-2xl shadow-slate-900/40">
        
        {/* Grid Background */}
        <div className="absolute inset-0 opacity-20 pointer-events-none" 
             style={{ backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px)`, backgroundSize: '40px 40px' }} 
        />
        
        {/* Glows */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-rose-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to grow together?
          </h2>
          <p className="text-slate-300 text-lg mb-10">
            Join the Gbooks Affiliate Program today and turn your influence into income.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <button className="px-10 py-4 rounded-lg bg-rose-500 text-white font-bold text-lg hover:bg-rose-600 transition-colors shadow-xl shadow-rose-500/20">
               Sign Up Now
             </button>
             <button className="px-10 py-4 rounded-lg border border-slate-500 text-white font-bold text-lg hover:bg-slate-800 transition-colors">
               Log In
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
export default function AffiliatePage() {
  return (
    <main className="bg-white min-h-screen font-sans">
      <AffiliateHero />
      <HowItWorks />
      <AffiliateBenefits />
      <CommissionCalculator />
      <AffiliateCTA />
    </main>
  );
}