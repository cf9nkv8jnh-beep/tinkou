import { tinaField } from "tinacms/dist/react";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import { img, lienSite } from "../lib/chemin";
import Questionnaire from "./Questionnaire";

// Couleurs de fond proposées dans Tina (réglables dans « Réglages du site »)
const FONDS: Record<string, string> = {
  blanc: "var(--fond)",
  "sable-clair": "var(--sable-clair)",
  sable: "var(--sable)",
  brun: "var(--brun)",
};
const fond = (s: any, defaut = "blanc") => ({ background: FONDS[s.couleur_fond || (s.fond_colore ? "sable-clair" : defaut)] || FONDS.blanc });
const classeTitre = (s: any) => (s.taille_titre === "grand" ? " titre-grand" : s.taille_titre === "petit" ? " titre-petit" : "");

function Boutons({ s }: { s: any }) {
  if (!s.bouton_texte && !s.bouton2_texte) return null;
  return (
    <p className="boutons">
      {s.bouton_texte && <a className="bouton" href={lienSite(s.bouton_lien)} data-tina-field={tinaField(s, "bouton_texte")}>{s.bouton_texte}</a>}
      {s.bouton2_texte && <a className="bouton" href={lienSite(s.bouton2_lien)} data-tina-field={tinaField(s, "bouton2_texte")}>{s.bouton2_texte}</a>}
    </p>
  );
}

function Centre({ s }: { s: any }) {
  return (
    <section className="bloc centre" style={fond(s)}>
      <div className="conteneur etroit">
        {s.image && <img src={img(s.image)} alt={s.titre || ""} style={{ maxWidth: (s.largeur_image || 100) + "%" }} data-tina-field={tinaField(s, "image")} />}
        {s.titre && <h2 className={classeTitre(s)} data-tina-field={tinaField(s, "titre")}>{s.titre}</h2>}
        {s.texte && <div className="centre-texte" data-tina-field={tinaField(s, "texte")}><TinaMarkdown content={s.texte} /></div>}
        <Boutons s={s} />
      </div>
    </section>
  );
}

function Texte({ s }: { s: any }) {
  const contenu = (
    <>
      {s.titre && <h2 className={classeTitre(s)} data-tina-field={tinaField(s, "titre")}>{s.titre}</h2>}
      {s.contenu && <div data-tina-field={tinaField(s, "contenu")}><TinaMarkdown content={s.contenu} /></div>}
      <Boutons s={s} />
    </>
  );
  const vide = !s.titre && !s.contenu;
  if (s.image && !vide) {
    // Photo bord à bord sur une moitié, texte sur l'autre (comme tinkou.ch)
    return (
      <section className={"texte bord-a-bord" + (s.image_a_gauche ? " inverse" : "") + (s.photo_entiere ? " photo-entiere" : "") + (s.centre ? " aligne-centre" : "")} style={fond(s)}>
        <div className="texte-contenu">{contenu}</div>
        <div className="texte-photo" data-tina-field={tinaField(s, "image")}><img src={img(s.image)} alt={s.titre || ""} loading="lazy" /></div>
      </section>
    );
  }
  return (
    <section className={"bloc texte" + (s.centre ? " aligne-centre" : "")} style={fond(s)}>
      <div className="conteneur etroit">
        {s.image && <img className="texte-image-seule" src={img(s.image)} alt="" loading="lazy" data-tina-field={tinaField(s, "image")} />}
        {contenu}
      </div>
    </section>
  );
}

function Galerie({ s }: { s: any }) {
  return (
    <section className="bloc galerie" style={fond(s)}>
      <div className="conteneur">
        {s.titre && <h2 className={classeTitre(s)} data-tina-field={tinaField(s, "titre")}>{s.titre}</h2>}
        <div className="grille-photos">
          {(s.photos || []).map((ph: string, i: number) => ph && <img key={i} src={img(ph)} alt="" loading="lazy" data-tina-field={tinaField(s, "photos", i)} />)}
        </div>
      </div>
    </section>
  );
}

function Espaces({ s }: { s: any }) {
  return (
    <section className="bloc espaces" style={fond(s)}>
      <div className="conteneur moyen">
        {s.titre && <h2 className={classeTitre(s)} data-tina-field={tinaField(s, "titre")}>{s.titre}</h2>}
        {s.intro && <div className="intro" data-tina-field={tinaField(s, "intro")}><TinaMarkdown content={s.intro} /></div>}
        <div className="cartes" style={{ ["--carte" as any]: FONDS[s.couleur_cartes || "sable"] }}>
          {(s.elements || []).map((e: any, i: number) => e && (
            <article className="carte" key={i} data-tina-field={tinaField(e)}>
              {e.image && <img src={img(e.image)} alt="" loading="lazy" data-tina-field={tinaField(e, "image")} />}
              {e.titre && (
                <ul className="carte-titre" data-tina-field={tinaField(e, "titre")}>
                  {String(e.titre).split("\n").filter((l) => l.trim()).map((l, j) => <li key={j}>{l}</li>)}
                </ul>
              )}
              {e.texte && <div data-tina-field={tinaField(e, "texte")}><TinaMarkdown content={e.texte} /></div>}
              {e.bouton_texte && <a className="bouton contour" href={lienSite(e.bouton_lien)} data-tina-field={tinaField(e, "bouton_texte")}>{e.bouton_texte}</a>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Temoignages({ s }: { s: any }) {
  const avis = (s.avis || []).filter(Boolean);
  const defile = (sens: number, el: HTMLElement | null) => {
    const r = el?.closest(".avis-carte")?.querySelector(".defile") as HTMLElement | null;
    r?.scrollBy({ left: sens * r.clientWidth, behavior: "smooth" });
  };
  return (
    <section className="bloc temoignages" style={fond(s, "sable")}>
      <div className="conteneur moyen">
        {s.titre && <h2 className={classeTitre(s)} data-tina-field={tinaField(s, "titre")}>{s.titre}</h2>}
        <div className="avis-carte" style={{ background: FONDS[s.couleur_carte || "brun"] }}>
          <div className="defile">
            {avis.map((a: any, i: number) => (
              <blockquote key={i} data-tina-field={tinaField(a, "texte")}><TinaMarkdown content={a.texte} /></blockquote>
            ))}
          </div>
          {avis.length > 1 && (
            <div className="fleches">
              <button type="button" className="prec" onClick={(e) => defile(-1, e.currentTarget)}>Précédent</button>
              <button type="button" className="suiv" onClick={(e) => defile(1, e.currentTarget)}>Suivant</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Integration({ s }: { s: any }) {
  const lien: string = s.lien || "";
  let src = lien, ratio = false, h = s.hauteur || 0;
  if (lien.includes("vimeo.com")) { src = `https://player.vimeo.com/video/${lien.split("vimeo.com/").pop()?.split(/[?/]/)[0]}?dnt=1`; ratio = true; }
  else if (lien.includes("youtu")) { const id = lien.includes("v=") ? lien.split("v=")[1].split("&")[0] : lien.split("/").pop(); src = `https://www.youtube-nocookie.com/embed/${id}`; ratio = true; }
  else if (lien.includes("calendar.google")) h = h || 650;
  else if (lien.includes("jotform")) h = h || 900;
  else h = h || 500;
  return (
    <section className="bloc integration" style={fond(s)}>
      <div className="conteneur moyen">
        {s.titre && <h2 className={classeTitre(s)} data-tina-field={tinaField(s, "titre")}>{s.titre}</h2>}
        <div className={ratio ? "video-cadre" : "integration-cadre"} style={ratio ? undefined : { height: h }} data-tina-field={tinaField(s, "lien")}>
          {src && <iframe src={src} title={s.titre || "Contenu intégré"} allow="fullscreen; picture-in-picture" loading="lazy" />}
        </div>
      </div>
    </section>
  );
}

function Video({ s }: { s: any }) {
  const lien: string = s.lien || "";
  const id = lien.split("/").pop()?.split("?")[0].replace("watch?v=", "") || "";
  const plein = !!s.plein_ecran;
  const src = lien.includes("youtu")
    ? `https://www.youtube-nocookie.com/embed/${id}` + (plein ? `?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&modestbranding=1&playsinline=1` : "")
    : `https://player.vimeo.com/video/${id}?dnt=1` + (plein ? "&background=1&autoplay=1&loop=1&muted=1" : "");
  if (plein) {
    return (
      <section className="video-plein" data-tina-field={tinaField(s, "lien")}>
        {id && <iframe src={src} title={s.titre || "Vidéo"} allow="autoplay; fullscreen" tabIndex={-1} />}
      </section>
    );
  }
  return (
    <section className="bloc video" style={fond(s)}>
      <div className="conteneur etroit">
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
        const C = t === "centre" ? Centre : t === "texte" ? Texte : t === "video" ? Video : t === "galerie" ? Galerie : t === "espaces" ? Espaces : t === "temoignages" ? Temoignages : t === "integration" ? Integration : null;
        return C ? <div key={i} data-tina-field={tinaField(s)}><C s={s} /></div> : null;
      })}
    </>
  );
}
