"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  FRIEND_NAME,
  WHATSAPP_NUMBER,
  WHATSAPP_DISPLAY,
  WHATSAPP_MESSAGE,
  GIFS,
  HARD_TIME_QUOTES,
  FUTURE_WISHES,
} from "./content";

const TOTAL = 4;
const THEMES = ["theme-cover", "theme-thanks", "theme-murugan", "theme-future"];
const FLOATERS = [
  ["💛", "🤝", "✨", "💖", "🌸", "⭐"],
  ["🤗", "💛", "🫶", "🌼", "✨", "💕"],
  ["🦚", "🪷", "🙏", "🔱", "✨", "🌺"],
  ["🚀", "🌟", "🎉", "🌈", "💫", "🎈"],
];

/* ---------- Small building blocks ---------- */

function Gif({ name, size = 96, className = "" }) {
  const g = GIFS[name];
  const [failed, setFailed] = useState(false);
  if (!g) return null;
  return failed ? (
    <span className={`gif gif-fallback ${className}`} style={{ fontSize: size * 0.8 }} aria-hidden>
      {g.alt}
    </span>
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={`gif ${className}`}
      src={g.src}
      alt={g.alt}
      width={size}
      height={size}
      loading="eager"
      onError={() => setFailed(true)}
    />
  );
}

function FloatingBackground({ slide }) {
  const [items, setItems] = useState([]);
  useEffect(() => {
    const set = FLOATERS[slide];
    setItems(
      Array.from({ length: 18 }, (_, i) => ({
        id: `${slide}-${i}`,
        emoji: set[i % set.length],
        left: Math.random() * 100,
        size: 16 + Math.random() * 26,
        duration: 9 + Math.random() * 10,
        delay: -Math.random() * 18,
      }))
    );
  }, [slide]);

  return (
    <div className="floaters" aria-hidden>
      {items.map((f) => (
        <span
          key={f.id}
          style={{
            left: `${f.left}%`,
            fontSize: f.size,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
          }}
        >
          {f.emoji}
        </span>
      ))}
    </div>
  );
}

function Confetti({ active }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!active) return;
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    const colors = ["#ff4d8d", "#ffd23f", "#3bceac", "#5f6fff", "#ff8c42", "#ffffff", "#b388ff"];
    const pieces = Array.from({ length: 180 }, () => ({
      x: Math.random() * w,
      y: -20 - Math.random() * h,
      r: 5 + Math.random() * 7,
      c: colors[(Math.random() * colors.length) | 0],
      vy: 2 + Math.random() * 3.5,
      vx: -1.5 + Math.random() * 3,
      rot: Math.random() * Math.PI,
      vr: -0.1 + Math.random() * 0.2,
    }));
    let raf;
    const start = performance.now();
    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);
    const tick = (t) => {
      ctx.clearRect(0, 0, w, h);
      const recycle = t - start < 4500;
      let alive = 0;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        if (p.y > h + 20 && recycle) {
          p.y = -20;
          p.x = Math.random() * w;
        }
        if (p.y < h + 20) alive++;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2);
        ctx.restore();
      }
      if (alive > 0) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      ctx.clearRect(0, 0, w, h);
    };
  }, [active]);
  return <canvas ref={ref} className="confetti" aria-hidden />;
}

function Typewriter({ text, speed = 55, startDelay = 600, onDone }) {
  const [shown, setShown] = useState("");
  useEffect(() => {
    let i = 0;
    let timer;
    const begin = setTimeout(function step() {
      i++;
      setShown(text.slice(0, i));
      if (i < text.length) timer = setTimeout(step, speed);
      else onDone?.();
    }, startDelay);
    return () => {
      clearTimeout(begin);
      clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);
  return (
    <span className="typewriter">
      {shown}
      <span className="caret">|</span>
    </span>
  );
}

function Vel() {
  return (
    <svg className="vel" viewBox="0 0 60 200" aria-hidden>
      <defs>
        <linearGradient id="velGold" x1="0" x2="1">
          <stop offset="0" stopColor="#ffb300" />
          <stop offset="0.5" stopColor="#fff3b0" />
          <stop offset="1" stopColor="#ff8f00" />
        </linearGradient>
      </defs>
      <path d="M30 4 C48 30 52 58 30 84 C8 58 12 30 30 4 Z" fill="url(#velGold)" stroke="#b45309" strokeWidth="2" />
      <path d="M30 22 C38 38 39 54 30 68 C21 54 22 38 30 22 Z" fill="#ff5722" opacity="0.85" />
      <circle cx="30" cy="90" r="6" fill="#ffd54f" stroke="#b45309" strokeWidth="2" />
      <rect x="27" y="96" width="6" height="100" rx="3" fill="url(#velGold)" stroke="#b45309" strokeWidth="1.5" />
    </svg>
  );
}

/* ---------- The four slides ---------- */

function SlideCover({ onNext }) {
  return (
    <div className="slide-inner cover">
      <p className="eyebrow">A card made with love, just for you</p>
      <div className="envelope" onClick={onNext} role="button" tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && onNext()}>
        <div className="env-flap" />
        <div className="env-body">
          <Gif name="hug" size={110} className="bounce" />
        </div>
        <div className="seal">💛</div>
      </div>
      <h1 className="big-name">
        Dear <span className="grad-text">{FRIEND_NAME}</span>
      </h1>
      <p className="lead">
        Some people walk into your life when everything is easy.
        <br />
        <strong>You walked in when it was the hardest.</strong>
      </p>
      <button className="btn btn-primary pulse" onClick={onNext}>
        Open your card 💌
      </button>
    </div>
  );
}

function SlideThanks() {
  return (
    <div className="slide-inner">
      <div className="gif-row">
        <Gif name="handshake" size={72} className="wiggle" />
        <Gif name="heartHands" size={84} className="bounce" />
        <Gif name="hugFace" size={72} className="wiggle" />
      </div>
      <h2 className="title">
        Thank you for <span className="grad-text">standing by me</span>
      </h2>
      <p className="sub">
        In my hardest phase, when I had nothing figured out — you stayed. No questions, no conditions.
      </p>
      <div className="quotes">
        {HARD_TIME_QUOTES.map((q, i) => (
          <figure className="quote-card" key={i} style={{ animationDelay: `${0.25 + i * 0.18}s` }}>
            <span className="quote-mark">“</span>
            <blockquote>{q.text}</blockquote>
            <figcaption>— {q.by}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

function SlideMurugan() {
  return (
    <div className="slide-inner murugan">
      <div className="murugan-art">
        <Gif name="peacock" size={110} className="float-slow" />
        <div className="vel-wrap">
          <div className="halo" />
          <Vel />
        </div>
        <Gif name="pray" size={96} className="float-slow delay" />
      </div>
      <p className="tamil chant">வெற்றிவேல் முருகனுக்கு அரோகரா!</p>
      <h2 className="title">
        Thank you, <span className="grad-text-gold">Lord Murugan</span> 🙏
      </h2>
      <p className="sub">
        I prayed for strength in my darkest days.
        <br />
        Murugan didn't just send strength — <strong>He sent {FRIEND_NAME}.</strong>
      </p>
      <div className="blessing">
        <p className="tamil">நண்பா, நீ முருகன் எனக்குக் கொடுத்த வரம்.</p>
        <p className="translation">
          “Nanba, you are the blessing Murugan gave me.”
        </p>
      </div>
      <p className="small-note">
        Muruga, thank you for sending this kind of human into my life. Keep him happy, healthy and always shining. 🦚
      </p>
    </div>
  );
}

function SlideFuture() {
  const [showContact, setShowContact] = useState(false);
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <div className="slide-inner future">
      <div className="gif-row">
        <Gif name="rocket" size={70} className="launch" />
        <Gif name="party" size={88} className="bounce" />
        <Gif name="star" size={70} className="spin-slow" />
      </div>
      <h2 className="title">
        To your <span className="grad-text">bright future</span>, nanba!
      </h2>
      <ul className="wishes">
        {FUTURE_WISHES.map((w, i) => (
          <li key={i} style={{ animationDelay: `${0.3 + i * 0.2}s` }}>
            <Gif name={w.icon} size={38} />
            <span>{w.text}</span>
          </li>
        ))}
      </ul>
      <p className="promise">
        <Typewriter
          text="Whatever comes next — I'm with you, frnd. Always. 🤝"
          startDelay={1400}
          onDone={() => setShowContact(true)}
        />
      </p>

      <div className={`contact ${showContact ? "show" : ""}`}>
        <p className="contact-text">Read everything? Now it's your turn — message me 💬</p>
        <a className="btn btn-whatsapp" href={waLink} target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 32 32" width="24" height="24" aria-hidden>
            <path
              fill="currentColor"
              d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.2.6 4.4 1.7 6.3L3 29l7.3-1.9c1.8 1 3.8 1.5 5.8 1.5 7 0 12.7-5.6 12.7-12.6S23 3 16 3zm0 23.1c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.3 1.1 1.2-4.2-.3-.4c-1.1-1.7-1.6-3.6-1.6-5.6C5.2 9.8 10 5 16 5s10.8 4.8 10.8 10.6S22 26.1 16 26.1zm5.9-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.8 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"
            />
          </svg>
          <span>WhatsApp me · {WHATSAPP_DISPLAY}</span>
        </a>
        <p className="signoff">With love & gratitude, your friend forever 💛</p>
      </div>
    </div>
  );
}

/* ---------- The card shell ---------- */

export default function GreetingCard() {
  const [slide, setSlide] = useState(0);
  const [dir, setDir] = useState(1);
  const touchX = useRef(null);

  const go = useCallback(
    (to) => {
      const target = Math.max(0, Math.min(TOTAL - 1, to));
      if (target === slide) return;
      setDir(target > slide ? 1 : -1);
      setSlide(target);
    },
    [slide]
  );
  const next = useCallback(() => go(slide + 1), [go, slide]);
  const prev = useCallback(() => go(slide - 1), [go, slide]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const onTouchStart = (e) => (touchX.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    if (touchX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
    touchX.current = null;
  };

  const slides = [<SlideCover key="0" onNext={next} />, <SlideThanks key="1" />, <SlideMurugan key="2" />, <SlideFuture key="3" />];

  return (
    <main className={`stage ${THEMES[slide]}`} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <div className="blob b1" />
      <div className="blob b2" />
      <div className="blob b3" />
      <FloatingBackground slide={slide} />
      <Confetti active={slide === TOTAL - 1} />

      <section className="card" aria-live="polite">
        <div className="card-shine" />
        <div key={slide} className={`slide ${dir > 0 ? "in-right" : "in-left"}`}>
          {slides[slide]}
        </div>
      </section>

      <nav className="controls" aria-label="Card navigation">
        <button className="nav-btn" onClick={prev} disabled={slide === 0} aria-label="Previous page">
          ‹
        </button>
        <div className="dots">
          {Array.from({ length: TOTAL }, (_, i) => (
            <button
              key={i}
              className={`dot ${i === slide ? "active" : ""} ${i < slide ? "done" : ""}`}
              onClick={() => go(i)}
              aria-label={`Go to page ${i + 1}`}
            />
          ))}
        </div>
        <button className="nav-btn" onClick={next} disabled={slide === TOTAL - 1} aria-label="Next page">
          ›
        </button>
      </nav>
      <p className="page-count">
        {slide + 1} / {TOTAL}
      </p>
    </main>
  );
}
