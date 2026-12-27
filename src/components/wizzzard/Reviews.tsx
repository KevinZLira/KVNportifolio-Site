import { useState } from "react";
type Review = { alias: string; portrait: string; comment: string };
const reviews: Review[] = [];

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
              {items.map(({ alias, portrait, comment }) => (
                <figure key={alias}>
                  <figcaption>
                    <img
                      loading="lazy"
                      src={portrait}
                      alt=""
                      width="46"
                      height="46"
                    />
                    {alias}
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
