"use client";

import * as Accordion from "@radix-ui/react-accordion";
import Image from "next/image";
import {
  ArrowRight,
  BriefcaseBusiness,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Compass,
  HeartHandshake,
  Home,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { siteContent, type ServiceKey } from "@/content/site";
import { AnalyticsConsent } from "@/components/analytics-consent";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

const ease = [0.22, 1, 0.36, 1] as const;

const serviceIcons: Record<ServiceKey, typeof HeartHandshake> = {
  daily: HeartHandshake,
  community: Users,
  living: Home,
  respite: Clock3,
  skills: Compass,
  coordination: BriefcaseBusiness,
};

type Attribution = Record<"utm_source" | "utm_medium" | "utm_campaign" | "utm_id" | "utm_content" | "utm_term" | "fbclid" | "fbc" | "fbp", string>;

const emptyAttribution: Attribution = {
  utm_source: "",
  utm_medium: "",
  utm_campaign: "",
  utm_id: "",
  utm_content: "",
  utm_term: "",
  fbclid: "",
  fbc: "",
  fbp: "",
};

function getCookie(name: string) {
  if (typeof document === "undefined") return "";
  const match = document.cookie.split("; ").find((row) => row.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.split("=").slice(1).join("=")) : "";
}

function useAttribution() {
  const [attribution, setAttribution] = useState<Attribution>(emptyAttribution);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const params = new URLSearchParams(window.location.search);
      const latest: Attribution = {
        utm_source: params.get("utm_source") ?? "",
        utm_medium: params.get("utm_medium") ?? "",
        utm_campaign: params.get("utm_campaign") ?? "",
        utm_id: params.get("utm_id") ?? "",
        utm_content: params.get("utm_content") ?? "",
        utm_term: params.get("utm_term") ?? "",
        fbclid: params.get("fbclid") ?? "",
        fbc: getCookie("_fbc"),
        fbp: getCookie("_fbp"),
      };

      const hasCampaignData = Object.values(latest).some(Boolean);
      const stored = window.sessionStorage.getItem("kindpath_attribution");
      if (hasCampaignData) {
        window.sessionStorage.setItem("kindpath_attribution", JSON.stringify(latest));
        setAttribution(latest);
        return;
      }
      if (stored) {
        try {
          setAttribution({ ...emptyAttribution, ...JSON.parse(stored) });
        } catch {
          setAttribution(emptyAttribution);
        }
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  return attribution;
}

function Brand() {
  return (
    <a className="brand" href="#top" aria-label={`${siteContent.brand.name} home`}>
      <span className="brand-symbol" aria-hidden="true"><i /><i /><i /></span>
      <span><b>{siteContent.brand.name}</b><small>{siteContent.brand.descriptor}</small></span>
    </a>
  );
}

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.62, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

function Button({ href, children, variant = "primary" }: { href: string; children: React.ReactNode; variant?: "primary" | "secondary" | "light" | "text" }) {
  return <a className={`button button-${variant}`} href={href}>{children}</a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const nav = [["Services", "#services"], ["How it works", "#how"], ["Why KindPath", "#why"], ["FAQs", "#faqs"]];

  return (
    <>
      <div className="demo-ribbon"><Sparkles size={13} /> Template demo — replace all sample business and registration details before publishing</div>
      <header className="site-header">
        <div className="shell nav-shell">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            {nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <div className="nav-actions">
            <a className="phone-link" href={siteContent.brand.phoneHref}><Phone size={16} /> {siteContent.brand.phoneDisplay}</a>
            <Button href="#enquire">Talk to our team</Button>
          </div>
          <button className="menu-button" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((value) => !value)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
              {nav.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
              <a href={siteContent.brand.phoneHref}><Phone size={16} /> {siteContent.brand.phoneDisplay}</a>
              <Button href="#enquire">Talk to our team</Button>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}

function Hero() {
  const reduced = useReducedMotion();
  const parent = { hidden: {}, show: { transition: { staggerChildren: reduced ? 0 : 0.09, delayChildren: 0.08 } } };
  const item = { hidden: reduced ? { opacity: 1 } : { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.68, ease } } };

  return (
    <section className="hero" id="top">
      <div className="shell hero-layout">
        <motion.div className="hero-copy" variants={parent} initial="show" animate="show">
          <motion.div className="eyebrow" variants={item}><Sparkles size={15} /> {siteContent.hero.eyebrow}</motion.div>
          <motion.h1 variants={item}>{siteContent.hero.title}</motion.h1>
          <motion.p variants={item}>{siteContent.hero.body}</motion.p>
          <motion.div className="hero-actions" variants={item}>
            <Button href="#enquire">{siteContent.hero.primaryCta} <ArrowRight size={17} /></Button>
            <Button href="#referral" variant="secondary">{siteContent.hero.secondaryCta}</Button>
          </motion.div>
          <motion.div className="hero-location" variants={item}><MapPin size={18} /><span><b>Example service area</b>{siteContent.brand.location}</span></motion.div>
        </motion.div>
        <motion.div className="hero-media" initial={false} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.82, delay: 0.18, ease }}>
          <Image src="/images/kindpath-hero.png" alt="A participant leading a shared gardening activity with a support worker in an accessible community space" fill priority sizes="(max-width: 900px) 100vw, 52vw" />
          <div className="hero-badge"><span><HeartHandshake size={19} /></span><p><b>Participant-led by design</b><small>Choice, clarity and genuine connection</small></p></div>
        </motion.div>
      </div>
      <div className="shell trust-strip" aria-label="Example provider trust information">
        <span><ShieldCheck /> Registration status placeholder</span>
        <span><Clock3 /> Example: replies within one business day</span>
        <span><Users /> Participants, families and referrers welcome</span>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section services-section" id="services">
      <div className="shell">
        <Reveal className="section-heading split-heading"><span className="kicker">EXAMPLE SERVICES</span><div><h2>Support for everyday life and the goals ahead.</h2><p>Each card is modular. Keep only the services a real provider is qualified and ready to deliver.</p></div></Reveal>
        <div className="service-grid">
          {siteContent.services.map((service, index) => {
            const Icon = serviceIcons[service.key];
            return (
              <Reveal className="service-card" delay={index * 0.05} key={service.key}>
                <span className="service-icon"><Icon /></span>
                <span className="service-number">0{index + 1}</span>
                <h3>{service.title}</h3>
                <p>{service.body}</p>
                <a href="#enquire" aria-label={`Enquire about ${service.title}`}>Ask about this support <ArrowRight size={15} /></a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="section how-section" id="how">
      <div className="shell">
        <Reveal className="section-heading centered light"><span className="kicker">HOW SUPPORT BEGINS</span><h2>From the first conversation to support that feels right.</h2><p>A clear, three-step pathway helps participants and referrers know exactly what happens next.</p></Reveal>
        <div className="steps-grid">
          {siteContent.steps.map((step, index) => (
            <Reveal className="step-card" delay={index * 0.1} key={step.number}>
              <span>{step.number}</span><h3>{step.title}</h3><p>{step.body}</p>
              {index < siteContent.steps.length - 1 && <ArrowRight className="step-arrow" aria-hidden="true" />}
            </Reveal>
          ))}
        </div>
        <Reveal className="choice-note"><CheckCircle2 /><span><b>You stay in control.</b> Meeting a provider does not commit anyone to beginning services.</span></Reveal>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="section story-section" id="why">
      <div className="shell story-grid">
        <Reveal className="story-media">
          <Image src="/images/kindpath-community.png" alt="Participants and a support worker collaborating on a creative community activity" fill sizes="(max-width: 820px) 100vw, 50vw" />
          <span className="image-label">Fictional template imagery</span>
        </Reveal>
        <Reveal className="story-copy" delay={0.08}>
          <span className="kicker">A HUMAN APPROACH</span>
          <h2>Good support starts with listening.</h2>
          <p className="story-lead">This example brand is built around a simple idea: participants should be heard, understood and involved in every decision about their support.</p>
          <div className="value-list">
            {siteContent.values.map((value) => <span key={value}><Check /> {value}</span>)}
          </div>
          <Button href="#enquire" variant="text">Start a conversation <ArrowRight size={16} /></Button>
        </Reveal>
      </div>
    </section>
  );
}

function Pathways() {
  return (
    <section className="section pathway-section" id="referral">
      <div className="shell">
        <Reveal className="section-heading centered"><span className="kicker">CHOOSE YOUR PATH</span><h2>Looking for support—or referring someone?</h2><p>The page gives both audiences a clear next step without making the participant journey feel secondary.</p></Reveal>
        <div className="pathway-grid">
          <Reveal className="pathway-card participant-card">
            <span className="pathway-icon"><HeartHandshake /></span><small>FOR PARTICIPANTS & FAMILIES</small><h3>I’m looking for support</h3><p>Tell us what you are looking for and how you would prefer us to get in touch.</p><Button href="#enquire" variant="light">Talk to our team <ArrowRight size={16} /></Button>
          </Reveal>
          <Reveal className="pathway-card referrer-card" delay={0.08}>
            <span className="pathway-icon"><BriefcaseBusiness /></span><small>FOR PROFESSIONAL REFERRERS</small><h3>I’m referring someone</h3><p>Share basic referral details. Sensitive documents and health information are deliberately kept out of this first step.</p><Button href="#enquire">Make a referral <ArrowRight size={16} /></Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ProofAndAreas() {
  return (
    <section className="section proof-section">
      <div className="shell proof-grid">
        <Reveal className="demo-quote">
          <span className="demo-label">DEMO TESTIMONIAL — REPLACE BEFORE PUBLISHING</span>
          <blockquote>“The first conversation felt calm and clear. We understood the next step, who would contact us and what information we actually needed to provide.”</blockquote>
          <p><span>AP</span><b>Example family member<small>Fictional template content</small></b></p>
        </Reveal>
        <Reveal className="area-card" delay={0.08}>
          <span className="kicker">EXAMPLE SERVICE AREA</span><h2>Local support, clearly explained.</h2>
          <p>Replace this list with the actual suburbs or regions served. Location clarity is especially important for paid-ad traffic and referrals.</p>
          <div className="suburb-list"><span>Parramatta</span><span>Blacktown</span><span>Penrith</span><span>Liverpool</span><span>Hills District</span><span>Nearby suburbs</span></div>
          <a href="#enquire"><MapPin size={16} /> Check an example postcode</a>
        </Reveal>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="section faq-section" id="faqs">
      <div className="shell faq-grid">
        <Reveal className="faq-intro"><span className="kicker">COMMON QUESTIONS</span><h2>Clear answers build confidence.</h2><p>These examples demonstrate the topics an NDIS provider should address before asking someone to enquire.</p><Button href="#enquire" variant="text">Ask another question <ArrowRight size={16} /></Button></Reveal>
        <Reveal>
          <Accordion.Root className="accordion" type="single" collapsible>
            {siteContent.faqs.map(([question, answer], index) => (
              <Accordion.Item className="accordion-item" value={`item-${index}`} key={question}>
                <Accordion.Header><Accordion.Trigger className="accordion-trigger"><span>{question}</span><ChevronDown /></Accordion.Trigger></Accordion.Header>
                <Accordion.Content className="accordion-content"><div>{answer}</div></Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </Reveal>
      </div>
    </section>
  );
}

function LeadForm() {
  const attribution = useAttribution();
  const [state, setState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [mode, setMode] = useState<"participant" | "referrer">("participant");
  const isBusy = state === "submitting";
  const hiddenFields = useMemo(() => Object.entries(attribution), [attribution]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");
    setMessage("");
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    payload.fbc = getCookie("_fbc") || payload.fbc;
    payload.fbp = getCookie("_fbp") || payload.fbp;

    try {
      const response = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "We could not accept the enquiry.");
      setState("success");
      setMessage(result.demoMode ? "Demo mode is active. Connect Supabase to store future submissions." : "Your example enquiry was accepted.");
      if (!result.ignored) {
        window.gtag?.("event", "generate_lead", { form_id: "kindpath_main_enquiry", lead_type: mode });
        window.fbq?.("track", "Lead", { content_name: "KindPath enquiry", lead_type: mode }, { eventID: result.eventId });
      }
      form.reset();
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Please try again.");
    }
  }

  if (state === "success") {
    return (
      <div className="form-success" role="status">
        <span><CheckCircle2 /></span><small>TEMPLATE RESPONSE</small><h3>Thanks — the example flow worked.</h3><p>{message}</p><button type="button" className="button button-secondary" onClick={() => setState("idle")}>Submit another test</button>
      </div>
    );
  }

  return (
    <form className="lead-form" onSubmit={submit} noValidate>
      <fieldset className="role-switch"><legend>Who are you enquiring for?</legend><div><label><input type="radio" name="leadType" value="participant" checked={mode === "participant"} onChange={() => setMode("participant")} />Participant or family</label><label><input type="radio" name="leadType" value="referrer" checked={mode === "referrer"} onChange={() => setMode("referrer")} />Professional referrer</label></div></fieldset>
      <div className="field-row"><label>Full name<input name="fullName" autoComplete="name" required /></label><label>Email address<input name="email" type="email" autoComplete="email" required /></label></div>
      <div className="field-row"><label>Phone number<input name="phone" type="tel" autoComplete="tel" required /></label><label>Suburb or postcode<input name="suburb" autoComplete="postal-code" required /></label></div>
      <div className="field-row"><label>Support of interest<select name="supportType" defaultValue=""><option value="" disabled>Select an example service</option>{siteContent.services.map((service) => <option key={service.key} value={service.key}>{service.title}</option>)}</select></label><label>Preferred contact<select name="preferredContact" defaultValue="phone"><option value="phone">Phone call</option><option value="email">Email</option><option value="text">Text message</option></select></label></div>
      <label className="full-field">Anything else we should know? <span>Optional — do not include medical or sensitive information.</span><textarea name="message" rows={3} maxLength={600} /></label>
      <label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <label className="consent"><input type="checkbox" name="consent" value="yes" required /><span>I agree that this fictional template may process the information entered for the purpose of demonstrating an enquiry flow. Replace this wording with a reviewed privacy collection notice before publishing.</span></label>
      <input type="hidden" name="formId" value="kindpath_main_enquiry" /><input type="hidden" name="landingPage" value="/" />
      {hiddenFields.map(([name, value]) => <input key={name} type="hidden" name={name} value={value} />)}
      <button className="button button-primary submit-button" type="submit" disabled={isBusy}>{isBusy ? "Sending…" : <>{mode === "referrer" ? "Send example referral" : "Send example enquiry"} <Send size={16} /></>}</button>
      <p className={`form-message ${state === "error" ? "is-error" : ""}`} aria-live="polite">{message}</p>
      <p className="privacy-note"><ShieldCheck size={14} /> Server-side validation · Supabase-ready · No medical details requested</p>
    </form>
  );
}

function Enquiry() {
  return (
    <section className="section enquiry-section" id="enquire">
      <div className="shell enquiry-grid">
        <Reveal className="enquiry-copy"><span className="kicker">START A CONVERSATION</span><h2>A short first step. A clear response.</h2><p>This template keeps the first-contact form intentionally simple. A real provider can then move sensitive intake information into an appropriate secure workflow.</p><div className="contact-list"><a href={siteContent.brand.phoneHref}><Phone /> <span><small>Example phone</small>{siteContent.brand.phoneDisplay}</span></a><a href={`mailto:${siteContent.brand.email}`}><Mail /> <span><small>Example email</small>{siteContent.brand.email}</span></a><span><MapPin /> <span><small>Example location</small>{siteContent.brand.location}</span></span></div></Reveal>
        <Reveal className="form-card" delay={0.1}><div className="form-heading"><span><MessageCircle /></span><div><small>DEMO LEAD FORM</small><h3>How can we help?</h3></div></div><LeadForm /></Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-main">
        <div><Brand /><p>A fictional, reusable landing-page template for Australian disability support providers.</p></div>
        <div className="footer-links"><div><b>Explore</b><a href="#services">Services</a><a href="#how">How it works</a><a href="#why">Why KindPath</a><a href="#faqs">FAQs</a></div><div><b>Important links</b><a href="#">Privacy placeholder</a><a href="#">Accessibility placeholder</a><a href="#">Feedback & complaints</a><a href="#">Incident information</a></div></div>
      </div>
      <div className="shell footer-bottom"><p>© {new Date().getFullYear()} KindPath template. Demonstration only.</p><p>This template is not affiliated with the NDIA or the NDIS. Do not use NDIS logos or registered-provider claims without permission and verification.</p></div>
    </footer>
  );
}

export function LandingPage() {
  return <><a className="skip-link" href="#main-content">Skip to main content</a><Header /><main id="main-content"><Hero /><Services /><HowItWorks /><Story /><Pathways /><ProofAndAreas /><Faq /><Enquiry /></main><Footer /><AnalyticsConsent /></>;
}
