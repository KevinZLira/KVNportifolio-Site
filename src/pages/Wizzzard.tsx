import { usePluginMotion } from "./usePluginMotion";
import Reviews from "../components/wizzzard/Reviews";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Extras } from "./PluginExtras";
import { wizzzard, wizzzardFaq } from "../data/wizzzard";
import {
  bundles,
  getBundleHref,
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
];

const shot =
  "https://i.ytimg.com/vi/" + wizzzard.videoId + "/maxresdefault.jpg";
const vslId = import.meta.env.VITE_WIZZZARD_VSL_ID;
function Capture({ view }: { view: "project" | "palette" | "recents" }) {
  const recent = view === "recents";
  const project = view === "project";
  return (
    <div className={"capture " + view}>
      <img
        src={
          project
            ? shot
            : recent
              ? "/products/wizzzard/recents.png"
              : "/products/wizzzard/search.png"
        }
        alt={
          project
            ? "Busca do WIZZZARD sobre a timeline do Premiere Pro"
            : recent
              ? "Corte arredondado e Ultra Key na lista de efeitos recentes"
              : "Busca por arredondar com o resultado Corte arredondado"
        }
        width={project ? 1280 : recent ? 546 : 559}
        height={project ? 720 : recent ? 269 : 198}
        loading={project ? "eager" : "lazy"}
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
  usePluginMotion();
  const { search, hash } = useLocation();
  useEffect(() => {
    if (hash)
      document
        .getElementById(hash === "#oferta" ? "comprar" : hash.slice(1))
        ?.scrollIntoView();
  }, [hash]);
  const [example, setExample] = useState(examples[0]);
  const plansRef = useRef<HTMLElement>(null);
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
    const plans = plansRef.current;
    const vault = document.getElementById("vault");
    if (!plans || !vault) return;
    const observer = new IntersectionObserver(() => {
      const bounds = vault.getBoundingClientRect();
      setStickyVisible(
        hero.getBoundingClientRect().bottom <= 0 &&
          (bounds.bottom <= 0 || bounds.top >= window.innerHeight) &&
          plans.getBoundingClientRect().top >= window.innerHeight,
      );
    });
    observer.observe(hero);
    observer.observe(plans);
    observer.observe(vault);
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
            {vslId ? (
              <iframe
                className="vsl"
                title="WIZZZARD no Premiere Pro"
                src={
                  "https://www.youtube-nocookie.com/embed/" +
                  encodeURIComponent(vslId)
                }
                allowFullScreen
              />
            ) : (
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
            )}{" "}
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
              <h2>
                <b>1</b>
                <span>
                  Busque
                  <br />
                  pelo nome.
                </span>
              </h2>
              <p>
                Digite “arredondar” e pressione Enter para aplicar Corte
                arredondado ao clipe selecionado.
              </p>
            </div>
            <figure>
              <Capture view="palette" />
            </figure>
          </article>
          <article className="grid story reverse">
            <div>
              <h2>
                <b>2</b>
                <span>
                  Escolha qualquer outro efeito muito mais rapidamente.
                </span>
              </h2>
              <p>
                Os efeitos recentes aparecem primeiro na busca. Para repetir um
                deles em outro clipe, basta selecionar o efeito na lista.
              </p>
            </div>
            <figure>
              <Capture view="recents" />
            </figure>
          </article>
          <article className="grid story">
            <div>
              <h2>
                <b>3</b>
                <span>
                  Você escolhe
                  <br />a tecla.
                </span>
              </h2>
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
        <Reviews />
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
        <section id="vault" className="vault">
          <div className="wrap grid">
            <div className="vault-copy">
              <h2>Quer testar os plugins KVN?</h2>
              <h3>O KVN Vault é <strong>100% gratuito.</strong></h3>
              <p>
                Organize transições, efeitos sonoros (SFX), memes e outros
                arquivos em uma biblioteca dentro do Premiere Pro. Busque pelo nome, confira a prévia e
                adicione o que quiser à timeline.
              </p>
              <a
                className="buy"
                href={
                  "mailto:" +
                  wizzzard.supportEmail +
                  "?subject=" +
                  encodeURIComponent("Quero o KVN Vault gratuito") +
                  "&body=" +
                  encodeURIComponent(
                    "Olá! Gostaria de receber o link de instalação do KVN Vault gratuito para o Premiere Pro.",
                  )
                }
              >
                Quero o KVN Vault grátis
              </a>
              <small>
                Solicite por e-mail. Não é preciso comprar o WIZZZARD.
              </small>
            </div>
            <img
              src="/products/kvn-vault.webp"
              width="1440"
              height="1080"
              loading="lazy"
              decoding="async"
              alt="Biblioteca do KVN Vault com pastas, busca e prévia de um fundo para adicionar à timeline"
            />
          </div>
        </section>
        <section className="wrap extras" id="complementos">
          <h2>Complete seu workflow.</h2>
          <p>Conheça as outras ferramentas da KVN para o Premiere Pro.</p>
          <Extras />
        </section>
        <section
          className="tone"
          id="comprar"
          ref={plansRef}
          aria-label="Ofertas KVN"
        >
          <div className="wrap grid plans">
            <article className="plan">
              <div className="label">OFERTA INDIVIDUAL</div>
              <h2>WIZZZARD</h2>
              <p>Aplique efeitos e transições sem sair da timeline.</p>
              <div className="cost">
                <Promo />
                <b>
                  Economize{" "}
                  {reais.format(wizzzard.originalPrice - wizzzard.price)}
                </b>
              </div>
              <ul>
                <li>Busca pelo nome do efeito ou da transição</li>
                <li>Favoritos e efeitos recentes</li>
                <li>Tecla ou combinação à sua escolha</li>
              </ul>
              <small>
                Pagamento único · Acesso vitalício
                <br />
                Guia de instalação para Windows e macOS
              </small>
              <Buy href={purchaseHref} placement="final" />
            </article>
            {bundles.map((plan, index) => {
              const full = index === 1;
              return (
                <article
                  key={plan.id}
                  className={full ? "plan bundle" : "plan trio"}
                >
                  <div className="label">
                    {full ? "MELHOR CUSTO-BENEFÍCIO" : "COMBO INTERMEDIÁRIO"}
                  </div>
                  <h2>{plan.title}</h2>
                  <p>
                    {full
                      ? "Importe vídeos pelo link e leve todos os recursos do Trio KVN."
                      : "Aplique efeitos, cole imagens e confira o enquadramento dos seus vídeos."}
                  </p>
                  <div className="cost">
                    <div className="promo">
                      <span>
                        De <s>{reais.format(plan.originalPrice)}</s> por
                      </span>
                      <strong>{reais.format(plan.price)}</strong>
                    </div>
                    <b>
                      Economize {reais.format(plan.originalPrice - plan.price)}
                    </b>
                  </div>
                  <ul>
                    {plan.products.map((name) => (
                      <li key={name}>
                        {name}
                        {full && name === "KVN Importer" && (
                          <span className="upgrade">
                            Só {reais.format(plan.price - bundles[0].price)} a
                            mais que o trio
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                  <small>
                    Pagamento único · Acesso vitalício
                    <br />
                    Guia de instalação para Windows e macOS
                  </small>
                  <a
                    className="buy"
                    href={getBundleHref(search, plan)}
                    onClick={() =>
                      trackWizzzard("checkout_click", {
                        placement: plan.id,
                        product_id: plan.id,
                        value: plan.price,
                        destination: "email",
                      })
                    }
                  >
                    {full ? "Quero todos os plugins" : "Quero os três plugins"}
                  </a>
                </article>
              );
            })}
          </div>
          <small className="order-note">
            {checkoutAvailable
              ? "Solicite os combos por e-mail."
              : "Escolha uma opção para abrir o pedido no seu aplicativo de e-mail."}
          </small>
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
