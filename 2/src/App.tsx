import { useState, createContext, useContext, useRef } from "react"
import t from "./translations"
import type { Lang } from "./translations"

type Theme = "dark" | "light"

const ThemeCtx = createContext<{ theme: Theme setTheme: (t: Theme) => void }>({
  theme: "dark",
  setTheme: () => {},
})
const LangCtx = createContext<{ lang: Lang setLang: (l: Lang) => void }>({
  lang: "en",
  setLang: () => {},
})

function useT() {
  const { lang } = useContext(LangCtx)
  return t[lang]
}

// ─── Logo ────────────────────────────────────────────────────────────────────
function Logo() {
  return (
    <a href="#" className="flex items-center gap-2.5 no-underline">
      <svg
        width="40"
        height="44"
        viewBox="0 0 40 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <polygon
          points="20,1 39,11 39,33 20,43 1,33 1,11"
          fill="var(--primary)"
        />
        <polygon
          points="20,6 34,14 34,30 20,38 6,30 6,14"
          fill="none"
          stroke="var(--primary-foreground)"
          strokeWidth="0.8"
          strokeOpacity="0.3"
        />
        <text
          x="20"
          y="28"
          textAnchor="middle"
          fill="var(--primary-foreground)"
          style={{
            fontFamily: "Outfit, sans-serif",
            fontWeight: 800,
            fontSize: "13px",
            letterSpacing: "-0.3px",
          }}
        >
          KFZ
        </text>
      </svg>
      <div className="leading-none">
        <div
          style={{
            fontFamily: "Outfit, sans-serif",
            fontWeight: 700,
            fontSize: "18px",
            color: "var(--foreground)",
            lineHeight: 1.1,
          }}
        >
          KFZ License
        </div>
        <div
          style={{
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "9px",
            letterSpacing: "0.12em",
            color: "var(--muted-foreground)",
            textTransform: "uppercase",
            marginTop: "2px",
          }}
        >
          Crypto · Fintech
        </div>
      </div>
    </a>
  )
}

// ─── Controls ─────────────────────────────────────────────────────────────────
function ThemeToggle() {
  const { theme, setTheme } = useContext(ThemeCtx)
  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      aria-label="Toggle theme"
      style={{
        background: "var(--secondary)",
        color: "var(--foreground)",
        borderRadius: "8px",
      }}
      className="w-9 h-9 flex items-center justify-center transition-opacity hover:opacity-70"
    >
      {theme === "dark" ? (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <circle cx="12" cy="12" r="5" />
          <line x1="12" y1="1" x2="12" y2="3" />
          <line x1="12" y1="21" x2="12" y2="23" />
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
          <line x1="1" y1="12" x2="3" y2="12" />
          <line x1="21" y1="12" x2="23" y2="12" />
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </svg>
      ) : (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      )}
    </button>
  )
}

const LANG_OPTIONS = [
  { value: "en", label: "English", path: "/" },
  { value: "ru", label: "Русский", path: "/ru" },
  { value: "ge", label: "ქართული", path: "/ge" },
] as const

function LangSelect() {
  const { lang, setLang } = useContext(LangCtx)

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const next = e.target.value as Lang
    const opt = LANG_OPTIONS.find((o) => o.value === next)
    setLang(next)
    if (opt) window.history.pushState({}, "", opt.path)
  }

  return (
    <div
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
      }}
    >
      <select
        value={lang}
        onChange={handleChange}
        style={{
          appearance: "none",
          background: "var(--secondary)",
          color: "var(--foreground)",
          border: "1px solid var(--border)",
          borderRadius: "8px",
          fontFamily: "Inter, sans-serif",
          fontSize: "13px",
          fontWeight: 500,
          padding: "0 28px 0 10px",
          height: "36px",
          cursor: "pointer",
          outline: "none",
        }}
      >
        {LANG_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <span
        style={{
          position: "absolute",
          right: "8px",
          pointerEvents: "none",
          color: "var(--muted-foreground)",
          display: "flex",
        }}
      >
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </span>
    </div>
  )
}

// ─── Header ───────────────────────────────────────────────────────────────────
function Header() {
  const [open, setOpen] = useState(false)
  const { nav } = useT()

  const navItems = [
    { label: nav.licenses, href: "#licenses" },
    { label: nav.services, href: "#services" },
    { label: nav.pricing, href: "#pricing" },
    { label: nav.faq, href: "#faq" },
    { label: nav.choose, href: "#choose" },
    { label: nav.consult, href: "#consult", highlight: true },
  ]

  return (
    <header
      className="sticky top-0 z-50"
      style={{
        background: "var(--background)",
        borderBottom: "1px solid var(--border)",
        backdropFilter: "blur(12px)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Logo />

          <nav className="hidden lg:flex items-center gap-0.5">
            {navItems.map((item) =>
              item.highlight ? (
                <a
                  key={item.href}
                  href={item.href}
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "var(--primary-foreground)",
                    background: "var(--primary)",
                    borderRadius: "7px",
                    padding: "6px 14px",
                    textDecoration: "none",
                    marginLeft: "8px",
                    transition: "opacity 0.15s",
                  }}
                  onMouseOver={(e) => (e.currentTarget.style.opacity = "0.85")}
                  onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
                >
                  {item.label}
                </a>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "14px",
                    color: "var(--muted-foreground)",
                    borderRadius: "6px",
                    padding: "8px 12px",
                    textDecoration: "none",
                    transition: "color 0.15s, background 0.15s",
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.color = "var(--foreground)"
                    e.currentTarget.style.background = "var(--secondary)"
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.color = "var(--muted-foreground)"
                    e.currentTarget.style.background = "transparent"
                  }}
                >
                  {item.label}
                </a>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2">
            <LangSelect />
            <ThemeToggle />
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden w-9 h-9 flex items-center justify-center"
              style={{
                background: "var(--secondary)",
                color: "var(--foreground)",
                borderRadius: "8px",
              }}
            >
              {open ? (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {open && (
          <div
            className="lg:hidden pb-4"
            style={{ borderTop: "1px solid var(--border)" }}
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block px-4 py-3 text-sm"
                style={{
                  color: "var(--foreground)",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function Section({
  id,
  children,
  alt,
}: {
  id?: string
  children: React.ReactNode
  alt?: boolean
}) {
  return (
    <section
      id={id}
      style={{
        background: alt ? "var(--secondary)" : "var(--background)",
        padding: "80px 0",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">{children}</div>
    </section>
  )
}

function SectionHeading({ title, sub }: { title: string sub?: string }) {
  return (
    <div className="mb-12">
      <h2
        style={{
          fontFamily: "Outfit, sans-serif",
          fontWeight: 700,
          fontSize: "clamp(1.75rem, 3vw, 2.4rem)",
          color: "var(--foreground)",
          lineHeight: 1.15,
        }}
      >
        {title}
      </h2>
      {sub && (
        <p
          style={{
            marginTop: "10px",
            fontFamily: "Inter, sans-serif",
            fontSize: "15px",
            color: "var(--muted-foreground)",
            lineHeight: 1.6,
          }}
        >
          {sub}
        </p>
      )}
    </div>
  )
}

function CheckItem({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-3">
      <span
        style={{ color: "var(--primary)", marginTop: "2px", flexShrink: 0 }}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </span>
      <span
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: "15px",
          color: "var(--foreground)",
          lineHeight: 1.6,
        }}
      >
        {text}
      </span>
    </li>
  )
}

// ─── Block 1: Hero ────────────────────────────────────────────────────────────
function Hero() {
  const { hero } = useT()
  return (
    <section
      style={{
        background: "var(--background)",
        padding: "100px 0 80px",
        position: "relative",
        overflow: "hidden",
        minHeight: "90vh",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(ellipse 60% 50% at 65% 40%, color-mix(in srgb, var(--primary) 10%, transparent), transparent)`,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.12,
          backgroundImage: `linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
          pointerEvents: "none",
        }}
      />

      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 w-full"
        style={{ position: "relative" }}
      >
        <div style={{ maxWidth: "850px" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 14px",
              borderRadius: "999px",
              marginBottom: "28px",
              background: "color-mix(in srgb, var(--primary) 12%, transparent)",
              border:
                "1px solid color-mix(in srgb, var(--primary) 28%, transparent)",
              color: "var(--primary)",
              fontFamily: "JetBrains Mono, monospace",
              fontSize: "11px",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "var(--primary)",
                display: "inline-block",
              }}
            />
            {hero.badge}
          </div>

          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "14px",
              fontWeight: 600,
              color: "var(--primary)",
              marginBottom: "16px",
            }}
          >
            {hero.audience}
          </p>

          <h1
            style={{
              fontFamily: "Outfit, sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2.4rem, 5.5vw, 4.5rem)",
              lineHeight: 1.05,
              color: "var(--foreground)",
              whiteSpace: "pre-line",
            }}
          >
            {hero.headline}
          </h1>

          <p
            style={{
              marginTop: "24px",
              fontFamily: "Outfit, sans-serif",
              fontSize: "clamp(1.15rem, 2vw, 1.5rem)",
              fontWeight: 600,
              lineHeight: 1.4,
              color: "var(--foreground)",
            }}
          >
            {hero.location}
          </p>

          <p
            style={{
              marginTop: "12px",
              fontFamily: "Inter, sans-serif",
              fontSize: "17px",
              color: "var(--muted-foreground)",
              lineHeight: 1.6,
            }}
          >
            {hero.sub}
          </p>

          <div
            style={{
              marginTop: "28px",
              display: "grid",
              gap: "12px",
              maxWidth: "780px",
              fontFamily: "Inter, sans-serif",
              fontSize: "15px",
              lineHeight: 1.65,
              color: "var(--muted-foreground)",
            }}
          >
            {hero.details.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div
            style={{
              marginTop: "32px",
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
            }}
          >
            <a
              href="#choose"
              style={{
                padding: "14px 28px",
                borderRadius: "10px",
                background: "var(--primary)",
                color: "var(--primary-foreground)",
                fontFamily: "Inter, sans-serif",
                fontWeight: 600,
                fontSize: "14px",
                textDecoration: "none",
                transition: "opacity 0.15s",
              }}
              onMouseOver={(e) => (e.currentTarget.style.opacity = "0.88")}
              onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
            >
              {hero.cta}
            </a>
            <a
              href="#pricing"
              style={{
                padding: "14px 28px",
                borderRadius: "10px",
                border: "1px solid var(--border)",
                color: "var(--foreground)",
                fontFamily: "Inter, sans-serif",
                fontWeight: 600,
                fontSize: "14px",
                textDecoration: "none",
                transition: "background 0.15s",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.background = "var(--secondary)")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.background = "transparent")
              }
            >
              {hero.cta2}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Block 2: Licenses Table ──────────────────────────────────────────────────
function Licenses() {
  const { licenses } = useT()
  return (
    <Section id="licenses" alt>
      <SectionHeading title={licenses.title} sub={licenses.subtitle} />
      <div
        style={{
          overflowX: "auto",
          borderRadius: "12px",
          border: "1px solid var(--border)",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontFamily: "Inter, sans-serif",
            fontSize: "14px",
          }}
        >
          <thead>
            <tr style={{ background: "var(--muted)" }}>
              {licenses.cols.map((col, i) => (
                <th
                  key={i}
                  style={{
                    padding: "14px 16px",
                    textAlign: i === 0 ? "left" : "center",
                    fontWeight: 600,
                    color:
                      i === 0 ? "var(--muted-foreground)" : "var(--foreground)",
                    whiteSpace: "nowrap",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  {i > 0 ? (
                    <span
                      style={{
                        fontFamily: "JetBrains Mono, monospace",
                        fontSize: "12px",
                        color: "var(--primary)",
                      }}
                    >
                      {col}
                    </span>
                  ) : (
                    col
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {licenses.rows.map((row, ri) => (
              <tr
                key={ri}
                style={{
                  borderBottom:
                    ri < licenses.rows.length - 1
                      ? "1px solid var(--border)"
                      : "none",
                  background: ri % 2 === 0 ? "var(--card)" : "transparent",
                }}
              >
                {row.map((cell, ci) => (
                  <td
                    key={ci}
                    style={{
                      padding: "13px 16px",
                      textAlign: ci === 0 ? "left" : "center",
                      color:
                        ci === 0
                          ? "var(--muted-foreground)"
                          : "var(--foreground)",
                      fontWeight: ci === 0 ? 500 : 400,
                    }}
                  >
                    {cell === "✓" ? (
                      <span
                        style={{ color: "var(--primary)", fontWeight: 700 }}
                      >
                        ✓
                      </span>
                    ) : (
                      cell
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  )
}

// ─── Block 3: For Whom ────────────────────────────────────────────────────────
function ForWhom() {
  const { forWhom } = useT()
  return (
    <Section id="for-whom">
      <SectionHeading title={forWhom.title} sub={forWhom.subtitle} />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "16px",
        }}
      >
        {forWhom.items.map((item, i) => (
          <div
            key={i}
            style={{
              padding: "24px",
              borderRadius: "12px",
              background: "var(--card)",
              border: "1px solid var(--border)",
              transition: "border-color 0.2s",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.borderColor = "var(--primary)")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.borderColor = "var(--border)")
            }
          >
            <div
              style={{
                fontFamily: "JetBrains Mono, monospace",
                fontSize: "12px",
                color: "var(--primary)",
                marginBottom: "16px",
              }}
            >
              {String(i + 1).padStart(2, "0")}
            </div>
            <div
              style={{
                fontFamily: "Outfit, sans-serif",
                fontWeight: 600,
                fontSize: "16px",
                color: "var(--foreground)",
                lineHeight: 1.4,
              }}
            >
              {item}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

// ─── Block 4: Services ────────────────────────────────────────────────────────
function Services() {
  const { services } = useT()
  return (
    <Section id="services" alt>
      <SectionHeading title={services.title} sub={services.subtitle} />
      <ul
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "12px",
          listStyle: "none",
          padding: 0,
        }}
      >
        {services.items.map((item, i) => (
          <CheckItem key={i} text={item} />
        ))}
      </ul>
      <p
        style={{
          marginTop: "20px",
          fontFamily: "Inter, sans-serif",
          fontSize: "13px",
          color: "var(--muted-foreground)",
        }}
      >
        {services.note}
      </p>
    </Section>
  )
}

// ─── Block 5: Fintech Activities ──────────────────────────────────────────────
function FintechActivities() {
  const { fintechActivities } = useT()
  return (
    <Section id="fintech">
      <SectionHeading
        title={fintechActivities.title}
        sub={fintechActivities.subtitle}
      />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "10px",
        }}
      >
        {fintechActivities.items.map((item, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "12px",
              padding: "14px 18px",
              borderRadius: "10px",
              background: "var(--card)",
              border: "1px solid var(--border)",
            }}
          >
            <span
              style={{
                fontFamily: "JetBrains Mono, monospace",
                fontSize: "11px",
                color: "var(--primary)",
                fontWeight: 600,
                marginTop: "2px",
                flexShrink: 0,
              }}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <span
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "14px",
                color: "var(--foreground)",
                lineHeight: 1.5,
              }}
            >
              {item}
            </span>
          </div>
        ))}
      </div>
    </Section>
  )
}

// ─── Block 6: Packages ────────────────────────────────────────────────────────
type Feature = string | { text: string bold: boolean }

function Packages() {
  const { packages } = useT()
  return (
    <Section id="pricing" alt>
      <SectionHeading title={packages.title} sub={packages.subtitle} />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))",
          gap: "20px",
        }}
      >
        {packages.items.map((pkg, i) => (
          <div
            key={i}
            style={{
              borderRadius: "14px",
              background: "var(--card)",
              border:
                i === 0
                  ? "2px solid var(--primary)"
                  : "1px solid var(--border)",
              position: "relative",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {pkg.highlight && (
              <div
                style={{
                  background: "var(--primary)",
                  color: "var(--primary-foreground)",
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  padding: "5px 14px",
                  textAlign: "center",
                }}
              >
                {pkg.highlight}
              </div>
            )}
            <div style={{ padding: "24px", flex: 1 }}>
              <div
                style={{
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: "10px",
                  letterSpacing: "0.12em",
                  color: "var(--muted-foreground)",
                  textTransform: "uppercase",
                  marginBottom: "6px",
                }}
              >
                {pkg.name}
              </div>
              <div
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontWeight: 700,
                  fontSize: "20px",
                  color: "var(--primary)",
                  lineHeight: 1.2,
                  marginBottom: "4px",
                }}
              >
                {pkg.type}
              </div>
              <div style={{ marginTop: "16px", marginBottom: "20px" }}>
                <span
                  style={{
                    fontFamily: "Outfit, sans-serif",
                    fontWeight: 800,
                    fontSize: "2rem",
                    color: "var(--foreground)",
                  }}
                >
                  {pkg.price}
                </span>
                <span
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "13px",
                    color: "var(--muted-foreground)",
                    marginLeft: "6px",
                  }}
                >
                  {pkg.period}
                </span>
              </div>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                {(pkg.features as unknown as Feature[]).map((f, fi) => {
                  const isBold = typeof f === "object" && f.bold
                  const text = typeof f === "string" ? f : f.text
                  return (
                    <li
                      key={fi}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "10px",
                      }}
                    >
                      <span
                        style={{
                          color: "var(--primary)",
                          flexShrink: 0,
                          marginTop: "2px",
                        }}
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </span>
                      <span
                        style={{
                          fontFamily: "Inter, sans-serif",
                          fontSize: "14px",
                          color: "var(--foreground)",
                          lineHeight: 1.5,
                          fontWeight: isBold ? 700 : 400,
                        }}
                      >
                        {text}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>
            <div style={{ padding: "0 24px 24px" }}>
              <a
                href="#consult"
                style={{
                  display: "block",
                  textAlign: "center",
                  padding: "12px",
                  borderRadius: "8px",
                  background: i === 0 ? "var(--primary)" : "transparent",
                  color:
                    i === 0 ? "var(--primary-foreground)" : "var(--primary)",
                  border: i === 0 ? "none" : "1px solid var(--primary)",
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 600,
                  fontSize: "14px",
                  textDecoration: "none",
                  transition: "opacity 0.15s",
                }}
                onMouseOver={(e) => (e.currentTarget.style.opacity = "0.8")}
                onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
              >
                →
              </a>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

// ─── Block 7: Additional Services ─────────────────────────────────────────────
function AdditionalServices() {
  const { additionalServices } = useT()
  return (
    <Section id="additional">
      <SectionHeading
        title={additionalServices.title}
        sub={additionalServices.subtitle}
      />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "40px",
          alignItems: "start",
        }}
        className="grid-cols-1 sm:grid-cols-2"
      >
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: 0,
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          {additionalServices.items.map((item, i) => (
            <CheckItem key={i} text={item} />
          ))}
          <li
            style={{
              marginTop: "12px",
              fontFamily: "Inter, sans-serif",
              fontSize: "14px",
              color: "var(--muted-foreground)",
              lineHeight: 1.6,
              fontStyle: "italic",
            }}
          >
            {additionalServices.note}
          </li>
        </ul>
        <div
          style={{
            borderRadius: "12px",
            border: "1px solid var(--border)",
            overflow: "hidden",
          }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontFamily: "Inter, sans-serif",
              fontSize: "14px",
            }}
          >
            <thead>
              <tr style={{ background: "var(--muted)" }}>
                {additionalServices.tableHeaders.map((h, i) => (
                  <th
                    key={i}
                    style={{
                      padding: "12px 14px",
                      textAlign: "left",
                      fontWeight: 600,
                      color: "var(--foreground)",
                      borderBottom: "1px solid var(--border)",
                      fontSize: "13px",
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {additionalServices.tableRows.map((row, ri) => (
                <tr
                  key={ri}
                  style={{
                    borderBottom:
                      ri < additionalServices.tableRows.length - 1
                        ? "1px solid var(--border)"
                        : "none",
                    background: ri % 2 === 0 ? "var(--card)" : "transparent",
                  }}
                >
                  {row.map((cell, ci) => (
                    <td
                      key={ci}
                      style={{
                        padding: "11px 14px",
                        color:
                          ci === 2 ? "var(--primary)" : "var(--foreground)",
                        fontWeight: ci === 2 ? 600 : 400,
                      }}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Section>
  )
}

// ─── Block 8: Tax Benefits ────────────────────────────────────────────────────
function TaxBenefits() {
  const { taxBenefits } = useT()
  return (
    <Section id="tax" alt>
      <SectionHeading title={taxBenefits.title} sub={taxBenefits.subtitle} />
      <ul
        style={{
          listStyle: "none",
          padding: 0,
          margin: 0,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "12px",
          marginBottom: "24px",
        }}
      >
        {taxBenefits.items.map((item, i) => (
          <CheckItem key={i} text={item} />
        ))}
      </ul>
      <div
        style={{
          marginTop: "24px",
          padding: "18px 24px",
          borderRadius: "10px",
          background: "color-mix(in srgb, var(--primary) 8%, transparent)",
          border:
            "1px solid color-mix(in srgb, var(--primary) 22%, transparent)",
        }}
      >
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "14px",
            color: "var(--foreground)",
            lineHeight: 1.7,
            margin: 0,
          }}
        >
          {taxBenefits.note}
        </p>
      </div>
    </Section>
  )
}

// ─── Block 9: Timeline ────────────────────────────────────────────────────────
function Timeline() {
  const { timeline } = useT()
  return (
    <Section id="timeline">
      <SectionHeading title={timeline.title} />
      <p
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: "15px",
          color: "var(--muted-foreground)",
          lineHeight: 1.75,
          maxWidth: "720px",
          marginBottom: "48px",
        }}
      >
        {timeline.content}
      </p>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "0",
          position: "relative",
        }}
      >
        {timeline.steps.map((step, i) => (
          <div
            key={i}
            style={{
              flex: "1 1 140px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              position: "relative",
              paddingBottom: "8px",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "50%",
                background:
                  i === timeline.steps.length - 1
                    ? "var(--primary)"
                    : "var(--card)",
                border: `2px solid ${
                  i === timeline.steps.length - 1
                    ? "var(--primary)"
                    : "var(--border)"
                }`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "JetBrains Mono, monospace",
                fontSize: "11px",
                fontWeight: 600,
                color:
                  i === timeline.steps.length - 1
                    ? "var(--primary-foreground)"
                    : "var(--primary)",
                zIndex: 1,
                position: "relative",
                marginBottom: "12px",
              }}
            >
              {step.step}
            </div>
            {i < timeline.steps.length - 1 && (
              <div
                style={{
                  position: "absolute",
                  top: "24px",
                  left: "50%",
                  right: "-50%",
                  height: "2px",
                  background: "var(--border)",
                  zIndex: 0,
                }}
              />
            )}
            <div
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "13px",
                fontWeight: 600,
                color: "var(--foreground)",
                marginBottom: "4px",
              }}
            >
              {step.label}
            </div>
            <div
              style={{
                fontFamily: "JetBrains Mono, monospace",
                fontSize: "11px",
                color: "var(--primary)",
              }}
            >
              {step.time}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

// ─── Block 10: Partner ────────────────────────────────────────────────────────
function Partner() {
  const { partner } = useT()
  return (
    <Section id="partner" alt>
      <div style={{ maxWidth: "720px" }}>
        <SectionHeading title={partner.title} />
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "15px",
            color: "var(--foreground)",
            lineHeight: 1.75,
            marginBottom: "16px",
          }}
        >
          {partner.content}
        </p>
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "13px",
            color: "var(--muted-foreground)",
            lineHeight: 1.6,
          }}
        >
          {partner.note}
        </p>
      </div>
    </Section>
  )
}

// ─── Block 11: FAQ ────────────────────────────────────────────────────────────
function FAQ() {
  const { faq } = useT()
  const [open, setOpen] = useState<number | null>(null)
  return (
    <Section id="faq">
      <SectionHeading title={faq.title} />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "8px",
          maxWidth: "800px",
        }}
      >
        {faq.items.map((item, i) => (
          <div
            key={i}
            style={{
              borderRadius: "10px",
              border: "1px solid var(--border)",
              background: "var(--card)",
              overflow: "hidden",
            }}
          >
            <button
              onClick={() => setOpen(open === i ? null : i)}
              style={{
                width: "100%",
                padding: "18px 20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                background: "none",
                border: "none",
                cursor: "pointer",
                textAlign: "left",
              }}
            >
              <span
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "15px",
                  fontWeight: 600,
                  color: "var(--foreground)",
                  lineHeight: 1.4,
                }}
              >
                {item.q}
              </span>
              <span
                style={{
                  flexShrink: 0,
                  color: "var(--primary)",
                  transition: "transform 0.2s",
                  transform: open === i ? "rotate(45deg)" : "none",
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </span>
            </button>
            {open === i && (
              <div
                style={{
                  padding: "0 20px 18px",
                  borderTop: "1px solid var(--border)",
                }}
              >
                <p
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "14px",
                    color: "var(--muted-foreground)",
                    lineHeight: 1.7,
                    margin: "14px 0 0",
                  }}
                >
                  {item.a}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </Section>
  )
}

// ─── Block 12: License Differences ───────────────────────────────────────────
function LicenseDifferences() {
  const { licenseDifferences } = useT()
  return (
    <Section id="differences" alt>
      <SectionHeading
        title={licenseDifferences.title}
        sub={licenseDifferences.subtitle}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          maxWidth: "800px",
        }}
      >
        {licenseDifferences.items.map((item, i) => (
          <div
            key={i}
            style={{
              padding: "24px",
              borderRadius: "12px",
              background: "var(--card)",
              border: "1px solid var(--border)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "12px",
                marginBottom: "12px",
              }}
            >
              <span
                style={{
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: "11px",
                  color: "var(--primary)",
                  fontWeight: 600,
                  marginTop: "2px",
                  flexShrink: 0,
                  background:
                    "color-mix(in srgb, var(--primary) 12%, transparent)",
                  padding: "3px 8px",
                  borderRadius: "4px",
                }}
              >
                Q
              </span>
              <h3
                style={{
                  fontFamily: "Outfit, sans-serif",
                  fontWeight: 600,
                  fontSize: "17px",
                  color: "var(--foreground)",
                  margin: 0,
                  lineHeight: 1.4,
                }}
              >
                {item.q}
              </h3>
            </div>
            <div style={{ paddingLeft: "40px" }}>
              <p
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "14px",
                  color: "var(--muted-foreground)",
                  lineHeight: 1.7,
                  margin: 0,
                }}
              >
                {item.a}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

// ─── Block 13: Comparison Table ───────────────────────────────────────────────
function Comparison() {
  const { comparison } = useT()
  return (
    <Section id="comparison">
      <SectionHeading title={comparison.title} sub={comparison.subtitle} />
      <div
        style={{
          overflowX: "auto",
          borderRadius: "12px",
          border: "1px solid var(--border)",
          maxWidth: "700px",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontFamily: "Inter, sans-serif",
            fontSize: "14px",
          }}
        >
          <thead>
            <tr style={{ background: "var(--muted)" }}>
              {comparison.headers.map((h, i) => (
                <th
                  key={i}
                  style={{
                    padding: "13px 16px",
                    textAlign: i === 0 ? "left" : "center",
                    fontWeight: 600,
                    color: i > 0 ? "var(--primary)" : "var(--muted-foreground)",
                    borderBottom: "1px solid var(--border)",
                    fontFamily:
                      i > 0 ? "JetBrains Mono, monospace" : "Inter, sans-serif",
                    fontSize: i > 0 ? "12px" : "13px",
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparison.rows.map((row, ri) => (
              <tr
                key={ri}
                style={{
                  borderBottom:
                    ri < comparison.rows.length - 1
                      ? "1px solid var(--border)"
                      : "none",
                  background: ri % 2 === 0 ? "var(--card)" : "transparent",
                }}
              >
                {row.map((cell, ci) => (
                  <td
                    key={ci}
                    style={{
                      padding: "11px 16px",
                      textAlign: ci === 0 ? "left" : "center",
                      color:
                        cell === "✓"
                          ? "var(--primary)"
                          : cell === "✗"
                            ? "var(--muted-foreground)"
                            : "var(--foreground)",
                      fontWeight: cell === "✓" ? 700 : ci === 0 ? 500 : 400,
                    }}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  )
}

// ─── Block 14: More Details ───────────────────────────────────────────────────
function MoreDetails() {
  const { moreDetails } = useT()
  return (
    <Section id="more" alt>
      <div style={{ maxWidth: "760px" }}>
        <SectionHeading title={moreDetails.title} />
        {moreDetails.content.split("\n\n").map((para, i) => (
          <p
            key={i}
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "15px",
              color: i === 0 ? "var(--foreground)" : "var(--muted-foreground)",
              lineHeight: 1.8,
              marginBottom: "20px",
            }}
          >
            {para}
          </p>
        ))}
      </div>
    </Section>
  )
}

// ─── Block 15: FIZ License ────────────────────────────────────────────────────
function FIZLicense() {
  const { fizLicense } = useT()
  return (
    <Section id="fiz">
      <div style={{ maxWidth: "760px" }}>
        <SectionHeading title={fizLicense.title} />
        {fizLicense.content.split("\n\n").map((para, i) => (
          <p
            key={i}
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "15px",
              color: i === 0 ? "var(--foreground)" : "var(--muted-foreground)",
              lineHeight: 1.8,
              marginBottom: "20px",
            }}
          >
            {para}
          </p>
        ))}
      </div>
    </Section>
  )
}

// ─── Block 16: Which to Choose ────────────────────────────────────────────────
function WhichToChoose() {
  const { whichToChoose } = useT()
  return (
    <Section id="choose" alt>
      <SectionHeading
        title={whichToChoose.title}
        sub={whichToChoose.subtitle}
      />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "20px",
        }}
      >
        {whichToChoose.blocks.map((block, i) => (
          <div
            key={i}
            style={{
              padding: "28px",
              borderRadius: "14px",
              background: "var(--card)",
              border: `1px solid ${
                i === 0 ? "var(--primary)" : "var(--border)"
              }`,
            }}
          >
            <h3
              style={{
                fontFamily: "Outfit, sans-serif",
                fontWeight: 700,
                fontSize: "18px",
                color: "var(--primary)",
                marginBottom: "20px",
                lineHeight: 1.3,
              }}
            >
              {block.title}
            </h3>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              {block.items.map((item, j) => (
                <CheckItem key={j} text={item} />
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div style={{ marginTop: "36px", textAlign: "center" }}>
        <a
          href="mailto:info@kfzlicense.com"
          style={{
            display: "inline-block",
            padding: "14px 36px",
            borderRadius: "10px",
            background: "var(--primary)",
            color: "var(--primary-foreground)",
            fontFamily: "Inter, sans-serif",
            fontWeight: 600,
            fontSize: "15px",
            textDecoration: "none",
            transition: "opacity 0.15s",
          }}
          onMouseOver={(e) => (e.currentTarget.style.opacity = "0.85")}
          onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
        >
          {whichToChoose.cta}
        </a>
      </div>
    </Section>
  )
}

// ─── Block 17: Contact Form ───────────────────────────────────────────────────
type FormState = "idle" | "sending" | "success"

function ContactForm() {
  const { contactForm } = useT()
  const f = contactForm.fields
  const [state, setState] = useState<FormState>("idle")
  const [errors, setErrors] = useState<Record<string, boolean>>({})
  const formRef = useRef<HTMLFormElement>(null)

  function validate(data: FormData) {
    const e: Record<string, boolean> = {}
    if (!data.get("name")) e.name = true
    if (!data.get("email")) e.email = true
    if (!data.get("messenger")) e.messenger = true
    return e
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const data = new FormData(formRef.current!)
    const errs = validate(data)
    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }
    setErrors({})
    setState("sending")
    // Simulate async send; replace with real API call if needed
    setTimeout(() => setState("success"), 1200)
  }

  const inputStyle = (err?: boolean): React.CSSProperties => ({
    width: "100%",
    padding: "11px 14px",
    borderRadius: "8px",
    border: `1px solid ${err ? "#ef4444" : "var(--border)"}`,
    background: "var(--background)",
    color: "var(--foreground)",
    fontFamily: "Inter, sans-serif",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.15s",
  })

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontFamily: "Inter, sans-serif",
    fontSize: "13px",
    fontWeight: 600,
    color: "var(--foreground)",
    marginBottom: "6px",
  }

  if (state === "success") {
    return (
      <Section id="consult">
        <div
          style={{
            maxWidth: "560px",
            margin: "0 auto",
            textAlign: "center",
            padding: "60px 0",
          }}
        >
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "50%",
              background: "color-mix(in srgb, var(--primary) 15%, transparent)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 24px",
            }}
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h3
            style={{
              fontFamily: "Outfit, sans-serif",
              fontWeight: 700,
              fontSize: "1.8rem",
              color: "var(--foreground)",
              marginBottom: "12px",
            }}
          >
            {contactForm.success.title}
          </h3>
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "15px",
              color: "var(--muted-foreground)",
              lineHeight: 1.7,
            }}
          >
            {contactForm.success.text}
          </p>
          <button
            onClick={() => setState("idle")}
            style={{
              marginTop: "28px",
              padding: "12px 28px",
              borderRadius: "8px",
              border: "1px solid var(--border)",
              background: "transparent",
              color: "var(--foreground)",
              fontFamily: "Inter, sans-serif",
              fontSize: "14px",
              cursor: "pointer",
            }}
          >
            ←
          </button>
        </div>
      </Section>
    )
  }

  return (
    <Section id="consult">
      <div style={{ maxWidth: "700px" }}>
        <SectionHeading title={contactForm.title} sub={contactForm.subtitle} />
        <form ref={formRef} onSubmit={handleSubmit} noValidate>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
            }}
          >
            {/* Name */}
            <div>
              <label style={labelStyle}>
                {f.name.label}{" "}
                <span style={{ color: "var(--primary)" }}>*</span>
              </label>
              <input
                name="name"
                type="text"
                placeholder={f.name.placeholder}
                style={inputStyle(errors.name)}
                onFocus={(e) =>
                  (e.currentTarget.style.borderColor = "var(--primary)")
                }
                onBlur={(e) =>
                  (e.currentTarget.style.borderColor = errors.name
                    ? "#ef4444"
                    : "var(--border)")
                }
              />
              {errors.name && (
                <span
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "12px",
                    color: "#ef4444",
                    marginTop: "4px",
                    display: "block",
                  }}
                >
                  Required
                </span>
              )}
            </div>

            {/* Email */}
            <div>
              <label style={labelStyle}>
                {f.email.label}{" "}
                <span style={{ color: "var(--primary)" }}>*</span>
              </label>
              <input
                name="email"
                type="email"
                placeholder={f.email.placeholder}
                style={inputStyle(errors.email)}
                onFocus={(e) =>
                  (e.currentTarget.style.borderColor = "var(--primary)")
                }
                onBlur={(e) =>
                  (e.currentTarget.style.borderColor = errors.email
                    ? "#ef4444"
                    : "var(--border)")
                }
              />
              {errors.email && (
                <span
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "12px",
                    color: "#ef4444",
                    marginTop: "4px",
                    display: "block",
                  }}
                >
                  Required
                </span>
              )}
            </div>

            {/* Messenger */}
            <div>
              <label style={labelStyle}>
                {f.messenger.label}{" "}
                <span style={{ color: "var(--primary)" }}>*</span>
              </label>
              <input
                name="messenger"
                type="text"
                placeholder={f.messenger.placeholder}
                style={inputStyle(errors.messenger)}
                onFocus={(e) =>
                  (e.currentTarget.style.borderColor = "var(--primary)")
                }
                onBlur={(e) =>
                  (e.currentTarget.style.borderColor = errors.messenger
                    ? "#ef4444"
                    : "var(--border)")
                }
              />
              {errors.messenger && (
                <span
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "12px",
                    color: "#ef4444",
                    marginTop: "4px",
                    display: "block",
                  }}
                >
                  Required
                </span>
              )}
            </div>

            {/* Website */}
            <div>
              <label style={labelStyle}>{f.website.label}</label>
              <input
                name="website"
                type="url"
                placeholder={f.website.placeholder}
                style={inputStyle()}
                onFocus={(e) =>
                  (e.currentTarget.style.borderColor = "var(--primary)")
                }
                onBlur={(e) =>
                  (e.currentTarget.style.borderColor = "var(--border)")
                }
              />
            </div>

            {/* Activity type */}
            <div>
              <label style={labelStyle}>{f.activity.label}</label>
              <select
                name="activity"
                defaultValue=""
                style={{
                  ...inputStyle(),
                  appearance: "none",
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%238892a4' stroke-width='2' xmlns='http://www.w3.org/2000/svg'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 12px center",
                  paddingRight: "36px",
                  cursor: "pointer",
                }}
                onFocus={(e) =>
                  (e.currentTarget.style.borderColor = "var(--primary)")
                }
                onBlur={(e) =>
                  (e.currentTarget.style.borderColor = "var(--border)")
                }
              >
                <option value="" disabled>
                  {f.activity.placeholder}
                </option>
                {f.activity.options.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </div>

            {/* Package */}
            <div>
              <label style={labelStyle}>{f.pkg.label}</label>
              <select
                name="package"
                defaultValue=""
                style={{
                  ...inputStyle(),
                  appearance: "none",
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%238892a4' stroke-width='2' xmlns='http://www.w3.org/2000/svg'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 12px center",
                  paddingRight: "36px",
                  cursor: "pointer",
                }}
                onFocus={(e) =>
                  (e.currentTarget.style.borderColor = "var(--primary)")
                }
                onBlur={(e) =>
                  (e.currentTarget.style.borderColor = "var(--border)")
                }
              >
                <option value="" disabled>
                  {f.pkg.placeholder}
                </option>
                {f.pkg.options.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </div>

            {/* Message — full width */}
            <div style={{ gridColumn: "1 / -1" }}>
              <label style={labelStyle}>{f.message.label}</label>
              <textarea
                name="message"
                rows={4}
                placeholder={f.message.placeholder}
                style={{
                  ...inputStyle(),
                  resize: "vertical",
                  minHeight: "110px",
                }}
                onFocus={(e) =>
                  (e.currentTarget.style.borderColor = "var(--primary)")
                }
                onBlur={(e) =>
                  (e.currentTarget.style.borderColor = "var(--border)")
                }
              />
            </div>
          </div>

          <div
            style={{
              marginTop: "20px",
              display: "flex",
              alignItems: "center",
              gap: "20px",
              flexWrap: "wrap",
            }}
          >
            <button
              type="submit"
              disabled={state === "sending"}
              style={{
                padding: "13px 32px",
                borderRadius: "9px",
                background: "var(--primary)",
                color: "var(--primary-foreground)",
                fontFamily: "Inter, sans-serif",
                fontWeight: 600,
                fontSize: "15px",
                border: "none",
                cursor: state === "sending" ? "not-allowed" : "pointer",
                opacity: state === "sending" ? 0.7 : 1,
                transition: "opacity 0.15s",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              {state === "sending" && (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  style={{ animation: "spin 0.8s linear infinite" }}
                >
                  <circle cx="12" cy="12" r="10" strokeOpacity="0.3" />
                  <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
                </svg>
              )}
              {state === "sending" ? contactForm.sending : contactForm.submit}
            </button>
            <span
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "12px",
                color: "var(--muted-foreground)",
              }}
            >
              {contactForm.requiredNote}
            </span>
          </div>
        </form>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </Section>
  )
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const { footer } = useT()
  const year = new Date().getFullYear()
  return (
    <footer
      style={{
        background: "var(--card)",
        borderTop: "1px solid var(--border)",
        padding: "48px 0 32px",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "40px",
            marginBottom: "40px",
          }}
        >
          <div>
            <Logo />
            <p
              style={{
                marginTop: "16px",
                fontFamily: "Inter, sans-serif",
                fontSize: "13px",
                color: "var(--muted-foreground)",
                lineHeight: 1.6,
                maxWidth: "220px",
              }}
            >
              {footer.address}
            </p>
          </div>
          <div>
            <h4
              style={{
                fontFamily: "Outfit, sans-serif",
                fontWeight: 600,
                fontSize: "15px",
                color: "var(--foreground)",
                marginBottom: "16px",
              }}
            >
              {footer.contacts}
            </h4>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              <a
                href={`tel:${footer.phone}`}
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "14px",
                  color: "var(--muted-foreground)",
                  textDecoration: "none",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.color = "var(--primary)")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.color = "var(--muted-foreground)")
                }
              >
                {footer.phone}
              </a>
              <a
                href={`mailto:${footer.email}`}
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "14px",
                  color: "var(--muted-foreground)",
                  textDecoration: "none",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.color = "var(--primary)")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.color = "var(--muted-foreground)")
                }
              >
                {footer.email}
              </a>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              justifyContent: "flex-end",
              gap: "12px",
            }}
          >
            <div style={{ display: "flex", gap: "8px" }}>
              <LangSelect />
              <ThemeToggle />
            </div>
          </div>
        </div>
        <div
          style={{
            borderTop: "1px solid var(--border)",
            paddingTop: "24px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
          }}
        >
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "13px",
              color: "var(--muted-foreground)",
              margin: 0,
            }}
          >
            {footer.copyright.replace("{year}", String(year))}
          </p>
          <div style={{ display: "flex", gap: "20px" }}>
            {[footer.links.privacy, footer.links.terms].map((link) => (
              <a
                key={link}
                href="#"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "13px",
                  color: "var(--muted-foreground)",
                  textDecoration: "none",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.color = "var(--foreground)")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.color = "var(--muted-foreground)")
                }
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

// ─── App ──────────────────────────────────────────────────────────────────────
function getLangFromPath(): Lang {
  const p = window.location.pathname
  if (p === "/ru" || p.startsWith("/ru/")) return "ru"
  if (p === "/ge" || p.startsWith("/ge/")) return "ge"
  return "en"
}

export default function App() {
  const [theme, setTheme] = useState<Theme>("dark")
  const [lang, setLang] = useState<Lang>(getLangFromPath)

  return (
    <ThemeCtx.Provider value={{ theme, setTheme }}>
      <LangCtx.Provider value={{ lang, setLang }}>
        <div
          className={theme}
          style={{ minHeight: "100vh", background: "var(--background)" }}
        >
          <Header />
          <main>
            <Hero />
            <Licenses />
            <ForWhom />
            <Services />
            <FintechActivities />
            <Packages />
            <AdditionalServices />
            <TaxBenefits />
            <Timeline />
            <Partner />
            <FAQ />
            <LicenseDifferences />
            <Comparison />
            <MoreDetails />
            <FIZLicense />
            <WhichToChoose />
            <ContactForm />
          </main>
          <Footer />
        </div>
      </LangCtx.Provider>
    </ThemeCtx.Provider>
  )
}
