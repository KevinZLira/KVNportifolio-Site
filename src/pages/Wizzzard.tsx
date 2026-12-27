import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import DemoPlayer from "../components/wizzzard/DemoPlayer";
import { wizzzard, wizzzardFaq } from "../data/wizzzard";
import {
  getWizzzardPurchaseHref,
  trackWizzzard,
} from "../lib/wizzzardCommerce";
import "./Wizzzard.css";

const examples = [
  {
    task: "Aplicar desfoque",
    before:
      "Abra o painel Efeitos, procure o Desfoque gaussiano e arraste o resultado até o clipe.",
    after:
      "Selecione o clipe, use seu atalho, digite “desfoque” e confirme com Enter.",
  },
  {
    task: "Repetir um efeito",
    before:
      "Volte ao painel e procure de novo o efeito que acabou de usar em outro take.",
    after:
      "Selecione o próximo take e aplique o efeito direto da lista de recentes.",
  },
  {
    task: "Usar uma transição",
    before:
      "Abra a pasta de transições e procure a que você usa em todos os vídeos.",
    after:
      "Salve a transição nos favoritos uma vez. No próximo corte, escolha direto da sua lista.",
  },
];

const shot =
  "https://i.ytimg.com/vi/" + wizzzard.videoId + "/maxresdefault.jpg";
function Capture({
  view,
}: {
  view: "project" | "palette" | "recents" | "clip";
}) {
  return (
    <div className={"capture " + view}>
      <img
        src={shot}
        alt={
          view === "project"
            ? "Busca do WIZZZARD sobre a timeline do Premiere Pro"
            : "Paleta do plugin com Corte arredondado e Desfoque gaussiano nos recentes"
        }
        width="1280"
        height="720"
        loading={view === "project" ? "eager" : "lazy"}
      />
    </div>
  );
}
function Brand() {
  return (
    <Link to="/" aria-label="KVN — página inicial">
      <img src="/logo-kvn-tight.svg" width="78" height="28" alt="KVN" />
    </Link>
  );
}
const reais = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});
function Promo() {
  return (
    <div className="promo">
      <span>
        De <s>{reais.format(wizzzard.originalPrice)}</s> por
      </span>
      <strong>{wizzzard.priceLabel}</strong>
    </div>
  );
}
function Buy({ href, placement }: { href: string; placement: string }) {
  return (
    <a
      className="buy"
      href={href}
      onClick={() =>
        trackWizzzard("checkout_click", {
          placement,
          destination: href.startsWith("https:") ? "checkout" : "email",
        })
      }
    >
      Comprar WIZZZARD
    </a>
  );
}

export default function Wizzzard() {
  const { search } = useLocation();
  const [example, setExample] = useState(examples[0]);
  const heroRef = useRef<HTMLElement>(null);
  const [stickyVisible, setStickyVisible] = useState(false);
  const [zoom, setZoom] = useState(false);
  const purchaseHref = useMemo(() => getWizzzardPurchaseHref(search), [search]);
  const checkoutAvailable = purchaseHref.startsWith("https:");

  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    );
    const previousDescription = description?.content;
    document.title = "WIZZZARD — Efeitos e transições a um atalho | KVN";
    if (description)
      description.content =
        "Busque e aplique efeitos e transições no Adobe Premiere Pro. Atalho configurável, favoritos e histórico. WIZZZARD por R$ 39,90, em pagamento único.";
    document.body.classList.add("kvn-storefront-active");
    trackWizzzard("product_view");
    return () => {
      document.title = previousTitle;
      if (description && previousDescription !== undefined)
        description.content = previousDescription;
      document.body.classList.remove("kvn-storefront-active");
    };
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) =>
        setStickyVisible(
          !entry.isIntersecting && entry.boundingClientRect.bottom < 0,
        ),
      { threshold: 0 },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="wz">
      <header>
        <div className="wrap row">
          <Brand />
          <nav>
            <a href="#recursos">Funcionalidades</a>
            <a href="#instalacao">Instalação</a>
            <a href="#duvidas">FAQ</a>
          </nav>
          <Buy href={purchaseHref} placement="header" />
        </div>
      </header>
      <main>
        <section id="inicio" ref={heroRef} className="wrap grid hero">
          <div className="pitch">
            <div className="label">
              WIZZZARD <span>/</span> ADOBE PREMIERE PRO
            </div>
            <h1>
              Aplique efeitos
              <br />
              sem trocar <br />
              de painel.
            </h1>
            <p>
              Selecione o clipe, use seu atalho e digite o nome do efeito ou da
              transição. Aperte Enter e continue editando.
            </p>
            <div className="row action">
              <Buy href={purchaseHref} placement="hero" />
              <Promo />
            </div>
            <small>
              Pagamento único · Acesso vitalício
              {!checkoutAvailable && " · Por e-mail"}
            </small>
          </div>
          <figure className="mainshot">
            <button
              type="button"
              aria-pressed={zoom}
              aria-label="Ampliar busca do plugin"
              onClick={() => {
                setZoom(!zoom);
                trackWizzzard("demo_open", {
                  placement: "hero",
                  view: zoom ? "project" : "palette",
                });
              }}
            >
              <Capture view={zoom ? "palette" : "project"} />
              <span>{zoom ? "Ver projeto" : "Ampliar busca"}</span>
            </button>
          </figure>
          <small className="platform">
            Windows e macOS · Premiere Pro com suporte a CEP
          </small>
        </section>
        <section id="fluxo" className="tone">
          <div className="wrap">
            <h2>O mesmo corte, por dois caminhos.</h2>
            <div className="tabs" role="group" aria-label="Tarefa">
              {examples.map((item) => (
                <button
                  key={item.task}
                  aria-pressed={item === example}
                  onClick={() => {
                    setExample(item);
                    trackWizzzard("demo_open", {
                      placement: "comparison",
                      task: item.task,
                    });
                  }}
                >
                  {item.task}
                </button>
              ))}
            </div>
            <div className="grid compare" aria-live="polite">
              {[example.before, example.after].map((body, i) => (
                <article key={body}>
                  <h3>{i ? "Com WIZZZARD" : "Fluxo tradicional"}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
            <div className="row end">
              <p>
                A busca abre sobre o projeto e pode fechar sozinha depois de
                aplicar.
              </p>
              <Buy href={purchaseHref} placement="workflow" />
            </div>
          </div>
        </section>
        <section className="wrap" id="recursos">
          <article className="grid story">
            <div>
              <h2>Busque pelo nome.</h2>
              <p>
                Quer desfocar um rosto? Digite “desfoque” e aplique o efeito no
                clipe selecionado. Seus painéis ficam no lugar.
              </p>
            </div>
            <figure>
              <Capture view="palette" />
            </figure>
          </article>
          <article className="grid story reverse">
            <div>
              <h2>Repita o efeito no próximo take.</h2>
              <p>
                Escolha o último efeito nos recentes. Se ele faz parte de toda
                edição, marque a estrela para guardar nos favoritos.
              </p>
            </div>
            <figure>
              <Capture view="recents" />
            </figure>
          </article>
          <article className="grid story">
            <div>
              <h2>Você escolhe a tecla.</h2>
              <p>
                Defina uma tecla ou combinação para abrir a busca sem mudar os
                atalhos que já usa.
              </p>
            </div>
            <figure>
              <img
                src={wizzzard.shortcutImage}
                width="600"
                height="430"
                loading="lazy"
                alt="Exemplo de atalho configurado no painel do Windows"
              />
            </figure>
          </article>
        </section>
        <section className="tone" id="instalacao">
          <div className="wrap">
            <h2>Da compra ao primeiro efeito.</h2>
            <ol className="grid steps">
              <li>
                <h3>Receba os arquivos</h3>
                <p>
                  Você recebe o plugin e o guia de instalação por e-mail e
                  WhatsApp.
                </p>
              </li>
              <li>
                <h3>Instale no seu sistema</h3>
                <p>
                  No Windows, feche o Premiere e rode o instalador. No Mac, siga
                  a instalação manual da extensão CEP e reinicie o Premiere.
                </p>
              </li>
              <li>
                <h3>Defina seu atalho</h3>
                <p>
                  No Windows, abra Janela › Extensões › KVN Console - Atalhos.
                  No Mac, use Atalhos de Apps com o título KVN Console.
                </p>
              </li>
            </ol>
            <p className="tech">
              O plugin ainda aparece como KVN Console nos menus. A extensão
              requer Premiere Pro 14+ e CEP 9+.{" "}
              <a href={"mailto:" + wizzzard.supportEmail}>
                Confirme sua versão com a KVN
              </a>
              . Licença pessoal, sem chave de ativação.
            </p>
          </div>
        </section>
        <section id="oferta">
          <div className="wrap grid">
            <div>
              <h2>WIZZZARD</h2>
              <p>
                Busca de efeitos e transições, favoritos, histórico e atalho
                personalizável no Premiere Pro.
              </p>
              <Capture view="clip" />
            </div>
            <div className="price">
              <div className="label">LICENÇA PESSOAL</div>
              <Promo />
              <h3>
                Economize{" "}
                {reais.format(wizzzard.originalPrice - wizzzard.price)}
              </h3>
              <p>Pagamento único com acesso vitalício.</p>
              <p>
                Instale nos seus computadores com Windows ou macOS. Sem chave de
                ativação e sem mensalidade.
              </p>
              <Buy href={purchaseHref} placement="offer" />
              <small>
                {checkoutAvailable
                  ? "Você pode comprar apenas o WIZZZARD."
                  : "O botão abre seu e-mail com o pedido pronto para enviar."}
              </small>
            </div>
          </div>
        </section>
        <section className="wrap extras" id="complementos">
          <h2>Complete seu workflow.</h2>
          <p>
            Conheça os adicionais opcionais da KVN. O WIZZZARD funciona sozinho.
          </p>
          <div className="grid">
            <article>
              <DemoPlayer
                placement="copy"
                videoId={wizzzard.copyVideoId}
                title="Copy & Pasta no Premiere"
              />
              <h3>Copy &amp; Pasta</h3>
              <p>
                Copie uma imagem do navegador e cole na timeline. Pule a etapa
                de salvar e importar o arquivo manualmente.
              </p>
            </article>
            <article>
              <div className="safe">
                <img
                  src={wizzzard.safeAreaImage}
                  width="380"
                  height="1025"
                  loading="lazy"
                  alt="Guias para Instagram Reels e TikTok no painel Safe Area"
                />
              </div>
              <h3>Safe Area</h3>
              <p>
                Confira se a interface do Reels ou do TikTok vai cobrir seus
                textos. Ajuste a posição e oculte as guias antes de exportar.
              </p>
            </article>
          </div>
          <div className="row end">
            <p>
              {checkoutAvailable
                ? "No checkout, você decide quais adicionais incluir."
                : "Se quiser um adicional, peça os valores por e-mail."}
            </p>
            <Buy href={purchaseHref} placement="extras" />
          </div>
        </section>
        <section id="duvidas" className="wrap grid">
          <div>
            <h2>Dúvidas frequentes</h2>
            <a href={"mailto:" + wizzzard.supportEmail}>Falar com a KVN</a>
          </div>
          <div>
            {wizzzardFaq.map((q) => (
              <details key={q.question}>
                <summary>{q.question}</summary>
                <p>{q.answer}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="tone">
          <div className="wrap grid closing">
            <div>
              <h2>Seu próximo efeito, direto na timeline.</h2>
              <div className="row action">
                <Buy href={purchaseHref} placement="final" />
                <Promo />
              </div>
              <small>Pagamento único · Acesso vitalício</small>
            </div>
            <Capture view="palette" />
          </div>
        </section>
      </main>
      <footer className="wrap row">
        <Brand />
        <small>© Kevin Lira</small>
        <a href={"mailto:" + wizzzard.supportEmail}>Suporte</a>
      </footer>
      {stickyVisible && (
        <div className="dock row">
          <Promo />
          <Buy href={purchaseHref} placement="mobile-sticky" />
        </div>
      )}
    </div>
  );
}
