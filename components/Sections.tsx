import { useRef, useState } from "react";
import { tinaField } from "tinacms/dist/react";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import { img, lienSite } from "../lib/chemin";
import Questionnaire from "./Questionnaire";

// Couleurs de fond proposées dans Tina (réglables dans « Réglages du site »)
const FONDS: Record<string, string> = {
  blanc: "var(--fond)",
  "sable-clair": "var(--sable-clair)",
  sable: "var(--sable)",
  "brun-clair": "var(--brun-clair)",
  brun: "var(--brun)",
};
const ALIGNE: Record<string, any> = { centre: { "--aligne": "center", "--ul-marge": "auto" }, gauche: { "--aligne": "left", "--ul-marge": "0" } };
const MOTIF = () => ({ backgroundImage: `url(${img("/uploads/motif-fleurs.png")}),url(${img("/uploads/motif-fleurs-2.png")})`, backgroundRepeat: "no-repeat", backgroundPosition: "left top, right bottom", backgroundSize: "clamp(160px, 24vw, 340px) auto" });
const SURVOL: Record<string, string> = { blanc: "#e6e6e6", "sable-clair": "#cbc1b6", sable: "#baaa98", "brun-clair": "#c3ad95", brun: "#c3ad95" };
const fond = (s: any, defaut = "blanc") => ({ backgroundColor: FONDS[s.couleur_fond || (s.fond_colore ? "sable-clair" : defaut)] || FONDS.blanc, "--bouton2-survol": SURVOL[s.couleur_fond || (s.fond_colore ? "sable-clair" : defaut)] || "#e6e6e6", ...(s.motif ? MOTIF() : {}), ...(ALIGNE[s.alignement] || {}) } as any);
const classeTitre = (s: any) => (s.taille_titre === "grand" ? " titre-grand" : s.taille_titre === "petit" ? " titre-petit" : "");
const Riche = ({ o, champ, className = "" }: { o: any; champ: string; className?: string }) =>
  o?.[champ] ? <div className={"riche " + className} data-tina-field={tinaField(o, champ)}><TinaMarkdown content={o[champ]} /></div> : null;

function Boutons({ s, className = "" }: { s: any; className?: string }) {
  if (!s.bouton_texte && !s.bouton2_texte) return null;
  return (
    <p className={"boutons " + className}>
      {s.bouton_texte && <a className={"bouton" + (s.bouton_style === "contour" ? " contour" : "")} href={lienSite(s.bouton_lien)} data-tina-field={tinaField(s, "bouton_texte")}>{s.bouton_texte}</a>}
      {s.bouton2_texte && <a className={"bouton" + (s.bouton2_style === "plein" ? "" : " contour")} href={lienSite(s.bouton2_lien)} data-tina-field={tinaField(s, "bouton2_texte")}>{s.bouton2_texte}</a>}
    </p>
  );
}

// Titre écrit à la main (animation), à côté du dessin du logo
function TitreManuscrit({ s }: { s: any }) {
  const t = String(s.titre_manuscrit);
  const w = Math.max(320, t.length * 95 + 60);
  return (
    <div className="manuscrit" style={{ maxWidth: "min(100%, " + (s.largeur_image || 100) * 7.3 + "px)" }}>
      {s.image_manuscrit && <img className="manuscrit-dessin" src={img(s.image_manuscrit)} alt="" data-tina-field={tinaField(s, "image_manuscrit")} />}
      <div className="manuscrit-texte">
        <svg viewBox={`0 0 ${w} 230`} role="img" aria-label={t} data-tina-field={tinaField(s, "titre_manuscrit")}>
          <defs><clipPath id="manuscrit-clip"><rect className="manuscrit-rideau" x="0" y="0" width={w} height="230" /></clipPath></defs>
          <text x="20" y="165" clipPath="url(#manuscrit-clip)">{t}</text>
        </svg>
        {s.sous_titre_manuscrit && <p className="manuscrit-sous" data-tina-field={tinaField(s, "sous_titre_manuscrit")}>{s.sous_titre_manuscrit}</p>}
      </div>
    </div>
  );
}

// Colonne centrée : texte du haut, image, texte, boutons (bloc « About 4 » de Jimdo)
function Centre({ s }: { s: any }) {
  return (
    <section className="bloc centre" style={fond(s)}>
      <div className="conteneur">
        {s.titre && <h2 className={"centre-titre" + classeTitre(s)} data-tina-field={tinaField(s, "titre")}>{s.titre}</h2>}
        <Riche o={s} champ="texte_haut" className={"colonne haut" + (s.centre_haut ? " aligne-centre" : "")} />
        {s.manuscrit_actif && s.titre_manuscrit ? <TitreManuscrit s={s} /> : s.image && <img className="centre-image" src={img(s.image)} alt="" style={{ maxWidth: "min(100%, " + (s.largeur_image || 100) * 7.3 + "px)", maxHeight: 548 * Math.max(1, (s.largeur_image || 100) / 100) + "px" }} data-tina-field={tinaField(s, "image")} />}
        <Riche o={s} champ="texte" className={"colonne centre-texte" + (s.centre ? " aligne-centre" : "")} />
        <Boutons s={s} className={"colonne" + (s.centre ? " aligne-centre" : "")} />
      </div>
    </section>
  );
}

function Texte({ s }: { s: any }) {
  const contenu = (
    <>
      {s.titre && <h2 className={classeTitre(s)} data-tina-field={tinaField(s, "titre")}>{s.titre}</h2>}
      <Riche o={s} champ="contenu" />
      <Boutons s={s} />
    </>
  );
  const vide = !s.titre && !s.contenu;
  if (s.image && !vide && s.disposition === "encadree") {
    // Photo encadrée dans sa colonne (bloc « About 1 / 2 » de Jimdo)
    return (
      <section className={"texte encadree-fond" + (s.centre ? " aligne-centre" : "")} style={fond(s)}>
        <div className={"encadree" + (s.image_a_gauche ? " inverse" : "")}>
          <div className="texte-contenu">{contenu}</div>
          <div className="texte-photo" data-tina-field={tinaField(s, "image")}>
            <img src={img(s.image)} alt={s.titre || ""} loading="lazy" style={{ maxWidth: (s.largeur_image || 100) + "%" }} />
          </div>
        </div>
      </section>
    );
  }
  if (s.image && !vide) {
    // Photo bord à bord sur une moitié de l'écran (bloc « Cover » de Jimdo)
    return (
      <section className={"texte bord-a-bord" + (s.image_a_gauche ? " inverse" : "") + (s.photo_entiere ? " photo-entiere" : "") + (s.centre ? " aligne-centre" : "")} style={fond(s)}>
        <div className="texte-contenu">{contenu}</div>
        <div className="texte-photo" data-tina-field={tinaField(s, "image")}><img src={img(s.image)} alt={s.titre || ""} loading="lazy" /></div>
      </section>
    );
  }
  return (
    <section className={"bloc texte" + (s.centre ? " aligne-centre" : "")} style={fond(s)}>
      <div className="conteneur">
        <div className="colonne">
          {s.image && <img className="texte-image-seule" src={img(s.image)} alt="" loading="lazy" data-tina-field={tinaField(s, "image")} />}
          {contenu}
        </div>
      </div>
    </section>
  );
}

// Galerie en mosaïque : rangées de 2 photos, larges et étroites en alternance (bloc « Gallery » de Jimdo)
function Galerie({ s }: { s: any }) {
  const photos: string[] = (s.photos || []).filter(Boolean);
  const rangees: string[][] = [];
  for (let i = 0; i < photos.length; i += 2) rangees.push(photos.slice(i, i + 2));
  return (
    <section className="bloc galerie" style={fond(s)}>
      <div className="galerie-large">
        {s.titre && <h2 className={"aligne-centre" + classeTitre(s)} data-tina-field={tinaField(s, "titre")}>{s.titre}</h2>}
        {rangees.map((r, k) => (
          <div key={k} className={"galerie-rangee " + (k % 2 ? "b" : "a") + (r.length === 1 ? " seule" : "")}>
            {r.map((ph, j) => <img key={j} src={img(ph)} alt="" loading="lazy" data-tina-field={tinaField(s, "photos", k * 2 + j)} />)}
          </div>
        ))}
      </div>
    </section>
  );
}

// Colonnes : cartes beige (ateliers) ou équipe avec photos rondes (bloc « Columns » de Jimdo)
function Espaces({ s }: { s: any }) {
  const equipe = s.style === "equipe";
  return (
    <section className={"bloc espaces" + (equipe ? " equipe" : "")} style={fond(s)}>
      <div className="conteneur">
        {s.titre && <h2 className={classeTitre(s)} data-tina-field={tinaField(s, "titre")}>{s.titre}</h2>}
        <Riche o={s} champ="intro" className="intro" />
        <div className="cartes" style={equipe ? undefined : { ["--carte" as any]: FONDS[s.couleur_cartes || "sable"] }}>
          {(s.elements || []).map((e: any, i: number) => e && (
            <article className="carte" key={i} data-tina-field={tinaField(e)}>
              {e.image && <img src={img(e.image)} alt="" loading="lazy" data-tina-field={tinaField(e, "image")} />}
              {e.titre && (
                <ul className="carte-titre" data-tina-field={tinaField(e, "titre")}>
                  {String(e.titre).split("\n").filter((l) => l.trim()).map((l, j) => <li key={j}>{l}</li>)}
                </ul>
              )}
              <Riche o={e} champ="texte" />
              <Boutons s={e} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// Liste : lignes texte | photo + bouton séparées par un trait, ou blocs empilés (bloc « List » de Jimdo)
function Liste({ s }: { s: any }) {
  const empile = s.disposition === "empile";
  return (
    <section className={"bloc liste " + (empile ? "empile" : "lignes")} style={fond(s)}>
      <div className="conteneur">
        <Riche o={s} champ="intro" className={"liste-intro" + (empile ? " colonne" : "")} />
        {(s.elements || []).map((e: any, i: number) => e && (
          <div className="liste-element" key={i} data-tina-field={tinaField(e)}>
            {empile && e.image && <img className="liste-image" src={img(e.image)} alt="" loading="lazy" data-tina-field={tinaField(e, "image")} />}
            <div className="liste-texte"><Riche o={e} champ="texte" /></div>
            <div className="liste-media">
              {!empile && e.image && <img className="liste-image" src={img(e.image)} alt="" loading="lazy" data-tina-field={tinaField(e, "image")} />}
              <Riche o={e} champ="texte2" />
              <Boutons s={e} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// Bandeau : texte à gauche, bouton à droite (bloc « News » de Jimdo)
function Bandeau({ s }: { s: any }) {
  return (
    <section className="bandeau" style={fond(s, "brun-clair")}>
      <div className="bandeau-contenu">
        <Riche o={s} champ="texte" />
        <Boutons s={s} />
      </div>
    </section>
  );
}

// Carrousel centré avec flèches et points (bloc « Slideshow » de Jimdo)
function Temoignages({ s }: { s: any }) {
  const avis = (s.avis || []).filter(Boolean);
  const [n, setN] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const aller = (k: number) => {
    const i = (k + avis.length) % avis.length;
    setN(i);
    const r = ref.current; if (r) r.scrollTo({ left: i * r.clientWidth, behavior: "smooth" });
  };
  return (
    <section className="bloc temoignages" style={fond(s)}>
      <div className="carrousel">
        {avis.length > 1 && <button type="button" className="fleche g" aria-label="Précédent" onClick={() => aller(n - 1)}><svg viewBox="0 0 24 24" width="28" height="28"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></button>}
        <div className="defile" ref={ref} onScroll={(e) => { const r = e.currentTarget; setN(Math.round(r.scrollLeft / r.clientWidth)); }}>
          {avis.map((a: any, i: number) => (
            <div className="diapo" key={i}>
              {s.titre && <h2 data-tina-field={tinaField(s, "titre")}>{s.titre}</h2>}
              <Riche o={a} champ="texte" className="aligne-centre" />
            </div>
          ))}
        </div>
        {avis.length > 1 && <button type="button" className="fleche d" aria-label="Suivant" onClick={() => aller(n + 1)}><svg viewBox="0 0 24 24" width="28" height="28"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></button>}
      </div>
      {avis.length > 1 && (
        <div className="points">
          {avis.map((_: any, i: number) => <button key={i} type="button" aria-label={`Avis ${i + 1}`} className={i === n ? "actif" : ""} onClick={() => aller(i)} />)}
        </div>
      )}
    </section>
  );
}

function Integration({ s }: { s: any }) {
  const lien: string = s.lien || "";
  let src = lien, ratio = s.hauteur ? 0 : s.ratio || 0, h = s.hauteur || 0;
  if (lien.includes("vimeo.com")) { src = `https://player.vimeo.com/video/${lien.split("vimeo.com/").pop()?.split(/[?/]/)[0]}?dnt=1&quality=1080p`; ratio = ratio || 56.338; }
  else if (lien.includes("youtu")) { const id = lien.includes("v=") ? lien.split("v=")[1].split("&")[0] : lien.split("/").pop(); src = `https://www.youtube-nocookie.com/embed/${id}`; ratio = ratio || 56.25; }
  else if (ratio) h = 0;
  else if (lien.includes("instagram.com")) h = h || 760;
  else if (lien.includes("calendar.google")) h = h || 650;
  else if (lien.includes("jotform")) h = h || 900;
  else h = h || 500;
  return (
    <section className="bloc integration" style={fond(s)}>
      <div className="conteneur">
        {s.titre && <h2 className={classeTitre(s)} data-tina-field={tinaField(s, "titre")}>{s.titre}</h2>}
        <Riche o={s} champ="texte_haut" className={"colonne" + (s.centre ? " aligne-centre" : "")} />
        <div style={{ maxWidth: s.largeur_max || undefined, margin: "0 auto" }}>
          <div className="integration-cadre" style={ratio ? { paddingBottom: ratio + "%", height: 0 } : { height: h }} data-tina-field={tinaField(s, "lien")}>
            {src && <iframe src={src} title={s.titre || "Contenu intégré"} allow="fullscreen; picture-in-picture" loading="lazy" />}
          </div>
        </div>
        <Riche o={s} champ="texte_bas" className="colonne" />
      </div>
    </section>
  );
}

// Vidéo plein écran : démarre sans le son (obligatoire pour la lecture automatique), bouton pour activer le son
function VideoPlein({ s, id, src, youtube }: { s: any; id: string; src: string; youtube: boolean }) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [son, setSon] = useState(false);
  const basculer = () => {
    const w = ref.current?.contentWindow; if (!w) return;
    const on = !son;
    if (youtube) {
      w.postMessage(JSON.stringify({ event: "command", func: on ? "unMute" : "mute", args: [] }), "*");
      if (on) w.postMessage(JSON.stringify({ event: "command", func: "setVolume", args: [100] }), "*");
    } else {
      w.postMessage(JSON.stringify({ method: "setMuted", value: !on }), "*");
      w.postMessage(JSON.stringify({ method: "setVolume", value: on ? 1 : 0 }), "*");
    }
    setSon(on);
  };
  return (
    <section className="video-plein" data-tina-field={tinaField(s, "lien")}>
      {id && <iframe ref={ref} src={youtube ? src + "&enablejsapi=1" : src} title={s.titre || "Vidéo"} allow="autoplay; fullscreen" tabIndex={-1} />}
      {id && !s.sans_bouton_son && (
        <button type="button" className="video-son" onClick={basculer} aria-label={son ? "Couper le son" : "Activer le son"}>
          {son ? (
            <svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0014 8v8a4.5 4.5 0 002.5-4zM14 3.2v2.1a7 7 0 010 13.4v2.1a9 9 0 000-17.6z" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M3 9v6h4l5 5V4L7 9H3zm13.6 3l2.7-2.7-1.4-1.4-2.7 2.7-2.7-2.7-1.4 1.4 2.7 2.7-2.7 2.7 1.4 1.4 2.7-2.7 2.7 2.7 1.4-1.4z" /></svg>
          )}
          <span>{son ? "Couper le son" : "Activer le son"}</span>
        </button>
      )}
    </section>
  );
}

function Video({ s }: { s: any }) {
  const lien: string = s.lien || "";
  const id = lien.split("/").pop()?.split("?")[0].replace("watch?v=", "") || "";
  const plein = !!s.plein_ecran;
  const src = lien.includes("youtu")
    ? `https://www.youtube-nocookie.com/embed/${id}` + (plein ? `?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&modestbranding=1&playsinline=1&vq=hd1080` : "")
    : `https://player.vimeo.com/video/${id}?dnt=1&quality=1080p` + (plein ? "&background=1&autoplay=1&loop=1&muted=1" : "");
  if (plein) return <VideoPlein s={s} id={id} src={src} youtube={lien.includes("youtu")} />;
  return (
    <section className="bloc video" style={fond(s)}>
      <div className="conteneur">
        {s.titre && <h2 className={classeTitre(s)} data-tina-field={tinaField(s, "titre")}>{s.titre}</h2>}
        <div className="video-cadre" data-tina-field={tinaField(s, "lien")}>
          {id && <iframe src={src} title={s.titre || "Vidéo"} allow="fullscreen; picture-in-picture" loading="lazy" />}
        </div>
      </div>
    </section>
  );
}

export default function Sections({ sections }: { sections: any[] }) {
  return (
    <>
      {(sections || []).map((s, i) => {
        if (!s) return null;
        const t = s.__typename?.split("Sections").pop()?.toLowerCase();
        if (t === "questionnaire") return <div key={i} data-tina-field={tinaField(s)}><Questionnaire s={s} style={fond(s, "sable")} /></div>;
        const C = ({ centre: Centre, texte: Texte, video: Video, galerie: Galerie, espaces: Espaces, temoignages: Temoignages, integration: Integration, liste: Liste, bandeau: Bandeau } as any)[t];
        return C ? <div key={i} data-tina-field={tinaField(s)}><C s={s} /></div> : null;
      })}
    </>
  );
}
