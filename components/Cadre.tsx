import Head from "next/head";
import { tinaField } from "tinacms/dist/react";
import { img, lienSite } from "../lib/chemin";

export default function Cadre({ r, titre, description, children }: any) {
  return (
    <>
      <Head>
        <title>{titre ? `${titre} | ${r.nom}` : r.nom}</title>
        {description && <meta name="description" content={description} />}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href={img("/uploads/favicon.png")} />
        {r.mention_demo && <meta name="robots" content="noindex" />}
      </Head>
      {r.mention_demo && <div className="demo">Aperçu du futur site. Le site actuel reste tinkou.ch.</div>}
      <header className="entete">
        <a className="marque" href={img("/")} data-tina-field={tinaField(r, "logo")}>
          {r.logo ? <img src={img(r.logo)} alt={r.nom} /> : r.nom}
        </a>
        <input type="checkbox" id="menu-ouvert" className="menu-case" aria-label="Menu" />
        <label htmlFor="menu-ouvert" className="menu-bouton" aria-hidden="true"><span></span></label>
        <nav className="menu" data-tina-field={tinaField(r, "menu")}>
          {(r.menu || []).map((m: any, i: number) => m && (
            <div className="menu-groupe" key={i}>
              <a href={lienSite(m.lien)}>{m.texte}</a>
              {(m.sous_menu || []).filter(Boolean).map((sm: any, j: number) => <a className="sous" key={j} href={lienSite(sm.lien)}>{sm.texte}</a>)}
            </div>
          ))}
        </nav>
      </header>
      <main>{children}</main>
      <footer className="pied">
        <div className="pied-grille">
          <div><strong data-tina-field={tinaField(r, "nom")}>{r.nom}</strong></div>
          <div data-tina-field={tinaField(r, "adresse")}>{r.adresse}</div>
          <div>
            {r.telephone && <><a href={"tel:" + r.telephone.replace(/\s/g, "")} data-tina-field={tinaField(r, "telephone")}>{r.telephone}</a><br /></>}
            {r.email && <><a href={"mailto:" + r.email} data-tina-field={tinaField(r, "email")}>{r.email}</a><br /></>}
            {r.instagram && <a href={r.instagram}>Instagram</a>} {r.facebook && <a href={r.facebook}>Facebook</a>}
          </div>
        </div>
        <p className="copyright"><a href={lienSite("/mentions-legales/")}>Mentions légales</a> · <a href={lienSite("/politique-de-confidentialite/")}>Politique de confidentialité</a><br />© {new Date().getFullYear()} {r.nom}</p>
      </footer>
    </>
  );
}
