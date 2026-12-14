import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { HashRouter, useLocation, useNavigate } from "react-router-dom";
import krimice from "./assets/vite.png";
import "./App.scss";

type Section =
    | "uvod"
    | "o-nas"
    | "tridy"
    | "aktivity"
    | "aktuality"
    | "stravovani"
    | "foto"
    | "kontakt";

const NAV: { id: Section; label: string }[] = [
    { id: "uvod", label: "Úvod" },
    { id: "o-nas", label: "O nás" },
    { id: "tridy", label: "Naše třídy" },
    { id: "aktivity", label: "Naše aktivity" },
    { id: "aktuality", label: "Aktuality" },
    { id: "stravovani", label: "Stravování" },
    { id: "foto", label: "Foto" },
    { id: "kontakt", label: "Kontakt" },
];

const navVariants = {
    closed: {
        height: 0,
        opacity: 0,
        transition: { height: { duration: 0.3 }, opacity: { duration: 0.15 } },
        transitionEnd: { visibility: "hidden" as const },
    },
    open: {
        height: "auto",
        opacity: 1,
        visibility: "visible" as const,
        transition: {
            height: { duration: 0.3 },
            opacity: { duration: 0.2, delay: 0.25 },
        },
    },
    desktop: {
        height: "auto",
        opacity: 1,
        visibility: "visible" as const,
    },
};

const NEWS = [
    {
        date: "15. 6. 2026",
        title: "Informační schůzka pro rodiče nově příchozích dětí",
        text: "Informace pro rodiny připravující příchod dítěte do školky.",
        image: "https://s3.eu-central-1.amazonaws.com/tf-prod-mskrimice/data/photo/49226/1528519.jpg",
        imageAlt: "Informační schůzka pro rodiče nově příchozích dětí",
        category: "Pro nové rodiny",
        url: "https://mskrimice.plzen.eu/aktuality/informacni-schuzka-pro-rodice-nove-prichozich-deti-v1/"
    },
    {
        date: "1. 4. 2026",
        title: "Přijaté děti k předškolnímu vzdělávání 2026/2027",
        text: "Zveřejněn seznam přijatých dětí pro nový školní rok.",
        image: "https://s3.eu-central-1.amazonaws.com/tf-prod-mskrimice/migration/PhotoGallery/49224/Images/1513192.jpg",
        imageAlt: "Zahrada mateřské školy v Křimicích",
        category: "Zápis a přijímání",
        url: "https://mskrimice.plzen.eu/aktuality/prijate-deti-k-predskolnimu-vzdelavani-2026-2027-v1/"
    },
    {
        date: "5. 2. 2026",
        title: "Přijímací řízení",
        text: "Aktuální informace k přijímacímu řízení mateřské školy.",
        image: "https://s3.eu-central-1.amazonaws.com/tf-prod-mskrimice/migration/PhotoGallery/49224/Images/1513194.jpg",
        imageAlt: "Budova mateřské školy v Křimicích",
        category: "Zápis a přijímání",
        url: "https://mskrimice.plzen.eu/aktuality/prijimaci-rizeni-materska-skola-plzen-krimice-v1/"
    },
    {
        date: "11. 1. 2026",
        title: "Den otevřených dveří 2026",
        text: "Pozvánka k návštěvě naší mateřské školy.",
        image: "https://s3.eu-central-1.amazonaws.com/tf-prod-mskrimice/migration/PhotoGallery/49224/Images/1513192.jpg",
        imageAlt: "Zahrada a budova mateřské školy",
        category: "Ze života školky",
        url: "https://mskrimice.plzen.eu/aktuality/den-otevrenych-dveri-2026/"
    },
    {
        date: "21. 5. 2025",
        title: "Školní řád",
        text: "Školní řád Mateřské školy Plzeň - Křimice.",
        image: "https://s3.eu-central-1.amazonaws.com/tf-prod-mskrimice/migration/PhotoGallery/49224/Images/1514854.jpg",
        imageAlt: "Prostředí třídy v mateřské škole",
        category: "Dokumenty pro rodiče",
        url: "https://mskrimice.plzen.eu/aktuality/skolni-rad-2024-2025-v1/"
    }
];

const MENU = [
    { day: "Pondělí 14. 12.", items: ["Přesnídávka: dalamánek, sýrová pomazánka, mléko", "Polévka: kuřecí vývar s nudlemi", "Oběd: krůtí na paprice, těstoviny", "Svačina: jablko, bílý jogurt"] },
    { day: "Úterý 15. 12.", items: ["Přesnídávka: chléb s máslem a vejcem, čaj", "Polévka: zeleninová s kuskusem", "Oběd: pečená ryba, bramborová kaše", "Svačina: rohlík, pomazánka z červené řepy"] },
    { day: "Středa 16. 12.", items: ["Přesnídávka: ovesná kaše s hruškou", "Polévka: rajská s rýží", "Oběd: hovězí maso, dušená mrkev, brambory", "Svačina: domácí perník, mléko"] },
    { day: "Čtvrtek 17. 12.", items: ["Přesnídávka: chléb s tvarohovou pomazánkou", "Polévka: bramborová", "Oběd: zeleninové rizoto se sýrem", "Svačina: mandarinka, křehký chléb"] },
    { day: "Pátek 18. 12.", items: ["Přesnídávka: vánočka, kakao", "Polévka: čočková", "Oběd: kuřecí plátek, šťouchané brambory", "Svačina: ovocný salát"] },
];

function Subpage({ page, go }: { page: Section; go: (id: Section) => void }) {
    if (page === "o-nas") {
        return (
            <section className="subpage">
                <div className="subpage__heading">
                    <p className="eyebrow">Mateřská škola Plzeň - Křimice</p>
                    <h1>O nás</h1>
                    <p>Jsme otevřená školka, která dětem nabízí bezpečné prostředí, čas na přirozené učení a mnoho možností k objevování.</p>
                </div>
                <div className="subpage__grid">
                    <article className="info-card"><span className="info-card__icon">◆</span><h2>Naším cílem je pohodová školka</h2><p>Podporujeme samostatnost, spolupráci a radost z poznávání. Každé dítě můžeme vést vlastní cestou k společným zkušenostem.</p></article>
                    <article className="info-card info-card--yellow"><span className="info-card__icon">◎</span><h2>Hra, pohyb a zkušenosti</h2><p>Děti se učí prostřednictvím hry, tvoření, pohybu i každodenních společných činností. Díky tomu mohou objevit své silné stránky.</p></article>
                </div>
            </section>
        );
    }

    if (page === "tridy") {
        return (
            <section className="subpage">
                <div className="subpage__heading"><p className="eyebrow">Věkově přirozené prostředí</p><h1>Naše třídy</h1></div>
                <div className="subpage__grid subpage__grid--three">
                    {[
                        ["Broučci", "Klidné prostředí pro každodenní první objevy, pohyb a společné hry."],
                        ["Včelky", "Třída plná tvoření, přátelských vztahů a nových společných zkušeností."],
                        ["Motýlci", "Příprava na školu pomocí samostatnosti, komunikace a zvídavosti."]
                    ].map(([name, text], i) => (
                        <article className={`class-card class-card--${i + 1}`} key={name}>
                            <h2>{name}</h2><p>{text}</p><button className="text-button" onClick={() => go("foto")}>Podívat se do třídy <span className="link-arrow" aria-hidden="true">→</span></button>
                        </article>
                    ))}
                </div>
            </section>
        );
    }

    if (page === "aktivity") {
        return (
            <section className="subpage">
                <div className="subpage__heading"><p className="eyebrow">Den plný malých kroků</p><h1>Naše aktivity</h1></div>
                <div className="activity-list">
                    {[
                        ["01", "Tvoříme", "Hra a tvoření", "Výtvarka, modelování, pohádky a nápady vznikající z dětské představivosti."],
                        ["02", "Jsme v pohybu", "Pohyb venku", "Chůze přírodou, hry na zahradě a poznávání okolního prostředí."],
                        ["03", "Objevujeme zvuky", "Hudba a tanec", "Rytmus, zpěv, poslech i společné taneční a hudební chvíle."],
                        ["04", "Společně", "Společné projekty", "Tematické akce, tradiční svátky a aktivity napříč třídami."]
                    ].map(([number, label, title, text]) => (
                        <article className="activity-card" key={title}>
                            <span className="activity-card__number">{number}</span>
                            <p className="activity-card__label">{label}</p>
                            <h2>{title}</h2>
                            <p className="activity-card__text">{text}</p>
                            <span className="activity-card__decoration" aria-hidden="true">✿</span>
                        </article>
                    ))}
                </div>
            </section>
        );
    }

    if (page === "aktuality") {
        return (
            <section className="subpage">
                <div className="subpage__heading"><p className="eyebrow">Co je právě nové</p><h1>Aktuality</h1></div>
                <div className="news-page">
                    {NEWS.map((item) => (
                        <a className="news-page__item" key={item.title} href={item.url} target="_blank" rel="noreferrer">
                            <img src={item.image} alt={item.imageAlt} loading="lazy" />
                            <div className="news-page__content">
                                <span className="news__category">{item.category}</span>
                                <time>{item.date}</time>
                                <h2>{item.title}</h2>
                                <p>{item.text}</p>
                                <span className="news-page__read-more">Více informací <span className="link-arrow" aria-hidden="true">↗</span></span>
                            </div>
                        </a>
                    ))}
                </div>
            </section>
        );
    }

    if (page === "stravovani") {
        return (
            <section className="subpage">
                <div className="subpage__heading"><p className="eyebrow">Pestrá a vyvážená strava</p><h1>Stravování</h1></div>
                <div className="subpage__grid">
                    <article className="info-card"><span className="info-card__icon">●</span><h2>Co vaříme</h2><ul><li>Čerstvé ovoce a zelenina</li><li>Mléčné výrobky a cereální pečivo</li><li>Dostatek pitného režimu</li><li>Respektujeme dietní omezení</li></ul></article>
                    <article className="info-card info-card--blue"><span className="info-card__icon">▣</span><h2>Užitečné informace</h2><p>Při potravinových alergiích a speciálních dietách řešíme individuální podmínky po dohodě s vedením školky a školní jídelny.</p><a href="https://mskrimice.plzen.eu/stravovani/" target="_blank" rel="noreferrer" className="text-button">Otevřít informace o stravování <span className="link-arrow" aria-hidden="true">→</span></a></article>
                </div>
            </section>
        );
    }

    if (page === "foto") {
        const photos = [
            ["1516363", "Každý den vaříme speciality z písku"],
            ["1514854", "Obýváček u Broučků"],
            ["1514860", "Správné mytí rukou"],
            ["1514857", "Kapří umývárna"],
            ["1524564", "Hladoví ježci u Broučků"],
            ["1528463", "Komety a vánoční kapři"]
        ];
        return (
            <section className="subpage">
                <div className="subpage__heading"><p className="eyebrow">Momentky ze školkového života</p><h1>Fotogalerie</h1></div>
                <div className="photo-grid">
                    {photos.map(([id, title]) => (
                        <a className="photo-card" href={`https://s3.eu-central-1.amazonaws.com/tf-prod-mskrimice/migration/PhotoGallery/49224/Images/${id}.jpg`} target="_blank" rel="noreferrer" key={id}>
                            <img src={`https://s3.eu-central-1.amazonaws.com/tf-prod-mskrimice/migration/PhotoGallery/49224/Images/${id}.jpg`} alt={title} />
                            <span>{title}</span>
                        </a>
                    ))}
                </div>
            </section>
        );
    }

    return (
        <section className="subpage">
            <div className="subpage__heading"><p className="eyebrow">Rádi vám poradíme</p><h1>Kontakt</h1></div>
            <div className="subpage__grid contact-grid">
                <article className="info-card">
                    <span className="info-card__icon">⌂</span>
                    <h2>Mateřská škola Plzeň - Křimice</h2>
                    <p>Vochovská 25<br />příspěvková organizace</p>
                    <p>IČ: 73739391<br />DIČ: CZ73739391</p>
                </article>
                <article className="info-card info-card--yellow">
                    <span className="info-card__icon">☎</span>
                    <h2>Ozvěte se nám</h2>
                    <p><strong>Škola:</strong> 724 723 126<br /><a href="mailto:skola@mskrimice.plzen-edu.cz">skola@mskrimice.plzen-edu.cz</a></p>
                    <p><strong>Ředitelka Marta Mauleová:</strong><br />724 093 614<br /><a href="mailto:mauleovama@mskrimice.plzen-edu.cz">mauleovama@mskrimice.plzen-edu.cz</a></p>
                </article>
            </div>
            <div className="payment-card"><h2>Čísla účtů pro platby</h2><p><strong>Školné:</strong> 115 - 208 258 029 7/0100</p><p><strong>Stravné:</strong> 115 - 208 271 020 7/0100</p></div>
        </section>
    );
}

function ParentShortcuts({ go, desktop = false }: { go: (id: Section) => void; desktop?: boolean }) {
    return (
        <section className={`parent-shortcuts ${desktop ? "parent-shortcuts--desktop" : "parent-shortcuts--mobile"}`}>
            <div className="parent-shortcuts__grid">
                <button className="parent-shortcut parent-shortcut--classes" onClick={() => go("tridy")}>
                    <span className="parent-shortcut__mark" aria-hidden="true">B</span>
                    <span><strong>Naše třídy</strong><small>Broučci · Včelky · Motýlci</small></span>
                    <span className="parent-shortcut__arrow" aria-hidden="true">↗</span>
                </button>
                <a className="parent-shortcut parent-shortcut--absence" href="https://www.twigsee.com/" target="_blank" rel="noreferrer">
                    <span className="parent-shortcut__mark" aria-hidden="true">✓</span>
                    <span><strong>Omlouvání dětí</strong><small>Aplikace Twigsee</small></span>
                    <span className="parent-shortcut__arrow" aria-hidden="true">↗</span>
                </a>
                <button className="parent-shortcut parent-shortcut--food" onClick={() => go("stravovani")}>
                    <span className="parent-shortcut__mark" aria-hidden="true">♥</span>
                    <span><strong>Stravování</strong><small>Jídelníček a informace</small></span>
                    <span className="parent-shortcut__arrow" aria-hidden="true">↗</span>
                </button>
            </div>
        </section>
    );
}

function AppContent() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(() => window.matchMedia("(max-width: 800px)").matches);
    const [dayIndex, setDayIndex] = useState(0);
    const navRef = useRef<HTMLElement>(null);
    const location = useLocation();
    const navigate = useNavigate();
    const active = NAV.find((item) => item.id === location.pathname.replace(/^\//, ""))?.id ?? "uvod";

    const go = (id: Section) => {
        setMenuOpen(false);
        navigate(`/${id}`);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const visibleDays = MENU.slice(dayIndex, dayIndex + 2);

    useEffect(() => {
        const nav = navRef.current;
        if (!nav || isMobile) return;

        const updatePillWidth = () => {
            const pills = nav.querySelectorAll<HTMLButtonElement>(".pill");
            const widestPill = Math.max(...Array.from(pills, (pill) => {
                const range = document.createRange();
                range.selectNodeContents(pill);
                const style = window.getComputedStyle(pill);
                return range.getBoundingClientRect().width
                    + Number.parseFloat(style.paddingLeft)
                    + Number.parseFloat(style.paddingRight)
                    + Number.parseFloat(style.borderLeftWidth)
                    + Number.parseFloat(style.borderRightWidth);
            }));

            if (Number.isFinite(widestPill)) nav.style.setProperty("--nav-pill-width", `${widestPill}px`);
        };

        updatePillWidth();
        window.addEventListener("resize", updatePillWidth);
        document.fonts.ready.then(updatePillWidth);
        return () => window.removeEventListener("resize", updatePillWidth);
    }, [isMobile]);

    useEffect(() => {
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") setMenuOpen(false);
        };

        const closeOnNavigation = () => {
            setMenuOpen(false);
        };

        document.addEventListener("keydown", closeOnEscape);
        window.addEventListener("hashchange", closeOnNavigation);
        const mobileQuery = window.matchMedia("(max-width: 800px)");
        const updateViewport = (event: MediaQueryListEvent) => {
            setIsMobile(event.matches);
            if (!event.matches) setMenuOpen(false);
        };
        mobileQuery.addEventListener("change", updateViewport);
        return () => {
            document.removeEventListener("keydown", closeOnEscape);
            window.removeEventListener("hashchange", closeOnNavigation);
            mobileQuery.removeEventListener("change", updateViewport);
        };
    }, []);

    return (
        <div className="page">
            <header className="header" id="uvod">
                <a className="brand" href="#uvod" onClick={(e) => { e.preventDefault(); go("uvod"); }}>

                    <img className="brand__logo" src={krimice} alt="" />
                    <span className="brand__text">
                        <strong>MŠ Křimice</strong>
                    </span>
                </a>

                <button
                    className="burger"
                    aria-label={menuOpen ? "Zavřít menu" : "Otevřít menu"}
                    aria-expanded={menuOpen}
                    aria-controls="main-navigation"
                    onClick={() => setMenuOpen((o) => !o)}
                >
                    <span /><span /><span />
                </button>

                <motion.nav
                    ref={navRef}
                    id="main-navigation"
                    className={`nav ${menuOpen ? "nav--open" : ""}`}
                    aria-label="Hlavní navigace"
                    initial={false}
                    animate={isMobile ? (menuOpen ? "open" : "closed") : "desktop"}
                    variants={navVariants}
                >
                    {NAV.map((n, index) => (
                        <motion.button
                            key={n.id}
                            className={`pill ${active === n.id ? "pill--active" : ""}`}
                            animate={isMobile
                                ? menuOpen
                                    ? { opacity: 1, x: 0, transition: { duration: 0.2, delay: 0.34 + index * 0.04 } }
                                    : { opacity: 0, x: -18, transition: { duration: 0.15 } }
                                : { opacity: 1, x: 0 }}
                            onClick={() => go(n.id)}
                        >
                            {n.label}
                        </motion.button>
                    ))}
                </motion.nav>
            </header>

            <main className="main">
                {active === "uvod" ? (
                    <>
                        <section className="home-mobile-intro" aria-label="Vítejte v naší školce">
                            <div className="home-mobile-intro__copy">
                                <span className="home-mobile-intro__mark" aria-hidden="true">✿</span>
                                <div>
                                    <p className="eyebrow">Mateřská škola Plzeň - Křimice</p>
                                    <h1>Každý den plný objevů</h1>
                                </div>
                            </div>
                            <button className="home-photo" onClick={() => go("foto")} aria-label="Prohlédnout fotografie ze školky">
                                <img
                                    src="https://s3.eu-central-1.amazonaws.com/tf-prod-mskrimice/migration/PhotoGallery/49224/Images/1513192.jpg"
                                    alt="Zahrada a budova Mateřské školy Plzeň - Křimice"
                                />
                                <span>Naše školka a zahrada <span className="link-arrow" aria-hidden="true">↗</span></span>
                            </button>
                            <ParentShortcuts go={go} />
                        </section>

                        <ParentShortcuts go={go} desktop />
                        <div className="columns">
                            <section className="col col--news" id="aktuality">
                                <h2 className="title">Aktuality</h2>
                                <div className="news">
                                    {NEWS.slice(0, 3).map((item) => (
                                        <a className="news__item" key={item.title} href={item.url} target="_blank" rel="noreferrer">
                                            <img className="news__image" src={item.image} alt={item.imageAlt} loading="lazy" />
                                            <div className="news__content">
                                                <span className="news__category">{item.category}</span>
                                                <time>{item.date}</time>
                                                <h3>{item.title}</h3>
                                                <p>{item.text}</p>
                                                <span className="news__read-more">Více informací <span className="link-arrow" aria-hidden="true">↗</span></span>
                                            </div>
                                        </a>
                                    ))}
                                </div>
                            </section>

                            <section className="col col--menu" id="jidelnicek">
                                <p className="eyebrow eyebrow--light">Týdenní menu · 14.–18. prosince</p>
                                <h2 className="title">
                                    <span className="title__desktop">Jídelní lístek</span>
                                    <span className="title__mobile">Co bude dobrého?</span>
                                </h2>
                                <div className="menu">
                                    {visibleDays.map((d, i) => (
                                        <div key={d.day} className={`card menu__day ${i === 1 ? "menu__day--second" : ""}`}>
                                            <h3>{d.day}</h3>
                                            <ul>{d.items.map((it) => {
                                                const separator = it.indexOf(":");
                                                return (
                                                    <li key={it}>
                                                        <strong>{it.slice(0, separator)}</strong>
                                                        <span>{it.slice(separator + 1).trim()}</span>
                                                    </li>
                                                );
                                            })}</ul>
                                        </div>
                                    ))}
                                </div>
                                <div className="menu__actions">
                                    <button type="button" className="btn btn--blue btn--small" disabled={dayIndex === 0} onClick={() => setDayIndex((d) => Math.max(0, d - 1))}>← Předchozí dny</button>
                                    <button type="button" className="btn btn--blue btn--small" disabled={dayIndex >= MENU.length - 2} onClick={() => setDayIndex((d) => Math.min(MENU.length - 2, d + 1))}>Další dny →</button>
                                    <button className="link-light" onClick={() => go("stravovani")}>Jsme tu pro vás</button>
                                </div>
                            </section>
                        </div>

                        <section className="about">
                            <p className="eyebrow">Místo pro všechny děti</p>
                            <h2>Každý jsme jiný. Rosteme společně.</h2>
                            <p>Prostor pro zvídavost, hru i klidné tempo. Podporujeme se a vzájemně se respektujeme.</p>
                            <div className="chips">
                                <span className="chip chip--white">Pracujeme si</span>
                                <span className="chip chip--yellow">Objevujeme</span>
                                <span className="chip chip--pink">Rosteme</span>
                            </div>
                        </section>

                        <section className="quick" id="kontakty">
                            <h2>Všechno po ruce</h2>
                            <p>Méně hledání, více času spolu.</p>
                            <ul>
                                <li><button onClick={() => go("o-nas")}>Praktické informace <span className="link-arrow" aria-hidden="true">↗</span></button></li>
                                <li><button onClick={() => go("aktuality")}>Dokumenty ke stažení <span className="link-arrow" aria-hidden="true">↗</span></button></li>
                                <li><button onClick={() => go("kontakt")}>Kontakt na školku <span className="link-arrow" aria-hidden="true">↗</span></button></li>
                            </ul>
                        </section>
                    </>
                ) : (
                    <Subpage page={active} go={go} />
                )}
            </main>

            <footer className="footer">
                <div className="footer__main">
                    <div className="footer__intro">
                        <span className="footer__mark" aria-hidden="true">✿</span>
                        <span className="footer__eyebrow">Místo pro malé objevy</span>
                        <h2>Rosteme spolu.</h2>
                        <p>Mateřská škola Plzeň - Křimice</p>
                    </div>
                    <div className="footer__contact">
                        <h3>Spojte se s námi</h3>
                        <a href="tel:+420724723126"><span aria-hidden="true">☎</span><span>724 723 126</span></a>
                        <a href="mailto:skola@mskrimice.plzen-edu.cz"><span aria-hidden="true">✉</span><span>skola@mskrimice.plzen-edu.cz</span></a>
                        <p><span aria-hidden="true">⌖</span><span>Vochovská 25<br />Plzeň - Křimice</span></p>
                    </div>
                    <div className="footer__links">
                        <h3>Rychlé odkazy</h3>
                        <button onClick={() => go("tridy")}>Naše třídy <span className="link-arrow" aria-hidden="true">↗</span></button>
                        <button onClick={() => go("aktuality")}>Aktuality <span className="link-arrow" aria-hidden="true">↗</span></button>
                        <button onClick={() => go("kontakt")}>Kontakt <span className="link-arrow" aria-hidden="true">↗</span></button>
                    </div>
                    <a className="city" href="https://plzen.eu/" target="_blank" rel="noreferrer" aria-label="Oficiální web města Plzně">
                        <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Logo_of_Pilsen.svg/1280px-Logo_of_Pilsen.svg.png" alt="Město Plzeň" loading="lazy" />
                        <span>Oficiální web města</span>
                        <span className="city__arrow" aria-hidden="true">↗</span>
                    </a>
                </div>
                <div className="footer__bottom">
                    <span>Mateřská škola Plzeň - Křimice</span>
                    <span>Bezpečné místo pro hru, přátelství a objevování.</span>
                </div>
            </footer>
        </div>
    );
}

export default function App() {
    return (
        <HashRouter>
            <AppContent />
        </HashRouter>
    );
}