import { useTina } from "tinacms/dist/react";
import client from "../tina/__generated__/client";
import Cadre from "../components/Cadre";
import Sections from "../components/Sections";

export default function Accueil(props: any) {
  const page: any = useTina(props.page);
  const reglages: any = useTina(props.reglages);
  const p = page.data.page;
  return (
    <Cadre r={reglages.data.reglages} titre={p.title} description={p.description}>
      <Sections sections={p.sections} />
    </Cadre>
  );
}

export async function getStaticProps() {
  const page = await client.queries.page({ relativePath: "accueil.md" });
  const reglages = await client.queries.reglages({ relativePath: "reglages.json" });
  return {
    props: {
      page: { data: page.data, query: page.query, variables: page.variables },
      reglages: { data: reglages.data, query: reglages.query, variables: reglages.variables },
    },
  };
}
