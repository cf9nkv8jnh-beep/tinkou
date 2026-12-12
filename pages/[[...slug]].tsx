import { useTina } from "tinacms/dist/react";
import client from "../tina/__generated__/client";
import Cadre from "../components/Cadre";
import Sections from "../components/Sections";

export default function Page(props: any) {
  const page: any = useTina(props.page);
  const reglages: any = useTina(props.reglages);
  const p = page.data.page;
  return (
    <Cadre r={reglages.data.reglages} titre={p.title} description={p.description} pages={props.pages}>
      <Sections sections={p.sections} />
    </Cadre>
  );
}

export async function getStaticPaths() {
  const liste = await client.queries.pageConnection({ first: 500 });
  const paths = (liste.data.pageConnection.edges || []).map((e: any) => {
    const b: string[] = e.node._sys.breadcrumbs;
    return { params: { slug: b.join("/") === "accueil" ? [] : b } };
  });
  return { paths, fallback: false };
}

export async function getStaticProps({ params }: any) {
  const slug: string[] = params?.slug || [];
  const relativePath = (slug.length ? slug.join("/") : "accueil") + ".md";
  const page = await client.queries.page({ relativePath });
  const reglages = await client.queries.reglages({ relativePath: "reglages.json" });
  // Liste des pages existantes : le menu masque les liens vers des pages pas encore créées
  const liste = await client.queries.pageConnection({ first: 500 });
  const pages = (liste.data.pageConnection.edges || []).map((e: any) => {
    const b = e.node._sys.breadcrumbs.join("/");
    return b === "accueil" ? "/" : "/" + b + "/";
  });
  return {
    props: {
      pages,
      page: { data: page.data, query: page.query, variables: page.variables },
      reglages: { data: reglages.data, query: reglages.query, variables: reglages.variables },
    },
  };
}
