import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const blocks = [
  ".pitch",
  ".mainshot",
  ".platform",
  "#fluxo h2",
  ".tabs",
  ".compare article",
  ".end",
  ".story > div",
  ".story > figure",
  ".reviews > .wrap",
  ".review-window",
  "#instalacao h2",
  ".steps li",
  ".tech",
  ".vault-copy",
  ".vault img",
  ".extras > h2",
  ".extras > p",
  ".extras article",
  ".plan",
  ".order-note",
  "#duvidas > div:first-child",
  "details",
  ".detail .wrap > .grid > div",
  ".detail h2",
].join(", ");

export function usePluginMotion() {
  useLayoutEffect(() => {
    const root = document.querySelector<HTMLElement>(".wz");
    if (!root) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      if (window.scrollY === 0 && !location.hash) {
        gsap.from(
          root.querySelectorAll(
            ".pitch > *, .mainshot > *, .detail h1, .detail h1 + p",
          ),
          {
            y: 32,
            opacity: 0,
            duration: 0.65,
            stagger: 0.075,
            ease: "power3.out",
            clearProps: "opacity,transform",
          },
        );
      }
      root.querySelectorAll<HTMLElement>(blocks).forEach((el) => {
        const visual = el.matches(
          "figure, img, .extras article, .plan, .poster",
        );
        const compact = el.matches(
          "details, .tech, .tabs, .order-note, .platform",
        );
        const distance = visual ? 68 : compact ? 20 : 44;
        const scale = visual ? 0.945 : 1;
        const edge = compact ? 0.16 : 0.24;
        // One timeline per element keeps entry and exit reversible, even on fast scroll.
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.3,
          },
        });
        tl.fromTo(
          el,
          { opacity: 0, y: distance, scale },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            ease: "power1.out",
            duration: edge,
            immediateRender: false,
          },
        ).to(
          el,
          {
            opacity: 0,
            y: -distance,
            scale,
            ease: "power1.in",
            duration: edge,
          },
          1 - edge,
        );
      });
      let frame = 0;
      const resize = new ResizeObserver(() => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => ScrollTrigger.refresh());
      });
      resize.observe(root);
      return () => {
        resize.disconnect();
        cancelAnimationFrame(frame);
      };
    });
    return () => media.revert();
  }, []);
}
