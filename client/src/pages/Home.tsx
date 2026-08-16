// Heritage Noir page: offset editorial layout, quiet authority, KDS Brass accents, no invented school claims.
import { useMemo, useState } from "react";
import { ArrowUpRight, ChevronDown, Globe2, Instagram, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

type Language = "en" | "om" | "am";

const copy = {
  en: {
    language: "Language", nav: ["Home", "About", "Invention", "Images"],
    eyebrow: "Kechene Debre Selam · General Secondary School",
    heroTitle: "A serious place for curious minds.",
    heroBody: "Learning with discipline, imagination, and a clear direction for the future.",
    explore: "Explore the school", connect: "Join our community", index: "Index",
    aboutKicker: "01 / About", aboutTitle: "Where character gives knowledge its direction.",
    aboutBody: "K.D.S. Second School is a place for students who want to think deeply, work carefully, and contribute generously. Our visual language is quiet by design: the work of learning should be the loudest thing in the room.",
    note: "Public school channel", noteBody: "Follow the school community for news, conversations, and the moments that shape campus life.",
    inventionKicker: "02 / Invention", inventionTitle: "Learning that leaves the page.", inventionBody: "The best education moves between a question and a prototype. In our classrooms, curiosity becomes a habit of making, testing, and trying again.", inventionCta: "See the approach",
    imageKicker: "03 / Images", imageTitle: "The atmosphere of a school in motion.", imageBody: "A library at first light. A workbench covered in questions. A corridor where the next idea is already on its way.",
    statOne: "A community for focused learning", statTwo: "A school shaped by curiosity", statThree: "A future-facing point of view",
    footerLine: "K.D.S. Second School — learning with direction.", telegram: "Open Telegram", contact: "Connect with K.D.S.", theme: "Theme"
  },
  om: {
    language: "Afaan", nav: ["Mana", "Waa'ee", "Kalaqa", "Suuraa"],
    eyebrow: "Kechene Debre Selam · Mana Barumsaa Sadarkaa Lammaffaa",
    heroTitle: "Bakka sammuuwwan gaafatan itti guddatan.",
    heroBody: "Barumsa naamusa, yaadaa fi kallattii ifa ta'een gara fuulduraatti.",
    explore: "Mana barumsaa ilaali", connect: "Hawaasa keenya hordofi", index: "Tarree",
    aboutKicker: "01 / Waa'ee", aboutTitle: "Bakka amala beekumsaaf kallattii kennu.",
    aboutBody: "K.D.S. Second School barattoota gadi fageenyaan yaaduu, of eeggannoodhaan hojjechuu fi arjummaan gumaachuu barbaadaniif bakka dha.",
    note: "Chaanaalii mana barumsaa", noteBody: "Oduu fi haasawa hawaasa mana barumsaa hordofi.",
    inventionKicker: "02 / Kalaqa", inventionTitle: "Barumsa fuula kitaabaa irra darbu.", inventionBody: "Barumsi gaariin gaaffii fi fakkii hojii gidduu socho'a. Yaadni hojii, qorannoo fi irra deebi'uu ta'a.", inventionCta: "Akkaataa keenya ilaali",
    imageKicker: "03 / Suuraa", imageTitle: "Haala mana barumsaa socho'aa.", imageBody: "Mana kitaabaa barii. Meeshaa hojii gaaffiidhaan guutame. Yaada haaraa eeggatu.",
    statOne: "Hawaasa barumsa xiyyeeffannoo qabu", statTwo: "Mana barumsaa fedhii beekumsaan ijaarame", statThree: "Ilaalcha gara fuulduraa",
    footerLine: "K.D.S. Second School — barumsa kallattii qabu.", telegram: "Telegram bani", contact: "K.D.S. waliin wal qunnamii", theme: "Bifa"
  },
  am: {
    language: "ቋንቋ", nav: ["መነሻ", "ስለ ትምህርት ቤቱ", "ፈጠራ", "ምስሎች"],
    eyebrow: "ከቸኔ ደብረ ሰላም · አጠቃላይ ሁለተኛ ደረጃ ትምህርት ቤት",
    heroTitle: "የሚጠይቁ አእምሮዎች የሚያድጉበት ቦታ።",
    heroBody: "በትጋት፣ በምናብ እና በግልጽ የወደፊት አቅጣጫ የተመራ ትምህርት።",
    explore: "ትምህርት ቤቱን ይመልከቱ", connect: "ማህበረሰባችንን ይቀላቀሉ", index: "ዝርዝር",
    aboutKicker: "01 / ስለ እኛ", aboutTitle: "ባህሪ ለእውቀት አቅጣጫ የሚሰጥበት።",
    aboutBody: "K.D.S. Second School በጥልቀት ማሰብ፣ በጥንቃቄ መስራት እና በልግስና ማበርከት ለሚፈልጉ ተማሪዎች የተዘጋጀ ቦታ ነው።",
    note: "የትምህርት ቤቱ የህዝብ ቻናል", noteBody: "የትምህርት ቤቱን ዜናና ውይይቶች ይከታተሉ።",
    inventionKicker: "02 / ፈጠራ", inventionTitle: "ከገጹ የሚያልፍ ትምህርት።", inventionBody: "ጥሩ ትምህርት በጥያቄና በሙከራ መካከል ይጓዛል።", inventionCta: "የአሰራር መንገዱን ይመልከቱ",
    imageKicker: "03 / ምስሎች", imageTitle: "በእንቅስቃሴ ላይ ያለ ትምህርት ቤት።", imageBody: "በንጋት የሚበራ ቤተ መጻሕፍት። በጥያቄዎች የተሞላ የስራ ጠረጴዛ።",
    statOne: "ለትኩረት ትምህርት የተሰበሰበ ማህበረሰብ", statTwo: "በጉጉት የተገነባ ትምህርት ቤት", statThree: "ወደፊትን የሚመለከት እይታ",
    footerLine: "K.D.S. Second School — አቅጣጫ ያለው ትምህርት።", telegram: "Telegram ይክፈቱ", contact: "ከ K.D.S. ጋር ይገናኙ", theme: "ገጽታ"
  }
} as const;

const langs: { id: Language; label: string }[] = [
  { id: "en", label: "EN" }, { id: "om", label: "OM" }, { id: "am", label: "አማ" }
];

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const t = useMemo(() => copy[language], [language]);
  const navIds = ["home", "about", "invention", "images"];

  return (
    <div className="min-h-screen overflow-hidden bg-background text-foreground selection:bg-brass selection:text-ink">
      <header className="site-header">
        <a href="#home" className="brand-lockup" aria-label="K.D.S. Second School home">
          <img src="/manus-storage/kds-mark_8bdd93cc.png" alt="" className="brand-mark" />
          <span><strong>K.D.S.</strong><small>SECOND SCHOOL</small></span>
        </a>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Primary navigation">
          {t.nav.map((label, index) => <a key={label} href={`#${navIds[index]}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <div className="language-switcher" aria-label={t.language}>
            <Globe2 size={14} />
            {langs.map((item) => <button key={item.id} className={language === item.id ? "active" : ""} onClick={() => setLanguage(item.id)}>{item.label}</button>)}
          </div>
          <button className="theme-button" onClick={toggleTheme} aria-label={`${t.theme}: ${theme}`}>
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button className="menu-button" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle menu">{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
        </div>
      </header>

      <main>
        <section id="home" className="hero-section">
          <div className="hero-index"><span>00</span><span className="index-line" /><span>{t.index}</span></div>
          <div className="hero-copy">
            <p className="eyebrow reveal">{t.eyebrow}</p>
            <h1 className="display-title reveal delay-1">{t.heroTitle}</h1>
            <p className="hero-body reveal delay-2">{t.heroBody}</p>
            <div className="hero-actions reveal delay-3"><a className="button button-brass" href="#about">{t.explore}<ArrowUpRight size={16} /></a><a className="text-link" href="https://t.me/YALTA_FEODOSIA_KRYMSK_TUAPSE" target="_blank" rel="noreferrer">{t.connect}<ArrowUpRight size={15} /></a></div>
          </div>
          <div className="hero-visual"><img src="/manus-storage/kds-hero_f598a5f8.jpg" alt="Students walking through a modern school courtyard" /><div className="hero-caption"><span>01</span><span>Learning in motion</span></div></div>
          <div className="hero-foot"><span>Est. for the next question</span><span className="scroll-mark">↓</span></div>
        </section>

        <section id="about" className="section about-section">
          <div className="section-index"><span>{t.aboutKicker.split(" /")[0]}</span><span className="vertical-rule" /><span>{t.aboutKicker.split(" /")[1]}</span></div>
          <div className="about-content"><p className="eyebrow">{t.aboutKicker}</p><h2 className="section-title">{t.aboutTitle}</h2><p className="section-body">{t.aboutBody}</p><a className="text-link" href="https://t.me/YALTA_FEODOSIA_KRYMSK_TUAPSE" target="_blank" rel="noreferrer">{t.note}<ArrowUpRight size={15} /></a></div>
          <aside className="note-card"><div className="note-card-top"><span className="node-symbol">◌</span><span>TELEGRAM / PUBLIC</span></div><strong>{t.note}</strong><p>{t.noteBody}</p><a href="https://t.me/YALTA_FEODOSIA_KRYMSK_TUAPSE" target="_blank" rel="noreferrer">{t.telegram}<ArrowUpRight size={15} /></a></aside>
        </section>

        <section id="invention" className="invention-section">
          <div className="invention-image"><img src="/manus-storage/kds-invention_666b16d2.jpg" alt="Student examining a prototype in a school laboratory" /><span className="image-tag">K.D.S. / LABORATORY</span></div>
          <div className="invention-copy"><p className="eyebrow">{t.inventionKicker}</p><h2 className="section-title">{t.inventionTitle}</h2><p className="section-body">{t.inventionBody}</p><a className="button button-outline" href="#images">{t.inventionCta}<ArrowUpRight size={16} /></a></div>
        </section>

        <section className="statement-section"><div className="statement-rule" /><p>{t.statOne}</p><p>{t.statTwo}</p><p>{t.statThree}</p></section>

        <section id="images" className="section images-section">
          <div className="images-intro"><p className="eyebrow">{t.imageKicker}</p><h2 className="section-title">{t.imageTitle}</h2><p className="section-body">{t.imageBody}</p></div>
          <div className="gallery"><figure className="gallery-large"><img src="/manus-storage/kds-campus_e1b1f800.jpg" alt="Students reading in a school library" /><figcaption><span>01</span> The library / first light</figcaption></figure><div className="gallery-aside"><div className="mini-frame"><span>K.D.S.</span><span>2026 — 2027</span></div><p className="gallery-note">A school is not only a building. It is a rhythm of attention, exchange, and return.</p><a className="text-link" href="https://t.me/YALTA_FEODOSIA_KRYMSK_TUAPSE" target="_blank" rel="noreferrer">{t.connect}<ArrowUpRight size={15} /></a></div></div>
        </section>
      </main>

      <footer className="site-footer"><div><a href="#home" className="footer-brand">K.D.S.</a><p>{t.footerLine}</p></div><div className="footer-links"><a href="https://t.me/YALTA_FEODOSIA_KRYMSK_TUAPSE" target="_blank" rel="noreferrer">{t.telegram} <ArrowUpRight size={14} /></a><a href="#about">{t.contact}</a><span>© 2026 K.D.S.</span></div></footer>
    </div>
  );
}
