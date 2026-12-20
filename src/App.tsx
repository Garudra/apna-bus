import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bell,
  BusFront,
  Clock3,
  Coins,
  Copy,
  Eye,
  Heart,
  MapPin,
  MapPinOff,
  Menu,
  Route,
  TicketCheck,
  Users,
  X,
} from "lucide-react";
import { Sky, City, Road, Coach, Arrival } from "./Scenery";
import { Features, Journey, Ticket } from "./Product";
const social = "https://www.instagram.com/apnabus.co/";
function Brand() {
  return (
    <a href="#top" className="brand" aria-label="ApnaBus home">
      <img src="/apnabus-logo-rounded.png" alt="" />
    </a>
  );
}
function Access() {
  return (
    <button
      className="button magnet"
      onClick={() => document.querySelector("dialog")?.showModal()}
    >
      Get early access <ArrowUpRight />
    </button>
  );
}
const wait = [
  [
    "No live location",
    "You’re at the stop. Your bus? Somewhere out there.",
    MapPinOff,
  ],
  ["Unreliable timing", "Delays happen. Nobody tells you.", Clock3],
  [
    "Unclear routes",
    "Does this one stop at your college? Good question.",
    Route,
  ],
  [
    "Cash-only tickets",
    "A queue, no change, and a debate over the fare.",
    Coins,
  ],
] as const;
const coming = [
  [
    "Food pre-order",
    "Order from a partner dhaba before your halt. Your thali is ready when you arrive.",
  ],
  [
    "Tourism bus booking",
    "Book a whole bus for tours, weddings and group trips.",
  ],
  [
    "School & college buses",
    "Live location, arrival alerts and verified boarding logs for parents.",
  ],
] as const;
const benefits = [
  ["Never wait blind", "Know where your bus is before you leave home.", Eye],
  [
    "Leave at the right time",
    "No more rushing early or missing the bus.",
    Clock3,
  ],
  ["Peace of mind", "Delays are announced, not hidden.", Bell],
  ["Know your route", "See where you’re going and where to get off.", Route],
  ["Pay without hassle", "No cash, no change, no arguments.", TicketCheck],
  ["Free where it matters", "Tracking, ETAs and routes cost nothing.", Heart],
  [
    "Know before you board",
    "See how full and crowded the bus is, with speed and live progress.",
    Users,
  ],
] as const;
function Story() {
  return (
    <>
      <section className="wait">
        <div className="waitFrame">
          <div className="dust">
            <Sky />
            <Road />
          </div>
          <h2>Waiting for a bus shouldn’t be a guessing game.</h2>
          <div className="problems">
            {wait.map(([name, text, Icon]) => (
              <article key={name}>
                <Icon />
                <X />
                <h4>{name}</h4>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="bloom">
            <Sky />
            <h2>
              ApnaBus fixes
              <br />
              the waiting.
            </h2>
            <Coach />
          </div>
        </div>
      </section>
      <Features />
      <Journey />
      <Ticket />
      <section className="extras">
        <h2 className="reveal">Coming soon.</h2>
        <div>
          {coming.map(([name, text], i) => (
            <article className="panel reveal" key={name}>
              <small>Coming soon</small>
              <figure>
                <img
                  src={`/extra${i}.webp`}
                  width="700"
                  height="700"
                  loading="lazy"
                  alt=""
                />
              </figure>
              <h4>{name}</h4>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="benefits">
        <h2 className="reveal">What you get.</h2>
        <div>
          {benefits.map(([name, text, Icon]) => (
            <article className="panel reveal" key={name}>
              <Icon />
              <h4>{name}</h4>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="why">
        <h2>
          {"Because your time is worth more than a wait at the stop."
            .split(" ")
            .map((word, i) => (
              <span key={i}>{word} </span>
            ))}
        </h2>
        {[
          "Most apps only sell tickets. ApnaBus puts tracking, ETAs and routes first, and gives them to you free.",
          "It answers the one question every rider has: “Bus kab aayegi?”",
          "It is built around the rider’s day: find your bus, watch it come, board with confidence.",
          "Early riders help shape it.",
        ].map((s) => (
          <p className="reveal" key={s}>
            {s}
          </p>
        ))}
      </section>
      <section className="sunset">
        <Sky />
        <h2 className="reveal">
          Know your bus.
          <br />
          Know your time.
          <br />
          Go with confidence.
        </h2>
        <div className="actions">
          <a
            className="button follow magnet"
            href={social}
            target="_blank"
            rel="noreferrer"
          >
            Follow @apnabus.co <ArrowUpRight />
            {Array.from({ length: 7 }, (_, i) => (
              <BusFront
                className="burst"
                key={i}
                style={{ left: i * 15 + "%", animationDelay: i * 0.045 + "s" }}
              />
            ))}
          </a>
          <Access />
        </div>
        <svg className="away" viewBox="0 0 1200 200" preserveAspectRatio="none">
          <path fill="#12235c" d="M590 0Q565 71 0 200H1200Q621 80 610 0" />
          <path
            stroke="white"
            strokeWidth="5"
            strokeDasharray="15"
            d="M600 10V200"
          />
        </svg>
        <div className="rear">
          <i />
          204
        </div>
      </section>
      <footer>
        <Brand />
        <p>Know your bus. Know your time. Go with confidence.</p>
        <a href={social}>@apnabus.co ↗</a>
        <small>© {new Date().getFullYear()} ApnaBus</small>
        <City />
      </footer>
    </>
  );
}
function motions() {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lenis = reduce ? null : new Lenis({ anchors: true, autoRaf: true });
  lenis?.on("scroll", ScrollTrigger.update);
  const ctx = gsap.context(() => {
    if (reduce) return;
    gsap.from("h1 span", {
      opacity: 0,
      yPercent: 20,
      rotation: 5,
      duration: 0.5,
      stagger: 0.035,
      delay: 0.48,
      ease: "power3.out",
    });
    gsap.from(".hero .coach", {
      xPercent: 115,
      duration: 1.45,
      ease: "power3.out",
      delay: 0.36,
    });
    gsap.from(".hero .sun", { yPercent: 38, duration: 2, ease: "power2.out" });
    gsap.to(".hero .sun", {
      yPercent: 25,
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
    const t = gsap.timeline({
      scrollTrigger: {
        trigger: ".wait",
        start: "top top",
        end: "bottom bottom",
        scrub: 0.4,
      },
    });
    t.from(".problems article", {
      opacity: 0,
      y: 55,
      stagger: 0.6,
      duration: 0.5,
    })
      .to(".problems,.waitFrame>h2", { opacity: 0, duration: 0.4 }, "+=.45")
      .from(".bloom", { opacity: 0, duration: 0.7 })
      .from(".bloom .sun", { scale: 0.2, duration: 1.25 }, "<")
      .from(".bloom .coach", { scale: 0.1, yPercent: -25, duration: 1 }, "<")
      .from(".bloom h2", { opacity: 0, y: 18 }, "<")
      .to(".bloom", { opacity: 1, duration: 0.5 });
    gsap.utils
      .toArray<HTMLElement>(".reveal")
      .forEach((el) =>
        gsap.fromTo(
          el,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: el, start: "top 96%", once: true },
          },
        ),
      );
    gsap.from("#why span", {
      opacity: 0.22,
      stagger: 1,
      scrollTrigger: {
        trigger: "#why",
        start: "top 70%",
        end: "42% 50%",
        scrub: true,
      },
    });
    gsap.from(".slot article", {
      yPercent: -104,
      scrollTrigger: {
        trigger: ".slot",
        start: "top 85%",
        end: "top 32%",
        scrub: 0.4,
      },
    });
    gsap.to(".rear", {
      scale: 0.14,
      yPercent: -104,
      scrollTrigger: {
        trigger: ".sunset",
        start: "top 70%",
        end: "bottom bottom",
        scrub: true,
      },
    });
  });
  let prev = 0;
  const header = document.querySelector("header")!,
    progress = document.querySelector<HTMLElement>(".progress svg")!;
  function scroll() {
    const y = window.scrollY;
    header.classList.toggle("compact", y > 60);
    if (Math.abs(prev - y) > 5) {
      header.classList.toggle(
        "hide",
        y > prev && y > 160 && !header.classList.contains("open"),
      );
      prev = y;
    }
    progress.style.transform = `translateY(${(y / (document.documentElement.scrollHeight - innerHeight)) * 65}vh)`;
  }
  scroll();
  addEventListener("scroll", scroll);
  const cursor = document.querySelector<HTMLElement>(".cursor")!;
  function depth(x: number, y: number) {
    if (!reduce) {
      gsap.to(".hero .city", { x: x * 11, duration: 0.7, overwrite: true });
      gsap.to(".hero .birds", {
        x: x * 23,
        y: y * 15,
        duration: 0.7,
        overwrite: true,
      });
    }
  }
  function tilt(e: DeviceOrientationEvent) {
    depth((e.gamma || 0) / 45, 0);
  }
  function move(e: PointerEvent) {
    if (e.pointerType !== "mouse" || reduce) return;
    depth(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5);
    cursor.style.transform = `translate(${e.clientX - 10}px,${e.clientY - 21}px)`;
    cursor.classList.toggle(
      "hover",
      !!(e.target as Element).closest("a,button,select"),
    );
  }
  const listeners = new AbortController();
  if (!reduce && matchMedia("(pointer:fine)").matches)
    document.querySelectorAll<HTMLElement>(".magnet,.panel").forEach((el) => {
      el.addEventListener(
        "pointermove",
        (e) => {
          const r = el.getBoundingClientRect(),
            x = (e.clientX - r.x) / r.width - 0.5,
            y = (e.clientY - r.y) / r.height - 0.5;
          gsap.to(
            el,
            el.matches(".panel")
              ? {
                  rotationX: -y * 9,
                  rotationY: x * 9,
                  transformPerspective: 850,
                  overwrite: true,
                }
              : { x: x * 15, y: y * 12, overwrite: true },
          );
        },
        { signal: listeners.signal },
      );
      el.addEventListener(
        "pointerleave",
        () => gsap.to(el, { x: 0, y: 0, rotationX: 0, rotationY: 0 }),
        { signal: listeners.signal },
      );
    });
  addEventListener("pointermove", move);
  addEventListener("deviceorientation", tilt);
  return () => {
    listeners.abort();
    removeEventListener("scroll", scroll);
    removeEventListener("pointermove", move);
    removeEventListener("deviceorientation", tilt);
    ctx.revert();
    lenis?.destroy();
  };
}
function Hero() {
  const [eta, set] = useState(4);
  useEffect(() => {
    const id = setInterval(() => set((e) => (e ? e - 1 : 4)), 4200);
    return () => clearInterval(id);
  }, []);
  return (
    <section className="hero" id="top">
      <Sky />
      <Road />
      <div className="intro">
        <h1 aria-label="Bus kab aayegi?">
          {["Bus kab", "aayegi?"].map((line) => (
            <div key={line}>
              {Array.from(line).map((c, i) => (
                <span key={i}>{c === " " ? "\u00a0" : c}</span>
              ))}
            </div>
          ))}
          <svg viewBox="0 0 430 42" aria-hidden="true">
            <path
              fill="#f47c20"
              d="M2 32Q135-9 367 5L421 12 404 14 428 19Q208 4 32 40L39 35 5 40 16 35Z"
            />
          </svg>
        </h1>
        <h3>Know your bus, know your time.</h3>
        <p>Track your bus live. Free for riders.</p>
        <div className="actions">
          <Access />
          <a className="button outline magnet" href="#features">
            See what you get <ArrowDown />
          </a>
        </div>
      </div>
      <div className="vehicle">
        <Coach eta={eta} />
        <Arrival eta={eta} />
      </div>
      <a className="scroll" href="#wait">
        <ArrowDown /> Scroll to explore
      </a>
    </section>
  );
}
export default function App() {
  const [open, toggle] = useState(false),
    [copied, C] = useState(false),
    dialog = useRef<HTMLDialogElement>(null);
  useEffect(motions, []);
  return (
    <>
      <button
        aria-label="Skip intro"
        className="loader"
        onClick={(e) => e.currentTarget.remove()}
      >
        <b>ApnaBus</b>
        <BusFront />
      </button>
      <header
        className={open ? "open" : ""}
        onClick={(e) => {
          if ((e.target as Element).closest("a,.button")) toggle(false);
        }}
      >
        <Brand />
        <nav>
          <a href="#features">Features</a>
          <a href="#journey">The journey</a>
          <a href="#why">Why ApnaBus</a>
        </nav>
        <Access />
        <button
          aria-label="Toggle navigation"
          aria-expanded={open}
          className="menu"
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </header>
      <main>
        <Hero />
        <div id="wait" />
        <Story />
      </main>
      <div className="progress">
        <BusFront />
      </div>
      <div className="cursor">
        <MapPin />
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="accessTitle"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
      >
        <div>
          <button
            aria-label="Close"
            className="close"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <h3 id="accessTitle">Get early access</h3>
          <p>
            Send us a DM on Instagram to request an early ride with ApnaBus.
          </p>
          <button
            className="message"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(
                  "Hi ApnaBus! I’d love early access.",
                );
                C(true);
              } catch {}
            }}
          >
            Hi ApnaBus! I’d love early access.{" "}
            {copied ? "Copied!" : <Copy size={18} />}
          </button>
          <a className="button" href={social} target="_blank" rel="noreferrer">
            Open @apnabus.co <ArrowRight />
          </a>
        </div>
      </dialog>
    </>
  );
}
