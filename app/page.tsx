import { useState } from "react";
import { Menu, X, ArrowRight, UserRound, Wrench, Target, Sprout } from "lucide-react";

const C = {
  primary:      "#2C1F3E",
  secondary:    "#5C3D6E",
  accent:       "#C47A4A",
  accentDark:   "#A5623A",
  lavender:     "#B89FD4",
  lavenderTint: "#F0EAF6",
  ivory:        "#F4EEE2",
  ivoryDark:    "#E0D8C8",
  white:        "#FFFFFF",
};

if (typeof document !== "undefined") {
  const l = document.createElement("link");
  l.href = "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap";
  l.rel = "stylesheet";
  document.head.appendChild(l);
}

const base = { fontFamily: "'Manrope', sans-serif" };
const NAV_LINKS = ["Over Vimeno Thuis", "Ambulante begeleiding", "Voor wie?", "Werkwijze", "Gemeenten & verwijzers", "FAQ"];

const GROUPS = [
  "Jongvolwassenen die uitstromen uit de jeugdzorg",
  "Volwassenen met complexe ondersteuningsvragen",
  "Mensen bij wie eerdere begeleiding onvoldoende heeft geholpen",
  "Volwassenen met een forensische achtergrond",
];

const TRUST = [
  { Icon: UserRound, title: "Persoonlijk",  text: "Iedere begeleiding begint met het leren kennen van de mens achter de hulpvraag.",  bg: "#C47A4A", iconBg: "rgba(255,255,255,.2)",  iconColor: "#FFFFFF", titleColor: "#FFFFFF", textColor: "rgba(255,255,255,.88)", border: "none" },
  { Icon: Wrench,    title: "Praktisch",    text: "Wij begeleiden in de leefomgeving van de cliënt, waar verandering echt plaatsvindt.", bg: "#2C1F3E", iconBg: "rgba(255,255,255,.12)", iconColor: "#B89FD4", titleColor: "#FFFFFF", textColor: "rgba(255,255,255,.78)", border: "none" },
  { Icon: Target,    title: "Doelgericht",  text: "Samen werken we aan haalbare doelen die bijdragen aan meer zelfstandigheid.",        bg: "#5C3D6E", iconBg: "rgba(255,255,255,.12)", iconColor: "#B89FD4", titleColor: "#FFFFFF", textColor: "rgba(255,255,255,.78)", border: "none" },
  { Icon: Sprout,    title: "Duurzaam",     text: "Onze begeleiding is gericht op blijvende ontwikkeling en het vergroten van eigen regie.", bg: "#F0EAF6", iconBg: "#5C3D6E",             iconColor: "#B89FD4", titleColor: "#2C1F3E", textColor: "#5C3D6E",              border: "1.5px solid #B89FD4" },
];

const HERKENNING = [
  { icon: "ti-home",        title: "Ik ben 18+ en maak de stap naar zelfstandigheid",   text: "Ondersteuning bij wonen, financiën, administratie, werk en het opbouwen van een stabiele toekomst.",           dark: false },
  { icon: "ti-ripple",      title: "Ik ben vastgelopen in het dagelijks leven",          text: "Samen werken we aan structuur, overzicht, praktische vaardigheden en meer regie over je leven.",               dark: false },
  { icon: "ti-refresh",     title: "Eerdere hulp heeft mij onvoldoende geholpen",        text: "Wij kijken verder dan de hulpvraag en sluiten aan bij jouw persoonlijke situatie en mogelijkheden.",           dark: false },
  { icon: "ti-building",    title: "Ik ben verwijzer of gemeente",                       text: "Ontdek hoe wij samenwerken aan duurzame begeleiding en maatschappelijke participatie.",                         dark: true  },
];

export default function VimenoHomepage() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div style={{ ...base, color: C.primary, background: C.ivory }}>

      {/* ── HEADER ── */}
      <header style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(244,238,226,.97)", backdropFilter: "blur(8px)", borderBottom: `1px solid ${C.ivoryDark}` }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 66 }}>
          <a href="#" style={{ ...base, fontWeight: 800, fontSize: "1.2rem", color: C.primary, textDecoration: "none", letterSpacing: "-.02em" }}>
            Vimeno<span style={{ color: C.accent }}>Thuis</span>
          </a>
          <nav className="desk-nav">
            <style>{`.desk-nav{display:none}@media(min-width:960px){.desk-nav{display:flex !important;align-items:center;gap:24px}}`}</style>
            {NAV_LINKS.map(link => (
              <a key={link} href="#" style={{ ...base, fontSize: ".82rem", fontWeight: 600, color: C.primary, textDecoration: "none", opacity: .7 }}
                onMouseOver={e => e.currentTarget.style.opacity = 1}
                onMouseOut={e => e.currentTarget.style.opacity = ".7"}
              >{link}</a>
            ))}
          </nav>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <a href="#" className="hdr-cta"
              style={{ ...base, background: C.accent, color: C.white, borderRadius: 999, padding: "10px 18px", fontWeight: 700, fontSize: ".82rem", textDecoration: "none" }}
              onMouseOver={e => e.currentTarget.style.background = C.accentDark}
              onMouseOut={e => e.currentTarget.style.background = C.accent}
            >
              <style>{`.hdr-cta{display:none}@media(min-width:960px){.hdr-cta{display:inline-flex !important}}`}</style>
              Plan een kennismaking
            </a>
            <button onClick={() => setMobileOpen(v => !v)} aria-label="Menu" className="mob-btn"
              style={{ background: "none", border: `2px solid ${C.primary}`, borderRadius: 9, width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: C.primary }}>
              <style>{`.mob-btn{display:flex}@media(min-width:960px){.mob-btn{display:none !important}}`}</style>
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        <div style={{ overflow: "hidden", maxHeight: mobileOpen ? 400 : 0, transition: "max-height .3s ease", background: C.ivory }}>
          <nav style={{ padding: "8px 24px 20px", display: "flex", flexDirection: "column" }}>
            {NAV_LINKS.map(link => (
              <a key={link} href="#" style={{ ...base, padding: "11px 0", fontSize: ".9rem", fontWeight: 600, color: C.primary, textDecoration: "none", borderBottom: `1px solid ${C.ivoryDark}` }}>{link}</a>
            ))}
            <a href="#" style={{ ...base, marginTop: 14, background: C.accent, color: C.white, borderRadius: 999, padding: "13px 20px", fontWeight: 700, textAlign: "center", textDecoration: "none" }}>Plan een kennismaking</a>
          </nav>
        </div>
      </header>

      {/* ── HERO ── */}
      <section style={{ background: C.primary, position: "relative", overflow: "hidden" }}>
        <div aria-hidden="true" style={{ position: "absolute", right: -60, top: -60, width: 340, height: 340, borderRadius: "50%", background: "rgba(92,61,110,.45)" }} />
        <div aria-hidden="true" style={{ position: "absolute", left: -80, bottom: -80, width: 260, height: 260, borderRadius: "50%", background: "rgba(196,122,74,.15)" }} />
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "72px 24px 80px", position: "relative" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 48, alignItems: "center" }} className="hero-grid">
            <style>{`@media(min-width:860px){.hero-grid{grid-template-columns:1fr 1fr}}`}</style>
            <div>
              <p style={{ ...base, display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: ".72rem", letterSpacing: ".12em", textTransform: "uppercase", color: C.lavender, marginBottom: 20 }}>
                <span style={{ width: 18, height: 2, background: C.accent, display: "inline-block" }} />
                Ambulante begeleiding · 18+
              </p>
              <h1 style={{ ...base, fontWeight: 800, fontSize: "clamp(2.2rem,4.5vw,3.4rem)", lineHeight: 1.1, color: C.white, marginBottom: 20 }}>
                Samen bouwen aan zelfstandigheid.
              </h1>
              <p style={{ fontSize: "1.05rem", color: "rgba(255,255,255,.75)", lineHeight: 1.7, marginBottom: 16, maxWidth: "48ch" }}>
                Soms lukt het even niet om alles alleen te dragen. Misschien stapelen problemen zich op, loopt structuur vast of voelt de weg vooruit onduidelijk. Bij Vimeno Thuis staan we naast volwassenen (18+) die opnieuw grip willen krijgen op hun leven.
              </p>
              <p style={{ fontSize: ".95rem", color: "rgba(255,255,255,.65)", lineHeight: 1.7, marginBottom: 28, maxWidth: "52ch" }}>
                Wij geloven dat ieder mens zich kan ontwikkelen — als begeleiding maar écht aansluit bij wie je bent. Daarom werken we persoonlijk, praktisch en cultuursensitief: in jouw eigen omgeving, op jouw tempo, met jouw doelen als uitgangspunt.
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 36 }}>
                <a href="#" style={{ ...base, display: "inline-flex", alignItems: "center", gap: 8, background: C.accent, color: C.white, borderRadius: 999, padding: "14px 24px", fontWeight: 700, fontSize: ".9rem", textDecoration: "none", transition: "all .2s" }}
                  onMouseOver={e => { e.currentTarget.style.background = C.accentDark; e.currentTarget.style.transform = "translateY(-2px)"; }}
                  onMouseOut={e => { e.currentTarget.style.background = C.accent; e.currentTarget.style.transform = ""; }}>
                  Plan een vrijblijvend kennismakingsgesprek <ArrowRight size={15} />
                </a>
                <a href="#" style={{ ...base, display: "inline-flex", alignItems: "center", gap: 8, background: "transparent", color: C.white, borderRadius: 999, padding: "14px 24px", fontWeight: 700, fontSize: ".9rem", textDecoration: "none", border: "1.5px solid rgba(255,255,255,.35)", transition: "background .2s" }}
                  onMouseOver={e => e.currentTarget.style.background = "rgba(255,255,255,.1)"}
                  onMouseOut={e => e.currentTarget.style.background = "transparent"}>
                  Meld een cliënt aan
                </a>
              </div>
              <div style={{ borderTop: "1px solid rgba(255,255,255,.12)", paddingTop: 24 }}>
                <p style={{ ...base, fontSize: ".72rem", fontWeight: 700, color: C.lavender, letterSpacing: ".06em", textTransform: "uppercase", marginBottom: 12 }}>Wij begeleiden onder andere</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {GROUPS.map(g => (
                    <div key={g} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                      <span style={{ width: 6, height: 6, borderRadius: "50%", background: C.accent, flexShrink: 0, marginTop: 7 }} />
                      <span style={{ fontSize: ".9rem", color: "rgba(255,255,255,.7)", lineHeight: 1.5 }}>{g}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Rechter kolom — kernbelofte + methode preview */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.1)", borderRadius: 20, padding: "32px 28px", maxWidth: 380, width: "100%" }}>
                <div style={{ marginBottom: 20 }}>
                  <p style={{ ...base, fontSize: ".72rem", fontWeight: 700, color: C.lavender, textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 10 }}>Kernbelofte</p>
                  <p style={{ fontSize: "1.05rem", color: C.white, lineHeight: 1.65, fontStyle: "italic" }}>
                    "Bij Vimeno Thuis is begeleiding pas écht succesvol wanneer een cliënt ons niet meer nodig heeft."
                  </p>
                </div>
                <div style={{ borderTop: "1px solid rgba(255,255,255,.12)", paddingTop: 20 }}>
                  <p style={{ ...base, fontSize: ".72rem", fontWeight: 700, color: C.lavender, textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 12 }}>Vimeno Methode®</p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {["Begrijpen", "Stabiliseren", "Versterken", "Verbinden", "Verankeren"].map((stap, i) => (
                      <div key={stap} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 24, height: 24, borderRadius: "50%", background: i < 2 ? C.secondary : C.accent, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                          <span style={{ fontSize: ".65rem", fontWeight: 700, color: C.white }}>{`0${i + 1}`}</span>
                        </div>
                        <span style={{ fontSize: ".88rem", color: "rgba(255,255,255,.8)", fontWeight: 500 }}>{stap}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── VERTROUWENSBLOK ── */}
      <section style={{ background: C.ivory, padding: "56px 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))", gap: 20 }}>
            {TRUST.map(({ Icon, title, text, bg, iconBg, iconColor, titleColor, textColor, border }) => (
              <div key={title}
                style={{ background: bg, borderRadius: 20, padding: "32px 28px", display: "flex", flexDirection: "column", gap: 14, transition: "transform .2s", border: border || "none", cursor: "default" }}
                onMouseOver={e => e.currentTarget.style.transform = "translateY(-4px)"}
                onMouseOut={e => e.currentTarget.style.transform = ""}
              >
                <div style={{ width: 44, height: 44, borderRadius: 12, background: iconBg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon size={22} color={iconColor} strokeWidth={1.8} />
                </div>
                <h3 style={{ ...base, fontWeight: 800, fontSize: "1.1rem", color: titleColor, margin: 0 }}>{title}</h3>
                <p style={{ fontSize: ".92rem", color: textColor, lineHeight: 1.7, margin: 0 }}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HERKENNINGSSECTIE ── */}
      <section style={{ background: C.white, padding: "80px 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ maxWidth: 640, marginBottom: 52 }}>
            <p style={{ ...base, display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: ".72rem", letterSpacing: ".12em", textTransform: "uppercase", color: C.accent, marginBottom: 16 }}>
              <span style={{ width: 18, height: 2, background: C.accent, display: "inline-block" }} />
              Voor wie is Vimeno Thuis?
            </p>
            <h2 style={{ ...base, fontWeight: 800, fontSize: "clamp(1.7rem,3vw,2.4rem)", lineHeight: 1.2, color: C.primary, marginBottom: 18 }}>
              Herken jij jezelf of iemand in jouw omgeving?
            </h2>
            <p style={{ fontSize: "1rem", color: C.secondary, lineHeight: 1.75, marginBottom: 12 }}>
              Soms lukt het niet meer om alles alleen te regelen. Misschien ervaar je moeite met structuur, financiën, sociale contacten of contact met instanties. Misschien heb je al eerder begeleiding gehad, maar heeft die onvoldoende geholpen.
            </p>
            <p style={{ ...base, fontSize: "1rem", fontWeight: 700, color: C.primary, marginBottom: 18 }}>Je hoeft het niet alleen te doen.</p>
            <p style={{ fontSize: "1rem", color: C.secondary, lineHeight: 1.75, marginBottom: 10 }}>
              Bij Vimeno Thuis begeleiden we volwassenen die op één of meerdere leefgebieden zijn vastgelopen en ondersteuning nodig hebben om weer grip te krijgen op hun leven. We kijken niet alleen naar de problemen die spelen, maar vooral naar de mogelijkheden om stap voor stap vooruit te komen.
            </p>
            <p style={{ ...base, fontSize: "1rem", fontWeight: 700, color: C.primary, marginBottom: 24 }}>
              Samen bouwen we aan meer zelfstandigheid, vertrouwen en perspectief.
            </p>
            <a href="#" style={{ ...base, display: "inline-flex", alignItems: "center", gap: 8, background: C.accent, color: C.white, borderRadius: 999, padding: "13px 24px", fontWeight: 700, fontSize: ".9rem", textDecoration: "none", transition: "all .2s" }}
              onMouseOver={e => { e.currentTarget.style.background = C.accentDark; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseOut={e => { e.currentTarget.style.background = C.accent; e.currentTarget.style.transform = ""; }}>
              Plan een vrijblijvend kennismakingsgesprek <ArrowRight size={15} />
            </a>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 20, marginBottom: 48 }}>
            {HERKENNING.map((k, i) => (
              <div key={k.title}
                style={{ background: k.dark ? C.primary : C.white, border: `1.5px solid ${k.dark ? C.secondary : C.ivoryDark}`, borderRadius: 16, padding: "28px 24px", display: "flex", flexDirection: "column", gap: 12, transition: "all .25s", cursor: "pointer" }}
                onMouseOver={e => { e.currentTarget.style.borderColor = k.dark ? C.accent : C.secondary; e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(44,31,62,.12)"; }}
                onMouseOut={e => { e.currentTarget.style.borderColor = k.dark ? C.secondary : C.ivoryDark; e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "none"; }}
              >
                <div style={{ width: 40, height: 40, borderRadius: 10, background: k.dark ? "rgba(255,255,255,.1)" : C.lavenderTint, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <i className={`ti ${k.icon}`} style={{ fontSize: 20, color: k.dark ? C.lavender : C.secondary }} aria-hidden="true" />
                </div>
                <h3 style={{ ...base, fontWeight: 700, fontSize: "1rem", color: k.dark ? C.white : C.primary, margin: 0, lineHeight: 1.4 }}>{k.title}</h3>
                <p style={{ fontSize: ".9rem", color: k.dark ? "rgba(255,255,255,.72)" : C.secondary, lineHeight: 1.65, margin: 0 }}>{k.text}</p>
                {k.dark && <span style={{ ...base, fontSize: ".82rem", fontWeight: 700, color: C.accent }}>Meer informatie →</span>}
              </div>
            ))}
          </div>
          <div style={{ background: C.ivory, borderRadius: 20, padding: "44px 40px" }}>
            <p style={{ ...base, display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: ".72rem", letterSpacing: ".12em", textTransform: "uppercase", color: C.accent, marginBottom: 16 }}>
              <span style={{ width: 18, height: 2, background: C.accent, display: "inline-block" }} />
              Waarom kiezen voor Vimeno Thuis?
            </p>
            <p style={{ fontSize: "1rem", color: C.secondary, lineHeight: 1.8, marginBottom: 14 }}>
              Iedereen loopt weleens vast. Soms door ingrijpende gebeurtenissen, soms doordat verschillende uitdagingen zich opstapelen. Wanneer problemen zich voordoen op meerdere leefgebieden, kan het lastig zijn om zelfstandig weer overzicht en richting te vinden.
            </p>
            <p style={{ fontSize: "1rem", color: C.secondary, lineHeight: 1.8, marginBottom: 14 }}>
              Bij Vimeno Thuis geloven wij dat ieder mens zich kan ontwikkelen wanneer begeleiding aansluit bij zijn of haar leefwereld, mogelijkheden en persoonlijke doelen. Wij kijken daarom niet alleen naar de hulpvraag van vandaag, maar naar de toekomst die iemand wil opbouwen.
            </p>
            <p style={{ fontSize: "1rem", color: C.secondary, lineHeight: 1.8, marginBottom: 14 }}>
              Onze begeleiding is persoonlijk, praktisch en doelgericht. We ondersteunen cliënten in hun eigen leefomgeving en werken samen aan duurzame oplossingen die ook na afloop van de begeleiding blijven bestaan.
            </p>
            <p style={{ ...base, fontSize: "1rem", fontWeight: 700, color: C.primary, marginBottom: 24 }}>
              Ons doel is niet om mensen afhankelijk te maken van zorg, maar om hen stap voor stap sterker te maken, zodat zij met vertrouwen zelfstandig verder kunnen.
            </p>
            <a href="#" style={{ ...base, display: "inline-flex", alignItems: "center", gap: 8, background: C.accent, color: C.white, borderRadius: 999, padding: "13px 24px", fontWeight: 700, fontSize: ".9rem", textDecoration: "none", transition: "all .2s" }}
              onMouseOver={e => { e.currentTarget.style.background = C.accentDark; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseOut={e => { e.currentTarget.style.background = C.accent; e.currentTarget.style.transform = ""; }}>
              Meld een cliënt aan <ArrowRight size={15} />
            </a>
          </div>

          {/* Wat maakt Vimeno Thuis anders */}
          <div style={{ marginTop: 56 }}>
            <h3 style={{ ...base, fontWeight: 800, fontSize: "clamp(1.4rem,2.4vw,1.8rem)", color: C.primary, marginBottom: 32 }}>
              Wat maakt Vimeno Thuis anders?
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 20 }}>
              {[
                { title: "Wij begeleiden de mens, niet alleen de hulpvraag", text: "Achter iedere hulpvraag zit een persoonlijk verhaal. Daarom nemen wij de tijd om iemand echt te leren kennen. We kijken niet alleen naar wat moeilijk gaat, maar ook naar talenten, mogelijkheden en ambities." },
                { title: "Wij werken aan duurzame zelfstandigheid", text: "Onze begeleiding is altijd gericht op ontwikkeling. Samen oefenen we vaardigheden die bijdragen aan meer eigen regie, zodat cliënten steeds zelfstandiger kunnen functioneren." },
                { title: "Wij begeleiden in de praktijk", text: "Ontwikkeling gebeurt niet alleen tijdens een gesprek. Daarom begeleiden wij cliënten juist op de plekken waar het dagelijks leven zich afspeelt: thuis, bij instanties, op school, op het werk of in de wijk." },
                { title: "Wij geloven in samenwerken", text: "Goede begeleiding ontstaat door samenwerking. Waar passend werken wij samen met familie, gemeenten, verwijzers en andere betrokken professionals. Zo zorgen we voor een aanpak die aansluit en duurzaam is." },
                { title: "Wij bieden begeleiding die past bij de cliënt", text: "Geen standaardtrajecten, maar begeleiding die aansluit bij de persoonlijke situatie, het tempo en de doelen van de cliënt. Iedere stap vooruit telt." },
              ].map((item, i) => (
                <div key={i}
                  style={{ background: C.white, borderRadius: 16, padding: "28px 26px", border: `1.5px solid ${C.ivoryDark}`, display: "flex", flexDirection: "column", gap: 12, transition: "all .25s", cursor: "default" }}
                  onMouseOver={e => { e.currentTarget.style.borderColor = C.accent; e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 12px 28px rgba(44,31,62,.1)"; }}
                  onMouseOut={e => { e.currentTarget.style.borderColor = C.ivoryDark; e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "none"; }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: C.accent, flexShrink: 0 }} />
                    <h4 style={{ ...base, fontWeight: 700, fontSize: "1rem", color: C.primary, margin: 0 }}>{item.title}</h4>
                  </div>
                  <p style={{ fontSize: ".92rem", color: C.secondary, lineHeight: 1.75, margin: 0 }}>{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Kernbelofte */}
          <div style={{ marginTop: 56, background: C.primary, borderRadius: 20, padding: "44px 40px" }}>
            <p style={{ ...base, fontSize: ".72rem", fontWeight: 700, color: C.lavender, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 16 }}>Onze kernbelofte</p>
            <p style={{ ...base, fontWeight: 800, fontSize: "clamp(1.2rem,2.2vw,1.6rem)", color: C.white, lineHeight: 1.45, marginBottom: 16, fontStyle: "italic" }}>
              "Bij Vimeno Thuis is begeleiding pas écht succesvol wanneer een cliënt ons niet meer nodig heeft."
            </p>
            <p style={{ fontSize: ".95rem", color: "rgba(255,255,255,.72)", lineHeight: 1.75 }}>
              Wij geloven dat goede begeleiding mensen sterker maakt, zodat zij uiteindelijk weer zelfstandig keuzes kunnen maken en actief kunnen deelnemen aan de samenleving.
            </p>
          </div>

          {/* Vier redenen */}
          <div style={{ marginTop: 56 }}>
            <h3 style={{ ...base, fontWeight: 800, fontSize: "clamp(1.3rem,2.2vw,1.7rem)", color: C.primary, marginBottom: 28 }}>
              Vier redenen om voor Vimeno Thuis te kiezen
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 16 }}>
              {[
                { title: "Persoonlijke aandacht", text: "We investeren in een vertrouwensrelatie en kijken naar de mens achter de hulpvraag." },
                { title: "Praktische begeleiding", text: "We ondersteunen cliënten in hun eigen leefomgeving, waar verandering daadwerkelijk plaatsvindt." },
                { title: "Methodisch werken", text: "Met de Vimeno Methode® begeleiden we cliënten stap voor stap naar meer zelfstandigheid." },
                { title: "Duurzame resultaten", text: "We richten ons op blijvende ontwikkeling, zodat cliënten ook na afloop van de begeleiding verder kunnen." },
              ].map((item, i) => (
                <div key={i} style={{ background: C.lavenderTint, borderRadius: 16, padding: "24px 22px", display: "flex", flexDirection: "column", gap: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: "50%", background: C.accent, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ ...base, fontSize: ".7rem", fontWeight: 800, color: C.white }}>{`0${i + 1}`}</span>
                  </div>
                  <h4 style={{ ...base, fontWeight: 700, fontSize: ".98rem", color: C.primary, margin: 0 }}>{item.title}</h4>
                  <p style={{ fontSize: ".9rem", color: C.secondary, lineHeight: 1.7, margin: 0 }}>{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA sectie 4 */}
          <div style={{ marginTop: 52, background: C.ivory, borderRadius: 20, padding: "40px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
            <div style={{ maxWidth: 560 }}>
              <p style={{ ...base, fontWeight: 800, fontSize: "1.1rem", color: C.primary, marginBottom: 8 }}>
                Ben je op zoek naar begeleiding die aansluit bij jouw situatie?
              </p>
              <p style={{ fontSize: ".95rem", color: C.secondary, lineHeight: 1.7, margin: 0 }}>
                Of ben je verwijzer en zoek je een betrouwbare partner voor ambulante begeleiding? Wij denken graag met je mee.
              </p>
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a href="#" style={{ ...base, display: "inline-flex", alignItems: "center", gap: 8, background: C.accent, color: C.white, borderRadius: 999, padding: "13px 24px", fontWeight: 700, fontSize: ".9rem", textDecoration: "none", transition: "all .2s" }}
                onMouseOver={e => { e.currentTarget.style.background = C.accentDark; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseOut={e => { e.currentTarget.style.background = C.accent; e.currentTarget.style.transform = ""; }}>
                Plan een vrijblijvend kennismakingsgesprek <ArrowRight size={15} />
              </a>
              <a href="#" style={{ ...base, display: "inline-flex", alignItems: "center", gap: 8, background: "transparent", color: C.primary, borderRadius: 999, padding: "13px 24px", fontWeight: 700, fontSize: ".9rem", textDecoration: "none", border: `2px solid ${C.primary}`, transition: "all .2s" }}
                onMouseOver={e => { e.currentTarget.style.background = C.primary; e.currentTarget.style.color = C.white; }}
                onMouseOut={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = C.primary; }}>
                Meld een cliënt aan
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* ── SECTIE 5: DE VIMENO METHODE® ── */}
      <section style={{ background: C.primary, padding: "88px 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>

          {/* Intro */}
          <div style={{ maxWidth: 720, marginBottom: 64 }}>
            <p style={{ ...base, display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: ".72rem", letterSpacing: ".12em", textTransform: "uppercase", color: C.lavender, marginBottom: 16 }}>
              <span style={{ width: 18, height: 2, background: C.accent, display: "inline-block" }} />
              De Vimeno Methode®
            </p>
            <h2 style={{ ...base, fontWeight: 800, fontSize: "clamp(1.7rem,3vw,2.4rem)", lineHeight: 1.2, color: C.white, marginBottom: 20 }}>
              Zo begeleiden wij naar duurzame zelfstandigheid
            </h2>
            <p style={{ fontSize: "1rem", color: "rgba(255,255,255,.75)", lineHeight: 1.8, marginBottom: 12 }}>
              Iedere cliënt heeft een eigen verhaal, eigen mogelijkheden en eigen doelen. Daarom geloven wij niet in standaardtrajecten.
            </p>
            <p style={{ fontSize: "1rem", color: "rgba(255,255,255,.75)", lineHeight: 1.8 }}>
              Bij Vimeno Thuis werken we volgens de <strong style={{ color: C.white }}>Vimeno Methode®</strong>: een duidelijke en doelgerichte begeleidingsaanpak waarmee we stap voor stap werken aan meer zelfredzaamheid, eigen regie en maatschappelijke participatie. Onze methode biedt structuur, houvast en duidelijkheid — voor cliënten, naasten én verwijzers.
            </p>
          </div>

          {/* 5 stappen */}
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {[
              { num: "01", title: "Begrijpen", sub: "We leren jou eerst écht kennen.", text: "Goede begeleiding begint met luisteren. We nemen de tijd om jouw verhaal, wensen, talenten en uitdagingen te begrijpen. Samen brengen we jouw situatie in kaart en bepalen we welke doelen belangrijk zijn.", quote: "Wij kijken niet alleen naar de hulpvraag, maar naar de mens achter de hulpvraag." },
              { num: "02", title: "Stabiliseren", sub: "Samen creëren we rust en overzicht.", text: "Wanneer meerdere leefgebieden uit balans zijn, is het lastig om vooruit te kijken. Daarom werken we eerst aan stabiliteit — door structuur aan te brengen, overzicht te creëren in administratie of financiën en afspraken overzichtelijk te maken.", quote: "Rust vormt de basis voor ontwikkeling." },
              { num: "03", title: "Versterken", sub: "We bouwen aan vaardigheden en zelfvertrouwen.", text: "Zodra er meer stabiliteit is, richten we ons op groei. Samen oefenen we praktische vaardigheden die bijdragen aan een zelfstandiger leven, zoals plannen, communiceren, omgaan met geld en contact met instanties.", quote: "We doen niet vóór jou wat je zelf kunt leren." },
              { num: "04", title: "Verbinden", sub: "Samen bouwen aan een betekenisvolle plek in de samenleving.", text: "Zelfstandig leven betekent ook meedoen. We ondersteunen je bij het versterken van je sociale netwerk en het vinden of behouden van werk, opleiding, vrijwilligerswerk of een passende daginvulling.", quote: "Iedereen verdient een plek waar hij of zij zich gezien en gewaardeerd voelt." },
              { num: "05", title: "Verankeren", sub: "Zelfstandig verder, met vertrouwen.", text: "Wanneer de doelen zijn bereikt, bereiden we samen de afronding van de begeleiding voor. We zorgen ervoor dat je de vaardigheden zelfstandig kunt blijven toepassen en weet waar je terecht kunt als je later toch ondersteuning nodig hebt.", quote: "Ons doel is dat je ons steeds minder nodig hebt." },
            ].map((stap, i) => (
              <div key={stap.num} style={{ display: "grid", gridTemplateColumns: "80px 1fr", gap: 24, padding: "36px 0", borderBottom: i < 4 ? "1px solid rgba(255,255,255,.1)" : "none", alignItems: "start" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 4 }}>
                  <div style={{ width: 52, height: 52, borderRadius: "50%", background: i < 2 ? C.secondary : C.accent, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ ...base, fontSize: ".78rem", fontWeight: 800, color: C.white }}>{stap.num}</span>
                  </div>
                </div>
                <div>
                  <h3 style={{ ...base, fontWeight: 800, fontSize: "1.25rem", color: C.white, marginBottom: 4 }}>{stap.title}</h3>
                  <p style={{ ...base, fontWeight: 700, fontSize: ".95rem", color: C.lavender, marginBottom: 10 }}>{stap.sub}</p>
                  <p style={{ fontSize: ".95rem", color: "rgba(255,255,255,.7)", lineHeight: 1.75, marginBottom: 12 }}>{stap.text}</p>
                  <p style={{ ...base, fontSize: ".88rem", fontWeight: 700, color: C.accent, fontStyle: "italic" }}>"{stap.quote}"</p>
                </div>
              </div>
            ))}
          </div>

          {/* Waarom werkt deze methode */}
          <div style={{ marginTop: 64, display: "grid", gridTemplateColumns: "1fr", gap: 32 }} className="methode-grid">
            <style>{`@media(min-width:860px){.methode-grid{grid-template-columns:1fr 1fr}}`}</style>

            <div style={{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.1)", borderRadius: 20, padding: "36px 32px" }}>
              <h4 style={{ ...base, fontWeight: 800, fontSize: "1.1rem", color: C.white, marginBottom: 16 }}>Waarom werkt deze methode?</h4>
              <p style={{ ...base, fontWeight: 700, fontSize: "1rem", color: C.accent, marginBottom: 12, fontStyle: "italic" }}>
                "Duurzame verandering ontstaat wanneer begeleiding aansluit bij het dagelijks leven van de cliënt."
              </p>
              <p style={{ fontSize: ".93rem", color: "rgba(255,255,255,.7)", lineHeight: 1.75, marginBottom: 12 }}>
                Daarom begeleiden wij niet alleen tijdens gesprekken, maar juist op de momenten en plekken waar het verschil wordt gemaakt.
              </p>
              <p style={{ fontSize: ".88rem", color: C.lavender, fontWeight: 600, marginBottom: 8 }}>Onze methode helpt cliënten om:</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {["Meer overzicht te krijgen", "Praktische vaardigheden te ontwikkelen", "Zelfvertrouwen op te bouwen", "Eigen regie te versterken", "Duurzaam zelfstandig verder te kunnen"].map(p => (
                  <div key={p} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: C.accent, flexShrink: 0 }} />
                    <span style={{ fontSize: ".9rem", color: "rgba(255,255,255,.75)" }}>{p}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.1)", borderRadius: 20, padding: "36px 32px" }}>
              <h4 style={{ ...base, fontWeight: 800, fontSize: "1.1rem", color: C.white, marginBottom: 16 }}>Wat kun je van ons verwachten?</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {["Een vaste begeleider.", "Persoonlijke aandacht en een gelijkwaardige samenwerking.", "Duidelijke doelen en regelmatige evaluaties.", "Praktische begeleiding in jouw eigen leefomgeving.", "Een aanpak die gericht is op blijvende ontwikkeling."].map(p => (
                  <div key={p} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                    <div style={{ width: 22, height: 22, borderRadius: "50%", background: C.accent, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                      <span style={{ fontSize: ".65rem", color: C.white, fontWeight: 800 }}>✓</span>
                    </div>
                    <span style={{ fontSize: ".93rem", color: "rgba(255,255,255,.78)", lineHeight: 1.6 }}>{p}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CTA sectie 5 */}
          <div style={{ marginTop: 52, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 24, background: "rgba(255,255,255,.06)", borderRadius: 20, padding: "36px 40px", border: "1px solid rgba(255,255,255,.1)" }}>
            <div>
              <p style={{ ...base, fontWeight: 800, fontSize: "1.15rem", color: C.white, marginBottom: 8 }}>Klaar om de eerste stap te zetten?</p>
              <p style={{ fontSize: ".95rem", color: "rgba(255,255,255,.68)", lineHeight: 1.6 }}>
                Of je nu zelf ondersteuning zoekt, een naaste wilt aanmelden of als verwijzer meer wilt weten: we gaan graag met je in gesprek.
              </p>
            </div>
            <a href="#" style={{ ...base, display: "inline-flex", alignItems: "center", gap: 8, background: C.accent, color: C.white, borderRadius: 999, padding: "14px 26px", fontWeight: 700, fontSize: ".9rem", textDecoration: "none", flexShrink: 0, transition: "all .2s" }}
              onMouseOver={e => { e.currentTarget.style.background = C.accentDark; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseOut={e => { e.currentTarget.style.background = C.accent; e.currentTarget.style.transform = ""; }}>
              Plan een vrijblijvend kennismakingsgesprek <ArrowRight size={15} />
            </a>
          </div>

        </div>
      </section>

      {/* ── SECTIE 6: AMBULANTE BEGELEIDING ── */}
      <section style={{ background: C.ivory, padding: "88px 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>

          {/* Intro */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 56, alignItems: "start", marginBottom: 64 }} className="amb-intro-grid">
            <style>{`@media(min-width:900px){.amb-intro-grid{grid-template-columns:1fr 1fr}}`}</style>
            <div>
              <p style={{ ...base, display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: ".72rem", letterSpacing: ".12em", textTransform: "uppercase", color: C.accent, marginBottom: 16 }}>
                <span style={{ width: 18, height: 2, background: C.accent, display: "inline-block" }} />
                Ambulante begeleiding
              </p>
              <h2 style={{ ...base, fontWeight: 800, fontSize: "clamp(1.7rem,3vw,2.4rem)", lineHeight: 1.2, color: C.primary, marginBottom: 20 }}>
                Begeleiding die aansluit bij jouw leven
              </h2>
              <p style={{ fontSize: "1rem", color: C.secondary, lineHeight: 1.8, marginBottom: 14 }}>
                Iedere situatie is anders. Daarom geloven wij niet in standaardoplossingen. Bij Vimeno Thuis stemmen we de begeleiding af op jouw persoonlijke situatie, mogelijkheden en doelen.
              </p>
              <p style={{ fontSize: "1rem", color: C.secondary, lineHeight: 1.8, marginBottom: 14 }}>
                We kijken niet alleen naar de uitdagingen van vandaag, maar werken samen aan een toekomst waarin jij weer zoveel mogelijk zelfstandig kunt functioneren.
              </p>
              <p style={{ fontSize: "1rem", color: C.secondary, lineHeight: 1.8 }}>
                Onze begeleiding vindt plaats in jouw eigen leefomgeving. Juist daar kunnen we samen werken aan praktische oplossingen die direct toepasbaar zijn in het dagelijks leven.
              </p>
            </div>

            {/* Voor wie */}
            <div style={{ background: C.white, borderRadius: 20, padding: "32px 28px" }}>
              <h3 style={{ ...base, fontWeight: 700, fontSize: "1.05rem", color: C.primary, marginBottom: 18 }}>Voor wie is onze begeleiding?</h3>
              <p style={{ fontSize: ".92rem", color: C.secondary, lineHeight: 1.7, marginBottom: 16 }}>
                Onze begeleiding is er voor volwassenen (18+) die zijn vastgelopen op één of meerdere leefgebieden. Wij kijken altijd naar de mens achter de hulpvraag, niet alleen naar een diagnose of indicatie.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  "Jongvolwassenen die de stap maken vanuit de jeugdzorg naar zelfstandigheid.",
                  "Volwassenen met complexe ondersteuningsvragen.",
                  "Mensen met een WLZ-indicatie die ambulante begeleiding ontvangen.",
                  "Mensen bij wie eerdere begeleiding onvoldoende resultaat heeft opgeleverd.",
                  "Volwassenen met een forensische achtergrond die werken aan een stabiele toekomst.",
                ].map((g, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: C.accent, flexShrink: 0, marginTop: 7 }} />
                    <span style={{ fontSize: ".9rem", color: C.secondary, lineHeight: 1.6 }}>{g}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Leefgebieden grid */}
          <div style={{ marginBottom: 64 }}>
            <h3 style={{ ...base, fontWeight: 800, fontSize: "clamp(1.3rem,2.2vw,1.7rem)", color: C.primary, marginBottom: 28 }}>
              Waar kunnen we je bij ondersteunen?
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 16 }}>
              {[
                { icon: "ti-user-check",   title: "Zelfredzaamheid",              text: "Samen werken we aan meer grip op het dagelijks leven, zodat je steeds meer zelfstandig kunt doen." },
                { icon: "ti-calendar",     title: "Structuur en daginvulling",    text: "We helpen je bij het aanbrengen van overzicht, het maken van een planning en een stabiel dagritme." },
                { icon: "ti-home",         title: "Wonen en huishouden",          text: "Ondersteuning bij zelfstandig wonen, het organiseren van je huishouden en een veilige woonomgeving." },
                { icon: "ti-coin",         title: "Financiën en administratie",   text: "We helpen je overzicht te krijgen in je administratie, omgaan met geld en contact met instanties." },
                { icon: "ti-briefcase",    title: "Werk, opleiding of dagbesteding", text: "Samen onderzoeken we welke vorm van participatie bij jou past en hoe je hierin stappen kunt zetten." },
                { icon: "ti-users",        title: "Sociale relaties en netwerk",  text: "We ondersteunen je bij het versterken van sociale contacten en het opbouwen van een netwerk." },
                { icon: "ti-sparkles",     title: "Persoonlijke ontwikkeling",    text: "We werken aan zelfvertrouwen, eigen regie en vaardigheden die je helpen om zelfstandig keuzes te maken." },
              ].map((item, i) => (
                <div key={i}
                  style={{ background: C.white, borderRadius: 14, padding: "22px 20px", display: "flex", flexDirection: "column", gap: 10, border: `1.5px solid ${C.ivoryDark}`, transition: "all .2s", cursor: "default" }}
                  onMouseOver={e => { e.currentTarget.style.borderColor = C.accent; e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 10px 24px rgba(44,31,62,.1)"; }}
                  onMouseOut={e => { e.currentTarget.style.borderColor = C.ivoryDark; e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "none"; }}
                >
                  <div style={{ width: 38, height: 38, borderRadius: 10, background: C.lavenderTint, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <i className={`ti ${item.icon}`} style={{ fontSize: 18, color: C.secondary }} aria-hidden="true" />
                  </div>
                  <h4 style={{ ...base, fontWeight: 700, fontSize: ".95rem", color: C.primary, margin: 0 }}>{item.title}</h4>
                  <p style={{ fontSize: ".88rem", color: C.secondary, lineHeight: 1.65, margin: 0 }}>{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Samen werken + verwachtingen */}
          <div style={{ background: C.white, borderRadius: 20, padding: "44px 40px", marginBottom: 40 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 40 }} className="amb-bottom-grid">
              <style>{`@media(min-width:860px){.amb-bottom-grid{grid-template-columns:1fr 1fr}}`}</style>
              <div>
                <h3 style={{ ...base, fontWeight: 700, fontSize: "1.1rem", color: C.primary, marginBottom: 14 }}>Samen werken aan jouw toekomst</h3>
                <p style={{ fontSize: ".95rem", color: C.secondary, lineHeight: 1.8, marginBottom: 12 }}>
                  Wij geloven dat iedere stap vooruit telt. Soms begint verandering met iets kleins: meer overzicht in je administratie, een vaste dagstructuur of het voeren van een moeilijk gesprek.
                </p>
                <p style={{ fontSize: ".95rem", color: C.secondary, lineHeight: 1.8 }}>
                  Bij Vimeno Thuis sta je er niet alleen voor. We lopen een periode met je mee, totdat je weer zoveel mogelijk op eigen kracht verder kunt.
                </p>
              </div>
              <div>
                <h3 style={{ ...base, fontWeight: 700, fontSize: "1.1rem", color: C.primary, marginBottom: 14 }}>Wat mag je van ons verwachten?</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {[
                    "Een vaste begeleider die jou leert kennen.",
                    "Persoonlijke aandacht en een gelijkwaardige samenwerking.",
                    "Begeleiding in jouw eigen leefomgeving.",
                    "Duidelijke doelen en regelmatige evaluaties.",
                    "Praktische ondersteuning die direct toepasbaar is.",
                    "Een traject gericht op duurzame zelfstandigheid.",
                  ].map((p, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                      <div style={{ width: 20, height: 20, borderRadius: "50%", background: C.accent, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                        <span style={{ fontSize: ".6rem", color: C.white, fontWeight: 800 }}>✓</span>
                      </div>
                      <span style={{ fontSize: ".92rem", color: C.secondary, lineHeight: 1.65 }}>{p}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* CTA sectie 6 */}
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 24, background: C.primary, borderRadius: 20, padding: "36px 40px" }}>
            <div>
              <p style={{ ...base, fontWeight: 800, fontSize: "1.15rem", color: C.white, marginBottom: 8 }}>
                Wil je weten wat Vimeno Thuis voor jou kan betekenen?
              </p>
              <p style={{ fontSize: ".95rem", color: "rgba(255,255,255,.7)", lineHeight: 1.6 }}>
                We maken graag kennis met je. Samen bespreken we jouw situatie en kijken we welke begeleiding het beste aansluit.
              </p>
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a href="#" style={{ ...base, display: "inline-flex", alignItems: "center", gap: 8, background: C.accent, color: C.white, borderRadius: 999, padding: "13px 22px", fontWeight: 700, fontSize: ".9rem", textDecoration: "none", transition: "all .2s", flexShrink: 0 }}
                onMouseOver={e => { e.currentTarget.style.background = C.accentDark; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseOut={e => { e.currentTarget.style.background = C.accent; e.currentTarget.style.transform = ""; }}>
                Plan een vrijblijvend kennismakingsgesprek <ArrowRight size={15} />
              </a>
              <a href="#" style={{ ...base, display: "inline-flex", alignItems: "center", gap: 8, background: "transparent", color: C.white, borderRadius: 999, padding: "13px 22px", fontWeight: 700, fontSize: ".9rem", textDecoration: "none", border: "1.5px solid rgba(255,255,255,.4)", transition: "all .2s", flexShrink: 0 }}
                onMouseOver={e => e.currentTarget.style.background = "rgba(255,255,255,.1)"}
                onMouseOut={e => e.currentTarget.style.background = "transparent"}>
                Neem contact met ons op
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* ── SECTIE 7: ZO VERLOOPT JOUW AANMELDING ── */}
      <section style={{ background: C.white, padding: "88px 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>

          <div style={{ maxWidth: 640, marginBottom: 56 }}>
            <p style={{ ...base, display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: ".72rem", letterSpacing: ".12em", textTransform: "uppercase", color: C.accent, marginBottom: 16 }}>
              <span style={{ width: 18, height: 2, background: C.accent, display: "inline-block" }} />
              Zo werken wij
            </p>
            <h2 style={{ ...base, fontWeight: 800, fontSize: "clamp(1.7rem,3vw,2.4rem)", lineHeight: 1.2, color: C.primary, marginBottom: 16 }}>
              In vijf heldere stappen naar passende begeleiding
            </h2>
            <p style={{ fontSize: "1rem", color: C.secondary, lineHeight: 1.8 }}>
              Bij Vimeno Thuis vinden we het belangrijk dat je weet waar je aan toe bent. Daarom begeleiden we iedere aanmelding volgens een duidelijke en persoonlijke werkwijze.
            </p>
          </div>

          {/* 5 stappen */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 0, position: "relative" }}>
            {[
              { num: "01", icon: "ti-message-circle", title: "Kennismaken", text: "We beginnen met een vrijblijvend kennismakingsgesprek. We luisteren naar jouw verhaal, beantwoorden je vragen en bespreken wat jij nodig hebt." },
              { num: "02", icon: "ti-search",          title: "Jouw situatie in kaart brengen", text: "Samen bekijken we welke ondersteuning passend is. We bespreken jouw doelen, mogelijkheden en de leefgebieden waarop je ondersteuning wilt ontvangen." },
              { num: "03", icon: "ti-file-text",       title: "Begeleidingsplan op maat", text: "Op basis van de kennismaking stellen we samen een begeleidingsplan op. Hierin leggen we vast welke doelen we willen bereiken en hoe we daaraan gaan werken." },
              { num: "04", icon: "ti-rocket",          title: "De begeleiding start", text: "Je krijgt een vaste begeleider die samen met jou aan de slag gaat. De begeleiding vindt plaats in jouw eigen leefomgeving en sluit aan bij jouw tempo." },
              { num: "05", icon: "ti-chart-line",      title: "Evalueren en vooruitkijken", text: "We bespreken regelmatig hoe het gaat, welke doelen zijn bereikt en welke vervolgstappen passend zijn. Zodra het kan, bouwen we de begeleiding verantwoord af." },
            ].map((stap, i) => (
              <div key={stap.num}
                style={{ display: "grid", gridTemplateColumns: "72px 1fr", gap: 24, paddingBottom: 36, position: "relative" }}>
                {/* Verbindingslijn */}
                {i < 4 && (
                  <div style={{ position: "absolute", left: 34, top: 56, bottom: 0, width: 2, background: `linear-gradient(${C.lavenderTint}, ${C.ivoryDark})` }} aria-hidden="true" />
                )}
                {/* Cirkel */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", zIndex: 1 }}>
                  <div style={{ width: 52, height: 52, borderRadius: "50%", background: i === 0 ? C.accent : i === 4 ? C.secondary : C.primary, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 4px 16px rgba(44,31,62,.2)" }}>
                    <i className={`ti ${stap.icon}`} style={{ fontSize: 20, color: C.white }} aria-hidden="true" />
                  </div>
                </div>
                {/* Content */}
                <div style={{ paddingTop: 10 }}>
                  <p style={{ ...base, fontSize: ".72rem", fontWeight: 700, color: C.accent, letterSpacing: ".08em", marginBottom: 4 }}>Stap {stap.num}</p>
                  <h3 style={{ ...base, fontWeight: 700, fontSize: "1.1rem", color: C.primary, marginBottom: 8 }}>{stap.title}</h3>
                  <p style={{ fontSize: ".95rem", color: C.secondary, lineHeight: 1.75, margin: 0 }}>{stap.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA sectie 7 */}
          <div style={{ marginTop: 20, background: C.ivory, borderRadius: 20, padding: "36px 40px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
            <div style={{ maxWidth: 520 }}>
              <p style={{ ...base, fontWeight: 800, fontSize: "1.1rem", color: C.primary, marginBottom: 8 }}>
                Klaar om de eerste stap te zetten?
              </p>
              <p style={{ fontSize: ".95rem", color: C.secondary, lineHeight: 1.7, margin: 0 }}>
                Een vrijblijvend kennismakingsgesprek is altijd de eerste stap — zonder verplichtingen, in jouw eigen tempo.
              </p>
            </div>
            <a href="#" style={{ ...base, display: "inline-flex", alignItems: "center", gap: 8, background: C.accent, color: C.white, borderRadius: 999, padding: "13px 24px", fontWeight: 700, fontSize: ".9rem", textDecoration: "none", flexShrink: 0, transition: "all .2s" }}
              onMouseOver={e => { e.currentTarget.style.background = C.accentDark; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseOut={e => { e.currentTarget.style.background = C.accent; e.currentTarget.style.transform = ""; }}>
              Plan een vrijblijvend kennismakingsgesprek <ArrowRight size={15} />
            </a>
          </div>

        </div>
      </section>

      {/* ── SECTIE 8: VOOR GEMEENTEN & VERWIJZERS ── */}
      <section style={{ background: C.secondary, padding: "88px 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>

          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 56, alignItems: "center" }} className="verw-grid">
            <style>{`@media(min-width:900px){.verw-grid{grid-template-columns:1fr 1fr}}`}</style>

            {/* Tekst links */}
            <div>
              <p style={{ ...base, display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: ".72rem", letterSpacing: ".12em", textTransform: "uppercase", color: C.lavender, marginBottom: 16 }}>
                <span style={{ width: 18, height: 2, background: C.accent, display: "inline-block" }} />
                Voor professionals
              </p>
              <h2 style={{ ...base, fontWeight: 800, fontSize: "clamp(1.7rem,3vw,2.4rem)", lineHeight: 1.2, color: C.white, marginBottom: 20 }}>
                Een betrouwbare partner in ambulante begeleiding
              </h2>
              <p style={{ fontSize: "1rem", color: "rgba(255,255,255,.78)", lineHeight: 1.8, marginBottom: 28 }}>
                Vimeno Thuis werkt samen met gemeenten, wijkteams, zorgkantoren en andere verwijzers om cliënten passende ondersteuning te bieden.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 36 }}>
                {[
                  "Een persoonlijke en professionele aanpak",
                  "Heldere communicatie",
                  "Methodisch werken volgens de Vimeno Methode®",
                  "Transparante rapportages",
                  "Samenwerking met alle betrokken partijen",
                  "Begeleiding gericht op duurzame resultaten",
                ].map((p, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ width: 22, height: 22, borderRadius: "50%", background: C.accent, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <span style={{ fontSize: ".6rem", color: C.white, fontWeight: 800 }}>✓</span>
                    </div>
                    <span style={{ fontSize: ".95rem", color: "rgba(255,255,255,.82)", lineHeight: 1.6 }}>{p}</span>
                  </div>
                ))}
              </div>
              <p style={{ fontSize: ".95rem", color: "rgba(255,255,255,.65)", lineHeight: 1.7, marginBottom: 28 }}>
                Bent u verwijzer of wilt u kennismaken met onze organisatie? Wij gaan graag met u in gesprek.
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a href="#" style={{ ...base, display: "inline-flex", alignItems: "center", gap: 8, background: C.accent, color: C.white, borderRadius: 999, padding: "13px 22px", fontWeight: 700, fontSize: ".9rem", textDecoration: "none", transition: "all .2s" }}
                  onMouseOver={e => { e.currentTarget.style.background = C.accentDark; e.currentTarget.style.transform = "translateY(-2px)"; }}
                  onMouseOut={e => { e.currentTarget.style.background = C.accent; e.currentTarget.style.transform = ""; }}>
                  Verwijs een cliënt <ArrowRight size={15} />
                </a>
                <a href="#" style={{ ...base, display: "inline-flex", alignItems: "center", gap: 8, background: "transparent", color: C.white, borderRadius: 999, padding: "13px 22px", fontWeight: 700, fontSize: ".9rem", textDecoration: "none", border: "1.5px solid rgba(255,255,255,.4)", transition: "all .2s" }}
                  onMouseOver={e => e.currentTarget.style.background = "rgba(255,255,255,.1)"}
                  onMouseOut={e => e.currentTarget.style.background = "transparent"}>
                  Plan een kennismakingsgesprek
                </a>
              </div>
            </div>

            {/* Kaart rechts */}
            <div style={{ background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.12)", borderRadius: 20, padding: "36px 32px" }}>
              <p style={{ ...base, fontWeight: 700, fontSize: ".8rem", color: C.lavender, textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 20 }}>
                Wij werken samen met
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {["Gemeenten", "Wijkteams", "Zorgkantoren", "Huisartsen", "GGZ-instellingen", "Bewindvoerders", "Woningcorporaties", "Reclassering"].map((partner, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, background: "rgba(255,255,255,.06)", borderRadius: 10, padding: "10px 14px" }}>
                    <i className="ti ti-building" style={{ fontSize: 15, color: C.lavender }} aria-hidden="true" />
                    <span style={{ fontSize: ".88rem", color: "rgba(255,255,255,.8)", fontWeight: 500 }}>{partner}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 24, padding: "20px", background: "rgba(255,255,255,.05)", borderRadius: 12, borderLeft: `3px solid ${C.accent}` }}>
                <p style={{ ...base, fontSize: ".88rem", color: "rgba(255,255,255,.75)", lineHeight: 1.7, margin: 0 }}>
                  Wilt u meer weten over samenwerking, rapportages of het aanmeldproces? Bekijk onze pagina voor professionals.
                </p>
                <a href="#" style={{ ...base, display: "inline-flex", alignItems: "center", gap: 6, fontWeight: 700, fontSize: ".85rem", color: C.accent, textDecoration: "none", marginTop: 10 }}>
                  Naar gemeenten & verwijzers <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ── SECTIE 9: VEELGESTELDE VRAGEN ── */}
      <section style={{ background: C.ivory, padding: "88px 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>

          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 56, alignItems: "start" }} className="faq-grid">
            <style>{`@media(min-width:900px){.faq-grid{grid-template-columns:1fr 1.4fr}}`}</style>

            {/* Links */}
            <div>
              <p style={{ ...base, display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: ".72rem", letterSpacing: ".12em", textTransform: "uppercase", color: C.accent, marginBottom: 16 }}>
                <span style={{ width: 18, height: 2, background: C.accent, display: "inline-block" }} />
                Veelgestelde vragen
              </p>
              <h2 style={{ ...base, fontWeight: 800, fontSize: "clamp(1.7rem,3vw,2.4rem)", lineHeight: 1.2, color: C.primary, marginBottom: 20 }}>
                Antwoord op de meest gestelde vragen
              </h2>
              <p style={{ fontSize: "1rem", color: C.secondary, lineHeight: 1.8, marginBottom: 32 }}>
                Staat jouw vraag er niet bij? Neem dan gerust contact met ons op — we helpen je graag persoonlijk verder.
              </p>
              <a href="#" style={{ ...base, display: "inline-flex", alignItems: "center", gap: 8, background: C.primary, color: C.white, borderRadius: 999, padding: "13px 22px", fontWeight: 700, fontSize: ".9rem", textDecoration: "none", transition: "all .2s" }}
                onMouseOver={e => { e.currentTarget.style.background = C.secondary; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseOut={e => { e.currentTarget.style.background = C.primary; e.currentTarget.style.transform = ""; }}>
                Bekijk alle veelgestelde vragen <ArrowRight size={15} />
              </a>
            </div>

            {/* Accordeon rechts */}
            <FaqAccordion />
          </div>

        </div>
      </section>

      <ClosingSections />

    </div>
  );
}

function FaqAccordion() {
  const [open, setOpen] = useState(null);
  const faqs = [
    { q: "Hoe meld ik mij aan?", a: "Je kunt telefonisch, per e-mail of via het aanmeldformulier contact met ons opnemen. Samen bespreken we welke ondersteuning passend is." },
    { q: "Heb ik een verwijzing nodig?", a: "Dat hangt af van de manier waarop de begeleiding wordt gefinancierd. Tijdens een kennismakingsgesprek leggen we graag uit wat in jouw situatie van toepassing is." },
    { q: "Kan de begeleiding bij mij thuis plaatsvinden?", a: "Ja. Ambulante begeleiding vindt meestal plaats in jouw eigen leefomgeving, omdat we geloven dat daar de meeste ontwikkeling plaatsvindt." },
    { q: "Werk ik met één vaste begeleider?", a: "Ja. We streven naar één vast aanspreekpunt, zodat er een vertrouwensband kan ontstaan." },
    { q: "Hoe lang duurt een begeleidingstraject?", a: "Dat verschilt per persoon. De duur is afhankelijk van jouw doelen, ontwikkeling en ondersteuningsvraag." },
    { q: "Wat is het doel van de begeleiding?", a: "Het uiteindelijke doel is dat je steeds zelfstandiger kunt functioneren en met meer vertrouwen verder kunt." },
  ];

  const C = {
    primary: "#2C1F3E", secondary: "#5C3D6E", accent: "#C47A4A",
    accentDark: "#A5623A", lavenderTint: "#F0EAF6", ivory: "#F4EEE2",
    ivoryDark: "#E0D8C8", white: "#FFFFFF",
  };
  const base = { fontFamily: "'Manrope', sans-serif" };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {faqs.map((faq, i) => (
        <div key={i}
          style={{ background: C.white, borderRadius: 14, border: `1.5px solid ${open === i ? C.accent : C.ivoryDark}`, overflow: "hidden", transition: "border-color .2s" }}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
            style={{ ...base, width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, padding: "18px 22px", background: "none", border: "none", cursor: "pointer", textAlign: "left" }}
          >
            <span style={{ fontWeight: 700, fontSize: ".97rem", color: C.primary, lineHeight: 1.4 }}>{faq.q}</span>
            <span style={{ flexShrink: 0, width: 28, height: 28, borderRadius: "50%", background: open === i ? C.accent : C.lavenderTint, display: "flex", alignItems: "center", justifyContent: "center", transition: "all .2s", transform: open === i ? "rotate(45deg)" : "none" }}>
              <span style={{ fontSize: "1.1rem", color: open === i ? C.white : C.accent, fontWeight: 700, lineHeight: 1 }}>+</span>
            </span>
          </button>
          <div style={{ maxHeight: open === i ? 200 : 0, overflow: "hidden", transition: "max-height .3s ease" }}>
            <p style={{ ...base, fontSize: ".93rem", color: C.secondary, lineHeight: 1.75, padding: "0 22px 18px", margin: 0 }}>{faq.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function ClosingSections() {
  const C = {
    primary: "#2C1F3E", secondary: "#5C3D6E", accent: "#C47A4A",
    accentDark: "#A5623A", lavender: "#B89FD4", lavenderTint: "#F0EAF6",
    ivory: "#F4EEE2", ivoryDark: "#E0D8C8", white: "#FFFFFF",
  };
  const base = { fontFamily: "'Manrope', sans-serif" };

  return (
    <>
      {/* ── SECTIE 10: AFSLUITENDE CTA ── */}
      <section style={{ background: C.primary, padding: "96px 0", position: "relative", overflow: "hidden" }}>
        <div aria-hidden="true" style={{ position: "absolute", right: -80, top: -80, width: 380, height: 380, borderRadius: "50%", background: "rgba(92,61,110,.5)" }} />
        <div aria-hidden="true" style={{ position: "absolute", left: -60, bottom: -60, width: 280, height: 280, borderRadius: "50%", background: "rgba(196,122,74,.15)" }} />
        <div style={{ maxWidth: 800, margin: "0 auto", padding: "0 24px", textAlign: "center", position: "relative" }}>
          <p style={{ ...base, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8, fontWeight: 700, fontSize: ".72rem", letterSpacing: ".12em", textTransform: "uppercase", color: C.lavender, marginBottom: 20 }}>
            <span style={{ width: 18, height: 2, background: C.accent, display: "inline-block" }} />
            De eerste stap
          </p>
          <h2 style={{ ...base, fontWeight: 800, fontSize: "clamp(2rem,4vw,3rem)", lineHeight: 1.1, color: C.white, marginBottom: 20 }}>
            Jij hoeft het niet alleen te doen.
          </h2>
          <p style={{ fontSize: "1.05rem", color: "rgba(255,255,255,.75)", lineHeight: 1.8, maxWidth: "52ch", margin: "0 auto 12px" }}>
            Iedere verandering begint met een eerste stap. Of je nu zelf ondersteuning zoekt, een naaste wilt aanmelden of als verwijzer meer wilt weten: wij maken graag kennis met je.
          </p>
          <p style={{ fontSize: ".95rem", color: "rgba(255,255,255,.55)", lineHeight: 1.7, marginBottom: 36 }}>
            Samen kijken we naar jouw situatie, jouw mogelijkheden en de ondersteuning die daarbij past.
          </p>
          <p style={{ ...base, fontWeight: 800, fontSize: "1.1rem", color: C.accent, marginBottom: 40, fontStyle: "italic" }}>
            Samen bouwen aan zelfstandigheid.
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
            <a href="#" style={{ ...base, display: "inline-flex", alignItems: "center", gap: 8, background: C.accent, color: C.white, borderRadius: 999, padding: "16px 28px", fontWeight: 700, fontSize: ".95rem", textDecoration: "none", transition: "all .2s" }}
              onMouseOver={e => { e.currentTarget.style.background = C.accentDark; e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(196,122,74,.4)"; }}
              onMouseOut={e => { e.currentTarget.style.background = C.accent; e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "none"; }}>
              Plan een vrijblijvend kennismakingsgesprek <ArrowRight size={16} />
            </a>
            <a href="#" style={{ ...base, display: "inline-flex", alignItems: "center", gap: 8, background: "transparent", color: C.white, borderRadius: 999, padding: "16px 28px", fontWeight: 700, fontSize: ".95rem", textDecoration: "none", border: "1.5px solid rgba(255,255,255,.4)", transition: "all .2s" }}
              onMouseOver={e => e.currentTarget.style.background = "rgba(255,255,255,.1)"}
              onMouseOut={e => e.currentTarget.style.background = "transparent"}>
              Neem contact op
            </a>
          </div>
        </div>
      </section>

      {/* ── SECTIE 11: FOOTER ── */}
      <footer style={{ background: "#1A1025", padding: "64px 0 32px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 40, marginBottom: 52 }}>
            <div>
              <span style={{ ...base, fontWeight: 800, fontSize: "1.2rem", color: C.white, letterSpacing: "-.02em", display: "block", marginBottom: 10 }}>
                Vimeno<span style={{ color: C.accent }}>Thuis</span>
              </span>
              <p style={{ fontSize: ".88rem", color: "rgba(255,255,255,.45)", lineHeight: 1.7 }}>
                Ambulante begeleiding voor volwassenen (18+)
              </p>
            </div>
            <div>
              <p style={{ ...base, fontWeight: 700, fontSize: ".75rem", color: C.lavender, textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 16 }}>Snel naar</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {["Home", "Over Vimeno Thuis", "Ambulante begeleiding", "Voor wie?", "Onze werkwijze", "Gemeenten & verwijzers", "Veelgestelde vragen", "Contact"].map(link => (
                  <a key={link} href="#" style={{ ...base, fontSize: ".88rem", color: "rgba(255,255,255,.55)", textDecoration: "none" }}
                    onMouseOver={e => e.currentTarget.style.color = C.white}
                    onMouseOut={e => e.currentTarget.style.color = "rgba(255,255,255,.55)"}>{link}</a>
                ))}
              </div>
            </div>
            <div>
              <p style={{ ...base, fontWeight: 700, fontSize: ".75rem", color: C.lavender, textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 16 }}>Contact</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  { icon: "ti-phone",   text: "[telefoonnummer]" },
                  { icon: "ti-mail",    text: "[e-mailadres]" },
                  { icon: "ti-map-pin", text: "[werkgebied]" },
                  { icon: "ti-forms",   text: "Contactformulier" },
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 9 }}>
                    <i className={`ti ${item.icon}`} style={{ fontSize: 14, color: C.accent }} aria-hidden="true" />
                    <span style={{ fontSize: ".88rem", color: "rgba(255,255,255,.55)" }}>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p style={{ ...base, fontWeight: 700, fontSize: ".75rem", color: C.lavender, textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 16 }}>Kwaliteit</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {["Klachtenregeling", "Privacyverklaring", "Algemene voorwaarden"].map(link => (
                  <a key={link} href="#" style={{ ...base, fontSize: ".88rem", color: "rgba(255,255,255,.55)", textDecoration: "none" }}
                    onMouseOver={e => e.currentTarget.style.color = C.white}
                    onMouseOut={e => e.currentTarget.style.color = "rgba(255,255,255,.55)"}>{link}</a>
                ))}
              </div>
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,.08)", paddingTop: 24, display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "space-between", alignItems: "center" }}>
            <p style={{ fontSize: ".82rem", color: "rgba(255,255,255,.3)", margin: 0 }}>© 2026 Vimeno Thuis. Alle rechten voorbehouden.</p>
            <p style={{ ...base, fontSize: ".82rem", fontWeight: 700, color: "rgba(255,255,255,.25)", margin: 0, fontStyle: "italic" }}>
              Vimeno Thuis – Samen bouwen aan zelfstandigheid.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
