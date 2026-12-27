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

function Buy({
  href,
  placement,
  secondary = false,
}: {
  href: string;
  placement: string;
  secondary?: boolean;
}) {
  return (
    <a
      className={`wiz-button${secondary ? " wiz-button-secondary" : ""}`}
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
  const [system, setSystem] = useState<"windows" | "mac">("windows");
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
    <div className="wiz">
      <a className="wiz-skip" href="#wiz-main">
        Pular para o conteúdo
      </a>
      <header className="wiz-header">
        <div className="wiz-shell wiz-header-inner">
          <Link to="/" className="wiz-brand" aria-label="KVN — página inicial">
            KVN
          </Link>
          <nav aria-label="Navegação do produto">
            <a href="#recursos">Recursos</a>
            <a href="#instalacao">Instalação</a>
            <a href="#duvidas">Dúvidas</a>
          </nav>
          <a className="wiz-header-buy" href="#oferta">
            Ver oferta
          </a>
        </div>
      </header>

      <main id="wiz-main">
        <section
          id="inicio"
          className="wiz-hero wiz-shell"
          ref={heroRef}
          aria-labelledby="wiz-hero-heading"
        >
          <div className="wiz-hero-copy">
            <p className="wiz-eyebrow">WIZZZARD PARA PREMIERE PRO</p>
            <h1 id="wiz-hero-heading">
              Seu efeito favorito
              <br />
              <em>a um atalho de distância.</em>
            </h1>
            <p className="wiz-lead">
              Busque e aplique efeitos e transições pelo teclado, direto na
              timeline do Premiere Pro.
            </p>
            <div className="wiz-hero-purchase">
              <Buy href={purchaseHref} placement="hero" />
              <strong className="wiz-price-inline">
                {wizzzard.priceLabel}
              </strong>
            </div>
            <p className="wiz-purchase-caption">
              Pagamento único · Acesso vitalício
              {!checkoutAvailable && " · Pedido por e-mail"}
            </p>
          </div>
          <div className="wiz-stage">
            <img
              src={`https://i.ytimg.com/vi/${wizzzard.videoId}/maxresdefault.jpg`}
              width="1280"
              height="720"
              alt="Busca do plugin aberta sobre um projeto no Premiere Pro"
              fetchPriority="high"
            />
          </div>
        </section>
        <section id="fluxo" className="wiz-section wiz-comparison">
          <div className="wiz-shell">
            <h2>O que muda no seu próximo corte?</h2>
            <div
              className="wiz-examples"
              role="group"
              aria-label="Escolha uma tarefa"
            >
              {examples.map((item) => (
                <button
                  key={item.task}
                  type="button"
                  aria-pressed={example === item}
                  onClick={() => setExample(item)}
                >
                  {item.task}
                </button>
              ))}
            </div>
            <div className="wiz-compare-grid" aria-live="polite">
              <div>
                <h3>Pelo painel Efeitos</h3>
                <p>{example.before}</p>
              </div>
              <div>
                <h3>Com o WIZZZARD</h3>
                <p>{example.after}</p>
              </div>
            </div>
            <Buy href={purchaseHref} placement="workflow" secondary />
          </div>
        </section>
        <section id="recursos" className="wiz-section wiz-shell wiz-features">
          <h2>Seu atalho, do seu jeito.</h2>
          <div>
            <h3>Busca por nome</h3>
            <p>
              Encontre efeitos e transições sem abrir pastas no painel do
              Premiere.
            </p>
            <h3>Favoritos e recentes</h3>
            <p>
              Marque o que você usa sempre ou volte ao histórico para repetir o
              último efeito em outro clipe.
            </p>
            <h3>Tecla personalizada</h3>
            <p>
              No Windows, troque Ctrl + Alt + K pela combinação que preferir. No
              Mac, use os Atalhos de Apps.
            </p>
          </div>
          <img
            src={wizzzard.shortcutImage}
            width="600"
            height="430"
            loading="lazy"
            alt="Configuração de atalhos do WIZZZARD no Windows"
          />
        </section>
        <section id="demonstracao" className="wiz-section wiz-evidence">
          <div className="wiz-shell">
            <div className="wiz-keys" aria-label="Atalho padrão no Windows">
              <kbd>Ctrl</kbd>
              <kbd>Alt</kbd>
              <kbd>K</kbd>
            </div>
            <div>
              <h2>Do teclado direto pro clipe.</h2>
              <p>
                No Windows, pressione Ctrl + Alt + K, digite o nome do efeito e
                confirme com Enter. Com o fechamento automático ativo, a busca
                sai da frente e você continua editando.
              </p>
            </div>
          </div>
        </section>
        <section
          id="instalacao"
          className="wiz-section wiz-install wiz-shell"
          aria-labelledby="wiz-install-heading"
        >
          <h2 id="wiz-install-heading">Como instalar</h2>
          <div className="wiz-install-grid">
            <div className="wiz-install-instructions">
              <div
                className="wiz-os-tabs"
                role="group"
                aria-label="Instruções por sistema"
              >
                <button
                  type="button"
                  aria-pressed={system === "windows"}
                  onClick={() => setSystem("windows")}
                >
                  Windows
                </button>
                <button
                  type="button"
                  aria-pressed={system === "mac"}
                  onClick={() => setSystem("mac")}
                >
                  macOS
                </button>
              </div>
              {system === "windows" ? (
                <ol>
                  <li>
                    <strong>Receba o instalador.</strong>
                    <p>
                      A entrega é feita por e-mail e WhatsApp, com as
                      orientações da KVN.
                    </p>
                  </li>
                  <li>
                    <strong>Instale com o Premiere fechado.</strong>
                    <p>
                      O executável reúne a extensão e o auxiliar de atalhos.
                    </p>
                  </li>
                  <li>
                    <strong>Escolha a tecla e edite.</strong>
                    <p>
                      Abra Janela &gt; Extensões &gt; KVN Console - Atalhos.
                      Configure a abertura da busca e conclua.
                    </p>
                  </li>
                </ol>
              ) : (
                <ol>
                  <li>
                    <strong>Receba a extensão e o guia.</strong>
                    <p>
                      A entrega inclui as orientações para instalação no macOS.
                    </p>
                  </li>
                  <li>
                    <strong>Instale a extensão CEP.</strong>
                    <p>
                      Siga o procedimento manual do guia e reinicie o Premiere.
                    </p>
                  </li>
                  <li>
                    <strong>Configure o atalho no sistema.</strong>
                    <p>
                      Em Atalhos de Apps, selecione Adobe Premiere Pro e o
                      título de menu KVN Console.
                    </p>
                  </li>
                </ol>
              )}
            </div>
            <div className="wiz-specs">
              <h3>Compatibilidade</h3>
              <p>
                O plugin usa extensões CEP. Antes da compra, confirme se a sua
                versão do Premiere tem suporte.
              </p>
              <a
                className="wiz-text-link"
                href={`mailto:${wizzzard.supportEmail}`}
              >
                Consultar a KVN
              </a>
            </div>
          </div>
        </section>

        <section
          id="oferta"
          className="wiz-section wiz-offer"
          aria-labelledby="wiz-offer-heading"
        >
          <div className="wiz-shell wiz-offer-grid">
            <div>
              <p className="wiz-eyebrow">WIZZZARD PARA PREMIERE PRO</p>
              <h2 id="wiz-offer-heading">
                Pague uma vez.
                <br />
                Edite sem mensalidade.
              </h2>
              <ul className="wiz-included">
                <li>Busca de efeitos e transições pelo teclado</li>
                <li>Atalho personalizável, favoritos e histórico</li>
                <li>Licença pessoal para seus computadores</li>
                <li>Guia de instalação para Windows e macOS</li>
              </ul>
            </div>
            <div className="wiz-offer-details">
              <p>WIZZZARD · Licença pessoal</p>
              <strong>{wizzzard.priceLabel}</strong>
              <p>Pagamento único · Acesso vitalício</p>
              <Buy href={purchaseHref} placement="offer" />
              {!checkoutAvailable && (
                <small>
                  O botão abre seu aplicativo de e-mail com o pedido pronto.
                  Você só precisa enviar.
                </small>
              )}
            </div>
          </div>
        </section>
        <section
          id="complementos"
          className="wiz-section wiz-complements wiz-shell"
          aria-labelledby="wiz-complements-heading"
        >
          <h2 id="wiz-complements-heading">Complete seu workflow.</h2>
          <p>Complementos opcionais na compra. O WIZZZARD funciona sozinho.</p>
          <div className="wiz-complement-grid">
            <article className="wiz-complement">
              <div className="wiz-complement-media">
                <DemoPlayer
                  videoId={wizzzard.copyVideoId}
                  title="Demonstração do Copy & Pasta"
                  placement="complement-copy-pasta"
                />
              </div>
              <div className="wiz-complement-content">
                <h3>Copy &amp; Pasta</h3>
                <p>
                  Copie uma imagem de outro aplicativo e insira no Premiere, sem
                  salvar e importar manualmente.
                </p>
              </div>
            </article>
            <article className="wiz-complement">
              <div className="wiz-complement-media wiz-safe-preview">
                <img
                  src={wizzzard.safeAreaImage}
                  width="380"
                  height="1025"
                  loading="lazy"
                  decoding="async"
                  alt="Interface real do KVN Safe Area com guias de Instagram e TikTok ativadas"
                />
              </div>
              <div className="wiz-complement-content">
                <h3>Safe Area</h3>
                <p>
                  Adicione guias de margem para Reels e TikTok na sequência.
                  Confira o enquadramento e oculte as guias antes de exportar.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section
          id="duvidas"
          className="wiz-section wiz-faq wiz-shell"
          aria-labelledby="wiz-faq-heading"
        >
          <div>
            <h2 id="wiz-faq-heading">Dúvidas frequentes</h2>
          </div>
          <div className="wiz-faq-list">
            {wizzzardFaq.map((item) => (
              <details key={item.question}>
                <summary>
                  {item.question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section
          className="wiz-section wiz-final"
          aria-labelledby="wiz-final-heading"
        >
          <div className="wiz-shell">
            <h2 id="wiz-final-heading">
              Seu próximo efeito <em>está a um atalho.</em>
            </h2>
            <div className="wiz-final-buy">
              <Buy href={purchaseHref} placement="final" />
              <p>
                {wizzzard.priceLabel}
                <span>Pagamento único · Acesso vitalício</span>
              </p>
            </div>
          </div>
        </section>
      </main>
      <footer className="wiz-footer">
        <div className="wiz-shell">
          <Link to="/">KVN · Kevin Lira</Link>
          <a href={`mailto:${wizzzard.supportEmail}`}>Suporte</a>
        </div>
      </footer>
      <div
        className={`wiz-mobile-purchase${stickyVisible ? " is-visible" : ""}`}
        inert={!stickyVisible}
      >
        <span>
          WIZZZARD<strong>{wizzzard.priceLabel}</strong>
        </span>
        <Buy href={purchaseHref} placement="mobile-sticky" />
      </div>
    </div>
  );
}
