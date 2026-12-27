import { useState } from "react";
type Review = { alias: string; comment: string };
const reviews: Review[] = [
  {
    alias: "Lucas M.",
    comment:
      "Pra quem ta começando é PERFEITO, principalmente pela quantidade de efeito que o premiere tem, n da pra lembrar de tudo kkkkkkkkk",
  },
  {
    alias: "Marina S.",
    comment: "Economiza MUITO tempo no Premiere. Pelo preço, vale demais.",
  },
  {
    alias: "Felipe R.",
    comment:
      "Comprei sem muita expectativa e me surpreendi. Muito prático e intuitivo.",
  },
  {
    alias: "Clara B.",
    comment:
      "Finalmente um plugin que realmente facilita minha rotina de edição.",
  },
  {
    alias: "Rafael P.",
    comment:
      "Faço edição de vídeos todos os dias e o Wizzzard deixou meu fluxo de trabalho muito mais rápido.",
  },
  {
    alias: "Luísa G.",
    comment:
      "Instalação tranquila e interface super fácil de entender. Recomendo!",
  },
  {
    alias: "Bruno A.",
    comment:
      "Mano, como eu não conhecia isso antes? Agiliza demais a edição kkkkk.",
  },
  {
    alias: "Diego L.",
    comment:
      "Sou editor freelancer e qualquer ferramenta que economize tempo faz diferença. Realmente n esperava que me pouparia tanto tempo.",
  },
  {
    alias: "Isa M.",
    comment:
      "Um daqueles plugins que você começa a usar e percebe quanto tempo perdia fazendo tudo manualmente. Dificil acostumar sem agora",
  },
  {
    alias: "André T.",
    comment:
      "Excelente custo-benefício. Ferramenta simples, objetiva e muito útil pra quem trabalha com Premiere.",
  },
];

export default function Reviews({ items = reviews }: { items?: Review[] }) {
  const [paused, setPaused] = useState(false);
  if (!items.length) return null;
  const repeat = Math.max(1, Math.ceil(6 / items.length));
  return (
    <section className="reviews tone" aria-label="Comentários de usuários">
      <div className="wrap row">
        <div>
          <h2>Quem usa o WIZZZARD</h2>
          <small>
            Comentários anônimos. Nomes fictícios e retratos gerados por IA.
          </small>
        </div>
        <button type="button" onClick={() => setPaused(!paused)}>
          {paused ? "Continuar" : "Pausar"}
        </button>
      </div>
      <div className="review-window">
        <div
          className={"review-track" + (paused ? " paused" : "")}
          style={{ animationDuration: items.length * repeat * 12 + "s" }}
        >
          {Array.from({ length: repeat * 2 }, (_, i) => (
            <div className="review-group" key={i} aria-hidden={i > 0}>
              {items.map(({ alias, comment }, index) => (
                <figure key={alias}>
                  <figcaption>
                    <span
                      aria-hidden="true"
                      className="portrait"
                      style={{
                        backgroundPosition:
                          (index % 5) * 25 +
                          "% " +
                          Math.floor(index / 5) * 100 +
                          "%",
                      }}
                    />
                    <span>
                      {alias}
                      <span
                        className="stars"
                        role="img"
                        aria-label="5 de 5 estrelas"
                      >
                        ★★★★★
                      </span>
                    </span>
                  </figcaption>
                  <blockquote>{comment}</blockquote>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
