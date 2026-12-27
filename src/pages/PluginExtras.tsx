import { usePluginMotion } from "./usePluginMotion";
import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Wizzzard.css";

const products = {
  "copy-pasta": {
    name: "Copy & Pasta",
    text: "Copie uma imagem do navegador e cole direto na timeline, sem salvar e importar o arquivo manualmente.",
    steps: [
      "Copie a imagem no navegador ou em outro aplicativo.",
      "Posicione o indicador de reprodução no ponto da sequência em que a imagem deve entrar.",
      "Use o Copy & Pasta para inserir a imagem no projeto nesse ponto.",
    ],
  },
  "safe-area": {
    name: "Safe Area",
    text: "Veja onde a interface do Reels e do TikTok pode cobrir seu vídeo e ajuste os textos antes de exportar.",
    steps: [
      "Abra o painel e escolha Instagram Reels, TikTok ou as duas guias.",
      "Ajuste a intensidade e confira a posição dos textos e logos na sequência.",
      "Use a opção de ocultar as guias antes de exportar.",
    ],
  },
};
type Product = keyof typeof products;
function Art({ slug }: { slug: Product }) {
  return (
    <div aria-hidden="true" className={"poster " + slug}>
      {slug === "copy-pasta" ? (
        <>
          <div className="paper">
            <i />
          </div>
          <b>Ctrl + V</b>
          <div className="tracks">
            <i />
            <i />
            <i />
          </div>
        </>
      ) : (
        <>
          <div className="vertical">
            <div>
              ÁREA
              <br />
              SEGURA
            </div>
          </div>
          <b>9:16</b>
        </>
      )}
    </div>
  );
}
export function Extras() {
  const { search } = useLocation();
  return (
    <div className="grid">
      {(Object.keys(products) as Product[]).map((slug) => (
        <article key={slug}>
          <Link className="more" to={"/plugins/" + slug + search}>
            <Art slug={slug} />
            <h3>{products[slug].name}</h3>
            <p>{products[slug].text}</p>
            <span>Conhecer {products[slug].name}</span>
          </Link>
        </article>
      ))}
    </div>
  );
}
export default function PluginExtras({ slug }: { slug: Product }) {
  usePluginMotion();
  const { search } = useLocation(),
    product = products[slug];
  useEffect(() => {
    const title = document.title;
    document.title = product.name + " para Premiere Pro | KVN";
    document.body.classList.add("kvn-storefront-active");
    window.scrollTo(0, 0);
    return () => {
      document.title = title;
      document.body.classList.remove("kvn-storefront-active");
    };
  }, [product]);
  return (
    <main className="wz detail">
      <div className="wrap">
        <Link to={"/plugins/wizzzard" + search + "#complementos"}>
          Voltar aos plugins KVN
        </Link>
        <div className="grid">
          <div>
            <div className="label">KVN / PREMIERE PRO</div>
            <h1>{product.name}</h1>
            <p>{product.text}</p>
          </div>
          <Art slug={slug} />
        </div>
        <h2>Como usar</h2>
        <ol className="steps grid">
          {product.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <Link className="buy" to={"/plugins/wizzzard" + search + "#comprar"}>
          Ver ofertas KVN
        </Link>
      </div>
    </main>
  );
}
