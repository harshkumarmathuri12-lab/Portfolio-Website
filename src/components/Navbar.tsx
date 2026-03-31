import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollTrigger);

type SmootherController = {
  paused: (value: boolean) => void;
  scrollTop: (value: number) => void;
  scrollTo: (
    target: string | number | Element | null,
    smooth?: boolean,
    position?: string
  ) => void;
};

const createSmoother = (): SmootherController => ({
  paused(value: boolean) {
    document.body.style.overflowY = value ? "hidden" : "auto";
  },
  scrollTop(value: number) {
    window.scrollTo({ top: value, behavior: "auto" });
  },
  scrollTo(
    target: string | number | Element | null,
    smooth = true,
    _position?: string
  ) {
    if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: smooth ? "smooth" : "auto" });
      return;
    }

    const element =
      typeof target === "string" ? document.querySelector(target) : target;

    if (element instanceof Element) {
      element.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
    }
  },
});

export let smoother: SmootherController = createSmoother();

const Navbar = () => {
  useEffect(() => {
    smoother = createSmoother();

    smoother.scrollTop(0);
    smoother.paused(true);

    let links = document.querySelectorAll(".header ul a");
    links.forEach((elem) => {
      let element = elem as HTMLAnchorElement;
      element.addEventListener("click", (e) => {
        if (window.innerWidth > 1024) {
          e.preventDefault();
          let elem = e.currentTarget as HTMLAnchorElement;
          let section = elem.getAttribute("data-href");
          smoother.scrollTo(section, true, "top top");
        }
      });
    });
  }, []);
  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          HARSH
        </a>
        <a
          href="mailto:harshkumarmathuri12@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          harshkumarmathuri12@gmail.com
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
