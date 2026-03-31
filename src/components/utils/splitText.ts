import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface ParaElement extends HTMLElement {
  anim?: gsap.core.Animation;
  split?: WordSplitResult | CharSplitResult;
}

gsap.registerPlugin(ScrollTrigger);

type WordSplitResult = {
  words: HTMLElement[];
  revert: () => void;
};

type CharSplitResult = {
  chars: HTMLElement[];
  revert: () => void;
};

function splitElementText(
  element: HTMLElement,
  mode: "words" | "chars",
  lineClass: string
): WordSplitResult | CharSplitResult {
  const originalHTML = element.innerHTML;
  const text = element.textContent ?? "";
  const lines = text
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);
  const sourceLines = lines.length ? lines : [text.trim()];
  const parts: HTMLElement[] = [];

  element.innerHTML = "";

  sourceLines.forEach((lineText, lineIndex) => {
    const line = document.createElement("div");
    line.className = lineClass;

    if (mode === "words") {
      lineText.split(/\s+/).forEach((word, index, array) => {
        const span = document.createElement("span");
        span.textContent = word;
        span.style.display = "inline-block";
        parts.push(span);
        line.appendChild(span);

        if (index < array.length - 1) {
          line.appendChild(document.createTextNode(" "));
        }
      });
    } else {
      Array.from(lineText).forEach((char) => {
        const span = document.createElement("span");
        span.textContent = char === " " ? "\u00A0" : char;
        span.style.display = "inline-block";
        parts.push(span);
        line.appendChild(span);
      });
    }

    element.appendChild(line);

    if (lineIndex < sourceLines.length - 1) {
      element.appendChild(document.createElement("br"));
    }
  });

  if (mode === "words") {
    return {
      words: parts,
      revert() {
        element.innerHTML = originalHTML;
      },
    };
  }

  return {
    chars: parts,
    revert() {
      element.innerHTML = originalHTML;
    },
  };
}

export default function setSplitText() {
  ScrollTrigger.config({ ignoreMobileResize: true });
  if (window.innerWidth < 900) return;
  const paras: NodeListOf<ParaElement> = document.querySelectorAll(".para");
  const titles: NodeListOf<ParaElement> = document.querySelectorAll(".title");

  const TriggerStart = window.innerWidth <= 1024 ? "top 60%" : "20% 60%";
  const ToggleAction = "play pause resume reverse";

  paras.forEach((para: ParaElement) => {
    para.classList.add("visible");
    if (para.anim) {
      para.anim.progress(1).kill();
      para.split?.revert();
    }

    para.split = splitElementText(para, "words", "split-line");

    const split = para.split as WordSplitResult;

    para.anim = gsap.fromTo(
      split.words,
      { autoAlpha: 0, y: 80 },
      {
        autoAlpha: 1,
        scrollTrigger: {
          trigger: para.parentElement?.parentElement,
          toggleActions: ToggleAction,
          start: TriggerStart,
        },
        duration: 1,
        ease: "power3.out",
        y: 0,
        stagger: 0.02,
      }
    );
  });
  titles.forEach((title: ParaElement) => {
    if (title.anim) {
      title.anim.progress(1).kill();
      title.split?.revert();
    }
    title.split = splitElementText(title, "chars", "split-line");
    const split = title.split as CharSplitResult;

    title.anim = gsap.fromTo(
      split.chars,
      { autoAlpha: 0, y: 80, rotate: 10 },
      {
        autoAlpha: 1,
        scrollTrigger: {
          trigger: title.parentElement?.parentElement,
          toggleActions: ToggleAction,
          start: TriggerStart,
        },
        duration: 0.8,
        ease: "power2.inOut",
        y: 0,
        rotate: 0,
        stagger: 0.03,
      }
    );
  });
}
