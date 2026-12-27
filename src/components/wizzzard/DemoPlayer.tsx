import { useState } from "react";
import { trackWizzzard } from "../../lib/wizzzardCommerce";

export default function DemoPlayer({
  videoId,
  title,
  poster,
  placement,
}: {
  videoId: string;
  title: string;
  poster?: string;
  placement: string;
}) {
  const [playing, setPlaying] = useState(false);
  const source = new URL(`https://www.youtube-nocookie.com/embed/${videoId}`);
  source.searchParams.set("rel", "0");
  source.searchParams.set("playsinline", "1");
  source.searchParams.set("hl", "pt-BR");
  source.searchParams.set("autoplay", "1");

  return (
    <div className="wiz-demo">
      {playing ? (
        <iframe
          src={source.href}
          title={title}
          referrerPolicy="strict-origin-when-cross-origin"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          className="wiz-demo-open"
          aria-label={`Assistir: ${title}`}
          onClick={() => {
            setPlaying(true);
            trackWizzzard("demo_open", { placement, video_id: videoId });
          }}
        >
          <img
            src={
              poster ?? `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`
            }
            alt={title}
            width="1280"
            height="720"
            loading={placement === "hero" ? "eager" : "lazy"}
            decoding="async"
          />
          <span className="wiz-play">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9 5 11 7-11 7z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
