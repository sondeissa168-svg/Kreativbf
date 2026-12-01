import { useMemo, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  Camera,
  Check,
  ChevronDown,
  CirclePlay,
  Clapperboard,
  Menu,
  MessageCircle,
  Search,
  Sparkles,
  Star,
  Video,
  X,
} from "lucide-react";

import "../kreativbf.css";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KreativBF — Le talent créatif au service des marques" },
      {
        name: "description",
        content:
          "Trouvez des créateurs UGC au Burkina Faso, découvrez leurs portfolios et préparez vos briefs de campagne.",
      },
    ],
  }),
  component: KreativBFHome,
});

type Creator = {
  id: number;
  name: string;
  city: string;
  specialty: string;
  initials: string;
  tone: string;
  category: string;
  description: string;
  projects: string;
  rating: string;
};

const creators: Creator[] = [
  {
    id: 1,
    name: "Aïcha Traoré",
    city: "Bobo-Dioulasso",
    specialty: "Beauté & lifestyle",
    initials: "AT",
    tone: "peach",
    category: "Beauté",
    description: "Des vidéos naturelles qui mettent en valeur les produits du quotidien.",
    projects: "12 projets démo",
    rating: "Portfolio exemple",
  },
  {
    id: 2,
    name: "Moussa Kaboré",
    city: "Ouagadougou",
    specialty: "Tech & gadgets",
    initials: "MK",
    tone: "blue",
    category: "Technologie",
    description: "Démonstrations produit, unboxing et formats courts pédagogiques.",
    projects: "8 projets démo",
    rating: "Portfolio exemple",
  },
  {
    id: 3,
    name: "Djeneba Sanou",
    city: "Bobo-Dioulasso",
    specialty: "Mode & accessoires",
    initials: "DS",
    tone: "lilac",
    category: "Mode",
    description: "Mise en scène de tenues, accessoires et petites marques locales.",
    projects: "15 projets démo",
    rating: "Portfolio exemple",
  },
  {
    id: 4,
    name: "Issouf Ouedraogo",
    city: "Ouagadougou",
    specialty: "Food & restaurants",
    initials: "IO",
    tone: "mint",
    category: "Gastronomie",
    description: "Images appétissantes, séquences cuisine et découverte de lieux.",
    projects: "9 projets démo",
    rating: "Portfolio exemple",
  },
];

const categories = ["Tous", "Beauté", "Technologie", "Mode", "Gastronomie"];

function KreativBFHome() {
  const [activeCategory, setActiveCategory] = useState("Tous");
  const [search, setSearch] = useState("");
  const [selectedCreator, setSelectedCreator] = useState<Creator | null>(null);
  const [modal, setModal] = useState<"brief" | "creator" | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const filteredCreators = useMemo(() => {
    const term = search.trim().toLowerCase();
    return creators.filter((creator) => {
      const matchesCategory = activeCategory === "Tous" || creator.category === activeCategory;
      const matchesSearch =
        !term ||
        `${creator.name} ${creator.city} ${creator.specialty}`.toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  function openBrief() {
    setSubmitted(false);
    setModal("brief");
    setMobileMenuOpen(false);
  }

  function handleBriefSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const summary = [
      "Brief KreativBF — demande de démonstration",
      `Entreprise : ${String(form.get("business") || "Non renseigné")}`,
      `Secteur : ${String(form.get("sector") || "Non renseigné")}`,
      `Besoin : ${String(form.get("need") || "Non renseigné")}`,
      `Budget : ${String(form.get("budget") || "À discuter")}`,
      `Détails : ${String(form.get("details") || "Aucun détail")}`,
    ].join("\n");
    try {
      window.localStorage.setItem("kreativbf-demo-brief", summary);
    } catch {
      // The form still confirms locally when browser storage is unavailable.
    }
    setSubmitted(true);
  }

  return (
    <div className="kb-site">
      <div className="kb-topline">
        <span>Le réseau créatif du Burkina Faso</span>
        <span className="kb-topline-right"><span className="kb-live-dot" /> Lancement en préparation</span>
      </div>

      <header className="kb-header">
        <a className="kb-brand" href="#accueil" aria-label="KreativBF, accueil">
          <span className="kb-brand-mark"><span /><span /><span /></span>
          <span>Kreativ<span>BF</span></span>
        </a>
        <nav className={mobileMenuOpen ? "kb-nav kb-nav-open" : "kb-nav"} aria-label="Navigation principale">
          <a href="#fonctionnement" onClick={() => setMobileMenuOpen(false)}>Comment ça marche</a>
          <a href="#createurs" onClick={() => setMobileMenuOpen(false)}>Les créateurs</a>
          <a href="#marques" onClick={() => setMobileMenuOpen(false)}>Pour les marques</a>
          <button className="kb-nav-mobile-cta" onClick={openBrief}>Déposer un brief <ArrowUpRight size={16} /></button>
        </nav>
        <div className="kb-header-actions">
          <button className="kb-link-button" onClick={() => { setModal("creator"); setMobileMenuOpen(false); }}>Devenir créateur</button>
          <button className="kb-button kb-button-dark kb-header-cta" onClick={openBrief}>Déposer un brief <ArrowUpRight size={16} /></button>
        </div>
        <button className="kb-menu-toggle" aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"} onClick={() => setMobileMenuOpen((value) => !value)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main id="accueil">
        <section className="kb-hero">
          <div className="kb-hero-copy">
            <div className="kb-eyebrow"><span className="kb-eyebrow-star"><Sparkles size={13} /></span> CRÉATIVITÉ LOCALE. IMPACT RÉEL.</div>
            <h1>Les bonnes idées<br />méritent <span>les bons créateurs.</span></h1>
            <p className="kb-hero-text">KreativBF connecte les marques aux créateurs de contenu du Burkina Faso. Trouvez le bon talent, présentez votre projet et donnez vie à vos campagnes.</p>
            <div className="kb-hero-actions">
              <a className="kb-button kb-button-primary" href="#createurs">Trouver un créateur <ArrowUpRight size={17} /></a>
              <button className="kb-button kb-button-outline" onClick={openBrief}>Présenter mon projet <ArrowRight size={17} /></button>
            </div>
            <div className="kb-hero-proof">
              <div className="kb-avatar-stack" aria-hidden="true"><span>AT</span><span>MK</span><span>DS</span><span>IO</span></div>
              <div><strong>Un réseau de talents en construction</strong><small>Créateurs, marques et idées réunis.</small></div>
            </div>
          </div>

          <div className="kb-hero-art" aria-label="Illustration de créateurs et de contenus de marque">
            <div className="kb-art-orbit kb-orbit-one" />
            <div className="kb-art-orbit kb-orbit-two" />
            <div className="kb-art-sun" />
            <div className="kb-art-sticker kb-sticker-top"><Sparkles size={15} /> Création locale</div>
            <div className="kb-phone-card">
              <div className="kb-phone-top"><span /> <span>UGC / 01</span><span>•••</span></div>
              <div className="kb-phone-visual">
                <div className="kb-visual-backdrop" />
                <div className="kb-visual-person"><div className="kb-person-hair" /><div className="kb-person-face" /><div className="kb-person-body" /></div>
                <div className="kb-product-bottle"><span>PURE</span></div>
                <div className="kb-visual-spark spark-a">✳</div><div className="kb-visual-spark spark-b">✦</div>
              </div>
              <div className="kb-phone-caption"><span>Une marque. Une histoire.</span><strong>À raconter ensemble.</strong></div>
              <div className="kb-phone-controls"><span /><span /><span /><span /></div>
            </div>
            <div className="kb-art-sticker kb-sticker-left"><Camera size={16} /> Portfolio créateur</div>
            <div className="kb-floating-card kb-floating-video"><div className="kb-mini-play"><CirclePlay size={22} /></div><div><strong>Vidéo produit</strong><small>Format court · Démo</small></div><ArrowUpRight size={15} /></div>
            <div className="kb-floating-card kb-floating-match"><span className="kb-match-icon"><BadgeCheck size={18} /></span><div><strong>Le bon match</strong><small>Marque × Créateur</small></div></div>
            <div className="kb-art-dot dot-one" /><div className="kb-art-dot dot-two" />
          </div>
          <div className="kb-hero-bottom"><span>01 — DÉCOUVRIR</span><span>DU TALENT À LA CAMPAGNE <ArrowDownRight size={14} /></span></div>
        </section>

        <section className="kb-trust-strip" aria-label="Domaines de création">
          <span>LES CONTENUS QUI FONT LA DIFFÉRENCE</span>
          <div><Camera size={17} /> Photo & vidéo</div>
          <div><Clapperboard size={17} /> UGC & storytelling</div>
          <div><Clapperboard size={17} /> Réseaux sociaux</div>
          <div><BriefcaseBusiness size={17} /> Marques locales</div>
        </section>

        <section className="kb-section kb-how" id="fonctionnement">
          <div className="kb-section-heading">
            <div><div className="kb-eyebrow">SIMPLE COMME UNE BONNE RENCONTRE</div><h2>De votre idée<br />à <span>votre campagne.</span></h2></div>
            <p>Pas besoin de chercher partout. KreativBF structure la rencontre entre votre besoin et le talent qui peut le réaliser.</p>
          </div>
          <div className="kb-steps-grid">
            <article className="kb-step-card"><span className="kb-step-number">01</span><div className="kb-step-icon step-blue"><Search size={23} /></div><h3>Explorez les talents</h3><p>Parcourez les profils, les spécialités et les exemples de créations.</p><a href="#createurs">Voir les créateurs <ArrowUpRight size={15} /></a></article>
            <article className="kb-step-card"><span className="kb-step-number">02</span><div className="kb-step-icon step-coral"><MessageCircle size={23} /></div><h3>Présentez votre brief</h3><p>Décrivez votre marque, votre objectif, votre format et votre budget.</p><button onClick={openBrief}>Préparer un brief <ArrowUpRight size={15} /></button></article>
            <article className="kb-step-card"><span className="kb-step-number">03</span><div className="kb-step-icon step-yellow"><Video size={23} /></div><h3>Créez ensemble</h3><p>Échangez sur les livrables, validez le contenu et faites avancer votre campagne.</p><a href="#marques">Voir le parcours <ArrowUpRight size={15} /></a></article>
          </div>
        </section>

        <section className="kb-creators-section" id="createurs">
          <div className="kb-section-heading kb-creators-heading">
            <div><div className="kb-eyebrow">LE TALENT EST TOUT PRÈS</div><h2>Des créateurs qui<br /><span>ont quelque chose à dire.</span></h2></div>
            <p>Explorez quelques profils de démonstration qui illustrent les talents que KreativBF veut réunir.</p>
          </div>
          <div className="kb-creator-tools">
            <div className="kb-search"><Search size={17} /><input aria-label="Rechercher un créateur" placeholder="Nom, ville ou spécialité…" value={search} onChange={(event) => setSearch(event.target.value)} /></div>
            <div className="kb-filters" aria-label="Filtrer les créateurs">{categories.map((category) => <button key={category} className={activeCategory === category ? "kb-filter active" : "kb-filter"} onClick={() => setActiveCategory(category)}>{category}</button>)}</div>
          </div>
          <div className="kb-creator-grid">
            {filteredCreators.map((creator) => <article className="kb-creator-card" key={creator.id}>
              <div className={`kb-creator-portrait ${creator.tone}`}><span className="kb-portrait-halo" /><span className="kb-portrait-head">{creator.initials}</span><span className="kb-portrait-caption">KBF / CREATOR</span><span className="kb-demo-tag">EXEMPLE</span></div>
              <div className="kb-creator-info"><div className="kb-creator-name-row"><div><h3>{creator.name}</h3><span>{creator.city}</span></div><span className="kb-creator-arrow"><ArrowUpRight size={17} /></span></div><p>{creator.specialty}</p><div className="kb-creator-meta"><span>{creator.projects}</span><span>{creator.rating}</span></div><button className="kb-profile-link" onClick={() => setSelectedCreator(creator)}>Voir le profil <ArrowRight size={15} /></button></div>
            </article>)}
            {filteredCreators.length === 0 && <div className="kb-empty-state"><Search size={24} /><strong>Aucun profil trouvé</strong><span>Essayez une autre recherche ou une autre catégorie.</span><button onClick={() => { setSearch(""); setActiveCategory("Tous"); }}>Réinitialiser les filtres</button></div>}
          </div>
          <p className="kb-demo-disclaimer">Les profils et portfolios affichés ici sont des exemples de démonstration, pas des créateurs déjà inscrits.</p>
        </section>

        <section className="kb-brand-cta" id="marques">
          <div className="kb-cta-pattern" />
          <div className="kb-cta-copy"><div className="kb-eyebrow kb-eyebrow-light">VOUS AVEZ UNE MARQUE À FAIRE GRANDIR ?</div><h2>Votre prochain<br />contenu commence <em>ici.</em></h2><p>Présentez votre besoin. Nous construisons le réseau pour vous aider à trouver le bon créateur.</p><button className="kb-button kb-button-light" onClick={openBrief}>Déposer un brief <ArrowUpRight size={17} /></button></div>
          <div className="kb-cta-visual"><div className="kb-cta-ring ring-one" /><div className="kb-cta-ring ring-two" /><div className="kb-cta-note"><span>BRIEF / 001</span><strong>Une idée<br />à transformer.</strong><div><span /><span /><span /></div></div><div className="kb-cta-sticker">LET'S<br />CREATE <ArrowUpRight size={18} /></div></div>
        </section>

        <section className="kb-model-section">
          <div className="kb-model-copy"><div className="kb-eyebrow">UN MODÈLE CLAIR</div><h2>Une plateforme<br />qui avance <span>avec vous.</span></h2><p>KreativBF prévoit une commission de 15 % sur les commandes réalisées via la plateforme. Les conditions seront présentées clairement avant toute transaction.</p></div>
          <div className="kb-model-card"><div className="kb-model-top"><span>MODÈLE DE COMMISSION</span><BadgeCheck size={19} /></div><div className="kb-model-number">15<span>%</span></div><strong>Sur une commande finalisée</strong><p>Pas de frais cachés annoncés. Les modalités exactes seront communiquées avant le lancement des transactions.</p><div className="kb-model-line"><span /><span /></div><small>TRANSPARENCE · COLLABORATION · CRÉATION</small></div>
        </section>

        <section className="kb-final-strip"><div className="kb-final-mark"><span className="kb-brand-mark"><span /><span /><span /></span></div><div><span>LES IDÉES PRENNENT FORME ENSEMBLE.</span><strong>Faites partie du réseau KreativBF.</strong></div><button onClick={() => { setModal("creator"); setSubmitted(false); }}>Rejoindre le réseau <ArrowUpRight size={17} /></button></section>
      </main>

      <footer className="kb-footer"><a className="kb-brand" href="#accueil"><span className="kb-brand-mark"><span /><span /><span /></span><span>Kreativ<span>BF</span></span></a><p>Le talent créatif au service des marques du Burkina Faso.</p><div><a href="#fonctionnement">Fonctionnement</a><a href="#createurs">Créateurs</a><a href="#marques">Entreprises</a></div><small>© 2026 KreativBF. Prototype de lancement.</small></footer>

      {selectedCreator && <div className="kb-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedCreator(null); }}><section className="kb-modal kb-profile-modal" role="dialog" aria-modal="true" aria-labelledby="profile-title"><button className="kb-modal-close" aria-label="Fermer" onClick={() => setSelectedCreator(null)}><X size={19} /></button><div className={`kb-modal-avatar ${selectedCreator.tone}`}>{selectedCreator.initials}</div><div className="kb-eyebrow">PROFIL DE DÉMONSTRATION</div><h2 id="profile-title">{selectedCreator.name}</h2><p className="kb-profile-location">{selectedCreator.specialty} · {selectedCreator.city}</p><p>{selectedCreator.description}</p><div className="kb-profile-detail"><span>Portfolio</span><strong>{selectedCreator.projects}</strong></div><div className="kb-profile-detail"><span>Statut</span><strong>Exemple de profil</strong></div><button className="kb-button kb-button-primary kb-full-button" onClick={() => { setSelectedCreator(null); openBrief(); }}>Préparer un brief pour ce profil <ArrowUpRight size={16} /></button></section></div>}

      {modal && <div className="kb-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setModal(null); }}><section className="kb-modal" role="dialog" aria-modal="true" aria-labelledby="form-title"><button className="kb-modal-close" aria-label="Fermer" onClick={() => setModal(null)}><X size={19} /></button>
        {submitted ? <div className="kb-success-state"><div className="kb-success-icon"><Check size={28} /></div><div className="kb-eyebrow">DEMANDE PRÉPARÉE</div><h2 id="form-title">Votre idée est<br /><span>bien notée.</span></h2><p>Ce formulaire est encore en mode prototype : aucune demande n'a été envoyée à une équipe ou à un créateur. Votre récapitulatif a été conservé localement sur cet appareil si le navigateur l'autorise.</p><button className="kb-button kb-button-primary kb-full-button" onClick={() => setModal(null)}>J'ai compris <Check size={16} /></button></div> : <>
          <div className="kb-eyebrow">{modal === "brief" ? "PARLONS DE VOTRE PROJET" : "REJOINDRE LE RÉSEAU"}</div>
          <h2 id="form-title">{modal === "brief" ? <>Présentez votre <span>projet.</span></> : <>Votre talent a sa <span>place ici.</span></>}</h2>
          <p className="kb-modal-intro">{modal === "brief" ? "Quelques informations pour cadrer votre besoin." : "L'inscription créateur sera ouverte au lancement. Laissez les informations de démonstration ci-dessous."}</p>
          <form className="kb-form" onSubmit={handleBriefSubmit}>
            <label>{modal === "brief" ? "Nom de l'entreprise / marque" : "Votre nom"}<input name="business" placeholder={modal === "brief" ? "Ex. : Ma boutique" : "Ex. : Aïcha Traoré"} required /></label>
            <label>Votre secteur<select name="sector" defaultValue=""><option value="" disabled>Choisir un secteur</option><option>Beauté & bien-être</option><option>Mode & accessoires</option><option>Alimentation & restauration</option><option>Technologie</option><option>Commerce & services</option><option>Création de contenu</option><option>Autre</option></select></label>
            <label>{modal === "brief" ? "Quel contenu recherchez-vous ?" : "Votre spécialité"}<select name="need" defaultValue=""><option value="" disabled>Choisir un besoin</option><option>Vidéo UGC</option><option>Photo produit</option><option>Présentation / témoignage</option><option>Reels & TikTok</option><option>Création de contenu</option><option>Autre</option></select></label>
            <label>Budget indicatif<input name="budget" placeholder="Ex. : 10 000 à 25 000 FCFA" /></label>
            <label className="kb-form-wide">Quelques détails<textarea name="details" rows={3} placeholder="Décrivez votre idée, votre objectif ou votre expérience…" /></label>
            <button className="kb-button kb-button-primary kb-full-button" type="submit">Préparer ma demande <ArrowUpRight size={16} /></button>
          </form>
          <p className="kb-form-note"><BadgeCheck size={14} /> Prototype sans compte, sans paiement et sans envoi de données à un serveur.</p>
        </>}
      </section></div>}
    </div>
  );
}
