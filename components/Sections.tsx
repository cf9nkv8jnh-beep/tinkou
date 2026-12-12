import { tinaField } from "tinacms/dist/react";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import { img, lienSite } from "../lib/chemin";

function Centre({ s }: { s: any }) {
  return (
    <section className={"bloc centre" + (s.fond_colore ? " fond-2" : "")}>
      <div className="conteneur etroit">
        {s.image && <img src={img(s.image)} alt={s.titre || ""} style={{ maxWidth: (s.largeur_image || 100) + "%" }} data-tina-field={tinaField(s, "image")} />}
        {s.titre && <h2 data-tina-field={tinaField(s, "titre")}>{s.titre}</h2>}
        {s.texte && <div className="centre-texte" data-tina-field={tinaField(s, "texte")}><TinaMarkdown content={s.texte} /></div>}
      </div>
    </section>
  );
}

function Texte({ s }: { s: any }) {
  const avecImage = !!s.image;
  return (
    <section className={"bloc texte" + (s.fond_colore ? " fond-2" : "")}>
      <div className={"conteneur" + (avecImage ? " deux-colonnes" + (s.image_a_gauche ? " inverse" : "") : "")}>
        <div>
          {s.titre && <h2 data-tina-field={tinaField(s, "titre")}>{s.titre}</h2>}
          <div data-tina-field={tinaField(s, "contenu")}><TinaMarkdown content={s.contenu} /></div>
          {s.bouton_texte && (
            <p className="boutons">
              <a className="bouton" href={lienSite(s.bouton_lien)} data-tina-field={tinaField(s, "bouton_texte")}>{s.bouton_texte}</a>
              {s.bouton2_texte && <a className="bouton contour" href={lienSite(s.bouton2_lien)} data-tina-field={tinaField(s, "bouton2_texte")}>{s.bouton2_texte}</a>}
            </p>
          )}
        </div>
        {avecImage && <img src={img(s.image)} alt={s.titre || ""} loading="lazy" data-tina-field={tinaField(s, "image")} />}
      </div>
    </section>
  );
}

function Galerie({ s }: { s: any }) {
  return (
    <section className={"bloc galerie" + (s.fond_colore ? " fond-2" : "")}>
      <div className="conteneur">
        {s.titre && <h2 data-tina-field={tinaField(s, "titre")}>{s.titre}</h2>}
        <div className="grille-photos">
          {(s.photos || []).map((ph: string, i: number) => ph && <img key={i} src={img(ph)} alt="" loading="lazy" data-tina-field={tinaField(s, "photos", i)} />)}
        </div>
      </div>
    </section>
  );
}

function Espaces({ s }: { s: any }) {
  return (
    <section className={"bloc espaces" + (s.fond_colore ? " fond-2" : "")}>
      <div className="conteneur">
        {s.titre && <h2 data-tina-field={tinaField(s, "titre")}>{s.titre}</h2>}
        {s.intro && <div className="intro" data-tina-field={tinaField(s, "intro")}><TinaMarkdown content={s.intro} /></div>}
        <div className="cartes">
          {(s.elements || []).map((e: any, i: number) => e && (
            <article className="carte" key={i} data-tina-field={tinaField(e)}>
              {e.image && <img src={img(e.image)} alt="" loading="lazy" data-tina-field={tinaField(e, "image")} />}
              {e.titre && <h3 data-tina-field={tinaField(e, "titre")}>{e.titre}</h3>}
              {e.texte && <div data-tina-field={tinaField(e, "texte")}><TinaMarkdown content={e.texte} /></div>}
              {e.bouton_texte && <a className="bouton" href={lienSite(e.bouton_lien)} data-tina-field={tinaField(e, "bouton_texte")}>{e.bouton_texte}</a>}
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
    const r = el?.closest(".conteneur")?.querySelector(".defile") as HTMLElement | null;
    r?.scrollBy({ left: sens * r.clientWidth, behavior: "smooth" });
  };
  return (
    <section className={"bloc temoignages" + (s.fond_colore ? " fond-2" : "")}>
      <div className="conteneur etroit">
        {s.titre && <h2 data-tina-field={tinaField(s, "titre")}>{s.titre}</h2>}
        <div className="defile">
          {avis.map((a: any, i: number) => (
            <blockquote key={i} data-tina-field={tinaField(a, "texte")}><TinaMarkdown content={a.texte} /></blockquote>
          ))}
        </div>
        {avis.length > 1 && (
          <div className="fleches">
            <button type="button" aria-label="Avis précédent" onClick={(e) => defile(-1, e.currentTarget)}>←</button>
            <button type="button" aria-label="Avis suivant" onClick={(e) => defile(1, e.currentTarget)}>→</button>
          </div>
        )}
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
    <section className={"bloc integration" + (s.fond_colore ? " fond-2" : "")}>
      <div className="conteneur etroit">
        {s.titre && <h2 data-tina-field={tinaField(s, "titre")}>{s.titre}</h2>}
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
  const fond = !!s.plein_ecran;
  const src = lien.includes("youtu")
    ? `https://www.youtube-nocookie.com/embed/${id}` + (fond ? `?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&modestbranding=1&playsinline=1` : "")
    : `https://player.vimeo.com/video/${id}?dnt=1` + (fond ? "&background=1&autoplay=1&loop=1&muted=1" : "");
  if (fond) {
    return (
      <section className="video-plein" data-tina-field={tinaField(s, "lien")}>
        {id && <iframe src={src} title={s.titre || "Vidéo"} allow="autoplay; fullscreen" tabIndex={-1} />}
      </section>
    );
  }
  return (
    <section className={"bloc video" + (s.fond_colore ? " fond-2" : "")}>
      <div className="conteneur etroit">
        {s.titre && <h2 data-tina-field={tinaField(s, "titre")}>{s.titre}</h2>}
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
        const C = t === "centre" ? Centre : t === "texte" ? Texte : t === "video" ? Video : t === "galerie" ? Galerie : t === "espaces" ? Espaces : t === "temoignages" ? Temoignages : t === "integration" ? Integration : null;
        return C ? <div key={i} data-tina-field={tinaField(s)}><C s={s} /></div> : null;
      })}
    </>
  );
}
