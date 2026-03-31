import gsap from "gsap";
import { smoother } from "../Navbar";

type SplitResult = {
  chars: HTMLElement[];
  revert: () => void;
};

function splitTextTargets(
  targets: string | string[],
  lineClass: string
): SplitResult {
  const selectors = Array.isArray(targets) ? targets : [targets];
  const originals = new Map<HTMLElement, string>();
  const chars: HTMLElement[] = [];

  selectors.forEach((selector) => {
    document.querySelectorAll<HTMLElement>(selector).forEach((element) => {
      originals.set(element, element.innerHTML);
      const text = element.textContent ?? "";
      const lines = text
        .split(/\n+/)
        .map((line) => line.trim())
        .filter(Boolean);
      const sourceLines = lines.length ? lines : [text.trim()];

      element.innerHTML = "";

      sourceLines.forEach((lineText, lineIndex) => {
        const line = document.createElement("div");
        line.className = lineClass;

        Array.from(lineText).forEach((char) => {
          const span = document.createElement("span");
          span.textContent = char === " " ? "\u00A0" : char;
          span.style.display = "inline-block";
          chars.push(span);
          line.appendChild(span);
        });

        element.appendChild(line);

        if (lineIndex < sourceLines.length - 1) {
          element.appendChild(document.createElement("br"));
        }
      });
    });
  });

  return {
    chars,
    revert() {
      originals.forEach((html, element) => {
        element.innerHTML = html;
      });
    },
  };
}

export function initialFX() {
  document.body.style.overflowY = "auto";
  smoother.paused(false);
  document.getElementsByTagName("main")[0].classList.add("main-active");
  gsap.to("body", {
    backgroundColor: "#0b080c",
    duration: 0.5,
    delay: 1,
  });

  const landingText = splitTextTargets(
    [".landing-info h3", ".landing-intro h2", ".landing-intro h1"],
    "split-line"
  );
  gsap.fromTo(
    landingText.chars,
    { opacity: 0, y: 80, filter: "blur(5px)" },
    {
      opacity: 1,
      duration: 1.2,
      filter: "blur(0px)",
      ease: "power3.inOut",
      y: 0,
      stagger: 0.025,
      delay: 0.3,
    }
  );

  const landingText2 = splitTextTargets(".landing-h2-info", "split-h2");
  gsap.fromTo(
    landingText2.chars,
    { opacity: 0, y: 80, filter: "blur(5px)" },
    {
      opacity: 1,
      duration: 1.2,
      filter: "blur(0px)",
      ease: "power3.inOut",
      y: 0,
      stagger: 0.025,
      delay: 0.3,
    }
  );

  gsap.fromTo(
    ".landing-info-h2",
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power1.inOut",
      y: 0,
      delay: 0.8,
    }
  );
  gsap.fromTo(
    [".header", ".icons-section", ".nav-fade"],
    { opacity: 0 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power1.inOut",
      delay: 0.1,
    }
  );

  const landingText3 = splitTextTargets(".landing-h2-info-1", "split-h2");
  const landingText4 = splitTextTargets(".landing-h2-1", "split-h2");
  const landingText5 = splitTextTargets(".landing-h2-2", "split-h2");

  LoopText(landingText2, landingText3);
  LoopText(landingText4, landingText5);
}

function LoopText(Text1: SplitResult, Text2: SplitResult) {
  const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
  const delay = 4;
  const delay2 = delay * 2 + 1;

  tl.fromTo(
    Text2.chars,
    { opacity: 0, y: 80 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power3.inOut",
      y: 0,
      stagger: 0.1,
      delay: delay,
    },
    0
  )
    .fromTo(
      Text1.chars,
      { y: 80 },
      {
        duration: 1.2,
        ease: "power3.inOut",
        y: 0,
        stagger: 0.1,
        delay: delay2,
      },
      1
    )
    .fromTo(
      Text1.chars,
      { y: 0 },
      {
        y: -80,
        duration: 1.2,
        ease: "power3.inOut",
        stagger: 0.1,
        delay: delay,
      },
      0
    )
    .to(
      Text2.chars,
      {
        y: -80,
        duration: 1.2,
        ease: "power3.inOut",
        stagger: 0.1,
        delay: delay2,
      },
      1
    );
}
