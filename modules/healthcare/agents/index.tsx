import Link from "next/link";
import {
  Globe, Briefcase, Users, TrendingUp, ArrowRight,
  CheckCircle2, Star, Handshake, Award, ChevronRight,
} from "lucide-react";
import AgentsList from "./AgentsList";

// ── Partner Types ─────────────────────────────────────────────────────────────
const partnerTypes = [
  {
    title: "Consulting Partners",
    href: "/Partner/ConsultingPartners",
    icon: Briefcase,
    color: "text-indigo-600 bg-indigo-50",
    border: "border-indigo-100",
    description: "Strategy, implementation and change management for Gbooks customers.",
    benefits: ["Certified consultant badge", "Co-branded marketing", "Dedicated partner manager", "Deal registration"],
  },
  {
    title: "Value Added Resellers",
    href: "/Partner/ValueAddedResellers",
    icon: TrendingUp,
    color: "text-emerald-600 bg-emerald-50",
    border: "border-emerald-100",
    description: "Resell Gbooks products with your own value-added services and support.",
    benefits: ["Tiered commission structure", "Sales training & enablement", "Demo environment access", "Priority support"],
  },
  {
    title: "System Integrators",
    href: "/Partner/SystemIntegrators",
    icon: Globe,
    color: "text-blue-600 bg-blue-50",
    border: "border-blue-100",
    description: "Build enterprise integrations and custom solutions on the Gbooks platform.",
    benefits: ["API & SDK access", "Technical sandbox", "Co-sell opportunities", "Integration marketplace listing"],
  },
  {
    title: "Affiliates",
    href: "/Partner/Affiliates",
    icon: Users,
    color: "text-violet-600 bg-violet-50",
    border: "border-violet-100",
    description: "Earn recurring commissions by referring businesses to Gbooks.",
    benefits: ["Up to 30% recurring revenue", "Real-time earnings dashboard", "Marketing assets library", "Monthly payouts"],
  },
];

// ── Stats ─────────────────────────────────────────────────────────────────────
const stats = [
  { value: "2,000+", label: "Active Partners" },
  { value: "50+", label: "Countries" },
  { value: "₹200Cr+", label: "Partner Revenue Generated" },
  { value: "92%", label: "Partner Satisfaction" },
];

// ── Benefits ──────────────────────────────────────────────────────────────────
const benefits = [
  { icon: Award, title: "Certification & Badging", description: "Earn official Gbooks partner badges that signal expertise to your customers and build trust instantly." },
  { icon: TrendingUp, title: "Revenue Sharing", description: "Competitive commission structures with recurring revenue for the lifetime of referred customers." },
  { icon: Globe, title: "Co-marketing Support", description: "Joint webinars, case studies, event participation and co-branded marketing materials at no cost." },
  { icon: Users, title: "Dedicated Support", description: "A dedicated partner success manager and priority technical support for all partner accounts." },
  { icon: Briefcase, title: "Sales Enablement", description: "Battle cards, demo scripts, competitive analysis and extensive training to help you close faster." },
  { icon: Handshake, title: "Deal Registration", description: "Protect your opportunities with deal registration to avoid channel conflicts and ensure fair compensation." },
];

// ── Testimonials ──────────────────────────────────────────────────────────────
const testimonials = [
  {
    quote: "Partnering with Gbooks doubled our consulting revenue in year one. The partner team is exceptional.",
    name: "Vikram Mehta",
    role: "CEO, TechSolutions India",
    avatar: "VM",
    type: "Consulting Partner",
  },
  {
    quote: "The affiliate programme is the best I've seen. 30% recurring commission with instant payouts.",
    name: "Ananya Reddy",
    role: "Digital Marketer & Blogger",
    avatar: "AR",
    type: "Affiliate Partner",
  },
  {
    quote: "As a VAR, we get everything we need — training, demo accounts and a dedicated partner manager.",
    name: "Suresh Kumar",
    role: "Founder, CloudBridge",
    avatar: "SK",
    type: "Value Added Reseller",
  },
];

export default function PartnerPage() {
  return (
    <div className="bg-white">

      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-linear-to-br from-slate-900 via-indigo-950 to-slate-900 text-white py-28 px-6 lg:px-8">
        <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: `radial-gradient(#6366f1 1px, transparent 1px)`, backgroundSize: "28px 28px" }} />
        <div className="absolute top-0 right-0 w-150 h-150 bg-indigo-600/20 rounded-full blur-3xl -translate-y-1/3 translate-x-1/3 pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-white/10 border border-white/20 text-white/80 text-xs font-bold uppercase tracking-widest">
              <Handshake className="w-4 h-4" /> Partner Programme
            </span>
            <h1 className="text-5xl lg:text-7xl font-extrabold mb-6 leading-[1.08]">
              Grow together <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-emerald-400">
                with Gbooks.
              </span>
            </h1>
            <p className="text-slate-300 text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
              Join 2,000+ partners across 50 countries earning recurring revenue by bringing Gbooks to businesses worldwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/Signup"
                className="px-8 py-4 rounded-xl bg-indigo-600 text-white font-bold text-base hover:bg-indigo-500 transition-colors shadow-lg flex items-center justify-center gap-2"
              >
                Become a Partner <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="#partner-types"
                className="px-8 py-4 rounded-xl border border-white/20 text-white font-bold text-base hover:bg-white/10 transition-colors text-center"
              >
                Explore Programmes
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="py-16 bg-slate-50 border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((s, i) => (
              <div key={s.label}>
                <div className="text-4xl font-extrabold text-slate-900 mb-1">{s.value}</div>
                <div className="text-slate-500 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Partner Types ── */}
      <section id="partner-types" className="py-24 px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 mb-5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-widest">
              Partner Programmes
            </span>
            <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Choose your path</h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">
              Four ways to partner, each tailored to how you create value for customers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {partnerTypes.map((pt, i) => {
              const Icon = pt.icon;
              return (
                <div
                  key={pt.title}
                >
                  <Link
                    href={pt.href}
                    className={`group block h-full p-8 rounded-2xl border ${pt.border} bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300`}
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${pt.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                      {pt.title}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed mb-5">{pt.description}</p>
                    <ul className="space-y-2 mb-6">
                      {pt.benefits.map((b) => (
                        <li key={b} className="flex items-center gap-2 text-sm text-slate-600">
                          <CheckCircle2 className="w-4 h-4 shrink-0 text-indigo-500" />
                          {b}
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center gap-1.5 text-sm font-bold text-indigo-600 group-hover:gap-2.5 transition-all">
                      Learn more <ChevronRight className="w-4 h-4" />
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Benefits ── */}
      <section className="py-24 px-6 lg:px-8 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Everything you need to succeed</h2>
            <p className="text-slate-500 text-lg">We invest in your success from day one.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((b, i) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  className="bg-white rounded-2xl p-7 border border-slate-100 hover:shadow-lg transition-shadow"
                >
                  <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">{b.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{b.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}

      <AgentsList />

      <section className="py-24 px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-extrabold text-slate-900">Partners love working with us</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div
                key={t.name}
                className="bg-slate-50 rounded-2xl p-7 border border-slate-100"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, si) => (
                    <Star key={si} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-700 text-sm leading-relaxed mb-5">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center text-xs font-bold text-white">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">{t.name}</p>
                    <p className="text-slate-400 text-xs">{t.role}</p>
                  </div>
                </div>
                <div className="mt-3 inline-block px-2.5 py-1 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-bold">
                  {t.type}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-6 lg:px-8 bg-slate-50">
        <div className="max-w-3xl mx-auto">
          <div
            className="relative rounded-3xl bg-linear-to-br from-indigo-600 via-indigo-700 to-blue-800 p-12 text-center text-white overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-72 h-72 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <div className="relative z-10">
              <Handshake className="w-12 h-12 text-indigo-300 mx-auto mb-5" />
              <h2 className="text-3xl lg:text-4xl font-extrabold mb-4">Ready to grow with us?</h2>
              <p className="text-indigo-200 mb-8 max-w-md mx-auto">
                Apply today and start earning. Our partner team will reach out within 24 hours.
              </p>
              <Link
                href="/Signup"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-indigo-700 font-bold hover:bg-indigo-50 transition-colors shadow-lg"
              >
                Apply to Partner Programme <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
