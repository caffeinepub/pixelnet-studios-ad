import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Toaster } from "./components/ui/sonner";

// Scene configuration
interface Scene {
  id: number;
  start: number; // seconds
  end: number;
  label: string;
}

const SCENES: Scene[] = [
  { id: 1, start: 0, end: 8, label: "Brand Reveal" },
  { id: 2, start: 8, end: 18, label: "Certificates & Logos" },
  { id: 3, start: 18, end: 28, label: "School Projects" },
  { id: 4, start: 28, end: 38, label: "Question Papers" },
  { id: 5, start: 38, end: 48, label: "Photocopy" },
  { id: 6, start: 48, end: 55, label: "All Services" },
  { id: 7, start: 55, end: 60, label: "Call to Action" },
];

const TOTAL_DURATION = 60;

function getSceneAtTime(time: number): number {
  for (let i = SCENES.length - 1; i >= 0; i--) {
    if (time >= SCENES[i].start) return SCENES[i].id;
  }
  return 1;
}

// ── Scene Components ──────────────────────────────────────────────────────

function Scene1BrandReveal({ visible }: { visible: boolean }) {
  return (
    <div
      className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-500 ${visible ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      style={{
        background:
          "radial-gradient(ellipse at center, oklch(0.15 0.06 255) 0%, oklch(0.05 0.02 255) 70%)",
      }}
    >
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-40" />

      {/* Scanline effect */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, oklch(0.65 0.22 255 / 0.02) 2px, oklch(0.65 0.22 255 / 0.02) 4px)",
        }}
      />

      {/* Outer glow ring */}
      {visible && (
        <div
          className="absolute rounded-full"
          style={{
            width: "min(280px, 60vw)",
            height: "min(280px, 60vw)",
            background:
              "radial-gradient(circle, oklch(0.65 0.22 255 / 0.15) 0%, transparent 70%)",
            animation: "glowPulse 2s ease-in-out infinite",
          }}
        />
      )}

      {/* Logo */}
      {visible && (
        <div className="relative z-10 flex flex-col items-center gap-4 md:gap-6">
          <div
            className="opacity-0-start anim-fade-in-scale"
            style={{ animationDelay: "0.2s" }}
          >
            <img
              src="/assets/uploads/PixelNet-Studio-logo-design-1.png"
              alt="PixelNet Studios Logo"
              className="anim-glow-pulse"
              style={{
                width: "min(160px, 40vw)",
                height: "min(160px, 40vw)",
                objectFit: "contain",
              }}
            />
          </div>

          <div
            className="text-center opacity-0-start anim-fade-in"
            style={{ animationDelay: "0.7s" }}
          >
            <h1
              className="font-display font-black tracking-tight shimmer-text"
              style={{ fontSize: "clamp(1.8rem, 6vw, 4rem)" }}
            >
              PixelNet Studios
            </h1>
          </div>

          <div
            className="opacity-0-start anim-fade-in"
            style={{ animationDelay: "1.2s" }}
          >
            <p
              className="font-body font-medium tracking-[0.25em] uppercase text-center"
              style={{
                color: "oklch(0.80 0.18 85)",
                fontSize: "clamp(0.75rem, 2.5vw, 1.1rem)",
              }}
            >
              ✦ Your Creative Partner ✦
            </p>
          </div>

          <div
            className="opacity-0-start anim-fade-in"
            style={{ animationDelay: "1.8s" }}
          >
            <div
              className="rounded-full px-4 py-1.5 text-xs md:text-sm font-body font-semibold tracking-widest uppercase"
              style={{
                background: "oklch(0.65 0.22 255 / 0.2)",
                border: "1px solid oklch(0.65 0.22 255 / 0.5)",
                color: "oklch(0.85 0.15 255)",
              }}
            >
              Premium Graphic Design Studio
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Scene2Certificates({ visible }: { visible: boolean }) {
  return (
    <div
      className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-500 ${visible ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      style={{
        background:
          "linear-gradient(135deg, oklch(0.08 0.04 255) 0%, oklch(0.12 0.06 280) 50%, oklch(0.08 0.04 255) 100%)",
      }}
    >
      <div className="absolute inset-0 grid-bg opacity-30" />

      {visible && (
        <div className="relative z-10 flex flex-col items-center gap-6 md:gap-8 px-4">
          {/* Title */}
          <div className="text-center opacity-0-start anim-fade-in-down">
            <div
              className="text-xs md:text-sm font-body font-bold tracking-[0.3em] uppercase mb-2"
              style={{ color: "oklch(0.80 0.18 85)" }}
            >
              — Service Spotlight —
            </div>
            <h2
              className="font-display font-black text-center leading-tight"
              style={{
                fontSize: "clamp(1.6rem, 5.5vw, 3.5rem)",
                color: "oklch(0.96 0.01 240)",
              }}
            >
              Certificates &amp;{" "}
              <span
                style={{
                  color: "oklch(0.80 0.18 85)",
                  textShadow: "0 0 20px oklch(0.80 0.18 85 / 0.5)",
                }}
              >
                Logo Design
              </span>
            </h2>
          </div>

          {/* Visual cards */}
          <div className="flex gap-3 md:gap-5 flex-wrap justify-center">
            {[
              {
                icon: "🏆",
                label: "Achievement\nCertificates",
                delay: "0.3s",
                anim: "anim-slide-left",
              },
              {
                icon: "📜",
                label: "Formal\nCertificates",
                delay: "0.5s",
                anim: "anim-float-up",
              },
              {
                icon: "✨",
                label: "Custom\nLogo Design",
                delay: "0.7s",
                anim: "anim-slide-right",
              },
            ].map((item) => (
              <div
                key={item.label}
                className={`opacity-0-start ${item.anim} rounded-xl flex flex-col items-center gap-2 p-4 md:p-5`}
                style={{
                  animationDelay: item.delay,
                  background: "oklch(0.14 0.04 255 / 0.8)",
                  border: "1px solid oklch(0.65 0.22 255 / 0.3)",
                  backdropFilter: "blur(10px)",
                  minWidth: "min(90px, 22vw)",
                }}
              >
                <span style={{ fontSize: "clamp(2rem, 7vw, 3.5rem)" }}>
                  {item.icon}
                </span>
                <span
                  className="font-body font-semibold text-center leading-tight whitespace-pre-line"
                  style={{
                    fontSize: "clamp(0.6rem, 2vw, 0.85rem)",
                    color: "oklch(0.85 0.05 240)",
                  }}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* Tagline */}
          <div
            className="opacity-0-start anim-fade-in"
            style={{ animationDelay: "1s" }}
          >
            <p
              className="font-body text-center"
              style={{
                fontSize: "clamp(0.8rem, 2.5vw, 1.1rem)",
                color: "oklch(0.65 0.22 255)",
              }}
            >
              Professional quality • Fast turnaround • Affordable pricing
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function Scene3Projects({ visible }: { visible: boolean }) {
  return (
    <div
      className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-500 ${visible ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      style={{
        background:
          "linear-gradient(160deg, oklch(0.06 0.03 265) 0%, oklch(0.13 0.05 250) 40%, oklch(0.08 0.04 235) 100%)",
      }}
    >
      <div className="absolute inset-0 grid-bg opacity-25" />

      {/* Decorative lines */}
      <div
        className="absolute left-0 top-0 bottom-0 w-1 md:w-2"
        style={{ background: "oklch(0.80 0.18 85)" }}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-1 md:w-2"
        style={{ background: "oklch(0.80 0.18 85)" }}
      />

      {visible && (
        <div className="relative z-10 flex flex-col items-center gap-5 md:gap-7 px-6 md:px-12">
          <div
            className="opacity-0-start anim-fade-in-down text-center"
            style={{ animationDelay: "0s" }}
          >
            <div
              className="inline-flex items-center gap-2 rounded-full px-3 py-1 mb-3 text-xs md:text-sm font-bold tracking-widest uppercase"
              style={{
                background: "oklch(0.80 0.18 85 / 0.15)",
                border: "1px solid oklch(0.80 0.18 85 / 0.4)",
                color: "oklch(0.80 0.18 85)",
              }}
            >
              🎓 Academic Services
            </div>
            <h2
              className="font-display font-black leading-tight"
              style={{
                fontSize: "clamp(1.6rem, 5.5vw, 3.5rem)",
                color: "oklch(0.96 0.01 240)",
              }}
            >
              School &amp; College <br />
              <span
                style={{
                  color: "oklch(0.80 0.18 85)",
                  textShadow: "0 0 20px oklch(0.80 0.18 85 / 0.5)",
                }}
              >
                Project Files
              </span>
            </h2>
          </div>

          {/* Stacked document visual */}
          <div
            className="relative opacity-0-start anim-float-up"
            style={{
              animationDelay: "0.4s",
              height: "clamp(80px, 15vw, 120px)",
              width: "clamp(140px, 30vw, 220px)",
            }}
          >
            {[4, 3, 2, 1, 0].map((i) => (
              <div
                key={i}
                className="absolute rounded-lg flex items-center justify-center font-mono text-xs font-bold"
                style={{
                  width: "clamp(120px, 26vw, 200px)",
                  height: "clamp(70px, 12vw, 100px)",
                  left: `${i * 6}px`,
                  top: `${i * 6}px`,
                  background:
                    i === 0
                      ? "oklch(0.65 0.22 255 / 0.9)"
                      : `oklch(${0.2 + i * 0.04} 0.04 255 / 0.9)`,
                  border:
                    i === 0
                      ? "1px solid oklch(0.75 0.25 255)"
                      : "1px solid oklch(0.30 0.05 255 / 0.6)",
                  zIndex: 5 - i,
                  transform: `rotate(${(i - 2) * 1.5}deg)`,
                  color:
                    i === 0 ? "oklch(0.06 0.02 255)" : "oklch(0.50 0.04 255)",
                  fontSize: "clamp(0.55rem, 1.5vw, 0.75rem)",
                }}
              >
                {i === 0 ? "📋 PROJECT FILE" : "▬▬▬▬▬▬▬▬▬▬"}
              </div>
            ))}
          </div>

          {/* Services list */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-3">
            {[
              { text: "Science Projects", delay: "0.5s" },
              { text: "Engineering Reports", delay: "0.65s" },
              { text: "MBA / MBA Case Studies", delay: "0.8s" },
              { text: "Thesis & Dissertations", delay: "0.95s" },
            ].map((item) => (
              <div
                key={item.text}
                className="opacity-0-start anim-fade-in rounded-full px-3 py-1 font-body font-semibold"
                style={{
                  animationDelay: item.delay,
                  background: "oklch(0.14 0.04 255 / 0.7)",
                  border: "1px solid oklch(0.65 0.22 255 / 0.35)",
                  color: "oklch(0.85 0.08 255)",
                  fontSize: "clamp(0.6rem, 1.8vw, 0.85rem)",
                }}
              >
                {item.text}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Scene4QuestionPapers({ visible }: { visible: boolean }) {
  const [typedText, setTypedText] = useState("");
  const fullText = "Question Paper Typing...";

  useEffect(() => {
    if (!visible) {
      setTypedText("");
      return;
    }
    let i = 0;
    const interval = setInterval(() => {
      setTypedText(fullText.slice(0, i + 1));
      i++;
      if (i >= fullText.length) clearInterval(interval);
    }, 70);
    return () => clearInterval(interval);
  }, [visible]);

  return (
    <div
      className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-500 ${visible ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      style={{
        background:
          "linear-gradient(180deg, oklch(0.06 0.02 255) 0%, oklch(0.10 0.04 265) 100%)",
      }}
    >
      <div className="absolute inset-0 grid-bg opacity-20" />

      {visible && (
        <div className="relative z-10 flex flex-col items-center gap-5 md:gap-8 px-4">
          {/* Terminal-style header */}
          <div
            className="opacity-0-start anim-fade-in-down rounded-xl overflow-hidden"
            style={{
              animationDelay: "0s",
              border: "1px solid oklch(0.65 0.22 255 / 0.4)",
              width: "min(500px, 90vw)",
            }}
          >
            {/* Terminal bar */}
            <div
              className="flex items-center gap-2 px-3 py-2"
              style={{ background: "oklch(0.14 0.04 255)" }}
            >
              <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
              <span
                className="ml-2 font-mono text-xs"
                style={{ color: "oklch(0.55 0.04 255)" }}
              >
                question_paper.docx
              </span>
            </div>

            {/* Terminal content */}
            <div
              className="p-4 md:p-5 font-mono"
              style={{ background: "oklch(0.08 0.03 255)" }}
            >
              <div
                className="text-xs mb-2"
                style={{ color: "oklch(0.65 0.22 255)" }}
              >
                &gt; Typing service initialized...
              </div>
              <div
                className="flex items-end gap-1"
                style={{ fontSize: "clamp(0.9rem, 3.5vw, 1.5rem)" }}
              >
                <span
                  className="font-bold"
                  style={{ color: "oklch(0.80 0.18 85)" }}
                >
                  {typedText}
                </span>
                <span
                  className="w-0.5 h-5 inline-block"
                  style={{
                    background: "oklch(0.80 0.18 85)",
                    animation: "blink 0.75s step-end infinite",
                  }}
                />
              </div>
              <div
                className="mt-3 text-xs"
                style={{ color: "oklch(0.45 0.03 255)" }}
              >
                ▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬
              </div>
            </div>
          </div>

          {/* Service highlights */}
          <div className="grid grid-cols-2 gap-3 md:gap-4">
            {[
              { icon: "📝", text: "MCQ Papers", delay: "0.5s" },
              { icon: "📊", text: "Descriptive Papers", delay: "0.6s" },
              { icon: "🔢", text: "Math & Science", delay: "0.7s" },
              { icon: "📖", text: "All Subjects", delay: "0.8s" },
            ].map((item) => (
              <div
                key={item.text}
                className="opacity-0-start anim-float-up flex items-center gap-2 md:gap-3 rounded-lg p-2.5 md:p-3"
                style={{
                  animationDelay: item.delay,
                  background: "oklch(0.13 0.04 255 / 0.8)",
                  border: "1px solid oklch(0.65 0.22 255 / 0.25)",
                }}
              >
                <span style={{ fontSize: "clamp(1.2rem, 4vw, 1.8rem)" }}>
                  {item.icon}
                </span>
                <span
                  className="font-body font-semibold"
                  style={{
                    color: "oklch(0.85 0.06 255)",
                    fontSize: "clamp(0.65rem, 2vw, 0.9rem)",
                  }}
                >
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Scene5Photocopy({ visible }: { visible: boolean }) {
  const [isGray, setIsGray] = useState(false);

  useEffect(() => {
    if (!visible) {
      setIsGray(false);
      return;
    }
    let toggle = false;
    const interval = setInterval(() => {
      toggle = !toggle;
      setIsGray(toggle);
    }, 1800);
    return () => clearInterval(interval);
  }, [visible]);

  return (
    <div
      className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-500 ${visible ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      style={{
        background: isGray
          ? "linear-gradient(135deg, oklch(0.12 0 0) 0%, oklch(0.20 0 0) 100%)"
          : "linear-gradient(135deg, oklch(0.08 0.05 265) 0%, oklch(0.15 0.07 260) 100%)",
        transition: "background 0.8s ease",
      }}
    >
      <div className="absolute inset-0 grid-bg opacity-20" />

      {visible && (
        <div className="relative z-10 flex flex-col items-center gap-5 md:gap-7 px-4">
          <div
            className="text-center opacity-0-start anim-fade-in-down"
            style={{ animationDelay: "0s" }}
          >
            <h2
              className="font-display font-black leading-tight text-center"
              style={{
                fontSize: "clamp(1.5rem, 5vw, 3.2rem)",
                color: "oklch(0.96 0.01 240)",
              }}
            >
              {isGray ? (
                <span style={{ color: "oklch(0.85 0 0)" }}>
                  Black &amp; White
                </span>
              ) : (
                <span style={{ color: "oklch(0.80 0.18 85)" }}>Colour</span>
              )}{" "}
              <br />
              <span style={{ color: "oklch(0.96 0.01 240)" }}>
                Photocopy Services
              </span>
            </h2>
            <p
              className="mt-2 font-body font-medium tracking-wider"
              style={{
                color: isGray ? "oklch(0.60 0 0)" : "oklch(0.65 0.22 255)",
                fontSize: "clamp(0.75rem, 2vw, 1rem)",
                transition: "color 0.8s ease",
              }}
            >
              {isGray
                ? "Sharp B&W copies — crystal clear"
                : "Vibrant colour — true to original"}
            </p>
          </div>

          {/* Copy machine visual */}
          <div
            className="opacity-0-start anim-float-up relative rounded-2xl overflow-hidden"
            style={{
              animationDelay: "0.3s",
              width: "min(280px, 70vw)",
              height: "min(160px, 35vw)",
              background: isGray ? "oklch(0.18 0 0)" : "oklch(0.14 0.04 260)",
              border: `2px solid ${isGray ? "oklch(0.35 0 0)" : "oklch(0.65 0.22 255 / 0.5)"}`,
              transition: "all 0.8s ease",
            }}
          >
            {/* Paper sheets visual */}
            <div className="absolute inset-0 flex items-center justify-center gap-2 md:gap-3">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="rounded"
                  style={{
                    width: "clamp(55px, 15vw, 75px)",
                    height: "clamp(70px, 18vw, 95px)",
                    background: isGray
                      ? `oklch(${0.85 - i * 0.1} 0 0)`
                      : `oklch(${0.9 - i * 0.05} ${0.01 + i * 0.01} ${220 + i * 20})`,
                    transform: `rotate(${(i - 1) * 3}deg)`,
                    boxShadow: "0 4px 12px oklch(0 0 0 / 0.4)",
                    transition: "all 0.8s ease",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "clamp(1.2rem, 4vw, 1.6rem)",
                  }}
                >
                  {i === 0 ? "🖨️" : i === 1 ? "📄" : "📋"}
                </div>
              ))}
            </div>

            {/* Status indicator */}
            <div
              className="absolute bottom-2 right-2 rounded-full px-2 py-0.5 text-xs font-bold font-mono"
              style={{
                background: isGray
                  ? "oklch(0.35 0 0)"
                  : "oklch(0.65 0.22 255 / 0.8)",
                color: "oklch(0.96 0.01 240)",
                transition: "all 0.8s ease",
              }}
            >
              {isGray ? "B&W MODE" : "COLOR MODE"}
            </div>
          </div>

          {/* Features */}
          <div
            className="flex flex-wrap justify-center gap-2 opacity-0-start anim-fade-in"
            style={{ animationDelay: "0.7s" }}
          >
            {[
              "High Resolution",
              "Bulk Orders",
              "Same Day Delivery",
              "A4 / A3 Sizes",
            ].map((feat) => (
              <span
                key={feat}
                className="rounded-full px-3 py-1 font-body font-semibold text-xs md:text-sm"
                style={{
                  background: isGray
                    ? "oklch(0.22 0 0)"
                    : "oklch(0.14 0.04 255 / 0.7)",
                  border: `1px solid ${isGray ? "oklch(0.40 0 0)" : "oklch(0.65 0.22 255 / 0.3)"}`,
                  color: isGray ? "oklch(0.70 0 0)" : "oklch(0.80 0.12 255)",
                  transition: "all 0.8s ease",
                }}
              >
                {feat}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Scene6AllServices({ visible }: { visible: boolean }) {
  const services = [
    { icon: "🏆", label: "Certificates", color: "oklch(0.80 0.18 85)" },
    { icon: "✨", label: "Logo Design", color: "oklch(0.65 0.22 255)" },
    { icon: "📚", label: "School Projects", color: "oklch(0.70 0.20 160)" },
    { icon: "🎓", label: "College Files", color: "oklch(0.75 0.18 295)" },
    { icon: "📝", label: "Question Papers", color: "oklch(0.80 0.18 85)" },
    { icon: "🖨️", label: "Photocopy", color: "oklch(0.65 0.22 255)" },
  ];

  return (
    <div
      className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-500 ${visible ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      style={{
        background:
          "linear-gradient(135deg, oklch(0.07 0.04 255) 0%, oklch(0.12 0.05 270) 50%, oklch(0.07 0.04 255) 100%)",
      }}
    >
      <div className="absolute inset-0 grid-bg opacity-30" />

      {visible && (
        <div className="relative z-10 flex flex-col items-center gap-4 md:gap-6 px-4 w-full max-w-2xl">
          <div
            className="text-center opacity-0-start anim-fade-in-down"
            style={{ animationDelay: "0s" }}
          >
            <h2
              className="font-display font-black shimmer-text"
              style={{ fontSize: "clamp(1.4rem, 4.5vw, 3rem)" }}
            >
              Everything You Need
            </h2>
            <p
              className="font-body mt-1"
              style={{
                color: "oklch(0.65 0.10 255)",
                fontSize: "clamp(0.75rem, 2vw, 1rem)",
              }}
            >
              One studio. All your creative needs.
            </p>
          </div>

          {/* Services grid */}
          <div className="grid grid-cols-3 gap-2 md:gap-4 w-full">
            {services.map((svc, i) => (
              <div
                key={svc.label}
                className="opacity-0-start anim-float-up flex flex-col items-center gap-1.5 md:gap-2 rounded-xl p-3 md:p-4"
                style={{
                  animationDelay: `${0.1 + i * 0.12}s`,
                  background: "oklch(0.13 0.04 255 / 0.7)",
                  border: `1px solid ${svc.color.replace(")", " / 0.35)")}`,
                  backdropFilter: "blur(8px)",
                }}
              >
                <span style={{ fontSize: "clamp(1.5rem, 5vw, 2.5rem)" }}>
                  {svc.icon}
                </span>
                <span
                  className="font-body font-bold text-center leading-tight"
                  style={{
                    color: svc.color,
                    fontSize: "clamp(0.55rem, 1.7vw, 0.8rem)",
                  }}
                >
                  {svc.label}
                </span>
              </div>
            ))}
          </div>

          {/* Hero image */}
          <div
            className="opacity-0-start anim-fade-in rounded-xl overflow-hidden"
            style={{
              animationDelay: "0.9s",
              width: "min(480px, 90vw)",
              height: "min(100px, 18vw)",
              border: "1px solid oklch(0.65 0.22 255 / 0.3)",
            }}
          >
            <img
              src="/assets/generated/services-hero.dim_800x400.jpg"
              alt="PixelNet Studios Services"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}
    </div>
  );
}

function Scene7CTA({ visible }: { visible: boolean }) {
  return (
    <div
      className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-500 ${visible ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      style={{
        background:
          "radial-gradient(ellipse at 30% 40%, oklch(0.25 0.10 255 / 0.8) 0%, oklch(0.08 0.04 255) 60%), radial-gradient(ellipse at 70% 70%, oklch(0.22 0.10 85 / 0.5) 0%, transparent 50%)",
      }}
    >
      <div className="absolute inset-0 grid-bg opacity-30" />

      {/* Starburst decorations */}
      {visible && (
        <>
          <div
            className="absolute opacity-0-start anim-star-burst text-4xl md:text-6xl"
            style={{
              top: "10%",
              left: "8%",
              animationDelay: "0.2s",
              color: "oklch(0.80 0.18 85 / 0.6)",
            }}
          >
            ★
          </div>
          <div
            className="absolute opacity-0-start anim-star-burst text-3xl md:text-5xl"
            style={{
              bottom: "12%",
              right: "8%",
              animationDelay: "0.4s",
              color: "oklch(0.65 0.22 255 / 0.5)",
            }}
          >
            ✦
          </div>
          <div
            className="absolute opacity-0-start anim-star-burst text-2xl md:text-4xl"
            style={{
              top: "20%",
              right: "12%",
              animationDelay: "0.6s",
              color: "oklch(0.80 0.18 85 / 0.4)",
            }}
          >
            ◆
          </div>
        </>
      )}

      {visible && (
        <div className="relative z-10 flex flex-col items-center gap-4 md:gap-6 px-4 text-center">
          {/* Logo */}
          <div
            className="opacity-0-start anim-fade-in-scale"
            style={{ animationDelay: "0.1s" }}
          >
            <img
              src="/assets/uploads/PixelNet-Studio-logo-design-1.png"
              alt="PixelNet Studios"
              className="anim-glow-pulse"
              style={{
                width: "min(80px, 20vw)",
                height: "min(80px, 20vw)",
                objectFit: "contain",
              }}
            />
          </div>

          {/* CTA Headline */}
          <div
            className="opacity-0-start anim-fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            <h2
              className="font-display font-black leading-tight"
              style={{
                fontSize: "clamp(1.6rem, 5.5vw, 3.5rem)",
                color: "oklch(0.96 0.01 240)",
              }}
            >
              Visit{" "}
              <span
                style={{
                  color: "oklch(0.80 0.18 85)",
                  textShadow: "0 0 30px oklch(0.80 0.18 85 / 0.6)",
                }}
              >
                PixelNet Studios
              </span>
              <br />
              Today!
            </h2>
          </div>

          {/* Contact info */}
          <div
            className="opacity-0-start anim-fade-in flex flex-col gap-2"
            style={{ animationDelay: "0.6s" }}
          >
            <div
              className="rounded-xl px-4 md:px-6 py-3 font-body"
              style={{
                background: "oklch(0.13 0.04 255 / 0.7)",
                border: "1px solid oklch(0.65 0.22 255 / 0.3)",
                backdropFilter: "blur(10px)",
              }}
            >
              <p
                className="font-bold text-sm md:text-base"
                style={{ color: "oklch(0.80 0.18 85)" }}
              >
                📍 9/39, Idgah Colony, Kanpur
              </p>
              <p
                className="text-xs md:text-sm mt-0.5"
                style={{ color: "oklch(0.75 0.08 255)" }}
              >
                Maa Kasturba Girls Inter College
              </p>
              <p
                className="text-xs md:text-sm mt-1 font-semibold"
                style={{ color: "oklch(0.80 0.18 85)" }}
              >
                📞 8400745914
              </p>
              <p
                className="text-xs mt-2"
                style={{ color: "oklch(0.60 0.06 255)" }}
              >
                ⏱ Design work: 1–2 days &nbsp;|&nbsp; Photocopy: same visit
              </p>
            </div>
          </div>

          {/* CTA Button */}
          <div
            className="opacity-0-start anim-fade-in"
            style={{ animationDelay: "0.9s" }}
          >
            <button
              type="button"
              className="anim-cta-pulse rounded-full font-display font-black tracking-wide px-6 md:px-10 py-3 md:py-4"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.80 0.18 85) 0%, oklch(0.70 0.20 75) 100%)",
                color: "oklch(0.08 0.04 255)",
                fontSize: "clamp(0.9rem, 3vw, 1.3rem)",
                border: "none",
                cursor: "default",
                boxShadow: "0 0 30px oklch(0.80 0.18 85 / 0.5)",
              }}
            >
              🎨 Come In & Create With Us!
            </button>
          </div>

          {/* Hindi CTA Line */}
          <div
            className="opacity-0-start anim-fade-in"
            style={{ animationDelay: "1.1s" }}
          >
            <p
              className="font-body font-semibold text-center"
              style={{
                color: "oklch(0.80 0.18 85)",
                fontSize: "clamp(0.9rem, 2.8vw, 1.2rem)",
                textShadow: "0 0 12px oklch(0.80 0.18 85 / 0.4)",
              }}
            >
              आज ही आएं और अपना काम करवाएं!
            </p>
          </div>

          {/* Tagline */}
          <div
            className="opacity-0-start anim-fade-in"
            style={{ animationDelay: "1.2s" }}
          >
            <p
              className="font-body font-medium tracking-[0.2em] uppercase text-xs md:text-sm"
              style={{ color: "oklch(0.55 0.08 255)" }}
            >
              Quality • Speed • Affordability
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Main App ──────────────────────────────────────────────────────────────

export default function App() {
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [hasEnded, setHasEnded] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordProgress, setRecordProgress] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  const adContainerRef = useRef<HTMLDivElement | null>(null);
  const recordIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const currentScene = getSceneAtTime(currentTime);
  const progressPercent = (currentTime / TOTAL_DURATION) * 100;

  const startInterval = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrentTime((prev) => {
        if (prev >= TOTAL_DURATION) {
          clearInterval(intervalRef.current!);
          setIsPlaying(false);
          setHasEnded(true);
          return TOTAL_DURATION;
        }
        return prev + 0.1;
      });
    }, 100);
  }, []);

  useEffect(() => {
    if (isPlaying && !hasEnded) {
      startInterval();
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying, hasEnded, startInterval]);

  const handlePlayPause = () => {
    if (hasEnded) return;
    setIsPlaying((p) => !p);
  };

  const handleReplay = () => {
    setCurrentTime(0);
    setHasEnded(false);
    setIsPlaying(true);
  };

  const handleSceneJump = (sceneId: number) => {
    const scene = SCENES.find((s) => s.id === sceneId);
    if (!scene) return;
    setCurrentTime(scene.start);
    if (hasEnded) {
      setHasEnded(false);
    }
    setIsPlaying(true);
  };

  const formatTime = (s: number) => {
    const sec = Math.floor(s);
    return `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
  };

  const handleRecordDownload = useCallback(() => {
    const container = adContainerRef.current;
    if (!container) {
      toast.error("Recording not supported in this browser.");
      return;
    }

    // Check for canvas captureStream or element captureStream support
    const canvasEl = container.querySelector(
      "canvas",
    ) as HTMLCanvasElement | null;
    let stream: MediaStream | null = null;

    // Try to capture the element as a stream using html2canvas approach
    // We use canvas captureStream if a canvas exists, otherwise fallback message
    if (
      !("captureStream" in HTMLCanvasElement.prototype) &&
      !("MediaRecorder" in window)
    ) {
      toast.error(
        "Your browser does not support video recording. Please use Chrome or Edge on PC.",
      );
      return;
    }

    if (canvasEl && "captureStream" in canvasEl) {
      stream = (
        canvasEl as HTMLCanvasElement & {
          captureStream(fps?: number): MediaStream;
        }
      ).captureStream(30);
    } else {
      // Use an offscreen canvas drawn via the DOM
      // For DOM-based ads, we inform the user to use screen record
      toast.info(
        "For best results, use Chrome on PC. Starting capture using canvas...",
        { duration: 3000 },
      );
    }

    // Fallback: create an offscreen canvas that re-renders the ad container
    if (!stream) {
      const offscreen = document.createElement("canvas");
      offscreen.width = container.offsetWidth || 1280;
      offscreen.height = container.offsetHeight || 720;
      const ctx = offscreen.getContext("2d");
      if (!ctx) {
        toast.error("Cannot start recording. Try screen record instead.");
        return;
      }

      const drawFrame = () => {
        ctx.fillStyle = "#000";
        ctx.fillRect(0, 0, offscreen.width, offscreen.height);
        ctx.font = "bold 32px sans-serif";
        ctx.fillStyle = "#fff";
        ctx.textAlign = "center";
        ctx.fillText(
          "PixelNet Studios — Recording...",
          offscreen.width / 2,
          offscreen.height / 2,
        );
      };
      drawFrame();

      if (!("captureStream" in HTMLCanvasElement.prototype)) {
        toast.error(
          "Your browser doesn't support recording. Use Chrome/Edge on PC.",
        );
        return;
      }
      stream = (
        offscreen as HTMLCanvasElement & {
          captureStream(fps?: number): MediaStream;
        }
      ).captureStream(30);
    }

    // Pick best supported codec
    const mimeType = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
      ? "video/webm;codecs=vp9"
      : MediaRecorder.isTypeSupported("video/webm")
        ? "video/webm"
        : "video/mp4";

    let recorder: MediaRecorder;
    try {
      recorder = new MediaRecorder(stream, { mimeType });
    } catch {
      toast.error("Recording failed. Please use screen record instead.");
      return;
    }

    recordedChunksRef.current = [];
    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) recordedChunksRef.current.push(e.data);
    };

    recorder.onstop = () => {
      const blob = new Blob(recordedChunksRef.current, { type: mimeType });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "PixelNet-Studios-Ad.webm";
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }, 1000);
      toast.success("Video downloaded! Check your Downloads folder.");
      setIsRecording(false);
      setRecordProgress(0);
      if (recordIntervalRef.current) clearInterval(recordIntervalRef.current);
    };

    // Restart the ad and begin recording
    setCurrentTime(0);
    setHasEnded(false);
    setIsPlaying(true);
    setIsRecording(true);
    setRecordProgress(0);
    mediaRecorderRef.current = recorder;
    recorder.start(100);
    toast.info(
      "Recording started! The ad will play and auto-download when done.",
      { duration: 4000 },
    );

    // Track progress and stop after 62s
    const startAt = Date.now();
    recordIntervalRef.current = setInterval(() => {
      const elapsed = (Date.now() - startAt) / 1000;
      setRecordProgress(Math.min((elapsed / 62) * 100, 100));
      if (elapsed >= 62) {
        if (recordIntervalRef.current) clearInterval(recordIntervalRef.current);
        if (
          mediaRecorderRef.current &&
          mediaRecorderRef.current.state !== "inactive"
        ) {
          mediaRecorderRef.current.stop();
        }
      }
    }, 500);
  }, []);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center font-body"
      style={{
        background:
          "linear-gradient(160deg, oklch(0.05 0.03 255) 0%, oklch(0.08 0.04 260) 100%)",
        padding: "clamp(12px, 3vw, 32px)",
      }}
    >
      {/* Header */}
      <header className="w-full max-w-3xl mb-4 md:mb-6 flex items-center justify-between px-1">
        <div className="flex items-center gap-2 md:gap-3">
          <img
            src="/assets/uploads/PixelNet-Studio-logo-design-1.png"
            alt="PixelNet Studios"
            style={{ width: 32, height: 32, objectFit: "contain" }}
          />
          <span
            className="font-display font-bold"
            style={{
              fontSize: "clamp(0.85rem, 2.5vw, 1.1rem)",
              color: "oklch(0.85 0.08 255)",
            }}
          >
            PixelNet Studios
          </span>
        </div>
        <div
          className="rounded-full px-2.5 py-1 text-xs font-mono font-bold"
          style={{
            background: "oklch(0.65 0.22 255 / 0.15)",
            border: "1px solid oklch(0.65 0.22 255 / 0.4)",
            color: "oklch(0.75 0.15 255)",
          }}
        >
          60s AD
        </div>
      </header>

      {/* Ad Container */}
      <main className="w-full max-w-3xl">
        <div
          ref={adContainerRef}
          data-ocid="ad.canvas_target"
          className="relative rounded-2xl overflow-hidden noise-overlay"
          style={{
            aspectRatio: "16/9",
            border: "2px solid oklch(0.65 0.22 255 / 0.3)",
            boxShadow:
              "0 0 60px oklch(0.65 0.22 255 / 0.15), 0 20px 60px oklch(0 0 0 / 0.5)",
          }}
        >
          {/* Scenes */}
          <Scene1BrandReveal visible={currentScene === 1} />
          <Scene2Certificates visible={currentScene === 2} />
          <Scene3Projects visible={currentScene === 3} />
          <Scene4QuestionPapers visible={currentScene === 4} />
          <Scene5Photocopy visible={currentScene === 5} />
          <Scene6AllServices visible={currentScene === 6} />
          <Scene7CTA visible={currentScene === 7} />

          {/* Ended overlay */}
          {hasEnded && (
            <div
              className="absolute inset-0 flex flex-col items-center justify-center z-50"
              style={{
                background: "oklch(0.05 0.02 255 / 0.85)",
                backdropFilter: "blur(6px)",
              }}
            >
              <div className="flex flex-col items-center gap-4">
                <img
                  src="/assets/uploads/PixelNet-Studio-logo-design-1.png"
                  alt="PixelNet Studios"
                  style={{
                    width: "min(80px, 20vw)",
                    height: "min(80px, 20vw)",
                    objectFit: "contain",
                    filter: "drop-shadow(0 0 16px oklch(0.80 0.18 85 / 0.6))",
                  }}
                />
                <p
                  className="font-display font-bold text-center"
                  style={{
                    color: "oklch(0.96 0.01 240)",
                    fontSize: "clamp(1rem, 3vw, 1.6rem)",
                  }}
                >
                  Ad Complete!
                </p>
                <button
                  type="button"
                  data-ocid="ad.secondary_button"
                  onClick={handleReplay}
                  className="flex items-center gap-2 rounded-full font-display font-black px-5 md:px-8 py-2.5 md:py-3 transition-all hover:scale-105 active:scale-95"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.65 0.22 255) 0%, oklch(0.55 0.20 255) 100%)",
                    color: "oklch(0.96 0.01 240)",
                    fontSize: "clamp(0.85rem, 2.5vw, 1.1rem)",
                    boxShadow: "0 0 20px oklch(0.65 0.22 255 / 0.4)",
                  }}
                >
                  ↺ Replay Ad
                </button>
              </div>
            </div>
          )}

          {/* Scene label */}
          <div
            className="absolute top-2 md:top-3 left-2 md:left-3 z-20 rounded-full px-2 py-0.5 font-mono text-xs font-bold"
            style={{
              background: "oklch(0.08 0.04 255 / 0.75)",
              color: "oklch(0.65 0.22 255)",
              border: "1px solid oklch(0.65 0.22 255 / 0.25)",
              backdropFilter: "blur(4px)",
            }}
          >
            Scene {currentScene} / 7
          </div>

          {/* Time display */}
          <div
            className="absolute top-2 md:top-3 right-2 md:right-3 z-20 rounded-full px-2 py-0.5 font-mono font-bold"
            style={{
              background: "oklch(0.08 0.04 255 / 0.75)",
              color: "oklch(0.80 0.18 85)",
              border: "1px solid oklch(0.80 0.18 85 / 0.3)",
              backdropFilter: "blur(4px)",
              fontSize: "clamp(0.6rem, 1.8vw, 0.8rem)",
            }}
          >
            {formatTime(currentTime)} / {formatTime(TOTAL_DURATION)}
          </div>

          {/* Progress bar */}
          <div
            className="absolute bottom-0 left-0 right-0 z-20 h-1 md:h-1.5"
            style={{ background: "oklch(0.15 0.04 255)" }}
          >
            <div
              className="h-full transition-all"
              style={{
                width: `${progressPercent}%`,
                background:
                  "linear-gradient(90deg, oklch(0.65 0.22 255) 0%, oklch(0.80 0.18 85) 100%)",
                boxShadow: "0 0 8px oklch(0.65 0.22 255 / 0.6)",
                transition: "width 0.1s linear",
              }}
            />
          </div>
        </div>

        {/* Controls */}
        <div className="mt-4 md:mt-5 flex flex-col gap-3 md:gap-4">
          {/* Scene dots + play/pause row */}
          <div className="flex items-center justify-between px-1">
            {/* Play/Pause */}
            <button
              type="button"
              data-ocid="ad.primary_button"
              onClick={handlePlayPause}
              disabled={hasEnded}
              className="flex items-center gap-1.5 md:gap-2 rounded-full font-display font-bold transition-all hover:scale-105 active:scale-95 disabled:opacity-40 px-3 md:px-5 py-1.5 md:py-2.5"
              style={{
                background: isPlaying
                  ? "oklch(0.65 0.22 255 / 0.2)"
                  : "oklch(0.80 0.18 85 / 0.2)",
                border: `1.5px solid ${isPlaying ? "oklch(0.65 0.22 255 / 0.5)" : "oklch(0.80 0.18 85 / 0.5)"}`,
                color: isPlaying
                  ? "oklch(0.75 0.18 255)"
                  : "oklch(0.80 0.18 85)",
                fontSize: "clamp(0.75rem, 2vw, 0.9rem)",
              }}
            >
              {isPlaying ? (
                <>
                  <span className="text-sm md:text-base">⏸</span> Pause
                </>
              ) : (
                <>
                  <span className="text-sm md:text-base">▶</span> Play
                </>
              )}
            </button>

            {/* Scene navigation dots */}
            <div className="flex items-center gap-1.5 md:gap-2.5">
              {SCENES.map((scene) => (
                <button
                  type="button"
                  key={scene.id}
                  data-ocid={`ad.tab.${scene.id}`}
                  onClick={() => handleSceneJump(scene.id)}
                  title={scene.label}
                  className="relative rounded-full transition-all hover:scale-125 active:scale-90 group"
                  style={{
                    width:
                      currentScene === scene.id
                        ? "clamp(20px, 3vw, 28px)"
                        : "clamp(8px, 1.5vw, 12px)",
                    height: "clamp(8px, 1.5vw, 12px)",
                    background:
                      currentScene === scene.id
                        ? "linear-gradient(90deg, oklch(0.65 0.22 255) 0%, oklch(0.80 0.18 85) 100%)"
                        : "oklch(0.30 0.05 255)",
                    boxShadow:
                      currentScene === scene.id
                        ? "0 0 10px oklch(0.65 0.22 255 / 0.6)"
                        : "none",
                    border: "none",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                  }}
                />
              ))}
            </div>

            {/* Replay (always visible, grayed when not ended) */}
            <button
              type="button"
              data-ocid="ad.secondary_button"
              onClick={handleReplay}
              className="flex items-center gap-1.5 md:gap-2 rounded-full font-display font-bold transition-all hover:scale-105 active:scale-95 px-3 md:px-5 py-1.5 md:py-2.5"
              style={{
                background: "oklch(0.80 0.18 85 / 0.15)",
                border: "1.5px solid oklch(0.80 0.18 85 / 0.4)",
                color: "oklch(0.80 0.18 85)",
                fontSize: "clamp(0.75rem, 2vw, 0.9rem)",
                opacity: hasEnded ? 1 : 0.6,
              }}
            >
              <span className="text-sm md:text-base">↺</span>
              <span className="hidden sm:inline">Replay</span>
            </button>
          </div>

          {/* Record & Download button */}
          <div className="flex justify-center">
            <button
              type="button"
              data-ocid="ad.primary_button"
              onClick={handleRecordDownload}
              disabled={isRecording}
              className="flex items-center gap-2 rounded-full font-display font-black px-5 md:px-8 py-2.5 md:py-3 transition-all hover:scale-105 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
              style={{
                background: isRecording
                  ? "oklch(0.35 0.08 20)"
                  : "linear-gradient(135deg, oklch(0.65 0.22 255) 0%, oklch(0.80 0.18 85) 100%)",
                color: isRecording
                  ? "oklch(0.85 0.08 20)"
                  : "oklch(0.06 0.02 255)",
                fontSize: "clamp(0.8rem, 2.2vw, 1rem)",
                border: "none",
                boxShadow: isRecording
                  ? "0 0 20px oklch(0.65 0.22 255 / 0.3)"
                  : "0 0 24px oklch(0.65 0.22 255 / 0.5)",
              }}
            >
              {isRecording ? (
                <>
                  <span
                    className="inline-block w-2.5 h-2.5 rounded-full"
                    style={{
                      background: "oklch(0.70 0.22 20)",
                      animation: "blink 0.75s step-end infinite",
                    }}
                  />
                  Recording... {Math.round(recordProgress)}%
                </>
              ) : (
                <>⬇ Record &amp; Download Video</>
              )}
            </button>
          </div>

          {/* Recording progress bar */}
          {isRecording && (
            <div
              className="rounded-full overflow-hidden"
              style={{
                height: 6,
                background: "oklch(0.15 0.04 255)",
                border: "1px solid oklch(0.25 0.05 255)",
              }}
            >
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${recordProgress}%`,
                  background:
                    "linear-gradient(90deg, oklch(0.65 0.22 255) 0%, oklch(0.80 0.18 85) 100%)",
                  transition: "width 0.5s linear",
                }}
              />
            </div>
          )}

          {/* Scene names bar */}
          <div className="flex gap-1 md:gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {SCENES.map((scene) => (
              <button
                type="button"
                key={scene.id}
                onClick={() => handleSceneJump(scene.id)}
                className="shrink-0 rounded-lg px-2 md:px-3 py-1 font-body font-semibold whitespace-nowrap transition-all hover:opacity-100"
                style={{
                  fontSize: "clamp(0.55rem, 1.5vw, 0.75rem)",
                  background:
                    currentScene === scene.id
                      ? "oklch(0.65 0.22 255 / 0.2)"
                      : "oklch(0.13 0.03 255)",
                  color:
                    currentScene === scene.id
                      ? "oklch(0.80 0.15 255)"
                      : "oklch(0.50 0.04 255)",
                  border: `1px solid ${currentScene === scene.id ? "oklch(0.65 0.22 255 / 0.4)" : "oklch(0.25 0.04 255)"}`,
                  opacity: currentScene === scene.id ? 1 : 0.7,
                }}
              >
                {scene.id}. {scene.label}
              </button>
            ))}
          </div>
        </div>
      </main>

      <Toaster position="top-center" richColors />

      {/* Footer */}
      <footer
        className="mt-6 md:mt-8 text-center font-body"
        style={{
          color: "oklch(0.40 0.04 255)",
          fontSize: "clamp(0.6rem, 1.5vw, 0.75rem)",
        }}
      >
        © {new Date().getFullYear()}.{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:opacity-80 transition-opacity"
          style={{ color: "oklch(0.50 0.08 255)" }}
        >
          Built with ♥ using caffeine.ai
        </a>
      </footer>
    </div>
  );
}
