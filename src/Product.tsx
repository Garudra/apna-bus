import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  BusFront,
  Check,
  ChevronRight,
  MapPin,
  Signal,
  Wifi,
  BatteryFull,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Arrival, City } from "./Scenery";
gsap.registerPlugin(ScrollTrigger);
const stops = [
  "City Centre",
  "Railway Station",
  "Lake Road",
  "College Gate",
  "Gandhi Chowk",
];
const features = [
  [
    "Live bus tracking",
    "See your bus move on the map. Check nearby buses and pick one you can actually catch.",
  ],
  [
    "True ETAs",
    "Based on where your bus actually is, not just a timetable. One less reason to sprint.",
  ],
  [
    "Delay and arrival alerts",
    "Running late? Almost here? You’ll know before you have to ask.",
  ],
  [
    "Transparent routes",
    "Every stop, in order. See exactly where you’re going and where to get off.",
  ],
];
function MapView({ moving = true }: { moving?: boolean }) {
  const [radius, set] = useState(3);
  return (
    <div className="map">
      <div
        className="blocks"
        style={{ transform: `rotate(-23deg) scale(${1.6 - radius * 0.1})` }}
      />
      <div className="radius" style={{ width: radius * 9 + 28 + "%" }} />
      <div className="maproute">
        <i className={moving ? "moving" : ""}>
          <BusFront />
        </i>
      </div>
      <label>
        Radius{" "}
        <select
          aria-label="Map radius"
          value={radius}
          onChange={(e) => set(+e.target.value)}
        >
          {[1, 3, 5].map((n) => (
            <option key={n} value={n}>
              {n} km
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
function Tracking({ position }: { position: number }) {
  return (
    <div className="tracking">
      <div className="flex items-center justify-between">
        <b>Bus 204</b>
        <b>{position === 4 ? "Here" : `${4 - position} min`}</b>
      </div>
      <small>+2 min delay · {stops[position]}</small>
      <div className="stats">
        {[
          ["Speed", [24, 32, 41, 28, 0][position] + " km/h"],
          ["Full", 35 + position * 10 + "%"],
          ["Crowd", position < 2 ? "Low" : position < 4 ? "Medium" : "High"],
        ].map(([k, v]) => (
          <div key={k}>
            {k}
            <b>{v}</b>
          </div>
        ))}
      </div>
      <div className="stops">
        {stops.map((s, i) => (
          <div key={s} className={i <= position ? "on" : ""}>
            {s}
            {i === position && <BusFront size={16} />}
          </div>
        ))}
      </div>
    </div>
  );
}
function FindBus() {
  const [view, set] = useState(0),
    [from, F] = useState(0),
    [to, T] = useState(4),
    [bus, B] = useState("204");
  return (
    <>
      {view !== 0 && (
        <button
          className="back"
          aria-label="Back"
          onClick={() => set(view - 1)}
        >
          <ArrowLeft />
        </button>
      )}
      {view === 0 ? (
        <>
          <h4>Where is your bus?</h4>
          {["From", "To"].map((l, i) => (
            <label key={l} className="field">
              {l}
              <select
                value={i ? to : from}
                onChange={(e) => (i ? T : F)(+e.target.value)}
              >
                {stops.map((s, j) => (
                  <option key={s} value={j} disabled={j === (i ? from : to)}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
          ))}
          <button className="find" onClick={() => set(1)}>
            Find buses <ArrowRight />
          </button>
        </>
      ) : view === 1 ? (
        <>
          <h4>Buses near you</h4>
          <small>
            {stops[from]} → {stops[to]}
          </small>
          {["Easy to catch", "Run now", "Too far"].map((s, i) => (
            <button
              className="result"
              key={s}
              onClick={() => {
                B(["204", "108", "25"][i]);
                set(2);
              }}
            >
              <BusFront /> {["204", "108", "25"][i]} <small>{s}</small>
              <ChevronRight size={16} />
            </button>
          ))}
        </>
      ) : (
        <>
          <h4>Bus {bus}</h4>
          <MapView />
          <b>
            {stops[from]} → {stops[to]}
          </b>
        </>
      )}
    </>
  );
}
export function Phone({
  mode,
  position = 1,
}: {
  mode: number;
  position?: number;
}) {
  return (
    <div className={"phone mode" + mode}>
      <div className="status">
        9:41 <Signal />
        <Wifi />
        <BatteryFull />
      </div>
      {mode === 0 ? (
        <FindBus />
      ) : mode === 2 ? (
        <>
          <h4>09:41</h4>
          {["Running 8 min late", "Your bus is 2 stops away"].map((s) => (
            <div className="alert" key={s}>
              <Bell /> ApnaBus · now<b>{s}</b>
            </div>
          ))}
        </>
      ) : mode === 1 ? (
        <>
          <h4>Next arrival</h4>
          <strong>{position ? position + " min" : "Now"}</strong>
          <MapView />
          <b>Bus 204 · Lake Road</b>
        </>
      ) : (
        <>
          {mode === 4 ? <MapView moving={false} /> : <h4>Your route</h4>}
          <Tracking position={position} />
        </>
      )}
    </div>
  );
}
export function Features() {
  const [tick, set] = useState(0);
  useEffect(() => {
    const id = setInterval(() => set((t) => t + 1), 2700);
    return () => clearInterval(id);
  }, []);
  return (
    <section id="features">
      <h2 className="reveal">
        ApnaBus fixes the waiting. <em>Free.</em>
      </h2>
      {features.map(([name, text], i) => (
        <article key={name} className="feature reveal">
          <div>
            <span className="free">
              <Check size={16} /> FREE
            </span>
            <h3>{name}</h3>
            <p>{text}</p>
          </div>
          <div className="stage">
            <Phone mode={i} position={i === 1 ? 3 - (tick % 4) : tick % 5} />
          </div>
        </article>
      ))}
    </section>
  );
}
export function Journey() {
  const [stop, set] = useState(0),
    wrap = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      const path = document.querySelector<SVGPathElement>("#route")!,
        length = path.getTotalLength();
      document.querySelectorAll(".waypoint").forEach((el, i) => {
        const point = path.getPointAtLength((i * length) / 4);
        el.setAttribute("cx", String(point.x));
        el.setAttribute("cy", String(point.y));
      });
      const move = (p: number) => {
        const point = path.getPointAtLength(p * length);
        gsap.set(".mini", { x: point.x, y: point.y });
        set(Math.round(p * 4));
      };
      move(0);
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
        ScrollTrigger.create({
          trigger: wrap.current,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (s) => move(s.progress),
        });
        gsap.to(".land", {
          xPercent: -66.66,
          ease: "none",
          scrollTrigger: {
            trigger: wrap.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });
      }
    }, wrap);
    return () => ctx.revert();
  }, []);
  return (
    <section id="journey" ref={wrap}>
      <div className="journeyFrame">
        <div className="land">
          <City />
          <div className="fields" />
          <City />
        </div>
        <h2>Follow the journey.</h2>
        <div className="journeyScene">
          <svg viewBox="0 0 660 420">
            <path
              id="route"
              d="M65 335 C85 160 265 420 312 224 S570 260 600 62"
              fill="none"
              stroke="currentColor"
              strokeWidth="40"
              strokeLinecap="round"
            />
            <path
              d="M65 335 C85 160 265 420 312 224 S570 260 600 62"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeDasharray="10 10"
            />
            {stops.map((s, i) => (
              <circle
                className="waypoint"
                key={s}
                r="10"
                stroke="white"
                strokeWidth="3"
                fill={i <= stop ? "#f47c20" : "#12235c"}
              />
            ))}
            <g className="mini">
              <circle r="26" fill="#c8272d" />
              <BusFront x="-16" y="-16" size={32} color="white" />
            </g>
          </svg>
          <Arrival eta={4 - stop} />
          <div className="stoplabel">
            <MapPin />
            {stops[stop]}
          </div>
        </div>
        <Phone mode={4} position={stop} />
      </div>
    </section>
  );
}
export function Ticket() {
  return (
    <section className="ticket">
      <div className="reveal">
        <h2>
          Skip the cash.
          <br />
          <em>Optional.</em>
        </h2>
        <p>No change to find. No queue. No arguments over the fare.</p>
        <b>UPI　·　Card　·　Net banking</b>
      </div>
      <div className="slot">
        <article>
          <h3>ApnaBus</h3>
          <p>Bus 204 · Single ride</p>
          <b>City Centre → College Gate</b>
          <div>
            <QRCodeSVG
              value="ApnaBus / Demo ticket / 204"
              bgColor="transparent"
              fgColor="#12235c"
              size={144}
            />
            <Check />
          </div>
        </article>
      </div>
    </section>
  );
}
