"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Star, ChevronRight, Zap, ShoppingCart, X } from "lucide-react";
import { useAppDispatch } from "@/store/store";

// ── Types ─────────────────────────────────────────────────────────────────────
export interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
  size?: "normal" | "wide";
}

export interface ServicePlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
  cartItem: any;
}

export interface CoreService {
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
  highlights: string[];
  knowMoreHref: string;
  cartItem: any;
  plans?: ServicePlan[];   // if provided, "Buy Now" opens a plan-picker modal
}

export interface PricingTier {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  cta: string;
  popular?: boolean;
}

export interface Step {
  number: string;
  title: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

export interface ProductConfig {
  // Identity
  name: string;
  tagline: string;
  description: string;
  // Hero
  heroHeadline: React.ReactNode;
  heroBadge: string;
  heroStats: { value: string; label: string }[];
  // Visual accent
  accentColor: string;
  textAccent: string;
  bgAccent: string;
  bgAccentLight: string;
  gradientFrom: string;
  gradientTo: string;
  heroBg: string;
  // Content
  features: Feature[];
  coreServices?: CoreService[];   // optional — replaces FeaturesSection when provided
  steps: Step[];
  pricingTiers: PricingTier[];
  hidePricing?: boolean;
  testimonials: Testimonial[];
  // Dashboard visual
  dashboardContent: React.ReactNode;
}

// ── Hero Section ──────────────────────────────────────────────────────────────
const Hero = ({ config }: { config: ProductConfig }) => (
  <section className={`relative w-full min-h-[88vh] flex items-center overflow-hidden ${config.heroBg} pt-12`}>
    {/* Background pattern */}
    <div
      className="absolute inset-0 opacity-[0.07] pointer-events-none"
      style={{ backgroundImage: `radial-gradient(currentColor 1px, transparent 1px)`, backgroundSize: "28px 28px" }}
    />
    <div className="absolute top-[-20%] right-[-10%] w-150 h-150 bg-white/10 rounded-full blur-3xl pointer-events-none" />

    <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full grid lg:grid-cols-2 gap-12 items-center pt-4 pb-16">
      {/* Left: Copy */}
      <div>
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-7 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
          </span>
          <span className="text-xs font-bold tracking-widest uppercase">{config.heroBadge}</span>
        </div>

        <h1 className="text-5xl lg:text-6xl font-extrabold text-white leading-[1.08] mb-6 tracking-tight">
          {config.heroHeadline}
        </h1>

        <p className="text-lg text-white/80 leading-relaxed mb-10 max-w-xl">
          {config.description}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-12">
          <Link
            href="/Signup"
            className="group px-8 py-4 rounded-xl bg-white font-bold text-base transition-all hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2"
            style={{ color: "inherit" }}
          >
            <span className={config.textAccent}>Start Free Trial</span>
            <ArrowRight className={`w-4 h-4 ${config.textAccent} group-hover:translate-x-1 transition-transform`} />
          </Link>
          <Link
            href="#features"
            className="px-8 py-4 rounded-xl border border-white/40 text-white font-bold text-base hover:bg-white/10 transition-colors text-center"
          >
            See Features
          </Link>
        </div>

        {/* Stats row */}
        <div className="flex flex-wrap gap-8">
          {config.heroStats.map((s) => (
            <div key={s.label}>
              <div className="text-3xl font-extrabold text-white">{s.value}</div>
              <div className="text-white/60 text-sm mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Dashboard Visual */}
      <div className="hidden lg:block"
      >
        <div className="relative">
          <div className="absolute -inset-3 bg-white/10 rounded-3xl blur-2xl" />
          <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-2xl">
            {config.dashboardContent}
          </div>
        </div>
      </div>
    </div>
  </section>
);

// ── Plan Selector Modal ───────────────────────────────────────────────────────
const PlanSelectorModal = ({
  service,
  accentColor,
  onClose,
}: {
  service: CoreService;
  accentColor: string;
  onClose: () => void;
}) => {
  const dispatch = useAppDispatch();

  const handleSelect = (plan: ServicePlan) => {
    // dispatch(addToCart(plan.cartItem));
    // dispatch(openCart());
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center px-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={onClose} />

      {/* Panel */}
      <div
        className={`relative z-10 bg-white rounded-3xl shadow-2xl w-full max-h-[90vh] overflow-y-auto ${
          (service.plans?.length ?? 0) >= 4 ? "max-w-5xl" : "max-w-2xl"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-7 py-5 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-${accentColor}-50 text-${accentColor}-600`}>
              {service.icon}
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-base">{service.title}</h3>
              <p className="text-slate-400 text-xs">Select a plan to continue</p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Plans grid */}
        <div className={`p-6 grid gap-4 ${
          (service.plans?.length ?? 0) >= 4
            ? "grid-cols-2 lg:grid-cols-4"
            : "sm:grid-cols-3"
        }`}>
          {service.plans!.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border-2 p-5 cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-lg ${
                plan.popular
                  ? `border-${accentColor}-500 bg-${accentColor}-50`
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
              onClick={() => handleSelect(plan)}
            >
              {plan.popular && (
                <span className={`absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-${accentColor}-600 text-white text-[10px] font-extrabold shadow`}>
                  Popular
                </span>
              )}
              <h4 className="font-extrabold text-slate-900 text-sm mb-0.5">{plan.name}</h4>
              <p className="text-slate-400 text-[10px] mb-3 leading-snug">{plan.description}</p>
              <div className="flex items-baseline gap-0.5 mb-4">
                <span className={`text-2xl font-extrabold ${plan.popular ? `text-${accentColor}-700` : "text-slate-900"}`}>{plan.price}</span>
                {plan.period && <span className="text-slate-400 text-xs">{plan.period}</span>}
              </div>
              <ul className="space-y-1.5 mb-4">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-1.5 text-[11px] text-slate-600">
                    <CheckCircle2 className={`w-3 h-3 shrink-0 mt-0.5 ${plan.popular ? `text-${accentColor}-600` : "text-slate-400"}`} />
                    {f}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-colors ${
                plan.popular
                  ? `bg-${accentColor}-600 text-white hover:bg-${accentColor}-700`
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}>
                <ShoppingCart className="w-3 h-3" /> Add to Cart
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-slate-400 text-xs pb-5">14-day free trial · No credit card required</p>
      </div>
    </div>
  );
};

// ── Core Services Section ─────────────────────────────────────────────────────
const CoreServicesSection = ({ config }: { config: ProductConfig }) => {
  const dispatch = useAppDispatch();
  const [activePlanService, setActivePlanService] = useState<CoreService | null>(null);

  const handleBuyNow = (svc: CoreService) => {
    if (svc.plans?.length) {
      setActivePlanService(svc);
    } else {
      // dispatch(addToCart(svc.cartItem));
      // dispatch(openCart());
    }
  };

  return (
    <section id="features" className="py-24 px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className={`inline-block px-4 py-1.5 mb-5 rounded-full text-xs font-bold uppercase tracking-widest border ${config.bgAccentLight} ${config.textAccent} border-current/20`}>
            Core Services
          </span>
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4">
            Healthcare services built for every care setting
          </h2>
          <p className="text-slate-500 text-lg">
            Choose the modules your facility needs — each one a complete solution on its own, and even more powerful together.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {config.coreServices!.map((svc, i) => (
            <div
              key={svc.title}
              className="group relative bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              {/* Top accent bar */}
              <div className={`absolute top-0 left-0 right-0 h-1 ${config.bgAccent}`} />

              <div className="p-8">
                {/* Header */}
                <div className="flex items-start gap-4 mb-5">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${config.bgAccentLight} ${config.textAccent} shadow-sm`}>
                    {svc.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-900">{svc.title}</h3>
                    <p className={`text-sm font-semibold ${config.textAccent}`}>{svc.subtitle}</p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-slate-500 text-sm leading-relaxed mb-6">{svc.description}</p>

                {/* Highlights */}
                <ul className="space-y-2 mb-8">
                  {svc.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2.5 text-sm text-slate-600">
                      <CheckCircle2 className={`w-4 h-4 shrink-0 ${config.textAccent}`} />
                      {h}
                    </li>
                  ))}
                </ul>

                {/* Action buttons */}
                <div className="flex gap-3">
                  <Link
                    href={svc.knowMoreHref}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 ${config.textAccent} font-bold text-sm transition-all hover:-translate-y-0.5`}
                    style={{ borderColor: "currentColor" }}
                  >
                    Know More <ChevronRight className="w-4 h-4" />
                  </Link>
                  <button
                    onClick={() => handleBuyNow(svc)}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl ${config.bgAccent} text-white font-bold text-sm shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all`}
                  >
                    <ShoppingCart className="w-4 h-4" /> Buy Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Plan selector modal */}
      {activePlanService && (
        <PlanSelectorModal
          service={activePlanService}
          accentColor={config.accentColor}
          onClose={() => setActivePlanService(null)}
        />
      )}
    </section>
  );
};

// ── Features Section ──────────────────────────────────────────────────────────
const FeaturesSection = ({ config }: { config: ProductConfig }) => (
  <section id="features" className="py-24 px-6 lg:px-8 bg-white">
    <div className="max-w-7xl mx-auto">
      <div
        className="text-center max-w-2xl mx-auto mb-16"
      >
        <span className={`inline-block px-4 py-1.5 mb-5 rounded-full text-xs font-bold uppercase tracking-widest border ${config.bgAccentLight} ${config.textAccent} border-current/20`}>
          Core Features
        </span>
        <h2 className="text-4xl font-extrabold text-slate-900 mb-4">
          Everything you need, nothing you don&apos;t.
        </h2>
        <p className="text-slate-500 text-lg">
          Powerful modules built to solve real-world {config.name.toLowerCase()} challenges.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {config.features.map((f, i) => (
          <div
            key={f.title}
            className={`bg-slate-50 rounded-2xl p-7 border border-slate-100 hover:shadow-lg hover:-translate-y-0.5 transition-all ${
              f.size === "wide" ? "md:col-span-2" : ""
            }`}
          >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${config.bgAccentLight} ${config.textAccent}`}>
              {f.icon}
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">{f.title}</h3>
            <p className="text-slate-500 text-sm leading-relaxed">{f.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ── How It Works ──────────────────────────────────────────────────────────────
const HowItWorks = ({ config }: { config: ProductConfig }) => (
  <section className="py-24 px-6 lg:px-8 bg-slate-50">
    <div className="max-w-5xl mx-auto">
      <div
        className="text-center mb-16"
      >
        <span className={`inline-block px-4 py-1.5 mb-5 rounded-full text-xs font-bold uppercase tracking-widest ${config.bgAccentLight} ${config.textAccent}`}>
          How It Works
        </span>
        <h2 className="text-4xl font-extrabold text-slate-900">Up and running in minutes</h2>
      </div>

      <div className="relative">
        {/* Connector line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-slate-200 hidden md:block" style={{ left: "2.75rem" }} />

        <div className="space-y-10">
          {config.steps.map((step, i) => (
            <div
              key={step.title}
              className="flex gap-6 items-start"
            >
              <div className={`shrink-0 w-11 h-11 rounded-full flex items-center justify-center text-white font-extrabold text-sm shadow-lg relative z-10 ${config.bgAccent}`}>
                {step.number}
              </div>
              <div className="bg-white rounded-2xl p-6 border border-slate-100 flex-1 hover:shadow-md transition-shadow">
                <h3 className="font-bold text-slate-900 text-lg mb-1">{step.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

// ── Testimonials ──────────────────────────────────────────────────────────────
const TestimonialsSection = ({ config }: { config: ProductConfig }) => (
  <section className="py-24 px-6 lg:px-8 bg-white">
    <div className="max-w-5xl mx-auto">
      <div
        className="text-center mb-14"
      >
        <h2 className="text-4xl font-extrabold text-slate-900">What our customers say</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {config.testimonials.map((t, i) => (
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
              <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white ${config.bgAccent}`}>
                {t.avatar}
              </div>
              <div>
                <p className="font-bold text-slate-900 text-sm">{t.name}</p>
                <p className="text-slate-400 text-xs">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ── Pricing ───────────────────────────────────────────────────────────────────
const PricingSection = ({ config }: { config: ProductConfig }) => (
  <section id="pricing" className="py-24 px-6 lg:px-8 bg-slate-50">
    <div className="max-w-5xl mx-auto">
      <div
        className="text-center mb-14"
      >
        <span className={`inline-block px-4 py-1.5 mb-5 rounded-full text-xs font-bold uppercase tracking-widest ${config.bgAccentLight} ${config.textAccent}`}>
          Pricing
        </span>
        <h2 className="text-4xl font-extrabold text-slate-900 mb-3">Simple, transparent pricing</h2>
        <p className="text-slate-500">No setup fees. No surprises. Cancel anytime.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 items-center">
        {config.pricingTiers.map((tier, i) => (
          <div
            key={tier.name}
            className={`rounded-2xl p-8 relative ${
              tier.popular
                ? `${config.bgAccent} text-white shadow-2xl scale-105`
                : "bg-white border border-slate-200 shadow-sm"
            }`}
          >
            {tier.popular && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-white text-xs font-bold shadow-md" style={{ color: "inherit" }}>
                <span className={config.textAccent}>Most Popular</span>
              </span>
            )}
            <h3 className={`font-bold text-lg mb-1 ${tier.popular ? "text-white" : "text-slate-900"}`}>
              {tier.name}
            </h3>
            <p className={`text-xs mb-5 ${tier.popular ? "text-white/70" : "text-slate-400"}`}>
              {tier.description}
            </p>
            <div className="flex items-baseline gap-1 mb-7">
              <span className={`text-4xl font-extrabold ${tier.popular ? "text-white" : "text-slate-900"}`}>
                {tier.price}
              </span>
              {tier.period && (
                <span className={`text-sm ${tier.popular ? "text-white/60" : "text-slate-400"}`}>
                  {tier.period}
                </span>
              )}
            </div>
            <ul className="space-y-2.5 mb-8">
              {tier.features.map((f) => (
                <li key={f} className={`flex items-center gap-2.5 text-sm ${tier.popular ? "text-white/90" : "text-slate-600"}`}>
                  <CheckCircle2 className={`w-4 h-4 shrink-0 ${tier.popular ? "text-white/80" : config.textAccent}`} />
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href="/Signup"
              className={`block w-full text-center py-3 rounded-xl font-bold text-sm transition-all ${
                tier.popular
                  ? "bg-white hover:bg-slate-100"
                  : `${config.bgAccent} text-white hover:opacity-90`
              }`}
            >
              {tier.popular ? (
                <span className={config.textAccent}>{tier.cta}</span>
              ) : tier.cta}
            </Link>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ── Bottom CTA ────────────────────────────────────────────────────────────────
const BottomCTA = ({ config }: { config: ProductConfig }) => (
  <section className="py-24 px-6 lg:px-8 bg-white">
    <div className="max-w-4xl mx-auto">
      <div
        className={`relative rounded-3xl ${config.heroBg} p-12 text-center text-white overflow-hidden`}
      >
        <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="relative z-10">
          <Zap className="w-10 h-10 text-white/60 mx-auto mb-5" />
          <h2 className="text-3xl lg:text-4xl font-extrabold mb-4">
            Ready to transform your {config.name}?
          </h2>
          <p className="text-white/75 text-lg mb-9 max-w-xl mx-auto">
            Start your 14-day free trial. No credit card required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/Signup"
              className="px-8 py-4 rounded-xl bg-white font-bold text-base hover:shadow-lg transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              <span className={config.textAccent}>Get Started Free</span>
              <ArrowRight className={`w-4 h-4 ${config.textAccent}`} />
            </Link>
            <Link
              href="#"
              className="px-8 py-4 rounded-xl border border-white/30 text-white font-bold text-base hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
            >
              Book a Demo <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// ── Root Template ─────────────────────────────────────────────────────────────
export default function ProductPageTemplate({ config }: { config: ProductConfig }) {
  return (
    <>
      <Hero config={config} />
      {config.coreServices ? (
        <CoreServicesSection config={config} />
      ) : (
        <FeaturesSection config={config} />
      )}
      <HowItWorks config={config} />
      <TestimonialsSection config={config} />
      {!config.hidePricing && <PricingSection config={config} />}
      <BottomCTA config={config} />
    </>
  );
}







