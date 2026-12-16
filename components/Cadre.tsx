import Head from "next/head";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { tinaField } from "tinacms/dist/react";
import { img, lienSite } from "../lib/chemin";

const ICONE_FB = (<svg viewBox="0 0 24 24" width="26" height="26"><path fill="currentColor" d="M14 8V6c0-.9.6-1 1-1h2V1.5h-3c-3.3 0-4 2.4-4 4V8H7.5v3.6H10V22h4V11.6h3l.5-3.6z"/></svg>);
const ICONE_IG = (<svg viewBox="0 0 24 24" width="26" height="26"><path fill="currentColor" d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 100 12.4 6.2 6.2 0 000-12.4zM12 16a4 4 0 110-8 4 4 0 010 8zm6.4-11.8a1.4 1.4 0 100 2.9 1.4 1.4 0 000-2.9z"/></svg>);

export default function Cadre({ r, titre, description, children, pages }: any) {
  // Un lien interne vers une page qui n'existe pas encore est masqué du menu
  const existe = (l?: string) => !pages || !l || !l.startsWith("/") || pages.includes(l.split(/[?#]/)[0].replace(/\/?$/, "/"));
  // Apparition en fondu des textes et images au défilement (comme sur Jimdo)
  useEffect(() => {
    const els = Array.from(document.querySelectorAll("main section h1, main section h2, main section h3, main section .riche, main section img, main section .boutons, main section .carte, main section .liste-element, main .video-plein"));
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver((entrees) => entrees.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -60px 0px" });
    els.forEach((el) => { if (el.getBoundingClientRect().top > window.innerHeight) { el.classList.add("fondu"); io.observe(el); } });
    return () => io.disconnect();
  });
  const chemin = (useRouter().asPath.split(/[?#]/)[0].replace(/\/?$/, "/"));
  const actif = (l?: string) => !!l && l.startsWith("/") && (l === "/" ? chemin === "/" : chemin.startsWith(l));
  const k = r.couleurs || {};
  const vars = [
    k.texte && `--texte:${k.texte}`, k.boutons && `--accent:${k.boutons}`, k.sable_clair && `--sable-clair:${k.sable_clair}`,
    k.sable && `--sable:${k.sable}`, k.brun_clair && `--brun-clair:${k.brun_clair}`, k.brun && `--brun:${k.brun}`, k.menu_deroulant && `--menu-deroulant:${k.menu_deroulant}`,
    r.alignement === "gauche" && "--aligne:left;--ul-marge:0",
  ].filter(Boolean).join(";");
  return (
    <>
      <Head>
        <title>{titre ? `${titre} | ${r.nom}` : r.nom}</title>
        {description && <meta name="description" content={description} />}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href={img("/uploads/favicon.png")} />
        {r.mention_demo && <meta name="robots" content="noindex" />}
      </Head>
      {vars && <style>{`:root{${vars}}`}</style>}
      {r.mention_demo && <div className="demo">Aperçu du futur site. Le site actuel reste tinkou.ch.</div>}
      <header className="entete">
        {r.logo && (
          <a className="marque" href={img("/")} data-tina-field={tinaField(r, "logo")}>
            <img src={img(r.logo)} alt={r.nom} />
          </a>
        )}
        <input type="checkbox" id="menu-ouvert" className="menu-case" aria-label="Menu" />
        <label htmlFor="menu-ouvert" className="menu-bouton" aria-hidden="true"><span></span></label>
        <nav className="menu" data-tina-field={tinaField(r, "menu")}>
          <ul>
            {(r.menu || []).filter((x: any) => x && existe(x.lien)).map((m: any, i: number) => (
              <li key={i} className={m.sous_menu?.length ? "a-sous" : ""}>
                <a href={m.lien ? lienSite(m.lien) : undefined} tabIndex={0} aria-current={actif(m.lien) || (m.sous_menu || []).some((x: any) => actif(x?.lien)) ? "page" : undefined}>{m.texte}</a>
                {!!m.sous_menu?.length && (
                  <ul className="deroulant">
                    {m.sous_menu.filter((x: any) => x && existe(x.lien)).map((sm: any, j: number) => (
                      <li key={j} className={sm.sous_menu?.length ? "a-sous" : ""}>
                        <a href={sm.lien ? lienSite(sm.lien) : undefined} tabIndex={0} aria-current={sm.lien && sm.lien === chemin ? "page" : undefined}>{sm.texte}</a>
                        {!!sm.sous_menu?.length && (
                          <ul className="deroulant niveau3">
                            {sm.sous_menu.filter(Boolean).map((ss: any, k: number) => (
                              <li key={k}><a href={lienSite(existe(ss.lien) ? ss.lien : sm.lien)} aria-current={ss.lien === chemin ? "page" : undefined}>{ss.texte}</a></li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <div className="reseaux">
            {r.facebook && <a href={r.facebook} aria-label="Facebook" data-tina-field={tinaField(r, "facebook")}>{ICONE_FB}</a>}
            {r.instagram && <a href={r.instagram} aria-label="Instagram" data-tina-field={tinaField(r, "instagram")}>{ICONE_IG}</a>}
          </div>
        </nav>
        {r.logo_droite && (
          <a className="logo-droite" href={img("/")} aria-label={"Accueil " + (r.nom || "")} data-tina-field={tinaField(r, "logo_droite")}>
            <img src={img(r.logo_droite)} alt={r.nom} />
          </a>
        )}
      </header>
      <main>{children}</main>
      <footer className={"pied" + (r.motif_pied ? " avec-motif" : "")} style={r.motif_pied ? { backgroundImage: `url(${img("/uploads/motif-fleurs.png")}),url(${img("/uploads/motif-fleurs-2.png")})` } : undefined}>
        <div className="pied-reseaux">
          {r.facebook && <a href={r.facebook} aria-label="Facebook" data-tina-field={tinaField(r, "facebook")}>{ICONE_FB}</a>}
          {r.instagram && <a href={r.instagram} aria-label="Instagram" data-tina-field={tinaField(r, "instagram")}>{ICONE_IG}</a>}
        </div>
        <p className="pied-liens">
          <a href={lienSite("/mentions-legales/")} aria-current={chemin === "/mentions-legales/" ? "page" : undefined}>Mentions légales</a>
          <a href={lienSite("/politique-de-confidentialite/")} aria-current={chemin === "/politique-de-confidentialite/" ? "page" : undefined}>Politique de confidentialité</a>
        </p>
      </footer>
    </>
  );
}
