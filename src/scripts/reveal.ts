// スクロールで表示されるフェードイン。React に依存しない素の DOM スクリプト。
// Astro 移行時は `<script>import { initReveal } from "...";initReveal();</script>` でそのまま使える。

const SELECTOR = ".reveal, .reveal-up, .reveal-left, .reveal-zoom";
const VISIBLE = "is-visible";

export function initReveal(): () => void {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    const showAll = (root: ParentNode) =>
      root.querySelectorAll(SELECTOR).forEach((el) => el.classList.add(VISIBLE));
    showAll(document);
    const mo = new MutationObserver(() => showAll(document));
    mo.observe(document.body, { childList: true, subtree: true });
    return () => mo.disconnect();
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add(VISIBLE);
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.5 },
  );

  const observeIn = (root: ParentNode) => {
    if (root instanceof Element && root.matches(SELECTOR)) observeOne(root);
    root.querySelectorAll(SELECTOR).forEach(observeOne);
  };
  const observeOne = (el: Element) => {
    if (!el.classList.contains(VISIBLE)) io.observe(el);
  };

  observeIn(document);

  // クライアント側の遷移やハイドレーション後に追加された要素も監視する
  const mo = new MutationObserver((mutations) => {
    for (const m of mutations) {
      m.addedNodes.forEach((node) => {
        if (node instanceof Element) observeIn(node);
      });
    }
  });
  mo.observe(document.body, { childList: true, subtree: true });

  return () => {
    mo.disconnect();
    io.disconnect();
  };
}
