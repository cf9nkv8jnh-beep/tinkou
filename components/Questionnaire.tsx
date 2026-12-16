import { useState } from "react";
import { tinaField } from "tinacms/dist/react";
import { TinaMarkdown } from "tinacms/dist/rich-text";

// Formulaire en plusieurs étapes (ex. « Retour d'expérience »).
// Les réponses sont envoyées par e-mail via FormSubmit (gratuit, sans compte) à l'adresse choisie dans Tina.
export default function Questionnaire({ s, style }: { s: any; style: any }) {
  const questions = (s.questions || []).filter(Boolean);
  const total = questions.length;
  const [etape, setEtape] = useState(0);
  const [rep, setRep] = useState<Record<number, any>>({});
  const [etat, setEtat] = useState<"" | "envoi" | "ok" | "erreur">("");
  const q = questions[etape];

  const changer = (v: any) => { setRep({ ...rep, [etape]: v }); setErreurChamp(""); };
  const basculer = (o: string) => {
    const liste: string[] = rep[etape] || [];
    changer(liste.includes(o) ? liste.filter((x) => x !== o) : [...liste, o]);
  };
  const vide = (i: number) => { const v = rep[i]; return v === undefined || v === "" || (Array.isArray(v) && !v.length); };
  const [erreurChamp, setErreurChamp] = useState("");
  const emailValide = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v || "").trim());
  const verifier = () => {
    if (!q) return "";
    if ((q.obligatoire) && vide(etape)) return "Ce champ est obligatoire";
    if (q.type === "email" && !vide(etape) && !emailValide(rep[etape])) return "Merci d'entrer une adresse e-mail valide";
    return "";
  };

  const envoyer = async () => {
    const donnees: Record<string, string> = { _subject: s.sujet_email || "Nouveau retour d'expérience", _template: "table", _captcha: "false" };
    questions.forEach((x: any, i: number) => { const v = rep[i]; donnees[`${i + 1}. ${x.question}`] = Array.isArray(v) ? v.join(", ") : v ?? ""; });
    if (!s.email_reception) { setEtat("ok"); return; } // aperçu : pas d'adresse, rien n'est envoyé
    setEtat("envoi");
    try {
      const r = await fetch("https://formsubmit.co/ajax/" + s.email_reception, {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(donnees),
      });
      setEtat(r.ok ? "ok" : "erreur");
    } catch { setEtat("erreur"); }
  };

  return (
    <section className={"bloc questionnaire" + (s.taille === "grand" ? "" : " compact")} style={style}>
      <div className="conteneur moyen">
        {s.titre && <h2 data-tina-field={tinaField(s, "titre")}>{s.titre}</h2>}
        {s.intro && <div className="intro-q" data-tina-field={tinaField(s, "intro")}><TinaMarkdown content={s.intro} /></div>}
        <div className="avis-carte q-carte" style={{ background: s.couleur_carte ? `var(--${s.couleur_carte})` : "var(--brun)" }}>
          {etat === "ok" ? (
            <p className="q-merci" data-tina-field={tinaField(s, "merci")}>{s.merci || "Merci pour votre retour !"}</p>
          ) : q ? (
            <form noValidate onSubmit={(e) => { e.preventDefault(); const err = verifier(); setErreurChamp(err); if (err) return; etape < total - 1 ? setEtape(etape + 1) : envoyer(); }}>
              <div className="q-progression">
                <div className="q-barre"><span style={{ width: `${((etape + 1) / total) * 100}%` }} /></div>
                <span>{etape + 1} / {total}</span>
              </div>
              <fieldset data-tina-field={tinaField(q)}>
                <legend>{q.question}{q.obligatoire ? " *" : ""}</legend>
                {(q.type === "cases" || q.type === "choix") && (q.options || []).filter(Boolean).map((o: string, i: number) => (
                  <label key={i} className="q-option">
                    <input
                      type={q.type === "cases" ? "checkbox" : "radio"} name={"q" + etape}
                      checked={q.type === "cases" ? (rep[etape] || []).includes(o) : rep[etape] === o}
                      onChange={() => (q.type === "cases" ? basculer(o) : changer(o))}
                    />
                    <span>{o}</span>
                  </label>
                ))}
                {q.type === "note" && (
                  <div className="q-notes">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button type="button" key={n} className={rep[etape] >= n ? "plein" : ""} onClick={() => changer(n)} aria-label={`${n} sur 5`}>★</button>
                    ))}
                  </div>
                )}
                {q.type === "texte" && <textarea rows={5} value={rep[etape] || ""} onChange={(e) => changer(e.target.value)} />}
                {q.type === "ligne" && <input className="q-ligne" type="text" value={rep[etape] || ""} onChange={(e) => changer(e.target.value)} />}
                {q.type === "email" && <input className={"q-ligne" + (erreurChamp ? " q-invalide" : "")} type="email" autoComplete="email" value={rep[etape] || ""} onChange={(e) => changer(e.target.value)} aria-invalid={!!erreurChamp} />}
                {erreurChamp && <p className="q-champ-erreur" role="alert">{erreurChamp}</p>}
              </fieldset>
              {etat === "erreur" && <p className="q-erreur">L'envoi n'a pas fonctionné. Merci de réessayer plus tard.</p>}
              <div className="fleches">
                <button type="button" className="prec" disabled={etape === 0} onClick={() => { setErreurChamp(""); setEtape(etape - 1); }}>Précédent</button>
                <button type="submit" className="suiv" disabled={etat === "envoi"}>{etape < total - 1 ? "Suivant" : etat === "envoi" ? "Envoi…" : "Envoyer"}</button>
              </div>
            </form>
          ) : (
            <p>Ajoutez des questions dans l'éditeur.</p>
          )}
        </div>
      </div>
    </section>
  );
}
