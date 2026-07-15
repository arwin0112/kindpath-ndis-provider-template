"use client";

import * as Accordion from "@radix-ui/react-accordion";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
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
  UserRoundCheck,
  X,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { AnalyticsConsent } from "@/components/analytics-consent";
import { siteContent, type ServiceKey } from "@/content/site";
import { isPortfolioDemo } from "@/lib/portfolio";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

const serviceIcons: Record<ServiceKey, typeof HeartHandshake> = {
  daily: HeartHandshake,
  community: Users,
  living: Home,
  respite: Sparkles,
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
      const stored = window.sessionStorage.getItem("kindpath_attribution");
      if (Object.values(latest).some(Boolean)) {
        window.sessionStorage.setItem("kindpath_attribution", JSON.stringify(latest));
        setAttribution(latest);
      } else if (stored) {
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
    <a className="oh-brand" href="#top" aria-label={`${siteContent.brand.name} home`}>
      <span className="oh-brand-mark" aria-hidden="true"><i /><i /><i /></span>
      <span><b>{siteContent.brand.name}</b><small>{siteContent.brand.descriptor}</small></span>
    </a>
  );
}

function Button({ href, children, tone = "ink" }: { href: string; children: React.ReactNode; tone?: "ink" | "paper" | "outline" }) {
  return <a className={`oh-button oh-button-${tone}`} href={href}>{children}</a>;
}

type RevealDirection = "up" | "left" | "right";

const revealEase = [0.22, 1, 0.36, 1] as const;

function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
  amount = 0.18,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: RevealDirection;
  amount?: number;
}) {
  const reduced = useReducedMotion();
  const offset = direction === "left" ? { x: -30, y: 0 } : direction === "right" ? { x: 30, y: 0 } : { x: 0, y: 26 };

  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount, margin: "0px 0px -8% 0px" }}
      transition={{ duration: reduced ? 0 : 0.72, delay: reduced ? 0 : delay, ease: revealEase }}
    >
      {children}
    </motion.div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => setCompact(latest > 80));

  const links = [["Supports", "#supports"], ["How it starts", "#how"], ["Our approach", "#approach"], ["Questions", "#faqs"]] as const;

  return (
    <header className={`oh-header ${compact ? "is-compact" : ""}`}>
      <div className="oh-nav-wrap">
        <Brand />
        <nav className="oh-desktop-nav" aria-label="Main navigation">
          {links.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
        </nav>
        <div className="oh-nav-actions">
          {isPortfolioDemo ? <a href="#concept-note" className="oh-nav-phone"><Sparkles size={16} /> Portfolio concept</a> : <a href={siteContent.brand.phoneHref} className="oh-nav-phone"><Phone size={16} /> {siteContent.brand.phoneDisplay}</a>}
          <Button href="#enquire" tone={compact ? "paper" : "ink"}>{isPortfolioDemo ? "Try demo form" : "Check availability"} <ArrowUpRight size={16} /></Button>
        </div>
        <button className="oh-menu-button" type="button" aria-expanded={menuOpen} aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen((value) => !value)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav className="oh-mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            {links.map(([label, href]) => <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}<ArrowUpRight size={17} /></a>)}
            {isPortfolioDemo ? <a href="#concept-note"><Sparkles size={17} />Portfolio concept</a> : <a href={siteContent.brand.phoneHref}><Phone size={17} />{siteContent.brand.phoneDisplay}</a>}
            <Button href="#enquire">{isPortfolioDemo ? "Try demo form" : "Check availability"}</Button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function MobileConversionBar() {
  return (
    <aside className="oh-mobile-conversion" aria-label="Quick contact options">
      {isPortfolioDemo ? <a href="#concept-note"><Sparkles />Demo</a> : <a href={siteContent.brand.phoneHref} onClick={() => window.gtag?.("event", "click_to_call", { location: "mobile_sticky_bar" })}><Phone />Call</a>}
      <a href="#enquire">{isPortfolioDemo ? "Try enquiry" : "Check availability"} <ArrowRight /></a>
    </aside>
  );
}

function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const landscapeY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "12%"]);
  const landscapeScale = useTransform(scrollYProgress, [0, 1], [1.02, reduced ? 1.02 : 1.12]);
  const copyY = useTransform(scrollYProgress, [0, 0.72], ["0%", reduced ? "0%" : "-18%"]);
  const foregroundY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-24%"]);
  const cueOpacity = useTransform(scrollY, reduced ? [0, 1] : [40, 110], [1, 0]);

  return (
    <section className="oh-hero" id="top" ref={heroRef}>
      <div className="oh-hero-stage">
        <motion.div className="oh-landscape" style={{ y: landscapeY, scale: landscapeScale }}>
          <Image src="/images/open-horizons-landscape.png" alt="An illustrated Australian landscape with a winding path through gum-covered hills" fill priority sizes="100vw" />
        </motion.div>
        <div className="oh-sky-wash" />
        <motion.div className="oh-hero-copy" style={{ y: copyY }}>
          <span className="oh-overline">{siteContent.hero.eyebrow}</span>
          <h1>Your life is already <em>in motion.</em><br />Support should move with it.</h1>
          <div className="oh-hero-reading">
            <p>{siteContent.hero.body}</p>
            <div className="oh-hero-actions">
              <Button href="#enquire" tone="paper">{isPortfolioDemo ? "Try enquiry demo" : siteContent.hero.primaryCta} <ArrowRight size={17} /></Button>
              <a href="#how" className="oh-text-link">See how support begins <ArrowRight size={16} /></a>
            </div>
            <div className="oh-hero-reassurance" aria-label="Example service details"><span><Clock3 /> Example response: one business day</span><span><MapPin /> Western Sydney example</span></div>
          </div>
        </motion.div>
        <motion.div className="oh-foreground oh-foreground-left" style={{ y: foregroundY }} aria-hidden="true"><i /><i /><i /><i /></motion.div>
        <motion.div className="oh-foreground oh-foreground-right" style={{ y: foregroundY }} aria-hidden="true"><i /><i /><i /></motion.div>
        <motion.div className="oh-scroll-cue" style={{ opacity: cueOpacity }} aria-hidden="true"><span>Follow the path</span><i /></motion.div>
        <div className="oh-template-note" id="concept-note" role="note"><Sparkles size={14} /> Portfolio concept · fictional provider</div>
      </div>
    </section>
  );
}

function WelcomeStrip() {
  return (
    <section className="oh-welcome" aria-label="Example availability and enquiry details">
      <Reveal className="oh-shell oh-welcome-grid" amount={0.35}>
        <p><b>Example status:</b> accepting new enquiries across Western Sydney.</p>
        <div><span><Clock3 /> Reply within one business day</span><span><HeartHandshake /> Participants & families</span><span><BriefcaseBusiness /> Professional referrers</span></div>
      </Reveal>
    </section>
  );
}

const storyCards = [
  {
    number: "01",
    title: "Tell us what matters",
    body: "Share the routines, interests, people and goals that make life feel like yours.",
    image: "/images/kindpath-hero.png",
    className: "story-card-tall",
  },
  {
    number: "02",
    title: "Shape the right support",
    body: "Ask questions, meet the team and decide what feels comfortable before anything begins.",
    image: "/images/open-horizons-everyday.png",
    className: "story-card-short",
  },
  {
    number: "03",
    title: "Keep moving your way",
    body: "Review support together and adapt it as your goals, circumstances or interests change.",
    image: "/images/kindpath-community.png",
    className: "story-card-mid",
  },
];

function HowItStarts() {
  return (
    <section className="oh-section oh-how" id="how">
      <div className="oh-shell">
        <Reveal className="oh-editorial-heading">
          <span className="oh-kicker">HOW SUPPORT BEGINS</span>
          <h2>One clear step.<br /><em>Then the next.</em></h2>
          <p>A first conversation should feel calm and understandable. This example journey keeps participants in control throughout.</p>
        </Reveal>
        <Reveal className="oh-story-grid" delay={0.08} amount={0.1}>
          {storyCards.map((card) => (
            <article className={`oh-story-card ${card.className}`} key={card.number}>
              <Image src={card.image} alt="" fill sizes="(max-width: 760px) 100vw, 33vw" />
              <div className="oh-card-shade" />
              <span>{card.number}</span>
              <div><h3>{card.title}</h3><p>{card.body}</p></div>
            </article>
          ))}
        </Reveal>
        <Reveal delay={0.12}><p className="oh-choice-line"><CheckCircle2 /> You decide whether, when and how support begins.</p></Reveal>
      </div>
    </section>
  );
}

function Supports() {
  return (
    <section className="oh-section oh-supports" id="supports">
      <div className="oh-shell">
        <Reveal className="oh-support-intro">
          <span className="oh-kicker">EXAMPLE SUPPORTS</span>
          <h2>What would make<br /><em>today feel easier?</em></h2>
          <p>Keep only the services a real provider is qualified and ready to deliver. Each row can become its own campaign landing page.</p>
        </Reveal>
        <Reveal className="oh-service-list" delay={0.08} amount={0.08}>
          {siteContent.services.map((service, index) => {
            const Icon = serviceIcons[service.key];
            return (
              <a className="oh-service-row" href="#enquire" key={service.key}>
                <span className="oh-service-code">0{index + 1}</span>
                <span className="oh-service-icon"><Icon /></span>
                <h3>{service.title}</h3>
                <p>{service.body}</p>
                <ArrowUpRight className="oh-service-arrow" />
              </a>
            );
          })}
        </Reveal>
        <Reveal delay={0.1}>
          <div className="oh-section-cta">
            <div><span>NOT SURE WHICH SUPPORT FITS?</span><p>Start with the outcome you want. The first conversation can help clarify the next step.</p></div>
            <Button href="#enquire">Check example availability <ArrowRight size={16} /></Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Approach() {
  return (
    <section className="oh-approach" id="approach">
      <div className="oh-approach-sky" aria-hidden="true"><span /><span /><span /></div>
      <Reveal className="oh-shell oh-approach-heading">
        <span className="oh-kicker">OUR APPROACH</span>
        <h2>Real life does not<br />fit into <em>boxes.</em></h2>
      </Reveal>
      <div className="oh-shell oh-life-layout">
        <Reveal className="oh-life-art" direction="left" amount={0.2}>
          <div className="oh-art-frame"><Image src="/images/open-horizons-everyday.png" alt="Illustrated everyday objects including keys, headphones, gardening gloves and art supplies" fill sizes="(max-width: 800px) 94vw, 56vw" /></div>
          <span className="oh-art-tag tag-one">A place that feels like home</span>
          <span className="oh-art-tag tag-two">More of what you enjoy</span>
          <span className="oh-art-tag tag-three">Confidence for what comes next</span>
        </Reveal>
        <Reveal className="oh-life-copy" direction="right" delay={0.08} amount={0.28}>
          <p className="oh-life-lead">Good support notices the whole picture—not just a service category.</p>
          <p>This fictional provider listens for the small details: the way someone likes to communicate, what a good morning looks like, where they feel connected and what they want more of.</p>
          <div className="oh-values">
            {siteContent.values.map((value) => <span key={value}><Check />{value}</span>)}
          </div>
          <Button href="#enquire" tone="outline">Start with what matters <ArrowRight size={16} /></Button>
        </Reveal>
      </div>
    </section>
  );
}

function TeamTrust() {
  return (
    <section className="oh-section oh-team" id="team">
      <div className="oh-shell oh-team-grid">
        <Reveal className="oh-team-visual" direction="left" amount={0.24}>
          <Image src="/images/kindpath-community.png" alt="Sample lifestyle photography placeholder showing people spending time together" fill sizes="(max-width: 820px) 94vw, 52vw" />
          <div className="oh-team-shade" />
          <span className="oh-proof-placeholder">REPLACE WITH THE PROVIDER&apos;S REAL TEAM PHOTOGRAPHY</span>
          <blockquote>“Show the person who will answer—not another anonymous support icon.”</blockquote>
        </Reveal>
        <Reveal className="oh-team-copy" direction="right" delay={0.08}>
          <span className="oh-kicker">PEOPLE BEFORE PAPERWORK</span>
          <h2>The first reply<br />should feel <em>human.</em></h2>
          <p>A strong provider page introduces the person or team behind the enquiry. Replace this sample with real names, roles, photographs and an achievable response promise.</p>
          <div className="oh-intake-lead">
            <UserRoundCheck />
            <div><small>EXAMPLE CONTACT ROLE</small><strong>Your intake or engagement lead</strong><span>Available to explain capacity, fit and the next step in plain language.</span></div>
          </div>
          <div className="oh-proof-list" aria-label="Proof to add before publishing">
            <span><BadgeCheck /> Verified qualifications and worker-screening details</span>
            <span><ShieldCheck /> Safeguarding, feedback and complaints information</span>
            <span><HeartHandshake /> A clear opportunity to meet before support begins</span>
          </div>
          <Button href="#enquire" tone="outline">Ask about the right fit <ArrowRight size={16} /></Button>
        </Reveal>
      </div>
    </section>
  );
}

function Pathways() {
  const reduced = useReducedMotion();
  const pathReveal = (x: number, delay = 0) => ({
    initial: reduced ? false as const : { opacity: 0, x },
    whileInView: { opacity: 1, x: 0 },
    viewport: { once: true, amount: 0.22 },
    transition: { duration: reduced ? 0 : 0.78, delay: reduced ? 0 : delay, ease: revealEase },
  });

  return (
    <section className="oh-pathways" id="referral">
      <motion.a href="#enquire" className="oh-path oh-path-participant" {...pathReveal(-34)}>
        <span className="oh-path-label"><HeartHandshake /> PARTICIPANTS & FAMILIES</span>
        <h2>I’m looking for<br /><em>the right support.</em></h2>
        <p>Tell us what you want life to look and feel like. We will explain the next step in plain language.</p>
        <span className="oh-path-action">Talk to our team <ArrowRight /></span>
      </motion.a>
      <motion.a href="#enquire" className="oh-path oh-path-referrer" {...pathReveal(34, 0.06)}>
        <span className="oh-path-label"><BriefcaseBusiness /> PROFESSIONAL REFERRERS</span>
        <h2>I’m helping someone<br /><em>find a provider.</em></h2>
        <p>Share the essential referral details without uploading sensitive documents in the first-contact form.</p>
        <span className="oh-path-action">Make a referral <ArrowRight /></span>
      </motion.a>
    </section>
  );
}

function ServiceArea() {
  return (
    <section className="oh-section oh-area" id="service-area">
      <div className="oh-shell oh-area-grid">
        <Reveal className="oh-area-visual" direction="left">
          <div className="oh-area-map">
            <svg viewBox="0 0 620 500" role="img" aria-labelledby="coverage-map-title coverage-map-desc">
              <title id="coverage-map-title">Illustrative Western Sydney service area</title>
              <desc id="coverage-map-desc">A stylised diagram connecting Penrith, Blacktown, the Hills District, Parramatta, Liverpool and nearby suburbs. It is not a geographic map.</desc>
              <path className="oh-map-contour contour-one" d="M34 346C84 214 164 102 306 62s247 31 292 130" />
              <path className="oh-map-contour contour-two" d="M-14 430c92-96 185-137 287-117s174 97 359 19" />
              <path className="oh-map-route" d="M104 277C171 228 220 210 277 203c51-7 63 26 94 42 43 22 89 30 145 72M277 203c29-50 57-78 97-108M371 245c-10 69-15 106-28 159" />
              <g className="oh-map-stop" transform="translate(103 277)"><circle r="10" /><text x="18" y="5">Penrith</text></g>
              <g className="oh-map-stop" transform="translate(277 203)"><circle r="10" /><text x="18" y="5">Blacktown</text></g>
              <g className="oh-map-stop" transform="translate(374 95)"><circle r="10" /><text x="18" y="5">Hills District</text></g>
              <g className="oh-map-stop is-home" transform="translate(371 245)"><circle r="15" /><text x="24" y="5">Parramatta</text></g>
              <g className="oh-map-stop" transform="translate(343 404)"><circle r="10" /><text x="18" y="5">Liverpool</text></g>
              <g className="oh-map-stop" transform="translate(516 317)"><circle r="10" /><text x="-112" y="28">Nearby suburbs</text></g>
            </svg>
            <span>ILLUSTRATIVE COVERAGE DIAGRAM · REPLACE WITH VERIFIED LOCATIONS</span>
          </div>
        </Reveal>
        <Reveal className="oh-area-copy" direction="right" delay={0.08}>
          <span className="oh-kicker">EXAMPLE SERVICE AREA</span>
          <h2>Close enough to<br /><em>know the neighbourhood.</em></h2>
          <p>Location clarity matters for participants, families, referrers and paid-ad traffic. Replace this example with the provider’s real coverage and current travel limits.</p>
          <div className="oh-place-list"><span>Parramatta</span><span>Blacktown</span><span>Penrith</span><span>Liverpool</span><span>Hills District</span><span>Nearby suburbs</span></div>
          <a href="#enquire">Check an example postcode <ArrowRight size={16} /></a>
        </Reveal>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="oh-section oh-faq" id="faqs">
      <div className="oh-shell oh-faq-grid">
        <Reveal className="oh-faq-intro" direction="left"><span className="oh-kicker">QUESTIONS, ANSWERED</span><h2>Clarity before<br /><em>commitment.</em></h2><p>Answer the questions people ask before they are ready to call: availability, location, funding, fit and what happens next.</p></Reveal>
        <Reveal direction="right" delay={0.08}>
          <Accordion.Root className="oh-accordion" type="single" collapsible>
            {siteContent.faqs.map(([question, answer], index) => (
              <Accordion.Item className="oh-accordion-item" value={`item-${index}`} key={question}>
                <Accordion.Header><Accordion.Trigger className="oh-accordion-trigger"><span>{question}</span><ChevronDown /></Accordion.Trigger></Accordion.Header>
                <Accordion.Content className="oh-accordion-content"><div>{answer}</div></Accordion.Content>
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
  const [preferredContact, setPreferredContact] = useState<"phone" | "email" | "text">("phone");
  const formStarted = useRef(false);
  const hiddenFields = useMemo(() => Object.entries(attribution), [attribution]);

  function trackFormStart() {
    if (formStarted.current) return;
    formStarted.current = true;
    window.gtag?.("event", "form_start", { form_id: "kindpath_main_enquiry" });
  }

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
      setMessage(result.portfolioDemo ? "Portfolio demo complete. No details were stored or forwarded." : result.demoMode ? "Demo mode is active. Connect Supabase to store future submissions." : "Your example enquiry was accepted.");
      if (!result.ignored && !result.demoMode) {
        window.gtag?.("event", "generate_lead", { form_id: "kindpath_main_enquiry", lead_type: mode });
        window.fbq?.("track", "Lead", { content_name: "KindPath enquiry", lead_type: mode }, { eventID: result.eventId });
      }
      form.reset();
      setPreferredContact("phone");
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Please try again.");
    }
  }

  if (state === "success") {
    return <div className="oh-form-success" role="status"><CheckCircle2 /><span>EXAMPLE FLOW COMPLETE</span><h3>Thanks—the path is clear from here.</h3><p>{message}</p><button type="button" className="oh-button oh-button-outline" onClick={() => setState("idle")}>Submit another test</button></div>;
  }

  return (
    <form className="oh-lead-form" onSubmit={submit} onFocusCapture={trackFormStart} autoComplete={isPortfolioDemo ? "off" : "on"} noValidate>
      <fieldset className="oh-role-switch"><legend>Who are you enquiring for?</legend><div><label><input type="radio" name="leadType" value="participant" checked={mode === "participant"} onChange={() => setMode("participant")} />Participant or family</label><label><input type="radio" name="leadType" value="referrer" checked={mode === "referrer"} onChange={() => setMode("referrer")} />Professional referrer</label></div></fieldset>
      <div className="oh-field-row"><label>Full name<input name="fullName" autoComplete="name" required /></label><label>Preferred contact<select name="preferredContact" value={preferredContact} onChange={(event) => setPreferredContact(event.target.value as "phone" | "email" | "text")}><option value="phone">Phone call</option><option value="email">Email</option><option value="text">Text message</option></select></label></div>
      <div className="oh-field-row">
        {preferredContact === "email" ? <label>Email address<input name="email" type="email" autoComplete="email" required /></label> : <label>{preferredContact === "text" ? "Mobile number" : "Phone number"}<input name="phone" type="tel" autoComplete="tel" required /></label>}
        <label>Suburb or postcode<input name="suburb" autoComplete="postal-code" required /></label>
      </div>
      <label>Support of interest<select name="supportType" defaultValue=""><option value="" disabled>Select an example support</option>{siteContent.services.map((service) => <option value={service.key} key={service.key}>{service.title}</option>)}</select></label>
      <details className="oh-form-more"><summary>Add a note <span>Optional</span></summary><label>Anything else we should know? <span>Do not include medical or sensitive information.</span><textarea name="message" rows={3} maxLength={600} /></label></details>
      <label className="oh-honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <label className="oh-consent"><input type="checkbox" name="consent" value="yes" required /><span>{isPortfolioDemo ? "I understand this is a portfolio demonstration. The details entered will be validated but not stored or sent." : "I agree to this enquiry flow processing the details entered. Replace this with the provider's reviewed privacy collection notice before publishing."}</span></label>
      <input type="hidden" name="formId" value="kindpath_main_enquiry" /><input type="hidden" name="landingPage" value="/" />
      {hiddenFields.map(([name, value]) => <input type="hidden" name={name} value={value} key={name} />)}
      <button className="oh-submit" type="submit" disabled={state === "submitting"}>{state === "submitting" ? "Sending..." : <>{isPortfolioDemo ? "Run demo enquiry" : mode === "referrer" ? "Send referral" : "Check availability"}<Send size={16} /></>}</button>
      <p className={`oh-form-message ${state === "error" ? "is-error" : ""}`} aria-live="polite">{message}</p>
      <p className="oh-privacy-note"><ShieldCheck size={14} /> {isPortfolioDemo ? "Portfolio demo · Nothing stored or sent · Do not enter real personal details" : "Server validation · Supabase-ready · No medical details requested"}</p>
    </form>
  );
}

function Enquiry() {
  return (
    <section className="oh-enquiry" id="enquire">
      <Reveal className="oh-enquiry-top" amount={0.5}><span>ARRIVE HERE</span><i /></Reveal>
      <div className="oh-shell oh-enquiry-grid">
        <Reveal className="oh-enquiry-copy" direction="left">
          <span className="oh-kicker">START A CONVERSATION</span>
          <h2>A short first step.<br /><em>A human response.</em></h2>
          <p>Share only the essentials needed for a first response. Sensitive intake information belongs in a separate, appropriate workflow.</p>
          <div className="oh-response-path" aria-label="Example response process"><span><b>01</b>Choose how to be contacted</span><span><b>02</b>Confirm location and support</span><span><b>03</b>Receive a human response</span></div>
          <div className="oh-contact-list">{isPortfolioDemo ? <><span><Phone /><span><small>Fictional phone</small>{siteContent.brand.phoneDisplay}</span></span><span><Mail /><span><small>Fictional email</small>{siteContent.brand.email}</span></span></> : <><a href={siteContent.brand.phoneHref} onClick={() => window.gtag?.("event", "click_to_call", { location: "enquiry_section" })}><Phone /><span><small>Phone</small>{siteContent.brand.phoneDisplay}</span></a><a href={`mailto:${siteContent.brand.email}`}><Mail /><span><small>Email</small>{siteContent.brand.email}</span></a></>}<span><MapPin /><span><small>Example area</small>{siteContent.brand.location}</span></span></div>
        </Reveal>
        <Reveal className="oh-form-card" direction="right" delay={0.08}><div className="oh-form-heading"><MessageCircle /><div><small>{isPortfolioDemo ? "PORTFOLIO DEMO FORM · NOTHING IS STORED OR SENT" : "ENQUIRY FORM · RESPONSE WITHIN ONE BUSINESS DAY"}</small><h3>{isPortfolioDemo ? "Try the enquiry experience" : "Check support availability"}</h3></div></div><LeadForm /></Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="oh-footer">
      <div className="oh-shell oh-footer-main"><div><Brand /><p>{isPortfolioDemo ? "An independent portfolio concept for an Australian disability support provider. KindPath is a fictional organisation." : "Participant-first community support information for Western Sydney."}</p></div><div className="oh-footer-links"><div><b>Explore</b><a href="#supports">Supports</a><a href="#how">How it starts</a><a href="#approach">Our approach</a><a href="#faqs">Questions</a></div><div><b>{isPortfolioDemo ? "Concept notes" : "Information"}</b><a href="#concept-note">{isPortfolioDemo ? "Fictional provider" : "Privacy"}</a><a href="#top">Accessibility placeholder</a><a href="#top">Feedback & complaints</a><a href="#top">Incident information</a></div></div></div>
      <div className="oh-shell oh-footer-bottom"><p>© {new Date().getFullYear()} KindPath. {isPortfolioDemo ? "Independent portfolio demonstration." : "All rights reserved."}</p><p>Not affiliated with the NDIA or the NDIS. No registration, accreditation or provider-status claim is made in this concept.</p></div>
    </footer>
  );
}

export function OpenHorizonsPage() {
  return <><a className="oh-skip-link" href="#main-content">Skip to main content</a><Header /><MobileConversionBar /><main id="main-content"><Hero /><WelcomeStrip /><HowItStarts /><Supports /><Approach /><TeamTrust /><Pathways /><ServiceArea /><Faq /><Enquiry /></main><Footer /><AnalyticsConsent /></>;
}
