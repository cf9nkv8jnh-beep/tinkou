import { tinaField } from "tinacms/dist/react";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import { img } from "../lib/chemin";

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
              <a className="bouton" href={s.bouton_lien || "#"} data-tina-field={tinaField(s, "bouton_texte")}>{s.bouton_texte}</a>
              {s.bouton2_texte && <a className="bouton contour" href={s.bouton2_lien || "#"} data-tina-field={tinaField(s, "bouton2_texte")}>{s.bouton2_texte}</a>}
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

function Video({ s }: { s: any }) {
  const lien: string = s.lien || "";
  const id = lien.split("/").pop()?.split("?")[0].replace("watch?v=", "") || "";
  const src = lien.includes("youtu") ? `https://www.youtube-nocookie.com/embed/${id}` : `https://player.vimeo.com/video/${id}?dnt=1`;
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
        const C = t === "centre" ? Centre : t === "texte" ? Texte : t === "video" ? Video : t === "galerie" ? Galerie : null;
        return C ? <div key={i} data-tina-field={tinaField(s)}><C s={s} /></div> : null;
      })}
    </>
  );
}
